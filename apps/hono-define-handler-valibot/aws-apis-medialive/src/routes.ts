import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptInputDeviceTransferResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for AcceptInputDeviceTransferResponse'),
)

export type AcceptInputDeviceTransferResponse = v.InferOutput<
  typeof AcceptInputDeviceTransferResponseSchema
>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const UnprocessableEntityExceptionSchema = v.any()

export type UnprocessableEntityException = v.InferOutput<typeof UnprocessableEntityExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const BadGatewayExceptionSchema = v.any()

export type BadGatewayException = v.InferOutput<typeof BadGatewayExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const GatewayTimeoutExceptionSchema = v.any()

export type GatewayTimeoutException = v.InferOutput<typeof GatewayTimeoutExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const StringSchema = v.pipe(
  v.string(),
  v.description('Placeholder documentation for __string'),
)

export type String = v.InferOutput<typeof StringSchema>

export const BatchFailedResultModelSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('ARN of the resource'))]),
      Code: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Error code for the failed operation')),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('ID of the resource'))]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Error message for the failed operation')),
      ]),
    }),
  ),
  v.description('Details from a failed operation'),
)

export type BatchFailedResultModel = v.InferOutput<typeof BatchFailedResultModelSchema>

export const ListOfBatchFailedResultModelSchema = v.pipe(
  v.array(BatchFailedResultModelSchema),
  v.description('Placeholder documentation for __listOfBatchFailedResultModel'),
)

export type ListOfBatchFailedResultModel = v.InferOutput<typeof ListOfBatchFailedResultModelSchema>

export const BatchSuccessfulResultModelSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('ARN of the resource'))]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('ID of the resource'))]),
      State: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Current state of the resource')),
      ]),
    }),
  ),
  v.description('Details from a successful operation'),
)

export type BatchSuccessfulResultModel = v.InferOutput<typeof BatchSuccessfulResultModelSchema>

export const ListOfBatchSuccessfulResultModelSchema = v.pipe(
  v.array(BatchSuccessfulResultModelSchema),
  v.description('Placeholder documentation for __listOfBatchSuccessfulResultModel'),
)

export type ListOfBatchSuccessfulResultModel = v.InferOutput<
  typeof ListOfBatchSuccessfulResultModelSchema
>

export const BatchDeleteResponseSchema = v.pipe(
  v.partial(
    v.object({
      Failed: v.intersect([
        ListOfBatchFailedResultModelSchema,
        v.pipe(v.any(), v.description('List of failed operations')),
      ]),
      Successful: v.intersect([
        ListOfBatchSuccessfulResultModelSchema,
        v.pipe(v.any(), v.description('List of successful operations')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for BatchDeleteResponse'),
)

export type BatchDeleteResponse = v.InferOutput<typeof BatchDeleteResponseSchema>

export const BatchStartResponseSchema = v.pipe(
  v.partial(
    v.object({
      Failed: v.intersect([
        ListOfBatchFailedResultModelSchema,
        v.pipe(v.any(), v.description('List of failed operations')),
      ]),
      Successful: v.intersect([
        ListOfBatchSuccessfulResultModelSchema,
        v.pipe(v.any(), v.description('List of successful operations')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for BatchStartResponse'),
)

export type BatchStartResponse = v.InferOutput<typeof BatchStartResponseSchema>

export const BatchStopResponseSchema = v.pipe(
  v.partial(
    v.object({
      Failed: v.intersect([
        ListOfBatchFailedResultModelSchema,
        v.pipe(v.any(), v.description('List of failed operations')),
      ]),
      Successful: v.intersect([
        ListOfBatchSuccessfulResultModelSchema,
        v.pipe(v.any(), v.description('List of successful operations')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for BatchStopResponse'),
)

export type BatchStopResponse = v.InferOutput<typeof BatchStopResponseSchema>

export const HlsId3SegmentTaggingScheduleActionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Tag: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ID3 tag to insert into each segment. Supports special keyword identifiers to substitute in segment-related values.\\nSupported keyword identifiers: https://docs.aws.amazon.com/medialive/latest/ug/variable-data-identifiers.html',
          ),
        ),
      ]),
      Id3: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Base64 string formatted according to the ID3 specification: http://id3.org/id3v2.4.0-structure',
          ),
        ),
      ]),
    }),
  ),
  v.description('Settings for the action to insert a user-defined ID3 tag in each HLS segment'),
)

export type HlsId3SegmentTaggingScheduleActionSettings = v.InferOutput<
  typeof HlsId3SegmentTaggingScheduleActionSettingsSchema
>

export const HlsTimedMetadataScheduleActionSettingsSchema = v.pipe(
  v.object({
    Id3: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Base64 string formatted according to the ID3 specification: http://id3.org/id3v2.4.0-structure',
        ),
      ),
    ]),
  }),
  v.description('Settings for the action to emit HLS metadata'),
)

export type HlsTimedMetadataScheduleActionSettings = v.InferOutput<
  typeof HlsTimedMetadataScheduleActionSettingsSchema
>

export const InputTimecodeSourceSchema = v.pipe(
  v.picklist(['ZEROBASED', 'EMBEDDED']),
  v.description('Documentation update needed'),
)

export type InputTimecodeSource = v.InferOutput<typeof InputTimecodeSourceSchema>

export const StartTimecodeSchema = v.pipe(
  v.partial(
    v.object({
      Timecode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timecode for the frame where you want to start the clip. Optional; if not specified, the clip starts at first frame in the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Settings to identify the start of the clip.'),
)

export type StartTimecode = v.InferOutput<typeof StartTimecodeSchema>

export const LastFrameClippingBehaviorSchema = v.pipe(
  v.picklist(['EXCLUDE_LAST_FRAME', 'INCLUDE_LAST_FRAME']),
  v.description(
    'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
  ),
)

export type LastFrameClippingBehavior = v.InferOutput<typeof LastFrameClippingBehaviorSchema>

export const StopTimecodeSchema = v.pipe(
  v.partial(
    v.object({
      LastFrameClippingBehavior: v.intersect([
        LastFrameClippingBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
          ),
        ),
      ]),
      Timecode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timecode for the frame where you want to stop the clip. Optional; if not specified, the clip continues to the end of the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Settings to identify the end of the clip.'),
)

export type StopTimecode = v.InferOutput<typeof StopTimecodeSchema>

export const InputClippingSettingsSchema = v.pipe(
  v.object({
    InputTimecodeSource: v.intersect([
      InputTimecodeSourceSchema,
      v.pipe(v.any(), v.description('The source of the timecodes in the source being clipped.')),
    ]),
    StartTimecode: v.optional(
      v.intersect([
        StartTimecodeSchema,
        v.pipe(v.any(), v.description('Settings to identify the start of the clip.')),
      ]),
    ),
    StopTimecode: v.optional(
      v.intersect([
        StopTimecodeSchema,
        v.pipe(v.any(), v.description('Settings to identify the end of the clip.')),
      ]),
    ),
  }),
  v.description(
    'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
  ),
)

export type InputClippingSettings = v.InferOutput<typeof InputClippingSettingsSchema>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.description('Placeholder documentation for __listOf__string'),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const InputPrepareScheduleActionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      InputAttachmentNameReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the input attachment that should be prepared by this action. If no name is provided, the action will stop the most recent prepare (if any) when activated.',
          ),
        ),
      ]),
      InputClippingSettings: v.intersect([
        InputClippingSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
          ),
        ),
      ]),
      UrlPath: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value for the variable portion of the URL for the dynamic input, for this instance of the input. Each time you use the same dynamic input in an input switch action, you can provide a different value, in order to connect the input to a different content source.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Action to prepare an input for a future immediate input switch.'),
)

export type InputPrepareScheduleActionSettings = v.InferOutput<
  typeof InputPrepareScheduleActionSettingsSchema
>

export const InputSwitchScheduleActionSettingsSchema = v.pipe(
  v.object({
    InputAttachmentNameReference: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the input attachment (not the name of the input!) to switch to. The name is specified in the channel configuration.',
        ),
      ),
    ]),
    InputClippingSettings: v.optional(
      v.intersect([
        InputClippingSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
          ),
        ),
      ]),
    ),
    UrlPath: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value for the variable portion of the URL for the dynamic input, for this instance of the input. Each time you use the same dynamic input in an input switch action, you can provide a different value, in order to connect the input to a different content source.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Settings for the "switch input" action: to switch from ingesting one input to ingesting another input.',
  ),
)

export type InputSwitchScheduleActionSettings = v.InferOutput<
  typeof InputSwitchScheduleActionSettingsSchema
>

export const LongMin0Max86400000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400000)),
  v.description('Placeholder documentation for __longMin0Max86400000'),
)

export type LongMin0Max86400000 = v.InferOutput<typeof LongMin0Max86400000Schema>

export const MotionGraphicsActivateScheduleActionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Duration: v.intersect([
        LongMin0Max86400000Schema,
        v.pipe(
          v.any(),
          v.description(
            'Duration (in milliseconds) that motion graphics should render on to the video stream. Leaving out this property or setting to 0 will result in rendering continuing until a deactivate action is processed.',
          ),
        ),
      ]),
      PasswordParam: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Key used to extract the password from EC2 Parameter store')),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('URI of the HTML5 content to be rendered into the live stream.'),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Documentation update needed')),
      ]),
    }),
  ),
  v.description('Settings to specify the rendering of motion graphics into the video stream.'),
)

export type MotionGraphicsActivateScheduleActionSettings = v.InferOutput<
  typeof MotionGraphicsActivateScheduleActionSettingsSchema
>

export const MotionGraphicsDeactivateScheduleActionSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Settings to specify the ending of rendering motion graphics into the video stream.',
  ),
)

export type MotionGraphicsDeactivateScheduleActionSettings = v.InferOutput<
  typeof MotionGraphicsDeactivateScheduleActionSettingsSchema
>

export const PipelineIdSchema = v.pipe(
  v.picklist(['PIPELINE_0', 'PIPELINE_1']),
  v.description('Pipeline ID'),
)

export type PipelineId = v.InferOutput<typeof PipelineIdSchema>

export const PipelinePauseStateSettingsSchema = v.pipe(
  v.object({
    PipelineId: v.intersect([
      PipelineIdSchema,
      v.pipe(v.any(), v.description('Pipeline ID to pause ("PIPELINE_0" or "PIPELINE_1").')),
    ]),
  }),
  v.description('Settings for pausing a pipeline.'),
)

export type PipelinePauseStateSettings = v.InferOutput<typeof PipelinePauseStateSettingsSchema>

export const ListOfPipelinePauseStateSettingsSchema = v.pipe(
  v.array(PipelinePauseStateSettingsSchema),
  v.description('Placeholder documentation for __listOfPipelinePauseStateSettings'),
)

export type ListOfPipelinePauseStateSettings = v.InferOutput<
  typeof ListOfPipelinePauseStateSettingsSchema
>

export const PauseStateScheduleActionSettingsSchema = v.pipe(
  v.partial(
    v.object({ Pipelines: v.intersect([ListOfPipelinePauseStateSettingsSchema, v.any()]) }),
  ),
  v.description('Settings for the action to set pause state of a channel.'),
)

export type PauseStateScheduleActionSettings = v.InferOutput<
  typeof PauseStateScheduleActionSettingsSchema
>

export const Scte35InputModeSchema = v.pipe(
  v.picklist(['FIXED', 'FOLLOW_ACTIVE']),
  v.description('Whether the SCTE-35 input should be the active input or a fixed input.'),
)

export type Scte35InputMode = v.InferOutput<typeof Scte35InputModeSchema>

export const Scte35InputScheduleActionSettingsSchema = v.pipe(
  v.object({
    InputAttachmentNameReference: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'In fixed mode, enter the name of the input attachment that you want to use as a SCTE-35 input. (Don\'t enter the ID of the input.)"',
          ),
        ),
      ]),
    ),
    Mode: v.intersect([
      Scte35InputModeSchema,
      v.pipe(
        v.any(),
        v.description('Whether the SCTE-35 input should be the active input or a fixed input.'),
      ),
    ]),
  }),
  v.description('Scte35Input Schedule Action Settings'),
)

export type Scte35InputScheduleActionSettings = v.InferOutput<
  typeof Scte35InputScheduleActionSettingsSchema
>

export const LongMin0Max4294967295Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
  v.description('Placeholder documentation for __longMin0Max4294967295'),
)

export type LongMin0Max4294967295 = v.InferOutput<typeof LongMin0Max4294967295Schema>

export const Scte35ReturnToNetworkScheduleActionSettingsSchema = v.pipe(
  v.object({
    SpliceEventId: v.intersect([
      LongMin0Max4294967295Schema,
      v.pipe(
        v.any(),
        v.description('The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35.'),
      ),
    ]),
  }),
  v.description('Settings for a SCTE-35 return_to_network message.'),
)

export type Scte35ReturnToNetworkScheduleActionSettings = v.InferOutput<
  typeof Scte35ReturnToNetworkScheduleActionSettingsSchema
>

export const LongMin0Max8589934591Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(8589934591)),
  v.description('Placeholder documentation for __longMin0Max8589934591'),
)

export type LongMin0Max8589934591 = v.InferOutput<typeof LongMin0Max8589934591Schema>

export const Scte35SpliceInsertScheduleActionSettingsSchema = v.pipe(
  v.object({
    Duration: v.optional(
      v.intersect([
        LongMin0Max8589934591Schema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, the duration for the splice_insert, in 90 KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. If you enter a duration, there is an expectation that the downstream system can read the duration and cue in at that time. If you do not enter a duration, the splice_insert will continue indefinitely and there is an expectation that you will enter a return_to_network to end the splice_insert at the appropriate time.',
          ),
        ),
      ]),
    ),
    SpliceEventId: v.intersect([
      LongMin0Max4294967295Schema,
      v.pipe(
        v.any(),
        v.description('The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35.'),
      ),
    ]),
  }),
  v.description('Settings for a SCTE-35 splice_insert message.'),
)

export type Scte35SpliceInsertScheduleActionSettings = v.InferOutput<
  typeof Scte35SpliceInsertScheduleActionSettingsSchema
>

export const Scte35ArchiveAllowedFlagSchema = v.pipe(
  v.picklist(['ARCHIVE_NOT_ALLOWED', 'ARCHIVE_ALLOWED']),
  v.description(
    'Corresponds to the archive_allowed parameter. A value of ARCHIVE_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  ),
)

export type Scte35ArchiveAllowedFlag = v.InferOutput<typeof Scte35ArchiveAllowedFlagSchema>

export const Scte35DeviceRestrictionsSchema = v.pipe(
  v.picklist(['NONE', 'RESTRICT_GROUP0', 'RESTRICT_GROUP1', 'RESTRICT_GROUP2']),
  v.description(
    'Corresponds to the device_restrictions parameter in a segmentation_descriptor. If you include one of the "restriction" flags then you must include all four of them.',
  ),
)

export type Scte35DeviceRestrictions = v.InferOutput<typeof Scte35DeviceRestrictionsSchema>

export const Scte35NoRegionalBlackoutFlagSchema = v.pipe(
  v.picklist(['REGIONAL_BLACKOUT', 'NO_REGIONAL_BLACKOUT']),
  v.description(
    'Corresponds to the no_regional_blackout_flag parameter. A value of REGIONAL_BLACKOUT corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  ),
)

export type Scte35NoRegionalBlackoutFlag = v.InferOutput<typeof Scte35NoRegionalBlackoutFlagSchema>

export const Scte35WebDeliveryAllowedFlagSchema = v.pipe(
  v.picklist(['WEB_DELIVERY_NOT_ALLOWED', 'WEB_DELIVERY_ALLOWED']),
  v.description(
    'Corresponds to the web_delivery_allowed_flag parameter. A value of WEB_DELIVERY_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  ),
)

export type Scte35WebDeliveryAllowedFlag = v.InferOutput<typeof Scte35WebDeliveryAllowedFlagSchema>

export const Scte35DeliveryRestrictionsSchema = v.pipe(
  v.object({
    ArchiveAllowedFlag: v.intersect([
      Scte35ArchiveAllowedFlagSchema,
      v.pipe(v.any(), v.description('Corresponds to SCTE-35 archive_allowed_flag.')),
    ]),
    DeviceRestrictions: v.intersect([
      Scte35DeviceRestrictionsSchema,
      v.pipe(v.any(), v.description('Corresponds to SCTE-35 device_restrictions parameter.')),
    ]),
    NoRegionalBlackoutFlag: v.intersect([
      Scte35NoRegionalBlackoutFlagSchema,
      v.pipe(v.any(), v.description('Corresponds to SCTE-35 no_regional_blackout_flag parameter.')),
    ]),
    WebDeliveryAllowedFlag: v.intersect([
      Scte35WebDeliveryAllowedFlagSchema,
      v.pipe(v.any(), v.description('Corresponds to SCTE-35 web_delivery_allowed_flag parameter.')),
    ]),
  }),
  v.description(
    'Corresponds to SCTE-35 delivery_not_restricted_flag parameter. To declare delivery restrictions, include this element and its four "restriction" flags. To declare that there are no restrictions, omit this element.',
  ),
)

export type Scte35DeliveryRestrictions = v.InferOutput<typeof Scte35DeliveryRestrictionsSchema>

export const IntegerMin0Max255Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
  v.description('Placeholder documentation for __integerMin0Max255'),
)

export type IntegerMin0Max255 = v.InferOutput<typeof IntegerMin0Max255Schema>

export const Scte35SegmentationCancelIndicatorSchema = v.pipe(
  v.picklist(['SEGMENTATION_EVENT_NOT_CANCELED', 'SEGMENTATION_EVENT_CANCELED']),
  v.description(
    'Corresponds to SCTE-35 segmentation_event_cancel_indicator. SEGMENTATION_EVENT_NOT_CANCELED corresponds to 0 in the SCTE-35 specification and indicates that this is an insertion request. SEGMENTATION_EVENT_CANCELED corresponds to 1 in the SCTE-35 specification and indicates that this is a cancelation request, in which case complete this field and the existing event ID to cancel.',
  ),
)

export type Scte35SegmentationCancelIndicator = v.InferOutput<
  typeof Scte35SegmentationCancelIndicatorSchema
>

export const LongMin0Max1099511627775Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1099511627775)),
  v.description('Placeholder documentation for __longMin0Max1099511627775'),
)

export type LongMin0Max1099511627775 = v.InferOutput<typeof LongMin0Max1099511627775Schema>

export const Scte35SegmentationDescriptorSchema = v.pipe(
  v.object({
    DeliveryRestrictions: v.optional(
      v.intersect([
        Scte35DeliveryRestrictionsSchema,
        v.pipe(v.any(), v.description('Holds the four SCTE-35 delivery restriction parameters.')),
      ]),
    ),
    SegmentNum: v.optional(
      v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Corresponds to SCTE-35 segment_num. A value that is valid for the specified segmentation_type_id.',
          ),
        ),
      ]),
    ),
    SegmentationCancelIndicator: v.intersect([
      Scte35SegmentationCancelIndicatorSchema,
      v.pipe(v.any(), v.description('Corresponds to SCTE-35 segmentation_event_cancel_indicator.')),
    ]),
    SegmentationDuration: v.optional(
      v.intersect([
        LongMin0Max1099511627775Schema,
        v.pipe(
          v.any(),
          v.description(
            'Corresponds to SCTE-35 segmentation_duration. Optional. The duration for the time_signal, in 90 KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. Enter time in 90 KHz clock ticks. If you do not enter a duration, the time_signal will continue until you insert a cancellation message.',
          ),
        ),
      ]),
    ),
    SegmentationEventId: v.intersect([
      LongMin0Max4294967295Schema,
      v.pipe(v.any(), v.description('Corresponds to SCTE-35 segmentation_event_id. ')),
    ]),
    SegmentationTypeId: v.optional(
      v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Corresponds to SCTE-35 segmentation_type_id. One of the segmentation_type_id values listed in the SCTE-35 specification. On the console, enter the ID in decimal (for example, "52"). In the CLI, API, or an SDK, enter the ID in hex (for example, "0x34") or decimal (for example, "52").',
          ),
        ),
      ]),
    ),
    SegmentationUpid: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Corresponds to SCTE-35 segmentation_upid. Enter a string containing the hexadecimal representation of the characters that make up the SCTE-35 segmentation_upid value. Must contain an even number of hex characters. Do not include spaces between each hex pair. For example, the ASCII "ADS Information" becomes hex "41445320496e666f726d6174696f6e.',
          ),
        ),
      ]),
    ),
    SegmentationUpidType: v.optional(
      v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Corresponds to SCTE-35 segmentation_upid_type. On the console, enter one of the types listed in the SCTE-35 specification, converted to a decimal. For example, "0x0C" hex from the specification is "12" in decimal. In the CLI, API, or an SDK, enter one of the types listed in the SCTE-35 specification, in either hex (for example, "0x0C" ) or in decimal (for example, "12").',
          ),
        ),
      ]),
    ),
    SegmentsExpected: v.optional(
      v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Corresponds to SCTE-35 segments_expected. A value that is valid for the specified segmentation_type_id.',
          ),
        ),
      ]),
    ),
    SubSegmentNum: v.optional(
      v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Corresponds to SCTE-35 sub_segment_num. A value that is valid for the specified segmentation_type_id.',
          ),
        ),
      ]),
    ),
    SubSegmentsExpected: v.optional(
      v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Corresponds to SCTE-35 sub_segments_expected. A value that is valid for the specified segmentation_type_id.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Corresponds to SCTE-35 segmentation_descriptor.'),
)

export type Scte35SegmentationDescriptor = v.InferOutput<typeof Scte35SegmentationDescriptorSchema>

export const Scte35DescriptorSettingsSchema = v.pipe(
  v.object({
    SegmentationDescriptorScte35DescriptorSettings: v.intersect([
      Scte35SegmentationDescriptorSchema,
      v.pipe(v.any(), v.description('SCTE-35 Segmentation Descriptor.')),
    ]),
  }),
  v.description('SCTE-35 Descriptor settings.'),
)

export type Scte35DescriptorSettings = v.InferOutput<typeof Scte35DescriptorSettingsSchema>

export const Scte35DescriptorSchema = v.pipe(
  v.object({
    Scte35DescriptorSettings: v.intersect([
      Scte35DescriptorSettingsSchema,
      v.pipe(v.any(), v.description('SCTE-35 Descriptor Settings.')),
    ]),
  }),
  v.description('Holds one set of SCTE-35 Descriptor Settings.'),
)

export type Scte35Descriptor = v.InferOutput<typeof Scte35DescriptorSchema>

export const ListOfScte35DescriptorSchema = v.pipe(
  v.array(Scte35DescriptorSchema),
  v.description('Placeholder documentation for __listOfScte35Descriptor'),
)

export type ListOfScte35Descriptor = v.InferOutput<typeof ListOfScte35DescriptorSchema>

export const Scte35TimeSignalScheduleActionSettingsSchema = v.pipe(
  v.object({
    Scte35Descriptors: v.intersect([
      ListOfScte35DescriptorSchema,
      v.pipe(
        v.any(),
        v.description('The list of SCTE-35 descriptors accompanying the SCTE-35 time_signal.'),
      ),
    ]),
  }),
  v.description('Settings for a SCTE-35 time_signal.'),
)

export type Scte35TimeSignalScheduleActionSettings = v.InferOutput<
  typeof Scte35TimeSignalScheduleActionSettingsSchema
>

export const IntegerMin0Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description('Placeholder documentation for __integerMin0'),
)

export type IntegerMin0 = v.InferOutput<typeof IntegerMin0Schema>

export const IntegerMin1Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.description('Placeholder documentation for __integerMin1'),
)

export type IntegerMin1 = v.InferOutput<typeof IntegerMin1Schema>

export const StringMax2048Schema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.description('Placeholder documentation for __stringMax2048'),
)

export type StringMax2048 = v.InferOutput<typeof StringMax2048Schema>

export const InputLocationSchema = v.pipe(
  v.object({
    PasswordParam: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('key used to extract the password from EC2 Parameter store')),
      ]),
    ),
    Uri: v.intersect([
      StringMax2048Schema,
      v.pipe(
        v.any(),
        v.description(
          'Uniform Resource Identifier - This should be a path to a file accessible to the Live system (eg. a http:// URI) depending on the output type. For example, a RTMP destination should have a uri simliar to: "rtmp://fmsserver/live".',
        ),
      ),
    ]),
    Username: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Documentation update needed'))]),
    ),
  }),
  v.description('Input Location'),
)

export type InputLocation = v.InferOutput<typeof InputLocationSchema>

export const IntegerMin0Max7Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7)),
  v.description('Placeholder documentation for __integerMin0Max7'),
)

export type IntegerMin0Max7 = v.InferOutput<typeof IntegerMin0Max7Schema>

export const IntegerMin0Max100Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.description('Placeholder documentation for __integerMin0Max100'),
)

export type IntegerMin0Max100 = v.InferOutput<typeof IntegerMin0Max100Schema>

export const StaticImageActivateScheduleActionSettingsSchema = v.pipe(
  v.object({
    Duration: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'The duration in milliseconds for the image to remain on the video. If omitted or set to 0 the duration is unlimited and the image will remain until it is explicitly deactivated.',
          ),
        ),
      ]),
    ),
    FadeIn: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'The time in milliseconds for the image to fade in. The fade-in starts at the start time of the overlay. Default is 0 (no fade-in).',
          ),
        ),
      ]),
    ),
    FadeOut: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only if a duration is specified. The time in milliseconds for the image to fade out. The fade-out starts when the duration time is hit, so it effectively extends the duration. Default is 0 (no fade-out).',
          ),
        ),
      ]),
    ),
    Height: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The height of the image when inserted into the video, in pixels. The overlay will be scaled up or down to the specified height. Leave blank to use the native height of the overlay.',
          ),
        ),
      ]),
    ),
    Image: v.intersect([
      InputLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location and filename of the image file to overlay on the video. The file must be a 32-bit BMP, PNG, or TGA file, and must not be larger (in pixels) than the input video.',
        ),
      ),
    ]),
    ImageX: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Placement of the left edge of the overlay relative to the left edge of the video frame, in pixels. 0 (the default) is the left edge of the frame. If the placement causes the overlay to extend beyond the right edge of the underlying video, then the overlay is cropped on the right.',
          ),
        ),
      ]),
    ),
    ImageY: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Placement of the top edge of the overlay relative to the top edge of the video frame, in pixels. 0 (the default) is the top edge of the frame. If the placement causes the overlay to extend beyond the bottom edge of the underlying video, then the overlay is cropped on the bottom.',
          ),
        ),
      ]),
    ),
    Layer: v.optional(
      v.intersect([
        IntegerMin0Max7Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of the layer, 0 to 7. There are 8 layers that can be overlaid on the video, each layer with a different image. The layers are in Z order, which means that overlays with higher values of layer are inserted on top of overlays with lower values of layer. Default is 0.',
          ),
        ),
      ]),
    ),
    Opacity: v.optional(
      v.intersect([
        IntegerMin0Max100Schema,
        v.pipe(
          v.any(),
          v.description(
            'Opacity of image where 0 is transparent and 100 is fully opaque. Default is 100.',
          ),
        ),
      ]),
    ),
    Width: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The width of the image when inserted into the video, in pixels. The overlay will be scaled up or down to the specified width. Leave blank to use the native width of the overlay.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Settings for the action to activate a static image.'),
)

export type StaticImageActivateScheduleActionSettings = v.InferOutput<
  typeof StaticImageActivateScheduleActionSettingsSchema
>

export const StaticImageDeactivateScheduleActionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      FadeOut: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'The time in milliseconds for the image to fade out. Default is 0 (no fade-out).',
          ),
        ),
      ]),
      Layer: v.intersect([
        IntegerMin0Max7Schema,
        v.pipe(
          v.any(),
          v.description('The image overlay layer to deactivate, 0 to 7. Default is 0.'),
        ),
      ]),
    }),
  ),
  v.description('Settings for the action to deactivate the image in a specific layer.'),
)

export type StaticImageDeactivateScheduleActionSettings = v.InferOutput<
  typeof StaticImageDeactivateScheduleActionSettingsSchema
>

export const ScheduleActionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      HlsId3SegmentTaggingSettings: v.intersect([
        HlsId3SegmentTaggingScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to insert HLS ID3 segment tagging')),
      ]),
      HlsTimedMetadataSettings: v.intersect([
        HlsTimedMetadataScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to insert HLS metadata')),
      ]),
      InputPrepareSettings: v.intersect([
        InputPrepareScheduleActionSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Action to prepare an input for a future immediate input switch'),
        ),
      ]),
      InputSwitchSettings: v.intersect([
        InputSwitchScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to switch the input')),
      ]),
      MotionGraphicsImageActivateSettings: v.intersect([
        MotionGraphicsActivateScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to activate a motion graphics image overlay')),
      ]),
      MotionGraphicsImageDeactivateSettings: v.intersect([
        MotionGraphicsDeactivateScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to deactivate a motion graphics image overlay')),
      ]),
      PauseStateSettings: v.intersect([
        PauseStateScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to pause or unpause one or both channel pipelines')),
      ]),
      Scte35InputSettings: v.intersect([
        Scte35InputScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to specify scte35 input')),
      ]),
      Scte35ReturnToNetworkSettings: v.intersect([
        Scte35ReturnToNetworkScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to insert SCTE-35 return_to_network message')),
      ]),
      Scte35SpliceInsertSettings: v.intersect([
        Scte35SpliceInsertScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to insert SCTE-35 splice_insert message')),
      ]),
      Scte35TimeSignalSettings: v.intersect([
        Scte35TimeSignalScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to insert SCTE-35 time_signal message')),
      ]),
      StaticImageActivateSettings: v.intersect([
        StaticImageActivateScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to activate a static image overlay')),
      ]),
      StaticImageDeactivateSettings: v.intersect([
        StaticImageDeactivateScheduleActionSettingsSchema,
        v.pipe(v.any(), v.description('Action to deactivate a static image overlay')),
      ]),
    }),
  ),
  v.description('Holds the settings for a single schedule action.'),
)

export type ScheduleActionSettings = v.InferOutput<typeof ScheduleActionSettingsSchema>

export const FixedModeScheduleActionStartSettingsSchema = v.pipe(
  v.object({
    Time: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Start time for the action to start in the channel. (Not the time for the action to be added to the schedule: actions are always added to the schedule immediately.) UTC format: yyyy-mm-ddThh:mm:ss.nnnZ. All the letters are digits (for example, mm might be 01) except for the two constants "T" for time and "Z" for "UTC format".',
        ),
      ),
    ]),
  }),
  v.description('Start time for the action.'),
)

export type FixedModeScheduleActionStartSettings = v.InferOutput<
  typeof FixedModeScheduleActionStartSettingsSchema
>

export const FollowPointSchema = v.pipe(
  v.picklist(['END', 'START']),
  v.description('Follow reference point.'),
)

export type FollowPoint = v.InferOutput<typeof FollowPointSchema>

export const FollowModeScheduleActionStartSettingsSchema = v.pipe(
  v.object({
    FollowPoint: v.intersect([
      FollowPointSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifies whether this action starts relative to the start or relative to the end of the reference action.',
        ),
      ),
    ]),
    ReferenceActionName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The action name of another action that this one refers to.')),
    ]),
  }),
  v.description('Settings to specify if an action follows another.'),
)

export type FollowModeScheduleActionStartSettings = v.InferOutput<
  typeof FollowModeScheduleActionStartSettingsSchema
>

export const ImmediateModeScheduleActionStartSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Settings to configure an action so that it occurs as soon as possible.'),
)

export type ImmediateModeScheduleActionStartSettings = v.InferOutput<
  typeof ImmediateModeScheduleActionStartSettingsSchema
>

export const ScheduleActionStartSettingsSchema = v.pipe(
  v.partial(
    v.object({
      FixedModeScheduleActionStartSettings: v.intersect([
        FixedModeScheduleActionStartSettingsSchema,
        v.pipe(v.any(), v.description('Option for specifying the start time for an action.')),
      ]),
      FollowModeScheduleActionStartSettings: v.intersect([
        FollowModeScheduleActionStartSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Option for specifying an action as relative to another action.'),
        ),
      ]),
      ImmediateModeScheduleActionStartSettings: v.intersect([
        ImmediateModeScheduleActionStartSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Option for specifying an action that should be applied immediately.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Settings to specify when an action should occur. Only one of the options must be selected.',
  ),
)

export type ScheduleActionStartSettings = v.InferOutput<typeof ScheduleActionStartSettingsSchema>

export const ScheduleActionSchema = v.pipe(
  v.object({
    ActionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the action, must be unique within the schedule. This name provides the main reference to an action once it is added to the schedule. A name is unique if it is no longer in the schedule. The schedule is automatically cleaned up to remove actions with a start time of more than 1 hour ago (approximately) so at that point a name can be reused.',
        ),
      ),
    ]),
    ScheduleActionSettings: v.intersect([
      ScheduleActionSettingsSchema,
      v.pipe(v.any(), v.description('Settings for this schedule action.')),
    ]),
    ScheduleActionStartSettings: v.intersect([
      ScheduleActionStartSettingsSchema,
      v.pipe(v.any(), v.description('The time for the action to start in the channel.')),
    ]),
  }),
  v.description('Contains information on a single schedule action.'),
)

export type ScheduleAction = v.InferOutput<typeof ScheduleActionSchema>

export const ListOfScheduleActionSchema = v.pipe(
  v.array(ScheduleActionSchema),
  v.description('Placeholder documentation for __listOfScheduleAction'),
)

export type ListOfScheduleAction = v.InferOutput<typeof ListOfScheduleActionSchema>

export const BatchScheduleActionCreateResultSchema = v.pipe(
  v.object({
    ScheduleActions: v.intersect([
      ListOfScheduleActionSchema,
      v.pipe(v.any(), v.description('List of actions that have been created in the schedule.')),
    ]),
  }),
  v.description('List of actions that have been created in the schedule.'),
)

export type BatchScheduleActionCreateResult = v.InferOutput<
  typeof BatchScheduleActionCreateResultSchema
>

export const BatchScheduleActionDeleteResultSchema = v.pipe(
  v.object({
    ScheduleActions: v.intersect([
      ListOfScheduleActionSchema,
      v.pipe(v.any(), v.description('List of actions that have been deleted from the schedule.')),
    ]),
  }),
  v.description('List of actions that have been deleted from the schedule.'),
)

export type BatchScheduleActionDeleteResult = v.InferOutput<
  typeof BatchScheduleActionDeleteResultSchema
>

export const BatchUpdateScheduleResponseSchema = v.pipe(
  v.partial(
    v.object({
      Creates: v.intersect([
        BatchScheduleActionCreateResultSchema,
        v.pipe(v.any(), v.description('Schedule actions created in the schedule.')),
      ]),
      Deletes: v.intersect([
        BatchScheduleActionDeleteResultSchema,
        v.pipe(v.any(), v.description('Schedule actions deleted from the schedule.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for BatchUpdateScheduleResponse'),
)

export type BatchUpdateScheduleResponse = v.InferOutput<typeof BatchUpdateScheduleResponseSchema>

export const CancelInputDeviceTransferResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for CancelInputDeviceTransferResponse'),
)

export type CancelInputDeviceTransferResponse = v.InferOutput<
  typeof CancelInputDeviceTransferResponseSchema
>

export const ClaimDeviceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ClaimDeviceResponse'),
)

export type ClaimDeviceResponse = v.InferOutput<typeof ClaimDeviceResponseSchema>

export const CdiInputResolutionSchema = v.pipe(
  v.picklist(['SD', 'HD', 'FHD', 'UHD']),
  v.description(
    'Maximum CDI input resolution; SD is 480i and 576i up to 30 frames-per-second (fps), HD is 720p up to 60 fps / 1080i up to 30 fps, FHD is 1080p up to 60 fps, UHD is 2160p up to 60 fps\n',
  ),
)

export type CdiInputResolution = v.InferOutput<typeof CdiInputResolutionSchema>

export const CdiInputSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      Resolution: v.intersect([
        CdiInputResolutionSchema,
        v.pipe(v.any(), v.description('Maximum CDI input resolution')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for CdiInputSpecification'),
)

export type CdiInputSpecification = v.InferOutput<typeof CdiInputSpecificationSchema>

export const ChannelClassSchema = v.pipe(
  v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
  v.description(
    'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
  ),
)

export type ChannelClass = v.InferOutput<typeof ChannelClassSchema>

export const StringMin1Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description('Placeholder documentation for __stringMin1'),
)

export type StringMin1 = v.InferOutput<typeof StringMin1Schema>

export const MediaPackageOutputDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ChannelId: v.intersect([
        StringMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'ID of the channel in MediaPackage that is the destination for this output group. You do not need to specify the individual inputs in MediaPackage; MediaLive will handle the connection of the two MediaLive pipelines to the two MediaPackage inputs. The MediaPackage channel and MediaLive channel must be in the same region.',
          ),
        ),
      ]),
    }),
  ),
  v.description('MediaPackage Output Destination Settings'),
)

export type MediaPackageOutputDestinationSettings = v.InferOutput<
  typeof MediaPackageOutputDestinationSettingsSchema
>

export const ListOfMediaPackageOutputDestinationSettingsSchema = v.pipe(
  v.array(MediaPackageOutputDestinationSettingsSchema),
  v.description('Placeholder documentation for __listOfMediaPackageOutputDestinationSettings'),
)

export type ListOfMediaPackageOutputDestinationSettings = v.InferOutput<
  typeof ListOfMediaPackageOutputDestinationSettingsSchema
>

export const MultiplexProgramChannelDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      MultiplexId: v.intersect([
        StringMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Multiplex that the encoder is providing output to. You do not need to specify the individual inputs to the Multiplex; MediaLive will handle the connection of the two MediaLive pipelines to the two Multiplex instances.\nThe Multiplex must be in the same region as the Channel.',
          ),
        ),
      ]),
      ProgramName: v.intersect([
        StringMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The program name of the Multiplex program that the encoder is providing output to.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Multiplex Program Input Destination Settings for outputting a Channel to a Multiplex',
  ),
)

export type MultiplexProgramChannelDestinationSettings = v.InferOutput<
  typeof MultiplexProgramChannelDestinationSettingsSchema
>

export const OutputDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      PasswordParam: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('key used to extract the password from EC2 Parameter store')),
      ]),
      StreamName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Stream name for RTMP destinations (URLs of type rtmp://)')),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A URL specifying a destination')),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('username for destination')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for OutputDestinationSettings'),
)

export type OutputDestinationSettings = v.InferOutput<typeof OutputDestinationSettingsSchema>

export const ListOfOutputDestinationSettingsSchema = v.pipe(
  v.array(OutputDestinationSettingsSchema),
  v.description('Placeholder documentation for __listOfOutputDestinationSettings'),
)

export type ListOfOutputDestinationSettings = v.InferOutput<
  typeof ListOfOutputDestinationSettingsSchema
>

export const OutputDestinationSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('User-specified id. This is used in an output group or an output.'),
        ),
      ]),
      MediaPackageSettings: v.intersect([
        ListOfMediaPackageOutputDestinationSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Destination settings for a MediaPackage output; one destination for both encoders.',
          ),
        ),
      ]),
      MultiplexSettings: v.intersect([
        MultiplexProgramChannelDestinationSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Destination settings for a Multiplex output; one destination for both encoders.',
          ),
        ),
      ]),
      Settings: v.intersect([
        ListOfOutputDestinationSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Destination settings for a standard output; one destination for each redundant encoder.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for OutputDestination'),
)

export type OutputDestination = v.InferOutput<typeof OutputDestinationSchema>

export const ListOfOutputDestinationSchema = v.pipe(
  v.array(OutputDestinationSchema),
  v.description('Placeholder documentation for __listOfOutputDestination'),
)

export type ListOfOutputDestination = v.InferOutput<typeof ListOfOutputDestinationSchema>

export const ChannelEgressEndpointSchema = v.pipe(
  v.partial(
    v.object({
      SourceIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Public IP of where a channel's output comes from")),
      ]),
    }),
  ),
  v.description('Placeholder documentation for ChannelEgressEndpoint'),
)

export type ChannelEgressEndpoint = v.InferOutput<typeof ChannelEgressEndpointSchema>

export const ListOfChannelEgressEndpointSchema = v.pipe(
  v.array(ChannelEgressEndpointSchema),
  v.description('Placeholder documentation for __listOfChannelEgressEndpoint'),
)

export type ListOfChannelEgressEndpoint = v.InferOutput<typeof ListOfChannelEgressEndpointSchema>

export const AudioNormalizationAlgorithmSchema = v.pipe(
  v.picklist(['ITU_1770_1', 'ITU_1770_2']),
  v.description('Audio Normalization Algorithm'),
)

export type AudioNormalizationAlgorithm = v.InferOutput<typeof AudioNormalizationAlgorithmSchema>

export const AudioNormalizationAlgorithmControlSchema = v.pipe(
  v.literal('CORRECT_AUDIO'),
  v.description('Audio Normalization Algorithm Control'),
)

export type AudioNormalizationAlgorithmControl = v.InferOutput<
  typeof AudioNormalizationAlgorithmControlSchema
>

export const DoubleMinNegative59Max0Schema = v.pipe(
  v.number(),
  v.description('Placeholder documentation for __doubleMinNegative59Max0'),
)

export type DoubleMinNegative59Max0 = v.InferOutput<typeof DoubleMinNegative59Max0Schema>

export const AudioNormalizationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Algorithm: v.intersect([
        AudioNormalizationAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            'Audio normalization algorithm to use. itu17701 conforms to the CALM Act specification, itu17702 conforms to the EBU R-128 specification.',
          ),
        ),
      ]),
      AlgorithmControl: v.intersect([
        AudioNormalizationAlgorithmControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to correctAudio the output audio is corrected using the chosen algorithm. If set to measureOnly, the audio will be measured but not adjusted.',
          ),
        ),
      ]),
      TargetLkfs: v.intersect([
        DoubleMinNegative59Max0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Target LKFS(loudness) to adjust volume to. If no value is entered, a default value will be used according to the chosen algorithm.  The CALM Act (1770-1) recommends a target of -24 LKFS. The EBU R-128 specification (1770-2) recommends a target of -23 LKFS.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Audio Normalization Settings'),
)

export type AudioNormalizationSettings = v.InferOutput<typeof AudioNormalizationSettingsSchema>

export const AudioTypeSchema = v.pipe(
  v.picklist(['CLEAN_EFFECTS', 'HEARING_IMPAIRED', 'UNDEFINED', 'VISUAL_IMPAIRED_COMMENTARY']),
  v.description('Audio Type'),
)

export type AudioType = v.InferOutput<typeof AudioTypeSchema>

export const AudioDescriptionAudioTypeControlSchema = v.pipe(
  v.picklist(['FOLLOW_INPUT', 'USE_CONFIGURED']),
  v.description('Audio Description Audio Type Control'),
)

export type AudioDescriptionAudioTypeControl = v.InferOutput<
  typeof AudioDescriptionAudioTypeControlSchema
>

export const StringMin2Max2Schema = v.pipe(
  v.pipe(v.string(), v.codePoints(2)),
  v.description('Placeholder documentation for __stringMin2Max2'),
)

export type StringMin2Max2 = v.InferOutput<typeof StringMin2Max2Schema>

export const NielsenWatermarksCbetStepasideSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Nielsen Watermarks Cbet Stepaside'),
)

export type NielsenWatermarksCbetStepaside = v.InferOutput<
  typeof NielsenWatermarksCbetStepasideSchema
>

export const StringMin1Max7Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(7)),
  v.description('Placeholder documentation for __stringMin1Max7'),
)

export type StringMin1Max7 = v.InferOutput<typeof StringMin1Max7Schema>

export const NielsenCBETSchema = v.pipe(
  v.object({
    CbetCheckDigitString: v.intersect([
      StringMin2Max2Schema,
      v.pipe(v.any(), v.description('Enter the CBET check digits to use in the watermark.')),
    ]),
    CbetStepaside: v.intersect([
      NielsenWatermarksCbetStepasideSchema,
      v.pipe(
        v.any(),
        v.description(
          'Determines the method of CBET insertion mode when prior encoding is detected on the same layer.',
        ),
      ),
    ]),
    Csid: v.intersect([
      StringMin1Max7Schema,
      v.pipe(v.any(), v.description('Enter the CBET Source ID (CSID) to use in the watermark')),
    ]),
  }),
  v.description('Nielsen CBET'),
)

export type NielsenCBET = v.InferOutput<typeof NielsenCBETSchema>

export const NielsenWatermarksDistributionTypesSchema = v.pipe(
  v.picklist(['FINAL_DISTRIBUTOR', 'PROGRAM_CONTENT']),
  v.description('Nielsen Watermarks Distribution Types'),
)

export type NielsenWatermarksDistributionTypes = v.InferOutput<
  typeof NielsenWatermarksDistributionTypesSchema
>

export const DoubleMin1Max65535Schema = v.pipe(
  v.number(),
  v.description('Placeholder documentation for __doubleMin1Max65535'),
)

export type DoubleMin1Max65535 = v.InferOutput<typeof DoubleMin1Max65535Schema>

export const NielsenWatermarkTimezonesSchema = v.pipe(
  v.picklist([
    'AMERICA_PUERTO_RICO',
    'US_ALASKA',
    'US_ARIZONA',
    'US_CENTRAL',
    'US_EASTERN',
    'US_HAWAII',
    'US_MOUNTAIN',
    'US_PACIFIC',
    'US_SAMOA',
    'UTC',
  ]),
  v.description('Nielsen Watermark Timezones'),
)

export type NielsenWatermarkTimezones = v.InferOutput<typeof NielsenWatermarkTimezonesSchema>

export const NielsenNaesIiNwSchema = v.pipe(
  v.object({
    CheckDigitString: v.intersect([
      StringMin2Max2Schema,
      v.pipe(v.any(), v.description('Enter the check digit string for the watermark')),
    ]),
    Sid: v.intersect([
      DoubleMin1Max65535Schema,
      v.pipe(
        v.any(),
        v.description('Enter the Nielsen Source ID (SID) to include in the watermark'),
      ),
    ]),
    Timezone: v.optional(
      v.intersect([
        NielsenWatermarkTimezonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose the timezone for the time stamps in the watermark. If not provided,\nthe timestamps will be in Coordinated Universal Time (UTC)',
          ),
        ),
      ]),
    ),
  }),
  v.description('Nielsen Naes Ii Nw'),
)

export type NielsenNaesIiNw = v.InferOutput<typeof NielsenNaesIiNwSchema>

export const NielsenWatermarksSettingsSchema = v.pipe(
  v.partial(
    v.object({
      NielsenCbetSettings: v.intersect([
        NielsenCBETSchema,
        v.pipe(
          v.any(),
          v.description(
            'Complete these fields only if you want to insert watermarks of type Nielsen CBET',
          ),
        ),
      ]),
      NielsenDistributionType: v.intersect([
        NielsenWatermarksDistributionTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose the distribution types that you want to assign to the watermarks:\n- PROGRAM_CONTENT\n- FINAL_DISTRIBUTOR',
          ),
        ),
      ]),
      NielsenNaesIiNwSettings: v.intersect([
        NielsenNaesIiNwSchema,
        v.pipe(
          v.any(),
          v.description(
            'Complete these fields only if you want to insert watermarks of type Nielsen NAES II (N2) and Nielsen NAES VI (NW).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Nielsen Watermarks Settings'),
)

export type NielsenWatermarksSettings = v.InferOutput<typeof NielsenWatermarksSettingsSchema>

export const AudioWatermarkSettingsSchema = v.pipe(
  v.partial(
    v.object({
      NielsenWatermarksSettings: v.intersect([
        NielsenWatermarksSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Settings to configure Nielsen Watermarks in the audio encode'),
        ),
      ]),
    }),
  ),
  v.description('Audio Watermark Settings'),
)

export type AudioWatermarkSettings = v.InferOutput<typeof AudioWatermarkSettingsSchema>

export const DoubleSchema = v.pipe(
  v.number(),
  v.description('Placeholder documentation for __double'),
)

export type Double = v.InferOutput<typeof DoubleSchema>

export const AacCodingModeSchema = v.pipe(
  v.picklist([
    'AD_RECEIVER_MIX',
    'CODING_MODE_1_0',
    'CODING_MODE_1_1',
    'CODING_MODE_2_0',
    'CODING_MODE_5_1',
  ]),
  v.description('Aac Coding Mode'),
)

export type AacCodingMode = v.InferOutput<typeof AacCodingModeSchema>

export const AacInputTypeSchema = v.pipe(
  v.picklist(['BROADCASTER_MIXED_AD', 'NORMAL']),
  v.description('Aac Input Type'),
)

export type AacInputType = v.InferOutput<typeof AacInputTypeSchema>

export const AacProfileSchema = v.pipe(
  v.picklist(['HEV1', 'HEV2', 'LC']),
  v.description('Aac Profile'),
)

export type AacProfile = v.InferOutput<typeof AacProfileSchema>

export const AacRateControlModeSchema = v.pipe(
  v.picklist(['CBR', 'VBR']),
  v.description('Aac Rate Control Mode'),
)

export type AacRateControlMode = v.InferOutput<typeof AacRateControlModeSchema>

export const AacRawFormatSchema = v.pipe(
  v.picklist(['LATM_LOAS', 'NONE']),
  v.description('Aac Raw Format'),
)

export type AacRawFormat = v.InferOutput<typeof AacRawFormatSchema>

export const AacSpecSchema = v.pipe(v.picklist(['MPEG2', 'MPEG4']), v.description('Aac Spec'))

export type AacSpec = v.InferOutput<typeof AacSpecSchema>

export const AacVbrQualitySchema = v.pipe(
  v.picklist(['HIGH', 'LOW', 'MEDIUM_HIGH', 'MEDIUM_LOW']),
  v.description('Aac Vbr Quality'),
)

export type AacVbrQuality = v.InferOutput<typeof AacVbrQualitySchema>

export const AacSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Bitrate: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Average bitrate in bits/second. Valid values depend on rate control mode and profile.',
          ),
        ),
      ]),
      CodingMode: v.intersect([
        AacCodingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Mono, Stereo, or 5.1 channel layout. Valid values depend on rate control mode and profile. The adReceiverMix setting receives a stereo description plus control track and emits a mono AAC encode of the description track, with control data emitted in the PES header as per ETSI TS 101 154 Annex E.',
          ),
        ),
      ]),
      InputType: v.intersect([
        AacInputTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to "broadcasterMixedAd" when input contains pre-mixed main audio + AD (narration) as a stereo pair.  The Audio Type field (audioType) will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. The values in audioTypeControl and audioType (in AudioDescription) are ignored when set to broadcasterMixedAd.\n\nLeave set to "normal" when input does not contain pre-mixed audio + AD.',
          ),
        ),
      ]),
      Profile: v.intersect([AacProfileSchema, v.pipe(v.any(), v.description('AAC Profile.'))]),
      RateControlMode: v.intersect([
        AacRateControlModeSchema,
        v.pipe(v.any(), v.description('Rate Control Mode.')),
      ]),
      RawFormat: v.intersect([
        AacRawFormatSchema,
        v.pipe(v.any(), v.description('Sets LATM / LOAS AAC output for raw containers.')),
      ]),
      SampleRate: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('Sample rate in Hz. Valid values depend on rate control mode and profile.'),
        ),
      ]),
      Spec: v.intersect([
        AacSpecSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use MPEG-2 AAC audio instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
          ),
        ),
      ]),
      VbrQuality: v.intersect([
        AacVbrQualitySchema,
        v.pipe(v.any(), v.description('VBR Quality Level - Only used if rateControlMode is VBR.')),
      ]),
    }),
  ),
  v.description('Aac Settings'),
)

export type AacSettings = v.InferOutput<typeof AacSettingsSchema>

export const Ac3BitstreamModeSchema = v.pipe(
  v.picklist([
    'COMMENTARY',
    'COMPLETE_MAIN',
    'DIALOGUE',
    'EMERGENCY',
    'HEARING_IMPAIRED',
    'MUSIC_AND_EFFECTS',
    'VISUALLY_IMPAIRED',
    'VOICE_OVER',
  ]),
  v.description('Ac3 Bitstream Mode'),
)

export type Ac3BitstreamMode = v.InferOutput<typeof Ac3BitstreamModeSchema>

export const Ac3CodingModeSchema = v.pipe(
  v.picklist(['CODING_MODE_1_0', 'CODING_MODE_1_1', 'CODING_MODE_2_0', 'CODING_MODE_3_2_LFE']),
  v.description('Ac3 Coding Mode'),
)

export type Ac3CodingMode = v.InferOutput<typeof Ac3CodingModeSchema>

export const IntegerMin1Max31Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(31)),
  v.description('Placeholder documentation for __integerMin1Max31'),
)

export type IntegerMin1Max31 = v.InferOutput<typeof IntegerMin1Max31Schema>

export const Ac3DrcProfileSchema = v.pipe(
  v.picklist(['FILM_STANDARD', 'NONE']),
  v.description('Ac3 Drc Profile'),
)

export type Ac3DrcProfile = v.InferOutput<typeof Ac3DrcProfileSchema>

export const Ac3LfeFilterSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Ac3 Lfe Filter'),
)

export type Ac3LfeFilter = v.InferOutput<typeof Ac3LfeFilterSchema>

export const Ac3MetadataControlSchema = v.pipe(
  v.picklist(['FOLLOW_INPUT', 'USE_CONFIGURED']),
  v.description('Ac3 Metadata Control'),
)

export type Ac3MetadataControl = v.InferOutput<typeof Ac3MetadataControlSchema>

export const Ac3SettingsSchema = v.pipe(
  v.partial(
    v.object({
      Bitrate: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Average bitrate in bits/second. Valid bitrates depend on the coding mode.',
          ),
        ),
      ]),
      BitstreamMode: v.intersect([
        Ac3BitstreamModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the bitstream mode (bsmod) for the emitted AC-3 stream. See ATSC A/52-2012 for background on these values.',
          ),
        ),
      ]),
      CodingMode: v.intersect([
        Ac3CodingModeSchema,
        v.pipe(v.any(), v.description('Dolby Digital coding mode. Determines number of channels.')),
      ]),
      Dialnorm: v.intersect([
        IntegerMin1Max31Schema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the dialnorm for the output. If excluded and input audio is Dolby Digital, dialnorm will be passed through.',
          ),
        ),
      ]),
      DrcProfile: v.intersect([
        Ac3DrcProfileSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to filmStandard, adds dynamic range compression signaling to the output bitstream as defined in the Dolby Digital specification.',
          ),
        ),
      ]),
      LfeFilter: v.intersect([
        Ac3LfeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid in codingMode32Lfe mode.',
          ),
        ),
      ]),
      MetadataControl: v.intersect([
        Ac3MetadataControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to "followInput", encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Ac3 Settings'),
)

export type Ac3Settings = v.InferOutput<typeof Ac3SettingsSchema>

export const Eac3AtmosCodingModeSchema = v.pipe(
  v.picklist(['CODING_MODE_5_1_4', 'CODING_MODE_7_1_4', 'CODING_MODE_9_1_6']),
  v.description('Eac3 Atmos Coding Mode'),
)

export type Eac3AtmosCodingMode = v.InferOutput<typeof Eac3AtmosCodingModeSchema>

export const Eac3AtmosDrcLineSchema = v.pipe(
  v.picklist(['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH']),
  v.description('Eac3 Atmos Drc Line'),
)

export type Eac3AtmosDrcLine = v.InferOutput<typeof Eac3AtmosDrcLineSchema>

export const Eac3AtmosDrcRfSchema = v.pipe(
  v.picklist(['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH']),
  v.description('Eac3 Atmos Drc Rf'),
)

export type Eac3AtmosDrcRf = v.InferOutput<typeof Eac3AtmosDrcRfSchema>

export const Eac3AtmosSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Bitrate: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Average bitrate in bits/second. Valid bitrates depend on the coding mode.\n//  * @affectsRightSizing true',
          ),
        ),
      ]),
      CodingMode: v.intersect([
        Eac3AtmosCodingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Dolby Digital Plus with Dolby Atmos coding mode. Determines number of channels.',
          ),
        ),
      ]),
      Dialnorm: v.intersect([
        IntegerMin1Max31Schema,
        v.pipe(v.any(), v.description('Sets the dialnorm for the output. Default 23.')),
      ]),
      DrcLine: v.intersect([
        Eac3AtmosDrcLineSchema,
        v.pipe(v.any(), v.description('Sets the Dolby dynamic range compression profile.')),
      ]),
      DrcRf: v.intersect([
        Eac3AtmosDrcRfSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal peaks do not exceed specified levels.',
          ),
        ),
      ]),
      HeightTrim: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Height dimensional trim. Sets the maximum amount to attenuate the height channels when the downstream player isn??t configured to handle Dolby Digital Plus with Dolby Atmos and must remix the channels.',
          ),
        ),
      ]),
      SurroundTrim: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "Surround dimensional trim. Sets the maximum amount to attenuate the surround channels when the downstream player isn't configured to handle Dolby Digital Plus with Dolby Atmos and must remix the channels.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Eac3 Atmos Settings'),
)

export type Eac3AtmosSettings = v.InferOutput<typeof Eac3AtmosSettingsSchema>

export const Eac3AttenuationControlSchema = v.pipe(
  v.picklist(['ATTENUATE_3_DB', 'NONE']),
  v.description('Eac3 Attenuation Control'),
)

export type Eac3AttenuationControl = v.InferOutput<typeof Eac3AttenuationControlSchema>

export const Eac3BitstreamModeSchema = v.pipe(
  v.picklist(['COMMENTARY', 'COMPLETE_MAIN', 'EMERGENCY', 'HEARING_IMPAIRED', 'VISUALLY_IMPAIRED']),
  v.description('Eac3 Bitstream Mode'),
)

export type Eac3BitstreamMode = v.InferOutput<typeof Eac3BitstreamModeSchema>

export const Eac3CodingModeSchema = v.pipe(
  v.picklist(['CODING_MODE_1_0', 'CODING_MODE_2_0', 'CODING_MODE_3_2']),
  v.description('Eac3 Coding Mode'),
)

export type Eac3CodingMode = v.InferOutput<typeof Eac3CodingModeSchema>

export const Eac3DcFilterSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Eac3 Dc Filter'),
)

export type Eac3DcFilter = v.InferOutput<typeof Eac3DcFilterSchema>

export const Eac3DrcLineSchema = v.pipe(
  v.picklist(['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH']),
  v.description('Eac3 Drc Line'),
)

export type Eac3DrcLine = v.InferOutput<typeof Eac3DrcLineSchema>

export const Eac3DrcRfSchema = v.pipe(
  v.picklist(['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH']),
  v.description('Eac3 Drc Rf'),
)

export type Eac3DrcRf = v.InferOutput<typeof Eac3DrcRfSchema>

export const Eac3LfeControlSchema = v.pipe(
  v.picklist(['LFE', 'NO_LFE']),
  v.description('Eac3 Lfe Control'),
)

export type Eac3LfeControl = v.InferOutput<typeof Eac3LfeControlSchema>

export const Eac3LfeFilterSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Eac3 Lfe Filter'),
)

export type Eac3LfeFilter = v.InferOutput<typeof Eac3LfeFilterSchema>

export const Eac3MetadataControlSchema = v.pipe(
  v.picklist(['FOLLOW_INPUT', 'USE_CONFIGURED']),
  v.description('Eac3 Metadata Control'),
)

export type Eac3MetadataControl = v.InferOutput<typeof Eac3MetadataControlSchema>

export const Eac3PassthroughControlSchema = v.pipe(
  v.picklist(['NO_PASSTHROUGH', 'WHEN_POSSIBLE']),
  v.description('Eac3 Passthrough Control'),
)

export type Eac3PassthroughControl = v.InferOutput<typeof Eac3PassthroughControlSchema>

export const Eac3PhaseControlSchema = v.pipe(
  v.picklist(['NO_SHIFT', 'SHIFT_90_DEGREES']),
  v.description('Eac3 Phase Control'),
)

export type Eac3PhaseControl = v.InferOutput<typeof Eac3PhaseControlSchema>

export const Eac3StereoDownmixSchema = v.pipe(
  v.picklist(['DPL2', 'LO_RO', 'LT_RT', 'NOT_INDICATED']),
  v.description('Eac3 Stereo Downmix'),
)

export type Eac3StereoDownmix = v.InferOutput<typeof Eac3StereoDownmixSchema>

export const Eac3SurroundExModeSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED', 'NOT_INDICATED']),
  v.description('Eac3 Surround Ex Mode'),
)

export type Eac3SurroundExMode = v.InferOutput<typeof Eac3SurroundExModeSchema>

export const Eac3SurroundModeSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED', 'NOT_INDICATED']),
  v.description('Eac3 Surround Mode'),
)

export type Eac3SurroundMode = v.InferOutput<typeof Eac3SurroundModeSchema>

export const Eac3SettingsSchema = v.pipe(
  v.partial(
    v.object({
      AttenuationControl: v.intersect([
        Eac3AttenuationControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to attenuate3Db, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
          ),
        ),
      ]),
      Bitrate: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Average bitrate in bits/second. Valid bitrates depend on the coding mode.',
          ),
        ),
      ]),
      BitstreamMode: v.intersect([
        Eac3BitstreamModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the bitstream mode (bsmod) for the emitted E-AC-3 stream. See ATSC A/52-2012 (Annex E) for background on these values.',
          ),
        ),
      ]),
      CodingMode: v.intersect([
        Eac3CodingModeSchema,
        v.pipe(
          v.any(),
          v.description('Dolby Digital Plus coding mode. Determines number of channels.'),
        ),
      ]),
      DcFilter: v.intersect([
        Eac3DcFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to enabled, activates a DC highpass filter for all input channels.',
          ),
        ),
      ]),
      Dialnorm: v.intersect([
        IntegerMin1Max31Schema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the dialnorm for the output. If blank and input audio is Dolby Digital Plus, dialnorm will be passed through.',
          ),
        ),
      ]),
      DrcLine: v.intersect([
        Eac3DrcLineSchema,
        v.pipe(v.any(), v.description('Sets the Dolby dynamic range compression profile.')),
      ]),
      DrcRf: v.intersect([
        Eac3DrcRfSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal peaks do not exceed specified levels.',
          ),
        ),
      ]),
      LfeControl: v.intersect([
        Eac3LfeControlSchema,
        v.pipe(
          v.any(),
          v.description('When encoding 3/2 audio, setting to lfe enables the LFE channel'),
        ),
      ]),
      LfeFilter: v.intersect([
        Eac3LfeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with codingMode32 coding mode.',
          ),
        ),
      ]),
      LoRoCenterMixLevel: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('Left only/Right only center mix level. Only used for 3/2 coding mode.'),
        ),
      ]),
      LoRoSurroundMixLevel: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('Left only/Right only surround mix level. Only used for 3/2 coding mode.'),
        ),
      ]),
      LtRtCenterMixLevel: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('Left total/Right total center mix level. Only used for 3/2 coding mode.'),
        ),
      ]),
      LtRtSurroundMixLevel: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Left total/Right total surround mix level. Only used for 3/2 coding mode.',
          ),
        ),
      ]),
      MetadataControl: v.intersect([
        Eac3MetadataControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to followInput, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
          ),
        ),
      ]),
      PassthroughControl: v.intersect([
        Eac3PassthroughControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to whenPossible, input DD+ audio will be passed through if it is present on the input. This detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
          ),
        ),
      ]),
      PhaseControl: v.intersect([
        Eac3PhaseControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to shift90Degrees, applies a 90-degree phase shift to the surround channels. Only used for 3/2 coding mode.',
          ),
        ),
      ]),
      StereoDownmix: v.intersect([
        Eac3StereoDownmixSchema,
        v.pipe(v.any(), v.description('Stereo downmix preference. Only used for 3/2 coding mode.')),
      ]),
      SurroundExMode: v.intersect([
        Eac3SurroundExModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
          ),
        ),
      ]),
      SurroundMode: v.intersect([
        Eac3SurroundModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Eac3 Settings'),
)

export type Eac3Settings = v.InferOutput<typeof Eac3SettingsSchema>

export const Mp2CodingModeSchema = v.pipe(
  v.picklist(['CODING_MODE_1_0', 'CODING_MODE_2_0']),
  v.description('Mp2 Coding Mode'),
)

export type Mp2CodingMode = v.InferOutput<typeof Mp2CodingModeSchema>

export const Mp2SettingsSchema = v.pipe(
  v.partial(
    v.object({
      Bitrate: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('Average bitrate in bits/second.')),
      ]),
      CodingMode: v.intersect([
        Mp2CodingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The MPEG2 Audio coding mode.  Valid values are codingMode10 (for mono) or codingMode20 (for stereo).',
          ),
        ),
      ]),
      SampleRate: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('Sample rate in Hz.'))]),
    }),
  ),
  v.description('Mp2 Settings'),
)

export type Mp2Settings = v.InferOutput<typeof Mp2SettingsSchema>

export const PassThroughSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Pass Through Settings'),
)

export type PassThroughSettings = v.InferOutput<typeof PassThroughSettingsSchema>

export const WavCodingModeSchema = v.pipe(
  v.picklist(['CODING_MODE_1_0', 'CODING_MODE_2_0', 'CODING_MODE_4_0', 'CODING_MODE_8_0']),
  v.description('Wav Coding Mode'),
)

export type WavCodingMode = v.InferOutput<typeof WavCodingModeSchema>

export const WavSettingsSchema = v.pipe(
  v.partial(
    v.object({
      BitDepth: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('Bits per sample.'))]),
      CodingMode: v.intersect([
        WavCodingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The audio coding mode for the WAV audio. The mode determines the number of channels in the audio.',
          ),
        ),
      ]),
      SampleRate: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('Sample rate in Hz.'))]),
    }),
  ),
  v.description('Wav Settings'),
)

export type WavSettings = v.InferOutput<typeof WavSettingsSchema>

export const AudioCodecSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AacSettings: v.intersect([AacSettingsSchema, v.any()]),
      Ac3Settings: v.intersect([Ac3SettingsSchema, v.any()]),
      Eac3AtmosSettings: v.intersect([Eac3AtmosSettingsSchema, v.any()]),
      Eac3Settings: v.intersect([Eac3SettingsSchema, v.any()]),
      Mp2Settings: v.intersect([Mp2SettingsSchema, v.any()]),
      PassThroughSettings: v.intersect([PassThroughSettingsSchema, v.any()]),
      WavSettings: v.intersect([WavSettingsSchema, v.any()]),
    }),
  ),
  v.description('Audio Codec Settings'),
)

export type AudioCodecSettings = v.InferOutput<typeof AudioCodecSettingsSchema>

export const StringMin1Max35Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description('Placeholder documentation for __stringMin1Max35'),
)

export type StringMin1Max35 = v.InferOutput<typeof StringMin1Max35Schema>

export const AudioDescriptionLanguageCodeControlSchema = v.pipe(
  v.picklist(['FOLLOW_INPUT', 'USE_CONFIGURED']),
  v.description('Audio Description Language Code Control'),
)

export type AudioDescriptionLanguageCodeControl = v.InferOutput<
  typeof AudioDescriptionLanguageCodeControlSchema
>

export const StringMax255Schema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.description('Placeholder documentation for __stringMax255'),
)

export type StringMax255 = v.InferOutput<typeof StringMax255Schema>

export const IntegerMinNegative60Max6Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-60), v.maxValue(6)),
  v.description('Placeholder documentation for __integerMinNegative60Max6'),
)

export type IntegerMinNegative60Max6 = v.InferOutput<typeof IntegerMinNegative60Max6Schema>

export const IntegerMin0Max15Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.description('Placeholder documentation for __integerMin0Max15'),
)

export type IntegerMin0Max15 = v.InferOutput<typeof IntegerMin0Max15Schema>

export const InputChannelLevelSchema = v.pipe(
  v.object({
    Gain: v.intersect([
      IntegerMinNegative60Max6Schema,
      v.pipe(
        v.any(),
        v.description(
          'Remixing value. Units are in dB and acceptable values are within the range from -60 (mute) and 6 dB.',
        ),
      ),
    ]),
    InputChannel: v.intersect([
      IntegerMin0Max15Schema,
      v.pipe(v.any(), v.description('The index of the input channel used as a source.')),
    ]),
  }),
  v.description('Input Channel Level'),
)

export type InputChannelLevel = v.InferOutput<typeof InputChannelLevelSchema>

export const ListOfInputChannelLevelSchema = v.pipe(
  v.array(InputChannelLevelSchema),
  v.description('Placeholder documentation for __listOfInputChannelLevel'),
)

export type ListOfInputChannelLevel = v.InferOutput<typeof ListOfInputChannelLevelSchema>

export const AudioChannelMappingSchema = v.pipe(
  v.object({
    InputChannelLevels: v.intersect([
      ListOfInputChannelLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indices and gain values for each input channel that should be remixed into this output channel.',
        ),
      ),
    ]),
    OutputChannel: v.intersect([
      IntegerMin0Max7Schema,
      v.pipe(v.any(), v.description('The index of the output channel being produced.')),
    ]),
  }),
  v.description('Audio Channel Mapping'),
)

export type AudioChannelMapping = v.InferOutput<typeof AudioChannelMappingSchema>

export const ListOfAudioChannelMappingSchema = v.pipe(
  v.array(AudioChannelMappingSchema),
  v.description('Placeholder documentation for __listOfAudioChannelMapping'),
)

export type ListOfAudioChannelMapping = v.InferOutput<typeof ListOfAudioChannelMappingSchema>

export const IntegerMin1Max16Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
  v.description('Placeholder documentation for __integerMin1Max16'),
)

export type IntegerMin1Max16 = v.InferOutput<typeof IntegerMin1Max16Schema>

export const IntegerMin1Max8Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(8)),
  v.description('Placeholder documentation for __integerMin1Max8'),
)

export type IntegerMin1Max8 = v.InferOutput<typeof IntegerMin1Max8Schema>

export const RemixSettingsSchema = v.pipe(
  v.object({
    ChannelMappings: v.intersect([
      ListOfAudioChannelMappingSchema,
      v.pipe(
        v.any(),
        v.description(
          'Mapping of input channels to output channels, with appropriate gain adjustments.',
        ),
      ),
    ]),
    ChannelsIn: v.optional(
      v.intersect([
        IntegerMin1Max16Schema,
        v.pipe(v.any(), v.description('Number of input channels to be used.')),
      ]),
    ),
    ChannelsOut: v.optional(
      v.intersect([
        IntegerMin1Max8Schema,
        v.pipe(
          v.any(),
          v.description('Number of output channels to be produced.\nValid values: 1, 2, 4, 6, 8'),
        ),
      ]),
    ),
  }),
  v.description('Remix Settings'),
)

export type RemixSettings = v.InferOutput<typeof RemixSettingsSchema>

export const AudioDescriptionSchema = v.pipe(
  v.object({
    AudioNormalizationSettings: v.optional(
      v.intersect([
        AudioNormalizationSettingsSchema,
        v.pipe(v.any(), v.description('Advanced audio normalization settings.')),
      ]),
    ),
    AudioSelectorName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the AudioSelector used as the source for this AudioDescription.',
        ),
      ),
    ]),
    AudioType: v.optional(
      v.intersect([
        AudioTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only if audioTypeControl is useConfigured. The values for audioType are defined in ISO-IEC 13818-1.',
          ),
        ),
      ]),
    ),
    AudioTypeControl: v.optional(
      v.intersect([
        AudioDescriptionAudioTypeControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines how audio type is determined.\n  followInput: If the input contains an ISO 639 audioType, then that value is passed through to the output. If the input contains no ISO 639 audioType, the value in Audio Type is included in the output.\n  useConfigured: The value in Audio Type is included in the output.\nNote that this field and audioType are both ignored if inputType is broadcasterMixedAd.',
          ),
        ),
      ]),
    ),
    AudioWatermarkingSettings: v.optional(
      v.intersect([
        AudioWatermarkSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings to configure one or more solutions that insert audio watermarks in the audio encode',
          ),
        ),
      ]),
    ),
    CodecSettings: v.optional(
      v.intersect([
        AudioCodecSettingsSchema,
        v.pipe(v.any(), v.description('Audio codec settings.')),
      ]),
    ),
    LanguageCode: v.optional(
      v.intersect([
        StringMin1Max35Schema,
        v.pipe(
          v.any(),
          v.description(
            'RFC 5646 language code representing the language of the audio output track. Only used if languageControlMode is useConfigured, or there is no ISO 639 language code specified in the input.',
          ),
        ),
      ]),
    ),
    LanguageCodeControl: v.optional(
      v.intersect([
        AudioDescriptionLanguageCodeControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choosing followInput will cause the ISO 639 language code of the output to follow the ISO 639 language code of the input. The languageCode will be used when useConfigured is set, or when followInput is selected but there is no ISO 639 language code specified by the input.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringMax255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name of this AudioDescription. Outputs will use this name to uniquely identify this AudioDescription.  Description names should be unique within this Live Event.',
        ),
      ),
    ]),
    RemixSettings: v.optional(
      v.intersect([
        RemixSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings that control how input audio channels are remixed into the output audio channels.',
          ),
        ),
      ]),
    ),
    StreamName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used for MS Smooth and Apple HLS outputs. Indicates the name displayed by the player (eg. English, or Director Commentary).',
          ),
        ),
      ]),
    ),
  }),
  v.description('Audio Description'),
)

export type AudioDescription = v.InferOutput<typeof AudioDescriptionSchema>

export const ListOfAudioDescriptionSchema = v.pipe(
  v.array(AudioDescriptionSchema),
  v.description('Placeholder documentation for __listOfAudioDescription'),
)

export type ListOfAudioDescription = v.InferOutput<typeof ListOfAudioDescriptionSchema>

export const AvailBlankingStateSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Avail Blanking State'),
)

export type AvailBlankingState = v.InferOutput<typeof AvailBlankingStateSchema>

export const AvailBlankingSchema = v.pipe(
  v.partial(
    v.object({
      AvailBlankingImage: v.intersect([
        InputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.',
          ),
        ),
      ]),
      State: v.intersect([
        AvailBlankingStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to enabled, causes video, audio and captions to be blanked when insertion metadata is added.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Avail Blanking'),
)

export type AvailBlanking = v.InferOutput<typeof AvailBlankingSchema>

export const StringMax256Schema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.description('Placeholder documentation for __stringMax256'),
)

export type StringMax256 = v.InferOutput<typeof StringMax256Schema>

export const IntegerMinNegative1000Max1000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-1000), v.maxValue(1000)),
  v.description('Placeholder documentation for __integerMinNegative1000Max1000'),
)

export type IntegerMinNegative1000Max1000 = v.InferOutput<
  typeof IntegerMinNegative1000Max1000Schema
>

export const EsamSchema = v.pipe(
  v.object({
    AcquisitionPointId: v.intersect([
      StringMax256Schema,
      v.pipe(
        v.any(),
        v.description(
          'Sent as acquisitionPointIdentity to identify the MediaLive channel to the POIS.',
        ),
      ),
    ]),
    AdAvailOffset: v.optional(
      v.intersect([
        IntegerMinNegative1000Max1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
          ),
        ),
      ]),
    ),
    PasswordParam: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Documentation update needed'))]),
    ),
    PoisEndpoint: v.intersect([
      StringMax2048Schema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the signal conditioner endpoint on the Placement Opportunity Information System (POIS). MediaLive sends SignalProcessingEvents here when SCTE-35 messages are read.',
        ),
      ),
    ]),
    Username: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Documentation update needed'))]),
    ),
    ZoneIdentity: v.optional(
      v.intersect([
        StringMax256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Optional data sent as zoneIdentity to identify the MediaLive channel to the POIS.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Esam'),
)

export type Esam = v.InferOutput<typeof EsamSchema>

export const Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema = v.pipe(
  v.picklist(['FOLLOW', 'IGNORE']),
  v.description('Scte35 Splice Insert No Regional Blackout Behavior'),
)

export type Scte35SpliceInsertNoRegionalBlackoutBehavior = v.InferOutput<
  typeof Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema
>

export const Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema = v.pipe(
  v.picklist(['FOLLOW', 'IGNORE']),
  v.description('Scte35 Splice Insert Web Delivery Allowed Behavior'),
)

export type Scte35SpliceInsertWebDeliveryAllowedBehavior = v.InferOutput<
  typeof Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema
>

export const Scte35SpliceInsertSchema = v.pipe(
  v.partial(
    v.object({
      AdAvailOffset: v.intersect([
        IntegerMinNegative1000Max1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
          ),
        ),
      ]),
      NoRegionalBlackoutFlag: v.intersect([
        Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
          ),
        ),
      ]),
      WebDeliveryAllowedFlag: v.intersect([
        Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Typical configuration that applies breaks on splice inserts in addition to time signal placement opportunities, breaks, and advertisements.',
  ),
)

export type Scte35SpliceInsert = v.InferOutput<typeof Scte35SpliceInsertSchema>

export const Scte35AposNoRegionalBlackoutBehaviorSchema = v.pipe(
  v.picklist(['FOLLOW', 'IGNORE']),
  v.description('Scte35 Apos No Regional Blackout Behavior'),
)

export type Scte35AposNoRegionalBlackoutBehavior = v.InferOutput<
  typeof Scte35AposNoRegionalBlackoutBehaviorSchema
>

export const Scte35AposWebDeliveryAllowedBehaviorSchema = v.pipe(
  v.picklist(['FOLLOW', 'IGNORE']),
  v.description('Scte35 Apos Web Delivery Allowed Behavior'),
)

export type Scte35AposWebDeliveryAllowedBehavior = v.InferOutput<
  typeof Scte35AposWebDeliveryAllowedBehaviorSchema
>

export const Scte35TimeSignalAposSchema = v.pipe(
  v.partial(
    v.object({
      AdAvailOffset: v.intersect([
        IntegerMinNegative1000Max1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
          ),
        ),
      ]),
      NoRegionalBlackoutFlag: v.intersect([
        Scte35AposNoRegionalBlackoutBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
          ),
        ),
      ]),
      WebDeliveryAllowedFlag: v.intersect([
        Scte35AposWebDeliveryAllowedBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Atypical configuration that applies segment breaks only on SCTE-35 time signal placement opportunities and breaks.',
  ),
)

export type Scte35TimeSignalApos = v.InferOutput<typeof Scte35TimeSignalAposSchema>

export const AvailSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Esam: v.intersect([EsamSchema, v.any()]),
      Scte35SpliceInsert: v.intersect([Scte35SpliceInsertSchema, v.any()]),
      Scte35TimeSignalApos: v.intersect([Scte35TimeSignalAposSchema, v.any()]),
    }),
  ),
  v.description('Avail Settings'),
)

export type AvailSettings = v.InferOutput<typeof AvailSettingsSchema>

export const AvailConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AvailSettings: v.intersect([
        AvailSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Controls how SCTE-35 messages create cues. Splice Insert mode treats all segmentation signals traditionally. With Time Signal APOS mode only Time Signal Placement Opportunity and Break messages create segment breaks. With ESAM mode, signals are forwarded to an ESAM server for possible update.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Avail Configuration'),
)

export type AvailConfiguration = v.InferOutput<typeof AvailConfigurationSchema>

export const BlackoutSlateNetworkEndBlackoutSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Blackout Slate Network End Blackout'),
)

export type BlackoutSlateNetworkEndBlackout = v.InferOutput<
  typeof BlackoutSlateNetworkEndBlackoutSchema
>

export const StringMin34Max34Schema = v.pipe(
  v.pipe(v.string(), v.codePoints(34)),
  v.description('Placeholder documentation for __stringMin34Max34'),
)

export type StringMin34Max34 = v.InferOutput<typeof StringMin34Max34Schema>

export const BlackoutSlateStateSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Blackout Slate State'),
)

export type BlackoutSlateState = v.InferOutput<typeof BlackoutSlateStateSchema>

export const BlackoutSlateSchema = v.pipe(
  v.partial(
    v.object({
      BlackoutSlateImage: v.intersect([
        InputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Blackout slate image to be used. Leave empty for solid black. Only bmp and png images are supported.',
          ),
        ),
      ]),
      NetworkEndBlackout: v.intersect([
        BlackoutSlateNetworkEndBlackoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'Setting to enabled causes the encoder to blackout the video, audio, and captions, and raise the "Network Blackout Image" slate when an SCTE104/35 Network End Segmentation Descriptor is encountered. The blackout will be lifted when the Network Start Segmentation Descriptor is encountered. The Network End and Network Start descriptors must contain a network ID that matches the value entered in "Network ID".',
          ),
        ),
      ]),
      NetworkEndBlackoutImage: v.intersect([
        InputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Path to local file to use as Network End Blackout image. Image will be scaled to fill the entire output raster.',
          ),
        ),
      ]),
      NetworkId: v.intersect([
        StringMin34Max34Schema,
        v.pipe(
          v.any(),
          v.description(
            'Provides Network ID that matches EIDR ID format (e.g., "10.XXXX/XXXX-XXXX-XXXX-XXXX-XXXX-C").',
          ),
        ),
      ]),
      State: v.intersect([
        BlackoutSlateStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to enabled, causes video, audio and captions to be blanked when indicated by program metadata.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Blackout Slate'),
)

export type BlackoutSlate = v.InferOutput<typeof BlackoutSlateSchema>

export const AccessibilityTypeSchema = v.pipe(
  v.picklist(['DOES_NOT_IMPLEMENT_ACCESSIBILITY_FEATURES', 'IMPLEMENTS_ACCESSIBILITY_FEATURES']),
  v.description('Accessibility Type'),
)

export type AccessibilityType = v.InferOutput<typeof AccessibilityTypeSchema>

export const AribDestinationSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Arib Destination Settings'),
)

export type AribDestinationSettings = v.InferOutput<typeof AribDestinationSettingsSchema>

export const BurnInAlignmentSchema = v.pipe(
  v.picklist(['CENTERED', 'LEFT', 'SMART']),
  v.description('Burn In Alignment'),
)

export type BurnInAlignment = v.InferOutput<typeof BurnInAlignmentSchema>

export const BurnInBackgroundColorSchema = v.pipe(
  v.picklist(['BLACK', 'NONE', 'WHITE']),
  v.description('Burn In Background Color'),
)

export type BurnInBackgroundColor = v.InferOutput<typeof BurnInBackgroundColorSchema>

export const BurnInFontColorSchema = v.pipe(
  v.picklist(['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW']),
  v.description('Burn In Font Color'),
)

export type BurnInFontColor = v.InferOutput<typeof BurnInFontColorSchema>

export const IntegerMin96Max600Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(96), v.maxValue(600)),
  v.description('Placeholder documentation for __integerMin96Max600'),
)

export type IntegerMin96Max600 = v.InferOutput<typeof IntegerMin96Max600Schema>

export const BurnInOutlineColorSchema = v.pipe(
  v.picklist(['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW']),
  v.description('Burn In Outline Color'),
)

export type BurnInOutlineColor = v.InferOutput<typeof BurnInOutlineColorSchema>

export const IntegerMin0Max10Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
  v.description('Placeholder documentation for __integerMin0Max10'),
)

export type IntegerMin0Max10 = v.InferOutput<typeof IntegerMin0Max10Schema>

export const BurnInShadowColorSchema = v.pipe(
  v.picklist(['BLACK', 'NONE', 'WHITE']),
  v.description('Burn In Shadow Color'),
)

export type BurnInShadowColor = v.InferOutput<typeof BurnInShadowColorSchema>

export const IntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Placeholder documentation for __integer'),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const BurnInTeletextGridControlSchema = v.pipe(
  v.picklist(['FIXED', 'SCALED']),
  v.description('Burn In Teletext Grid Control'),
)

export type BurnInTeletextGridControl = v.InferOutput<typeof BurnInTeletextGridControlSchema>

export const BurnInDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Alignment: v.intersect([
        BurnInAlignmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'If no explicit xPosition or yPosition is provided, setting alignment to centered will place the captions at the bottom center of the output. Similarly, setting a left alignment will align captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify pre-recorded subtitles.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      BackgroundColor: v.intersect([
        BurnInBackgroundColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the color of the rectangle behind the captions.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      BackgroundOpacity: v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving this parameter out is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      Font: v.intersect([
        InputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            "External font file used for caption burn-in. File extension must be 'ttf' or 'tte'.  Although the user can select output fonts for many different types of input captions,  embedded, STL and teletext sources use a strict grid system. Using external fonts with these caption sources could cause unexpected display of proportional fonts.  All burn-in and DVB-Sub font settings must match.",
          ),
        ),
      ]),
      FontColor: v.intersect([
        BurnInFontColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the color of the burned-in captions.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      FontOpacity: v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      FontResolution: v.intersect([
        IntegerMin96Max600Schema,
        v.pipe(
          v.any(),
          v.description(
            'Font resolution in DPI (dots per inch); default is 96 dpi.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      FontSize: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "When set to 'auto' fontSize will scale depending on the size of the output.  Giving a positive integer will specify the exact font size in points.  All burn-in and DVB-Sub font settings must match.",
          ),
        ),
      ]),
      OutlineColor: v.intersect([
        BurnInOutlineColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies font outline color. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      OutlineSize: v.intersect([
        IntegerMin0Max10Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies font outline size in pixels. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      ShadowColor: v.intersect([
        BurnInShadowColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the color of the shadow cast by the captions.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      ShadowOpacity: v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter out is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      ShadowXOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      ShadowYOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      TeletextGridControl: v.intersect([
        BurnInTeletextGridControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only applicable for Teletext inputs and DVB-Sub/Burn-in outputs.',
          ),
        ),
      ]),
      XPosition: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the horizontal position of the caption relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit xPosition is provided, the horizontal caption position will be determined by the alignment parameter.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      YPosition: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the vertical position of the caption relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit yPosition is provided, the caption will be positioned towards the bottom of the output.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Burn In Destination Settings'),
)

export type BurnInDestinationSettings = v.InferOutput<typeof BurnInDestinationSettingsSchema>

export const DvbSubDestinationAlignmentSchema = v.pipe(
  v.picklist(['CENTERED', 'LEFT', 'SMART']),
  v.description('Dvb Sub Destination Alignment'),
)

export type DvbSubDestinationAlignment = v.InferOutput<typeof DvbSubDestinationAlignmentSchema>

export const DvbSubDestinationBackgroundColorSchema = v.pipe(
  v.picklist(['BLACK', 'NONE', 'WHITE']),
  v.description('Dvb Sub Destination Background Color'),
)

export type DvbSubDestinationBackgroundColor = v.InferOutput<
  typeof DvbSubDestinationBackgroundColorSchema
>

export const DvbSubDestinationFontColorSchema = v.pipe(
  v.picklist(['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW']),
  v.description('Dvb Sub Destination Font Color'),
)

export type DvbSubDestinationFontColor = v.InferOutput<typeof DvbSubDestinationFontColorSchema>

export const DvbSubDestinationOutlineColorSchema = v.pipe(
  v.picklist(['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW']),
  v.description('Dvb Sub Destination Outline Color'),
)

export type DvbSubDestinationOutlineColor = v.InferOutput<
  typeof DvbSubDestinationOutlineColorSchema
>

export const DvbSubDestinationShadowColorSchema = v.pipe(
  v.picklist(['BLACK', 'NONE', 'WHITE']),
  v.description('Dvb Sub Destination Shadow Color'),
)

export type DvbSubDestinationShadowColor = v.InferOutput<typeof DvbSubDestinationShadowColorSchema>

export const DvbSubDestinationTeletextGridControlSchema = v.pipe(
  v.picklist(['FIXED', 'SCALED']),
  v.description('Dvb Sub Destination Teletext Grid Control'),
)

export type DvbSubDestinationTeletextGridControl = v.InferOutput<
  typeof DvbSubDestinationTeletextGridControlSchema
>

export const DvbSubDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Alignment: v.intersect([
        DvbSubDestinationAlignmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'If no explicit xPosition or yPosition is provided, setting alignment to centered will place the captions at the bottom center of the output. Similarly, setting a left alignment will align captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify pre-recorded subtitles.  This option is not valid for source captions that are STL or 608/embedded.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      BackgroundColor: v.intersect([
        DvbSubDestinationBackgroundColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the color of the rectangle behind the captions.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      BackgroundOpacity: v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving this parameter blank is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      Font: v.intersect([
        InputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            "External font file used for caption burn-in. File extension must be 'ttf' or 'tte'.  Although the user can select output fonts for many different types of input captions, embedded, STL and teletext sources use a strict grid system. Using external fonts with these caption sources could cause unexpected display of proportional fonts.  All burn-in and DVB-Sub font settings must match.",
          ),
        ),
      ]),
      FontColor: v.intersect([
        DvbSubDestinationFontColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the color of the burned-in captions.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      FontOpacity: v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      FontResolution: v.intersect([
        IntegerMin96Max600Schema,
        v.pipe(
          v.any(),
          v.description(
            'Font resolution in DPI (dots per inch); default is 96 dpi.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      FontSize: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to auto fontSize will scale depending on the size of the output.  Giving a positive integer will specify the exact font size in points.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      OutlineColor: v.intersect([
        DvbSubDestinationOutlineColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies font outline color. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      OutlineSize: v.intersect([
        IntegerMin0Max10Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies font outline size in pixels. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      ShadowColor: v.intersect([
        DvbSubDestinationShadowColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the color of the shadow cast by the captions.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      ShadowOpacity: v.intersect([
        IntegerMin0Max255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter blank is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      ShadowXOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      ShadowYOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      TeletextGridControl: v.intersect([
        DvbSubDestinationTeletextGridControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only applicable for Teletext inputs and DVB-Sub/Burn-in outputs.',
          ),
        ),
      ]),
      XPosition: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the horizontal position of the caption relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit xPosition is provided, the horizontal caption position will be determined by the alignment parameter.  This option is not valid for source captions that are STL, 608/embedded or teletext. These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
      YPosition: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the vertical position of the caption relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit yPosition is provided, the caption will be positioned towards the bottom of the output.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Dvb Sub Destination Settings'),
)

export type DvbSubDestinationSettings = v.InferOutput<typeof DvbSubDestinationSettingsSchema>

export const StringMax1000Schema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.description('Placeholder documentation for __stringMax1000'),
)

export type StringMax1000 = v.InferOutput<typeof StringMax1000Schema>

export const EbuTtDFillLineGapControlSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Ebu Tt DFill Line Gap Control'),
)

export type EbuTtDFillLineGapControl = v.InferOutput<typeof EbuTtDFillLineGapControlSchema>

export const EbuTtDDestinationStyleControlSchema = v.pipe(
  v.picklist(['EXCLUDE', 'INCLUDE']),
  v.description('Ebu Tt DDestination Style Control'),
)

export type EbuTtDDestinationStyleControl = v.InferOutput<
  typeof EbuTtDDestinationStyleControlSchema
>

export const EbuTtDDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      CopyrightHolder: v.intersect([
        StringMax1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'Complete this field if you want to include the name of the copyright holder in the copyright tag in the captions metadata.',
          ),
        ),
      ]),
      FillLineGap: v.intersect([
        EbuTtDFillLineGapControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how to handle the gap between the lines (in multi-line captions).\n\n- enabled: Fill with the captions background color (as specified in the input captions).\n- disabled: Leave the gap unfilled.',
          ),
        ),
      ]),
      FontFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the font family to include in the font data attached to the EBU-TT captions. Valid only if styleControl is set to include. If you leave this field empty, the font family is set to "monospaced". (If styleControl is set to exclude, the font family is always set to "monospaced".)\n\nYou specify only the font family. All other style information (color, bold, position and so on) is copied from the input captions. The size is always set to 100% to allow the downstream player to choose the size.\n\n- Enter a list of font families, as a comma-separated list of font names, in order of preference. The name can be a font family (such as “Arial”), or a generic font family (such as “serif”), or “default” (to let the downstream player choose the font).\n- Leave blank to set the family to “monospace”.',
          ),
        ),
      ]),
      StyleControl: v.intersect([
        EbuTtDDestinationStyleControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the style information (font color, font position, and so on) to include in the font data that is attached to the EBU-TT captions.\n\n- include: Take the style information (font color, font position, and so on) from the source captions and include that information in the font data attached to the EBU-TT captions. This option is valid only if the source captions are Embedded or Teletext.\n- exclude: In the font data attached to the EBU-TT captions, set the font family to "monospaced". Do not include any other style information.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Ebu Tt DDestination Settings'),
)

export type EbuTtDDestinationSettings = v.InferOutput<typeof EbuTtDDestinationSettingsSchema>

export const EmbeddedDestinationSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Embedded Destination Settings'),
)

export type EmbeddedDestinationSettings = v.InferOutput<typeof EmbeddedDestinationSettingsSchema>

export const EmbeddedPlusScte20DestinationSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Embedded Plus Scte20 Destination Settings'),
)

export type EmbeddedPlusScte20DestinationSettings = v.InferOutput<
  typeof EmbeddedPlusScte20DestinationSettingsSchema
>

export const RtmpCaptionInfoDestinationSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Rtmp Caption Info Destination Settings'),
)

export type RtmpCaptionInfoDestinationSettings = v.InferOutput<
  typeof RtmpCaptionInfoDestinationSettingsSchema
>

export const Scte20PlusEmbeddedDestinationSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Scte20 Plus Embedded Destination Settings'),
)

export type Scte20PlusEmbeddedDestinationSettings = v.InferOutput<
  typeof Scte20PlusEmbeddedDestinationSettingsSchema
>

export const Scte27DestinationSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Scte27 Destination Settings'),
)

export type Scte27DestinationSettings = v.InferOutput<typeof Scte27DestinationSettingsSchema>

export const SmpteTtDestinationSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Smpte Tt Destination Settings'),
)

export type SmpteTtDestinationSettings = v.InferOutput<typeof SmpteTtDestinationSettingsSchema>

export const TeletextDestinationSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Teletext Destination Settings'),
)

export type TeletextDestinationSettings = v.InferOutput<typeof TeletextDestinationSettingsSchema>

export const TtmlDestinationStyleControlSchema = v.pipe(
  v.picklist(['PASSTHROUGH', 'USE_CONFIGURED']),
  v.description('Ttml Destination Style Control'),
)

export type TtmlDestinationStyleControl = v.InferOutput<typeof TtmlDestinationStyleControlSchema>

export const TtmlDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      StyleControl: v.intersect([
        TtmlDestinationStyleControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field is not currently supported and will not affect the output styling. Leave the default value.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Ttml Destination Settings'),
)

export type TtmlDestinationSettings = v.InferOutput<typeof TtmlDestinationSettingsSchema>

export const WebvttDestinationStyleControlSchema = v.pipe(
  v.picklist(['NO_STYLE_DATA', 'PASSTHROUGH']),
  v.description('Webvtt Destination Style Control'),
)

export type WebvttDestinationStyleControl = v.InferOutput<
  typeof WebvttDestinationStyleControlSchema
>

export const WebvttDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      StyleControl: v.intersect([
        WebvttDestinationStyleControlSchema,
        v.pipe(
          v.any(),
          v.description(
            "Controls whether the color and position of the source captions is passed through to the WebVTT output captions.  PASSTHROUGH - Valid only if the source captions are EMBEDDED or TELETEXT.  NO_STYLE_DATA - Don't pass through the style. The output captions will not contain any font styling information.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Webvtt Destination Settings'),
)

export type WebvttDestinationSettings = v.InferOutput<typeof WebvttDestinationSettingsSchema>

export const CaptionDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AribDestinationSettings: v.intersect([AribDestinationSettingsSchema, v.any()]),
      BurnInDestinationSettings: v.intersect([BurnInDestinationSettingsSchema, v.any()]),
      DvbSubDestinationSettings: v.intersect([DvbSubDestinationSettingsSchema, v.any()]),
      EbuTtDDestinationSettings: v.intersect([EbuTtDDestinationSettingsSchema, v.any()]),
      EmbeddedDestinationSettings: v.intersect([EmbeddedDestinationSettingsSchema, v.any()]),
      EmbeddedPlusScte20DestinationSettings: v.intersect([
        EmbeddedPlusScte20DestinationSettingsSchema,
        v.any(),
      ]),
      RtmpCaptionInfoDestinationSettings: v.intersect([
        RtmpCaptionInfoDestinationSettingsSchema,
        v.any(),
      ]),
      Scte20PlusEmbeddedDestinationSettings: v.intersect([
        Scte20PlusEmbeddedDestinationSettingsSchema,
        v.any(),
      ]),
      Scte27DestinationSettings: v.intersect([Scte27DestinationSettingsSchema, v.any()]),
      SmpteTtDestinationSettings: v.intersect([SmpteTtDestinationSettingsSchema, v.any()]),
      TeletextDestinationSettings: v.intersect([TeletextDestinationSettingsSchema, v.any()]),
      TtmlDestinationSettings: v.intersect([TtmlDestinationSettingsSchema, v.any()]),
      WebvttDestinationSettings: v.intersect([WebvttDestinationSettingsSchema, v.any()]),
    }),
  ),
  v.description('Caption Destination Settings'),
)

export type CaptionDestinationSettings = v.InferOutput<typeof CaptionDestinationSettingsSchema>

export const CaptionDescriptionSchema = v.pipe(
  v.object({
    Accessibility: v.optional(
      v.intersect([
        AccessibilityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the caption track implements accessibility features such as written descriptions of spoken dialog, music, and sounds.',
          ),
        ),
      ]),
    ),
    CaptionSelectorName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which input caption selector to use as a caption source when generating output captions. This field should match a captionSelector name.',
        ),
      ),
    ]),
    DestinationSettings: v.optional(
      v.intersect([
        CaptionDestinationSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional settings for captions destination that depend on the destination type.',
          ),
        ),
      ]),
    ),
    LanguageCode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('ISO 639-2 three-digit code: http://www.loc.gov/standards/iso639-2/'),
        ),
      ]),
    ),
    LanguageDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Human readable information to indicate captions available for players (eg. English, or Spanish).',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the caption description.  Used to associate a caption description with an output.  Names must be unique within an event.',
        ),
      ),
    ]),
  }),
  v.description('Caption Description'),
)

export type CaptionDescription = v.InferOutput<typeof CaptionDescriptionSchema>

export const ListOfCaptionDescriptionSchema = v.pipe(
  v.array(CaptionDescriptionSchema),
  v.description('Placeholder documentation for __listOfCaptionDescription'),
)

export type ListOfCaptionDescription = v.InferOutput<typeof ListOfCaptionDescriptionSchema>

export const FeatureActivationsInputPrepareScheduleActionsSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Feature Activations Input Prepare Schedule Actions'),
)

export type FeatureActivationsInputPrepareScheduleActions = v.InferOutput<
  typeof FeatureActivationsInputPrepareScheduleActionsSchema
>

export const FeatureActivationsSchema = v.pipe(
  v.partial(
    v.object({
      InputPrepareScheduleActions: v.intersect([
        FeatureActivationsInputPrepareScheduleActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables the Input Prepare feature. You can create Input Prepare actions in the schedule only if this feature is enabled.\nIf you disable the feature on an existing schedule, make sure that you first delete all input prepare actions from the schedule.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Feature Activations'),
)

export type FeatureActivations = v.InferOutput<typeof FeatureActivationsSchema>

export const IntegerMinNegative60Max60Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-60), v.maxValue(60)),
  v.description('Placeholder documentation for __integerMinNegative60Max60'),
)

export type IntegerMinNegative60Max60 = v.InferOutput<typeof IntegerMinNegative60Max60Schema>

export const GlobalConfigurationInputEndActionSchema = v.pipe(
  v.picklist(['NONE', 'SWITCH_AND_LOOP_INPUTS']),
  v.description('Global Configuration Input End Action'),
)

export type GlobalConfigurationInputEndAction = v.InferOutput<
  typeof GlobalConfigurationInputEndActionSchema
>

export const IntegerMin0Max1000000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000000)),
  v.description('Placeholder documentation for __integerMin0Max1000000'),
)

export type IntegerMin0Max1000000 = v.InferOutput<typeof IntegerMin0Max1000000Schema>

export const StringMin6Max6Schema = v.pipe(
  v.pipe(v.string(), v.codePoints(6)),
  v.description('Placeholder documentation for __stringMin6Max6'),
)

export type StringMin6Max6 = v.InferOutput<typeof StringMin6Max6Schema>

export const InputLossImageTypeSchema = v.pipe(
  v.picklist(['COLOR', 'SLATE']),
  v.description('Input Loss Image Type'),
)

export type InputLossImageType = v.InferOutput<typeof InputLossImageTypeSchema>

export const InputLossBehaviorSchema = v.pipe(
  v.partial(
    v.object({
      BlackFrameMsec: v.intersect([
        IntegerMin0Max1000000Schema,
        v.pipe(v.any(), v.description('Documentation update needed')),
      ]),
      InputLossImageColor: v.intersect([
        StringMin6Max6Schema,
        v.pipe(
          v.any(),
          v.description(
            'When input loss image type is "color" this field specifies the color to use. Value: 6 hex characters representing the values of RGB.',
          ),
        ),
      ]),
      InputLossImageSlate: v.intersect([
        InputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'When input loss image type is "slate" these fields specify the parameters for accessing the slate.',
          ),
        ),
      ]),
      InputLossImageType: v.intersect([
        InputLossImageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to substitute a solid color or a slate into the output after input loss exceeds blackFrameMsec.',
          ),
        ),
      ]),
      RepeatFrameMsec: v.intersect([
        IntegerMin0Max1000000Schema,
        v.pipe(v.any(), v.description('Documentation update needed')),
      ]),
    }),
  ),
  v.description('Input Loss Behavior'),
)

export type InputLossBehavior = v.InferOutput<typeof InputLossBehaviorSchema>

export const GlobalConfigurationOutputLockingModeSchema = v.pipe(
  v.picklist(['EPOCH_LOCKING', 'PIPELINE_LOCKING']),
  v.description('Global Configuration Output Locking Mode'),
)

export type GlobalConfigurationOutputLockingMode = v.InferOutput<
  typeof GlobalConfigurationOutputLockingModeSchema
>

export const GlobalConfigurationOutputTimingSourceSchema = v.pipe(
  v.picklist(['INPUT_CLOCK', 'SYSTEM_CLOCK']),
  v.description('Global Configuration Output Timing Source'),
)

export type GlobalConfigurationOutputTimingSource = v.InferOutput<
  typeof GlobalConfigurationOutputTimingSourceSchema
>

export const GlobalConfigurationLowFramerateInputsSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Global Configuration Low Framerate Inputs'),
)

export type GlobalConfigurationLowFramerateInputs = v.InferOutput<
  typeof GlobalConfigurationLowFramerateInputsSchema
>

export const GlobalConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      InitialAudioGain: v.intersect([
        IntegerMinNegative60Max60Schema,
        v.pipe(v.any(), v.description('Value to set the initial audio gain for the Live Event.')),
      ]),
      InputEndAction: v.intersect([
        GlobalConfigurationInputEndActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the action to take when the current input completes (e.g. end-of-file). When switchAndLoopInputs is configured the encoder will restart at the beginning of the first input.  When "none" is configured the encoder will transcode either black, a solid color, or a user specified slate images per the "Input Loss Behavior" configuration until the next input switch occurs (which is controlled through the Channel Schedule API).',
          ),
        ),
      ]),
      InputLossBehavior: v.intersect([
        InputLossBehaviorSchema,
        v.pipe(v.any(), v.description('Settings for system actions when input is lost.')),
      ]),
      OutputLockingMode: v.intersect([
        GlobalConfigurationOutputLockingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates how MediaLive pipelines are synchronized.\n\nPIPELINE_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the other.\nEPOCH_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the Unix epoch.',
          ),
        ),
      ]),
      OutputTimingSource: v.intersect([
        GlobalConfigurationOutputTimingSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the rate of frames emitted by the Live encoder should be paced by its system clock (which optionally may be locked to another source via NTP) or should be locked to the clock of the source that is providing the input stream.',
          ),
        ),
      ]),
      SupportLowFramerateInputs: v.intersect([
        GlobalConfigurationLowFramerateInputsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Adjusts video input buffer for streams with very low video framerates. This is commonly set to enabled for music channels with less than one video frame per second.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Global Configuration'),
)

export type GlobalConfiguration = v.InferOutput<typeof GlobalConfigurationSchema>

export const MotionGraphicsInsertionSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Motion Graphics Insertion'),
)

export type MotionGraphicsInsertion = v.InferOutput<typeof MotionGraphicsInsertionSchema>

export const HtmlMotionGraphicsSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Html Motion Graphics Settings'),
)

export type HtmlMotionGraphicsSettings = v.InferOutput<typeof HtmlMotionGraphicsSettingsSchema>

export const MotionGraphicsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      HtmlMotionGraphicsSettings: v.intersect([HtmlMotionGraphicsSettingsSchema, v.any()]),
    }),
  ),
  v.description('Motion Graphics Settings'),
)

export type MotionGraphicsSettings = v.InferOutput<typeof MotionGraphicsSettingsSchema>

export const MotionGraphicsConfigurationSchema = v.pipe(
  v.object({
    MotionGraphicsInsertion: v.optional(v.intersect([MotionGraphicsInsertionSchema, v.any()])),
    MotionGraphicsSettings: v.intersect([
      MotionGraphicsSettingsSchema,
      v.pipe(v.any(), v.description('Motion Graphics Settings')),
    ]),
  }),
  v.description('Motion Graphics Configuration'),
)

export type MotionGraphicsConfiguration = v.InferOutput<typeof MotionGraphicsConfigurationSchema>

export const NielsenPcmToId3TaggingStateSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('State of Nielsen PCM to ID3 tagging'),
)

export type NielsenPcmToId3TaggingState = v.InferOutput<typeof NielsenPcmToId3TaggingStateSchema>

export const NielsenConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DistributorId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Enter the Distributor ID assigned to your organization by Nielsen.'),
        ),
      ]),
      NielsenPcmToId3Tagging: v.intersect([
        NielsenPcmToId3TaggingStateSchema,
        v.pipe(v.any(), v.description('Enables Nielsen PCM to ID3 tagging')),
      ]),
    }),
  ),
  v.description('Nielsen Configuration'),
)

export type NielsenConfiguration = v.InferOutput<typeof NielsenConfigurationSchema>

export const StringMax32Schema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(32)),
  v.description('Placeholder documentation for __stringMax32'),
)

export type StringMax32 = v.InferOutput<typeof StringMax32Schema>

export const S3CannedAclSchema = v.pipe(
  v.picklist([
    'AUTHENTICATED_READ',
    'BUCKET_OWNER_FULL_CONTROL',
    'BUCKET_OWNER_READ',
    'PUBLIC_READ',
  ]),
  v.description('S3 Canned Acl'),
)

export type S3CannedAcl = v.InferOutput<typeof S3CannedAclSchema>

export const ArchiveS3SettingsSchema = v.pipe(
  v.partial(
    v.object({
      CannedAcl: v.intersect([
        S3CannedAclSchema,
        v.pipe(
          v.any(),
          v.description('Specify the canned ACL to apply to each S3 request. Defaults to none.'),
        ),
      ]),
    }),
  ),
  v.description('Archive S3 Settings'),
)

export type ArchiveS3Settings = v.InferOutput<typeof ArchiveS3SettingsSchema>

export const ArchiveCdnSettingsSchema = v.pipe(
  v.partial(v.object({ ArchiveS3Settings: v.intersect([ArchiveS3SettingsSchema, v.any()]) })),
  v.description('Archive Cdn Settings'),
)

export type ArchiveCdnSettings = v.InferOutput<typeof ArchiveCdnSettingsSchema>

export const OutputLocationRefSchema = v.pipe(
  v.partial(v.object({ DestinationRefId: v.intersect([StringSchema, v.any()]) })),
  v.description('Reference to an OutputDestination ID defined in the channel'),
)

export type OutputLocationRef = v.InferOutput<typeof OutputLocationRefSchema>

export const ArchiveGroupSettingsSchema = v.pipe(
  v.object({
    ArchiveCdnSettings: v.optional(
      v.intersect([
        ArchiveCdnSettingsSchema,
        v.pipe(v.any(), v.description('Parameters that control interactions with the CDN.')),
      ]),
    ),
    Destination: v.intersect([
      OutputLocationRefSchema,
      v.pipe(
        v.any(),
        v.description('A directory and base filename where archive files should be written.'),
      ),
    ]),
    RolloverInterval: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of seconds to write to archive file before closing and starting a new one.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Archive Group Settings'),
)

export type ArchiveGroupSettings = v.InferOutput<typeof ArchiveGroupSettingsSchema>

export const FrameCaptureS3SettingsSchema = v.pipe(
  v.partial(
    v.object({
      CannedAcl: v.intersect([
        S3CannedAclSchema,
        v.pipe(
          v.any(),
          v.description('Specify the canned ACL to apply to each S3 request. Defaults to none.'),
        ),
      ]),
    }),
  ),
  v.description('Frame Capture S3 Settings'),
)

export type FrameCaptureS3Settings = v.InferOutput<typeof FrameCaptureS3SettingsSchema>

export const FrameCaptureCdnSettingsSchema = v.pipe(
  v.partial(
    v.object({ FrameCaptureS3Settings: v.intersect([FrameCaptureS3SettingsSchema, v.any()]) }),
  ),
  v.description('Frame Capture Cdn Settings'),
)

export type FrameCaptureCdnSettings = v.InferOutput<typeof FrameCaptureCdnSettingsSchema>

export const FrameCaptureGroupSettingsSchema = v.pipe(
  v.object({
    Destination: v.intersect([
      OutputLocationRefSchema,
      v.pipe(
        v.any(),
        v.description(
          'The destination for the frame capture files. Either the URI for an Amazon S3 bucket and object, plus a file name prefix (for example, s3ssl://sportsDelivery/highlights/20180820/curling-) or the URI for a MediaStore container, plus a file name prefix (for example, mediastoressl://sportsDelivery/20180820/curling-). The final file names consist of the prefix from the destination field (for example, "curling-") + name modifier + the counter (5 digits, starting from 00001) + extension (which is always .jpg).  For example, curling-low.00001.jpg',
        ),
      ),
    ]),
    FrameCaptureCdnSettings: v.optional(
      v.intersect([
        FrameCaptureCdnSettingsSchema,
        v.pipe(v.any(), v.description('Parameters that control interactions with the CDN.')),
      ]),
    ),
  }),
  v.description('Frame Capture Group Settings'),
)

export type FrameCaptureGroupSettings = v.InferOutput<typeof FrameCaptureGroupSettingsSchema>

export const HlsAdMarkersSchema = v.pipe(
  v.picklist(['ADOBE', 'ELEMENTAL', 'ELEMENTAL_SCTE35']),
  v.description('Hls Ad Markers'),
)

export type HlsAdMarkers = v.InferOutput<typeof HlsAdMarkersSchema>

export const ListOfHlsAdMarkersSchema = v.pipe(
  v.array(HlsAdMarkersSchema),
  v.description('Placeholder documentation for __listOfHlsAdMarkers'),
)

export type ListOfHlsAdMarkers = v.InferOutput<typeof ListOfHlsAdMarkersSchema>

export const IntegerMin1Max4Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4)),
  v.description('Placeholder documentation for __integerMin1Max4'),
)

export type IntegerMin1Max4 = v.InferOutput<typeof IntegerMin1Max4Schema>

export const StringMin3Max3Schema = v.pipe(
  v.pipe(v.string(), v.codePoints(3)),
  v.description('Placeholder documentation for __stringMin3Max3'),
)

export type StringMin3Max3 = v.InferOutput<typeof StringMin3Max3Schema>

export const CaptionLanguageMappingSchema = v.pipe(
  v.object({
    CaptionChannel: v.intersect([
      IntegerMin1Max4Schema,
      v.pipe(
        v.any(),
        v.description(
          'The closed caption channel being described by this CaptionLanguageMapping.  Each channel mapping must have a unique channel number (maximum of 4)',
        ),
      ),
    ]),
    LanguageCode: v.intersect([
      StringMin3Max3Schema,
      v.pipe(
        v.any(),
        v.description(
          'Three character ISO 639-2 language code (see http://www.loc.gov/standards/iso639-2)',
        ),
      ),
    ]),
    LanguageDescription: v.intersect([
      StringMin1Schema,
      v.pipe(v.any(), v.description('Textual description of language')),
    ]),
  }),
  v.description(
    'Maps a caption channel to an ISO 693-2 language code (http://www.loc.gov/standards/iso639-2), with an optional description.',
  ),
)

export type CaptionLanguageMapping = v.InferOutput<typeof CaptionLanguageMappingSchema>

export const ListOfCaptionLanguageMappingSchema = v.pipe(
  v.array(CaptionLanguageMappingSchema),
  v.description('Placeholder documentation for __listOfCaptionLanguageMapping'),
)

export type ListOfCaptionLanguageMapping = v.InferOutput<typeof ListOfCaptionLanguageMappingSchema>

export const HlsCaptionLanguageSettingSchema = v.pipe(
  v.picklist(['INSERT', 'NONE', 'OMIT']),
  v.description('Hls Caption Language Setting'),
)

export type HlsCaptionLanguageSetting = v.InferOutput<typeof HlsCaptionLanguageSettingSchema>

export const HlsClientCacheSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Hls Client Cache'),
)

export type HlsClientCache = v.InferOutput<typeof HlsClientCacheSchema>

export const HlsCodecSpecificationSchema = v.pipe(
  v.picklist(['RFC_4281', 'RFC_6381']),
  v.description('Hls Codec Specification'),
)

export type HlsCodecSpecification = v.InferOutput<typeof HlsCodecSpecificationSchema>

export const StringMin32Max32Schema = v.pipe(
  v.pipe(v.string(), v.codePoints(32)),
  v.description('Placeholder documentation for __stringMin32Max32'),
)

export type StringMin32Max32 = v.InferOutput<typeof StringMin32Max32Schema>

export const HlsDirectoryStructureSchema = v.pipe(
  v.picklist(['SINGLE_DIRECTORY', 'SUBDIRECTORY_PER_STREAM']),
  v.description('Hls Directory Structure'),
)

export type HlsDirectoryStructure = v.InferOutput<typeof HlsDirectoryStructureSchema>

export const HlsDiscontinuityTagsSchema = v.pipe(
  v.picklist(['INSERT', 'NEVER_INSERT']),
  v.description('Hls Discontinuity Tags'),
)

export type HlsDiscontinuityTags = v.InferOutput<typeof HlsDiscontinuityTagsSchema>

export const HlsEncryptionTypeSchema = v.pipe(
  v.picklist(['AES128', 'SAMPLE_AES']),
  v.description('Hls Encryption Type'),
)

export type HlsEncryptionType = v.InferOutput<typeof HlsEncryptionTypeSchema>

export const IntegerMin0Max600Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(600)),
  v.description('Placeholder documentation for __integerMin0Max600'),
)

export type IntegerMin0Max600 = v.InferOutput<typeof IntegerMin0Max600Schema>

export const HlsAkamaiHttpTransferModeSchema = v.pipe(
  v.picklist(['CHUNKED', 'NON_CHUNKED']),
  v.description('Hls Akamai Http Transfer Mode'),
)

export type HlsAkamaiHttpTransferMode = v.InferOutput<typeof HlsAkamaiHttpTransferModeSchema>

export const HlsAkamaiSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionRetryInterval: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
          ),
        ),
      ]),
      FilecacheDuration: v.intersect([
        IntegerMin0Max600Schema,
        v.pipe(v.any(), v.description('Size in seconds of file cache for streaming outputs.')),
      ]),
      HttpTransferMode: v.intersect([
        HlsAkamaiHttpTransferModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify whether or not to use chunked transfer encoding to Akamai. User should contact Akamai to enable this feature.',
          ),
        ),
      ]),
      NumRetries: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
          ),
        ),
      ]),
      RestartDelay: v.intersect([
        IntegerMin0Max15Schema,
        v.pipe(
          v.any(),
          v.description(
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          ),
        ),
      ]),
      Salt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Salt for authenticated Akamai.')),
      ]),
      Token: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Token parameter for authenticated akamai. If not specified, _gda_ is used.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Hls Akamai Settings'),
)

export type HlsAkamaiSettings = v.InferOutput<typeof HlsAkamaiSettingsSchema>

export const HlsBasicPutSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionRetryInterval: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
          ),
        ),
      ]),
      FilecacheDuration: v.intersect([
        IntegerMin0Max600Schema,
        v.pipe(v.any(), v.description('Size in seconds of file cache for streaming outputs.')),
      ]),
      NumRetries: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
          ),
        ),
      ]),
      RestartDelay: v.intersect([
        IntegerMin0Max15Schema,
        v.pipe(
          v.any(),
          v.description(
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Hls Basic Put Settings'),
)

export type HlsBasicPutSettings = v.InferOutput<typeof HlsBasicPutSettingsSchema>

export const HlsMediaStoreStorageClassSchema = v.pipe(
  v.literal('TEMPORAL'),
  v.description('Hls Media Store Storage Class'),
)

export type HlsMediaStoreStorageClass = v.InferOutput<typeof HlsMediaStoreStorageClassSchema>

export const HlsMediaStoreSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionRetryInterval: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
          ),
        ),
      ]),
      FilecacheDuration: v.intersect([
        IntegerMin0Max600Schema,
        v.pipe(v.any(), v.description('Size in seconds of file cache for streaming outputs.')),
      ]),
      MediaStoreStorageClass: v.intersect([
        HlsMediaStoreStorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to temporal, output files are stored in non-persistent memory for faster reading and writing.',
          ),
        ),
      ]),
      NumRetries: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
          ),
        ),
      ]),
      RestartDelay: v.intersect([
        IntegerMin0Max15Schema,
        v.pipe(
          v.any(),
          v.description(
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Hls Media Store Settings'),
)

export type HlsMediaStoreSettings = v.InferOutput<typeof HlsMediaStoreSettingsSchema>

export const HlsS3SettingsSchema = v.pipe(
  v.partial(
    v.object({
      CannedAcl: v.intersect([
        S3CannedAclSchema,
        v.pipe(
          v.any(),
          v.description('Specify the canned ACL to apply to each S3 request. Defaults to none.'),
        ),
      ]),
    }),
  ),
  v.description('Hls S3 Settings'),
)

export type HlsS3Settings = v.InferOutput<typeof HlsS3SettingsSchema>

export const HlsWebdavHttpTransferModeSchema = v.pipe(
  v.picklist(['CHUNKED', 'NON_CHUNKED']),
  v.description('Hls Webdav Http Transfer Mode'),
)

export type HlsWebdavHttpTransferMode = v.InferOutput<typeof HlsWebdavHttpTransferModeSchema>

export const HlsWebdavSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionRetryInterval: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
          ),
        ),
      ]),
      FilecacheDuration: v.intersect([
        IntegerMin0Max600Schema,
        v.pipe(v.any(), v.description('Size in seconds of file cache for streaming outputs.')),
      ]),
      HttpTransferMode: v.intersect([
        HlsWebdavHttpTransferModeSchema,
        v.pipe(
          v.any(),
          v.description('Specify whether or not to use chunked transfer encoding to WebDAV.'),
        ),
      ]),
      NumRetries: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
          ),
        ),
      ]),
      RestartDelay: v.intersect([
        IntegerMin0Max15Schema,
        v.pipe(
          v.any(),
          v.description(
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Hls Webdav Settings'),
)

export type HlsWebdavSettings = v.InferOutput<typeof HlsWebdavSettingsSchema>

export const HlsCdnSettingsSchema = v.pipe(
  v.partial(
    v.object({
      HlsAkamaiSettings: v.intersect([HlsAkamaiSettingsSchema, v.any()]),
      HlsBasicPutSettings: v.intersect([HlsBasicPutSettingsSchema, v.any()]),
      HlsMediaStoreSettings: v.intersect([HlsMediaStoreSettingsSchema, v.any()]),
      HlsS3Settings: v.intersect([HlsS3SettingsSchema, v.any()]),
      HlsWebdavSettings: v.intersect([HlsWebdavSettingsSchema, v.any()]),
    }),
  ),
  v.description('Hls Cdn Settings'),
)

export type HlsCdnSettings = v.InferOutput<typeof HlsCdnSettingsSchema>

export const HlsId3SegmentTaggingStateSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('State of HLS ID3 Segment Tagging'),
)

export type HlsId3SegmentTaggingState = v.InferOutput<typeof HlsId3SegmentTaggingStateSchema>

export const IFrameOnlyPlaylistTypeSchema = v.pipe(
  v.picklist(['DISABLED', 'STANDARD']),
  v.description(
    'When set to "standard", an I-Frame only playlist will be written out for each video output in the output group. This I-Frame only playlist will contain byte range offsets pointing to the I-frame(s) in each segment.',
  ),
)

export type IFrameOnlyPlaylistType = v.InferOutput<typeof IFrameOnlyPlaylistTypeSchema>

export const HlsIncompleteSegmentBehaviorSchema = v.pipe(
  v.picklist(['AUTO', 'SUPPRESS']),
  v.description('Hls Incomplete Segment Behavior'),
)

export type HlsIncompleteSegmentBehavior = v.InferOutput<typeof HlsIncompleteSegmentBehaviorSchema>

export const IntegerMin3Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(3)),
  v.description('Placeholder documentation for __integerMin3'),
)

export type IntegerMin3 = v.InferOutput<typeof IntegerMin3Schema>

export const InputLossActionForHlsOutSchema = v.pipe(
  v.picklist(['EMIT_OUTPUT', 'PAUSE_OUTPUT']),
  v.description('Input Loss Action For Hls Out'),
)

export type InputLossActionForHlsOut = v.InferOutput<typeof InputLossActionForHlsOutSchema>

export const HlsIvInManifestSchema = v.pipe(
  v.picklist(['EXCLUDE', 'INCLUDE']),
  v.description('Hls Iv In Manifest'),
)

export type HlsIvInManifest = v.InferOutput<typeof HlsIvInManifestSchema>

export const HlsIvSourceSchema = v.pipe(
  v.picklist(['EXPLICIT', 'FOLLOWS_SEGMENT_NUMBER']),
  v.description('Hls Iv Source'),
)

export type HlsIvSource = v.InferOutput<typeof HlsIvSourceSchema>

export const StaticKeySettingsSchema = v.pipe(
  v.object({
    KeyProviderServer: v.optional(
      v.intersect([
        InputLocationSchema,
        v.pipe(
          v.any(),
          v.description('The URL of the license server used for protecting content.'),
        ),
      ]),
    ),
    StaticKeyValue: v.intersect([
      StringMin32Max32Schema,
      v.pipe(v.any(), v.description('Static key value as a 32 character hexadecimal string.')),
    ]),
  }),
  v.description('Static Key Settings'),
)

export type StaticKeySettings = v.InferOutput<typeof StaticKeySettingsSchema>

export const KeyProviderSettingsSchema = v.pipe(
  v.partial(v.object({ StaticKeySettings: v.intersect([StaticKeySettingsSchema, v.any()]) })),
  v.description('Key Provider Settings'),
)

export type KeyProviderSettings = v.InferOutput<typeof KeyProviderSettingsSchema>

export const HlsManifestCompressionSchema = v.pipe(
  v.picklist(['GZIP', 'NONE']),
  v.description('Hls Manifest Compression'),
)

export type HlsManifestCompression = v.InferOutput<typeof HlsManifestCompressionSchema>

export const HlsManifestDurationFormatSchema = v.pipe(
  v.picklist(['FLOATING_POINT', 'INTEGER']),
  v.description('Hls Manifest Duration Format'),
)

export type HlsManifestDurationFormat = v.InferOutput<typeof HlsManifestDurationFormatSchema>

export const HlsModeSchema = v.pipe(v.picklist(['LIVE', 'VOD']), v.description('Hls Mode'))

export type HlsMode = v.InferOutput<typeof HlsModeSchema>

export const HlsOutputSelectionSchema = v.pipe(
  v.picklist(['MANIFESTS_AND_SEGMENTS', 'SEGMENTS_ONLY', 'VARIANT_MANIFESTS_AND_SEGMENTS']),
  v.description('Hls Output Selection'),
)

export type HlsOutputSelection = v.InferOutput<typeof HlsOutputSelectionSchema>

export const HlsProgramDateTimeSchema = v.pipe(
  v.picklist(['EXCLUDE', 'INCLUDE']),
  v.description('Hls Program Date Time'),
)

export type HlsProgramDateTime = v.InferOutput<typeof HlsProgramDateTimeSchema>

export const HlsProgramDateTimeClockSchema = v.pipe(
  v.picklist(['INITIALIZE_FROM_OUTPUT_TIMECODE', 'SYSTEM_CLOCK']),
  v.description('Hls Program Date Time Clock'),
)

export type HlsProgramDateTimeClock = v.InferOutput<typeof HlsProgramDateTimeClockSchema>

export const IntegerMin0Max3600Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
  v.description('Placeholder documentation for __integerMin0Max3600'),
)

export type IntegerMin0Max3600 = v.InferOutput<typeof IntegerMin0Max3600Schema>

export const HlsRedundantManifestSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Hls Redundant Manifest'),
)

export type HlsRedundantManifest = v.InferOutput<typeof HlsRedundantManifestSchema>

export const HlsSegmentationModeSchema = v.pipe(
  v.picklist(['USE_INPUT_SEGMENTATION', 'USE_SEGMENT_DURATION']),
  v.description('Hls Segmentation Mode'),
)

export type HlsSegmentationMode = v.InferOutput<typeof HlsSegmentationModeSchema>

export const HlsStreamInfResolutionSchema = v.pipe(
  v.picklist(['EXCLUDE', 'INCLUDE']),
  v.description('Hls Stream Inf Resolution'),
)

export type HlsStreamInfResolution = v.InferOutput<typeof HlsStreamInfResolutionSchema>

export const HlsTimedMetadataId3FrameSchema = v.pipe(
  v.picklist(['NONE', 'PRIV', 'TDRL']),
  v.description('Hls Timed Metadata Id3 Frame'),
)

export type HlsTimedMetadataId3Frame = v.InferOutput<typeof HlsTimedMetadataId3FrameSchema>

export const HlsTsFileModeSchema = v.pipe(
  v.picklist(['SEGMENTED_FILES', 'SINGLE_FILE']),
  v.description('Hls Ts File Mode'),
)

export type HlsTsFileMode = v.InferOutput<typeof HlsTsFileModeSchema>

export const HlsGroupSettingsSchema = v.pipe(
  v.object({
    AdMarkers: v.optional(
      v.intersect([
        ListOfHlsAdMarkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose one or more ad marker types to pass SCTE35 signals through to this group of Apple HLS outputs.',
          ),
        ),
      ]),
    ),
    BaseUrlContent: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
          ),
        ),
      ]),
    ),
    BaseUrlContent1: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. One value per output group.\n\nThis field is required only if you are completing Base URL content A, and the downstream system has notified you that the media files for pipeline 1 of all outputs are in a location different from the media files for pipeline 0.',
          ),
        ),
      ]),
    ),
    BaseUrlManifest: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
          ),
        ),
      ]),
    ),
    BaseUrlManifest1: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. One value per output group.\n\nComplete this field only if you are completing Base URL manifest A, and the downstream system has notified you that the child manifest files for pipeline 1 of all outputs are in a location different from the child manifest files for pipeline 0.',
          ),
        ),
      ]),
    ),
    CaptionLanguageMappings: v.optional(
      v.intersect([
        ListOfCaptionLanguageMappingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Mapping of up to 4 caption channels to caption languages.  Is only meaningful if captionLanguageSetting is set to "insert".',
          ),
        ),
      ]),
    ),
    CaptionLanguageSetting: v.optional(
      v.intersect([
        HlsCaptionLanguageSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only to 608 Embedded output captions.\ninsert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions.\nnone: Include CLOSED-CAPTIONS=NONE line in the manifest.\nomit: Omit any CLOSED-CAPTIONS line from the manifest.',
          ),
        ),
      ]),
    ),
    ClientCache: v.optional(
      v.intersect([
        HlsClientCacheSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to "disabled", sets the #EXT-X-ALLOW-CACHE:no tag in the manifest, which prevents clients from saving media segments for later replay.',
          ),
        ),
      ]),
    ),
    CodecSpecification: v.optional(
      v.intersect([
        HlsCodecSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
          ),
        ),
      ]),
    ),
    ConstantIv: v.optional(
      v.intersect([
        StringMin32Max32Schema,
        v.pipe(
          v.any(),
          v.description(
            'For use with encryptionType. This is a 128-bit, 16-byte hex value represented by a 32-character text string. If ivSource is set to "explicit" then this parameter is required and is used as the IV for encryption.',
          ),
        ),
      ]),
    ),
    Destination: v.intersect([
      OutputLocationRefSchema,
      v.pipe(
        v.any(),
        v.description(
          'A directory or HTTP destination for the HLS segments, manifest files, and encryption keys (if enabled).',
        ),
      ),
    ]),
    DirectoryStructure: v.optional(
      v.intersect([
        HlsDirectoryStructureSchema,
        v.pipe(v.any(), v.description('Place segments in subdirectories.')),
      ]),
    ),
    DiscontinuityTags: v.optional(
      v.intersect([
        HlsDiscontinuityTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to insert EXT-X-DISCONTINUITY tags in the HLS child manifests for this output group.\nTypically, choose Insert because these tags are required in the manifest (according to the HLS specification) and serve an important purpose.\nChoose Never Insert only if the downstream system is doing real-time failover (without using the MediaLive automatic failover feature) and only if that downstream system has advised you to exclude the tags.',
          ),
        ),
      ]),
    ),
    EncryptionType: v.optional(
      v.intersect([
        HlsEncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Encrypts the segments with the given encryption scheme.  Exclude this parameter if no encryption is desired.',
          ),
        ),
      ]),
    ),
    HlsCdnSettings: v.optional(
      v.intersect([
        HlsCdnSettingsSchema,
        v.pipe(v.any(), v.description('Parameters that control interactions with the CDN.')),
      ]),
    ),
    HlsId3SegmentTagging: v.optional(
      v.intersect([
        HlsId3SegmentTaggingStateSchema,
        v.pipe(v.any(), v.description('State of HLS ID3 Segment Tagging')),
      ]),
    ),
    IFrameOnlyPlaylists: v.optional(
      v.intersect([
        IFrameOnlyPlaylistTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'DISABLED: Do not create an I-frame-only manifest, but do create the master and media manifests (according to the Output Selection field).\n\nSTANDARD: Create an I-frame-only manifest for each output that contains video, as well as the other manifests (according to the Output Selection field). The I-frame manifest contains a #EXT-X-I-FRAMES-ONLY tag to indicate it is I-frame only, and one or more #EXT-X-BYTERANGE entries identifying the I-frame position. For example, #EXT-X-BYTERANGE:160364@1461888"',
          ),
        ),
      ]),
    ),
    IncompleteSegmentBehavior: v.optional(
      v.intersect([
        HlsIncompleteSegmentBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to include the final (incomplete) segment in the media output when the pipeline stops producing output because of a channel stop, a channel pause or a loss of input to the pipeline.\nAuto means that MediaLive decides whether to include the final segment, depending on the channel class and the types of output groups.\nSuppress means to never include the incomplete segment. We recommend you choose Auto and let MediaLive control the behavior.',
          ),
        ),
      ]),
    ),
    IndexNSegments: v.optional(
      v.intersect([
        IntegerMin3Schema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only if Mode field is LIVE.\n\nSpecifies the maximum number of segments in the media manifest file. After this maximum, older segments are removed from the media manifest. This number must be smaller than the number in the Keep Segments field.',
          ),
        ),
      ]),
    ),
    InputLossAction: v.optional(
      v.intersect([
        InputLossActionForHlsOutSchema,
        v.pipe(
          v.any(),
          v.description('Parameter that control output group behavior on input loss.'),
        ),
      ]),
    ),
    IvInManifest: v.optional(
      v.intersect([
        HlsIvInManifestSchema,
        v.pipe(
          v.any(),
          v.description(
            'For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in conjunction with the key for encrypting blocks. If set to "include", IV is listed in the manifest, otherwise the IV is not in the manifest.',
          ),
        ),
      ]),
    ),
    IvSource: v.optional(
      v.intersect([
        HlsIvSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in conjunction with the key for encrypting blocks. If this setting is "followsSegmentNumber", it will cause the IV to change every segment (to match the segment number). If this is set to "explicit", you must enter a constantIv value.',
          ),
        ),
      ]),
    ),
    KeepSegments: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only if Mode field is LIVE.\n\nSpecifies the number of media segments to retain in the destination directory. This number should be bigger than indexNSegments (Num segments). We recommend (value = (2 x indexNsegments) + 1).\n\nIf this "keep segments" number is too low, the following might happen: the player is still reading a media manifest file that lists this segment, but that segment has been removed from the destination directory (as directed by indexNSegments). This situation would result in a 404 HTTP error on the player.',
          ),
        ),
      ]),
    ),
    KeyFormat: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value specifies how the key is represented in the resource identified by the URI.  If parameter is absent, an implicit value of "identity" is used.  A reverse DNS string can also be given.',
          ),
        ),
      ]),
    ),
    KeyFormatVersions: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Either a single positive integer version value or a slash delimited list of version values (1/2/3).',
          ),
        ),
      ]),
    ),
    KeyProviderSettings: v.optional(
      v.intersect([
        KeyProviderSettingsSchema,
        v.pipe(v.any(), v.description('The key provider settings.')),
      ]),
    ),
    ManifestCompression: v.optional(
      v.intersect([
        HlsManifestCompressionSchema,
        v.pipe(v.any(), v.description('When set to gzip, compresses HLS playlist.')),
      ]),
    ),
    ManifestDurationFormat: v.optional(
      v.intersect([
        HlsManifestDurationFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the output manifest should use floating point or integer values for segment duration.',
          ),
        ),
      ]),
    ),
    MinSegmentLength: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum length of MPEG-2 Transport Stream segments in seconds. When set, minimum segment length is enforced by looking ahead and back within the specified range for a nearby avail and extending the segment size if needed.',
          ),
        ),
      ]),
    ),
    Mode: v.optional(
      v.intersect([
        HlsModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If "vod", all segments are indexed and kept permanently in the destination and manifest. If "live", only the number segments specified in keepSegments and indexNSegments are kept; newer segments replace older segments, which may prevent players from rewinding all the way to the beginning of the event.\n\nVOD mode uses HLS EXT-X-PLAYLIST-TYPE of EVENT while the channel is running, converting it to a "VOD" type manifest on completion of the stream.',
          ),
        ),
      ]),
    ),
    OutputSelection: v.optional(
      v.intersect([
        HlsOutputSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'MANIFESTS_AND_SEGMENTS: Generates manifests (master manifest, if applicable, and media manifests) for this output group.\n\nVARIANT_MANIFESTS_AND_SEGMENTS: Generates media manifests for this output group, but not a master manifest.\n\nSEGMENTS_ONLY: Does not generate any manifests for this output group.',
          ),
        ),
      ]),
    ),
    ProgramDateTime: v.optional(
      v.intersect([
        HlsProgramDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated using the program date time clock.',
          ),
        ),
      ]),
    ),
    ProgramDateTimeClock: v.optional(
      v.intersect([
        HlsProgramDateTimeClockSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the algorithm used to drive the HLS EXT-X-PROGRAM-DATE-TIME clock. Options include:\n\nINITIALIZE_FROM_OUTPUT_TIMECODE: The PDT clock is initialized as a function of the first output timecode, then incremented by the EXTINF duration of each encoded segment.\n\nSYSTEM_CLOCK: The PDT clock is initialized as a function of the UTC wall clock, then incremented by the EXTINF duration of each encoded segment. If the PDT clock diverges from the wall clock by more than 500ms, it is resynchronized to the wall clock.',
          ),
        ),
      ]),
    ),
    ProgramDateTimePeriod: v.optional(
      v.intersect([
        IntegerMin0Max3600Schema,
        v.pipe(
          v.any(),
          v.description('Period of insertion of EXT-X-PROGRAM-DATE-TIME entry, in seconds.'),
        ),
      ]),
    ),
    RedundantManifest: v.optional(
      v.intersect([
        HlsRedundantManifestSchema,
        v.pipe(
          v.any(),
          v.description(
            'ENABLED: The master manifest (.m3u8 file) for each pipeline includes information about both pipelines: first its own media files, then the media files of the other pipeline. This feature allows playout device that support stale manifest detection to switch from one manifest to the other, when the current manifest seems to be stale. There are still two destinations and two master manifests, but both master manifests reference the media files from both pipelines.\n\nDISABLED: The master manifest (.m3u8 file) for each pipeline includes information about its own pipeline only.\n\nFor an HLS output group with MediaPackage as the destination, the DISABLED behavior is always followed. MediaPackage regenerates the manifests it serves to players so a redundant manifest from MediaLive is irrelevant.',
          ),
        ),
      ]),
    ),
    SegmentLength: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'Length of MPEG-2 Transport Stream segments to create in seconds. Note that segments will end on the next keyframe after this duration, so actual segment length may be longer.',
          ),
        ),
      ]),
    ),
    SegmentationMode: v.optional(
      v.intersect([
        HlsSegmentationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'useInputSegmentation has been deprecated. The configured segment size is always used.',
          ),
        ),
      ]),
    ),
    SegmentsPerSubdirectory: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of segments to write to a subdirectory before starting a new one. directoryStructure must be subdirectoryPerStream for this setting to have an effect.',
          ),
        ),
      ]),
    ),
    StreamInfResolution: v.optional(
      v.intersect([
        HlsStreamInfResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
          ),
        ),
      ]),
    ),
    TimedMetadataId3Frame: v.optional(
      v.intersect([
        HlsTimedMetadataId3FrameSchema,
        v.pipe(v.any(), v.description('Indicates ID3 frame that has the timecode.')),
      ]),
    ),
    TimedMetadataId3Period: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(v.any(), v.description('Timed Metadata interval in seconds.')),
      ]),
    ),
    TimestampDeltaMilliseconds: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description('Provides an extra millisecond delta offset to fine tune the timestamps.'),
        ),
      ]),
    ),
    TsFileMode: v.optional(
      v.intersect([
        HlsTsFileModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'SEGMENTED_FILES: Emit the program as segments - multiple .ts media files.\n\nSINGLE_FILE: Applies only if Mode field is VOD. Emit the program as a single .ts media file. The media manifest includes #EXT-X-BYTERANGE tags to index segments for playback. A typical use for this value is when sending the output to AWS Elemental MediaConvert, which can accept only a single media file. Playback while the channel is running is not guaranteed due to HTTP server caching.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Hls Group Settings'),
)

export type HlsGroupSettings = v.InferOutput<typeof HlsGroupSettingsSchema>

export const MediaPackageGroupSettingsSchema = v.pipe(
  v.object({
    Destination: v.intersect([
      OutputLocationRefSchema,
      v.pipe(v.any(), v.description('MediaPackage channel destination.')),
    ]),
  }),
  v.description('Media Package Group Settings'),
)

export type MediaPackageGroupSettings = v.InferOutput<typeof MediaPackageGroupSettingsSchema>

export const SmoothGroupAudioOnlyTimecodeControlSchema = v.pipe(
  v.picklist(['PASSTHROUGH', 'USE_CONFIGURED_CLOCK']),
  v.description('Smooth Group Audio Only Timecode Control'),
)

export type SmoothGroupAudioOnlyTimecodeControl = v.InferOutput<
  typeof SmoothGroupAudioOnlyTimecodeControlSchema
>

export const SmoothGroupCertificateModeSchema = v.pipe(
  v.picklist(['SELF_SIGNED', 'VERIFY_AUTHENTICITY']),
  v.description('Smooth Group Certificate Mode'),
)

export type SmoothGroupCertificateMode = v.InferOutput<typeof SmoothGroupCertificateModeSchema>

export const SmoothGroupEventIdModeSchema = v.pipe(
  v.picklist(['NO_EVENT_ID', 'USE_CONFIGURED', 'USE_TIMESTAMP']),
  v.description('Smooth Group Event Id Mode'),
)

export type SmoothGroupEventIdMode = v.InferOutput<typeof SmoothGroupEventIdModeSchema>

export const SmoothGroupEventStopBehaviorSchema = v.pipe(
  v.picklist(['NONE', 'SEND_EOS']),
  v.description('Smooth Group Event Stop Behavior'),
)

export type SmoothGroupEventStopBehavior = v.InferOutput<typeof SmoothGroupEventStopBehaviorSchema>

export const InputLossActionForMsSmoothOutSchema = v.pipe(
  v.picklist(['EMIT_OUTPUT', 'PAUSE_OUTPUT']),
  v.description('Input Loss Action For Ms Smooth Out'),
)

export type InputLossActionForMsSmoothOut = v.InferOutput<
  typeof InputLossActionForMsSmoothOutSchema
>

export const SmoothGroupSegmentationModeSchema = v.pipe(
  v.picklist(['USE_INPUT_SEGMENTATION', 'USE_SEGMENT_DURATION']),
  v.description('Smooth Group Segmentation Mode'),
)

export type SmoothGroupSegmentationMode = v.InferOutput<typeof SmoothGroupSegmentationModeSchema>

export const IntegerMin0Max10000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
  v.description('Placeholder documentation for __integerMin0Max10000'),
)

export type IntegerMin0Max10000 = v.InferOutput<typeof IntegerMin0Max10000Schema>

export const SmoothGroupSparseTrackTypeSchema = v.pipe(
  v.picklist(['NONE', 'SCTE_35', 'SCTE_35_WITHOUT_SEGMENTATION']),
  v.description('Smooth Group Sparse Track Type'),
)

export type SmoothGroupSparseTrackType = v.InferOutput<typeof SmoothGroupSparseTrackTypeSchema>

export const SmoothGroupStreamManifestBehaviorSchema = v.pipe(
  v.picklist(['DO_NOT_SEND', 'SEND']),
  v.description('Smooth Group Stream Manifest Behavior'),
)

export type SmoothGroupStreamManifestBehavior = v.InferOutput<
  typeof SmoothGroupStreamManifestBehaviorSchema
>

export const SmoothGroupTimestampOffsetModeSchema = v.pipe(
  v.picklist(['USE_CONFIGURED_OFFSET', 'USE_EVENT_START_DATE']),
  v.description('Smooth Group Timestamp Offset Mode'),
)

export type SmoothGroupTimestampOffsetMode = v.InferOutput<
  typeof SmoothGroupTimestampOffsetModeSchema
>

export const MsSmoothGroupSettingsSchema = v.pipe(
  v.object({
    AcquisitionPointId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID to include in each message in the sparse track. Ignored if sparseTrackType is NONE.',
          ),
        ),
      ]),
    ),
    AudioOnlyTimecodeControl: v.optional(
      v.intersect([
        SmoothGroupAudioOnlyTimecodeControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to passthrough for an audio-only MS Smooth output, the fragment absolute time will be set to the current timecode. This option does not write timecodes to the audio elementary stream.',
          ),
        ),
      ]),
    ),
    CertificateMode: v.optional(
      v.intersect([
        SmoothGroupCertificateModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to verifyAuthenticity, verify the https certificate chain to a trusted Certificate Authority (CA).  This will cause https outputs to self-signed certificates to fail.',
          ),
        ),
      ]),
    ),
    ConnectionRetryInterval: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of seconds to wait before retrying connection to the IIS server if the connection is lost. Content will be cached during this time and the cache will be be delivered to the IIS server once the connection is re-established.',
          ),
        ),
      ]),
    ),
    Destination: v.intersect([
      OutputLocationRefSchema,
      v.pipe(
        v.any(),
        v.description(
          'Smooth Streaming publish point on an IIS server. Elemental Live acts as a "Push" encoder to IIS.',
        ),
      ),
    ]),
    EventId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'MS Smooth event ID to be sent to the IIS server.\n\nShould only be specified if eventIdMode is set to useConfigured.',
          ),
        ),
      ]),
    ),
    EventIdMode: v.optional(
      v.intersect([
        SmoothGroupEventIdModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether or not to send an event ID to the IIS server. If no event ID is sent and the same Live Event is used without changing the publishing point, clients might see cached video from the previous run.\n\nOptions:\n- "useConfigured" - use the value provided in eventId\n- "useTimestamp" - generate and send an event ID based on the current timestamp\n- "noEventId" - do not send an event ID to the IIS server.',
          ),
        ),
      ]),
    ),
    EventStopBehavior: v.optional(
      v.intersect([
        SmoothGroupEventStopBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to sendEos, send EOS signal to IIS server when stopping the event',
          ),
        ),
      ]),
    ),
    FilecacheDuration: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(v.any(), v.description('Size in seconds of file cache for streaming outputs.')),
      ]),
    ),
    FragmentLength: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'Length of mp4 fragments to generate (in seconds). Fragment length must be compatible with GOP size and framerate.',
          ),
        ),
      ]),
    ),
    InputLossAction: v.optional(
      v.intersect([
        InputLossActionForMsSmoothOutSchema,
        v.pipe(
          v.any(),
          v.description('Parameter that control output group behavior on input loss.'),
        ),
      ]),
    ),
    NumRetries: v.optional(
      v.intersect([IntegerMin0Schema, v.pipe(v.any(), v.description('Number of retry attempts.'))]),
    ),
    RestartDelay: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of seconds before initiating a restart due to output failure, due to exhausting the numRetries on one segment, or exceeding filecacheDuration.',
          ),
        ),
      ]),
    ),
    SegmentationMode: v.optional(
      v.intersect([
        SmoothGroupSegmentationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'useInputSegmentation has been deprecated. The configured segment size is always used.',
          ),
        ),
      ]),
    ),
    SendDelayMs: v.optional(
      v.intersect([
        IntegerMin0Max10000Schema,
        v.pipe(
          v.any(),
          v.description('Number of milliseconds to delay the output from the second pipeline.'),
        ),
      ]),
    ),
    SparseTrackType: v.optional(
      v.intersect([
        SmoothGroupSparseTrackTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Identifies the type of data to place in the sparse track:\n- SCTE35: Insert SCTE-35 messages from the source content. With each message, insert an IDR frame to start a new segment.\n- SCTE35_WITHOUT_SEGMENTATION: Insert SCTE-35 messages from the source content. With each message, insert an IDR frame but don't start a new segment.\n- NONE: Don't generate a sparse track for any outputs in this output group.",
          ),
        ),
      ]),
    ),
    StreamManifestBehavior: v.optional(
      v.intersect([
        SmoothGroupStreamManifestBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "When set to send, send stream manifest so publishing point doesn't start until all streams start.",
          ),
        ),
      ]),
    ),
    TimestampOffset: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Timestamp offset for the event.  Only used if timestampOffsetMode is set to useConfiguredOffset.',
          ),
        ),
      ]),
    ),
    TimestampOffsetMode: v.optional(
      v.intersect([
        SmoothGroupTimestampOffsetModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Type of timestamp date offset to use.\n- useEventStartDate: Use the date the event was started as the offset\n- useConfiguredOffset: Use an explicitly configured date as the offset',
          ),
        ),
      ]),
    ),
  }),
  v.description('Ms Smooth Group Settings'),
)

export type MsSmoothGroupSettings = v.InferOutput<typeof MsSmoothGroupSettingsSchema>

export const MultiplexGroupSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Multiplex Group Settings'),
)

export type MultiplexGroupSettings = v.InferOutput<typeof MultiplexGroupSettingsSchema>

export const RtmpAdMarkersSchema = v.pipe(
  v.literal('ON_CUE_POINT_SCTE35'),
  v.description('Rtmp Ad Markers'),
)

export type RtmpAdMarkers = v.InferOutput<typeof RtmpAdMarkersSchema>

export const ListOfRtmpAdMarkersSchema = v.pipe(
  v.array(RtmpAdMarkersSchema),
  v.description('Placeholder documentation for __listOfRtmpAdMarkers'),
)

export type ListOfRtmpAdMarkers = v.InferOutput<typeof ListOfRtmpAdMarkersSchema>

export const AuthenticationSchemeSchema = v.pipe(
  v.picklist(['AKAMAI', 'COMMON']),
  v.description('Authentication Scheme'),
)

export type AuthenticationScheme = v.InferOutput<typeof AuthenticationSchemeSchema>

export const RtmpCacheFullBehaviorSchema = v.pipe(
  v.picklist(['DISCONNECT_IMMEDIATELY', 'WAIT_FOR_SERVER']),
  v.description('Rtmp Cache Full Behavior'),
)

export type RtmpCacheFullBehavior = v.InferOutput<typeof RtmpCacheFullBehaviorSchema>

export const IntegerMin30Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(30)),
  v.description('Placeholder documentation for __integerMin30'),
)

export type IntegerMin30 = v.InferOutput<typeof IntegerMin30Schema>

export const RtmpCaptionDataSchema = v.pipe(
  v.picklist(['ALL', 'FIELD1_608', 'FIELD1_AND_FIELD2_608']),
  v.description('Rtmp Caption Data'),
)

export type RtmpCaptionData = v.InferOutput<typeof RtmpCaptionDataSchema>

export const InputLossActionForRtmpOutSchema = v.pipe(
  v.picklist(['EMIT_OUTPUT', 'PAUSE_OUTPUT']),
  v.description('Input Loss Action For Rtmp Out'),
)

export type InputLossActionForRtmpOut = v.InferOutput<typeof InputLossActionForRtmpOutSchema>

export const RtmpGroupSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AdMarkers: v.intersect([
        ListOfRtmpAdMarkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose the ad marker type for this output group. MediaLive will create a message based on the content of each SCTE-35 message, format it for that marker type, and insert it in the datastream.',
          ),
        ),
      ]),
      AuthenticationScheme: v.intersect([
        AuthenticationSchemeSchema,
        v.pipe(v.any(), v.description('Authentication scheme to use when connecting with CDN')),
      ]),
      CacheFullBehavior: v.intersect([
        RtmpCacheFullBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "Controls behavior when content cache fills up. If remote origin server stalls the RTMP connection and does not accept content fast enough the 'Media Cache' will fill up. When the cache reaches the duration specified by cacheLength the cache will stop accepting new content. If set to disconnectImmediately, the RTMP output will force a disconnect. Clear the media cache, and reconnect after restartDelay seconds. If set to waitForServer, the RTMP output will wait up to 5 minutes to allow the origin server to begin accepting data again.",
          ),
        ),
      ]),
      CacheLength: v.intersect([
        IntegerMin30Schema,
        v.pipe(
          v.any(),
          v.description('Cache length, in seconds, is used to calculate buffer size.'),
        ),
      ]),
      CaptionData: v.intersect([
        RtmpCaptionDataSchema,
        v.pipe(
          v.any(),
          v.description(
            "Controls the types of data that passes to onCaptionInfo outputs.  If set to 'all' then 608 and 708 carried DTVCC data will be passed.  If set to 'field1AndField2608' then DTVCC data will be stripped out, but 608 data from both fields will be passed. If set to 'field1608' then only the data carried in 608 from field 1 video will be passed.",
          ),
        ),
      ]),
      InputLossAction: v.intersect([
        InputLossActionForRtmpOutSchema,
        v.pipe(
          v.any(),
          v.description(
            'Controls the behavior of this RTMP group if input becomes unavailable.\n\n- emitOutput: Emit a slate until input returns.\n- pauseOutput: Stop transmitting data until input returns. This does not close the underlying RTMP connection.',
          ),
        ),
      ]),
      RestartDelay: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Rtmp Group Settings'),
)

export type RtmpGroupSettings = v.InferOutput<typeof RtmpGroupSettingsSchema>

export const InputLossActionForUdpOutSchema = v.pipe(
  v.picklist(['DROP_PROGRAM', 'DROP_TS', 'EMIT_PROGRAM']),
  v.description('Input Loss Action For Udp Out'),
)

export type InputLossActionForUdpOut = v.InferOutput<typeof InputLossActionForUdpOutSchema>

export const UdpTimedMetadataId3FrameSchema = v.pipe(
  v.picklist(['NONE', 'PRIV', 'TDRL']),
  v.description('Udp Timed Metadata Id3 Frame'),
)

export type UdpTimedMetadataId3Frame = v.InferOutput<typeof UdpTimedMetadataId3FrameSchema>

export const UdpGroupSettingsSchema = v.pipe(
  v.partial(
    v.object({
      InputLossAction: v.intersect([
        InputLossActionForUdpOutSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies behavior of last resort when input video is lost, and no more backup inputs are available. When dropTs is selected the entire transport stream will stop being emitted.  When dropProgram is selected the program can be dropped from the transport stream (and replaced with null packets to meet the TS bitrate requirement).  Or, when emitProgram is chosen the transport stream will continue to be produced normally with repeat frames, black frames, or slate frames substituted for the absent input video.',
          ),
        ),
      ]),
      TimedMetadataId3Frame: v.intersect([
        UdpTimedMetadataId3FrameSchema,
        v.pipe(v.any(), v.description('Indicates ID3 frame that has the timecode.')),
      ]),
      TimedMetadataId3Period: v.intersect([
        IntegerMin0Schema,
        v.pipe(v.any(), v.description('Timed Metadata interval in seconds.')),
      ]),
    }),
  ),
  v.description('Udp Group Settings'),
)

export type UdpGroupSettings = v.InferOutput<typeof UdpGroupSettingsSchema>

export const OutputGroupSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ArchiveGroupSettings: v.intersect([ArchiveGroupSettingsSchema, v.any()]),
      FrameCaptureGroupSettings: v.intersect([FrameCaptureGroupSettingsSchema, v.any()]),
      HlsGroupSettings: v.intersect([HlsGroupSettingsSchema, v.any()]),
      MediaPackageGroupSettings: v.intersect([MediaPackageGroupSettingsSchema, v.any()]),
      MsSmoothGroupSettings: v.intersect([MsSmoothGroupSettingsSchema, v.any()]),
      MultiplexGroupSettings: v.intersect([MultiplexGroupSettingsSchema, v.any()]),
      RtmpGroupSettings: v.intersect([RtmpGroupSettingsSchema, v.any()]),
      UdpGroupSettings: v.intersect([UdpGroupSettingsSchema, v.any()]),
    }),
  ),
  v.description('Output Group Settings'),
)

export type OutputGroupSettings = v.InferOutput<typeof OutputGroupSettingsSchema>

export const StringMin1Max255Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.description('Placeholder documentation for __stringMin1Max255'),
)

export type StringMin1Max255 = v.InferOutput<typeof StringMin1Max255Schema>

export const M2tsAbsentInputAudioBehaviorSchema = v.pipe(
  v.picklist(['DROP', 'ENCODE_SILENCE']),
  v.description('M2ts Absent Input Audio Behavior'),
)

export type M2tsAbsentInputAudioBehavior = v.InferOutput<typeof M2tsAbsentInputAudioBehaviorSchema>

export const M2tsAribSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('M2ts Arib'),
)

export type M2tsArib = v.InferOutput<typeof M2tsAribSchema>

export const M2tsAribCaptionsPidControlSchema = v.pipe(
  v.picklist(['AUTO', 'USE_CONFIGURED']),
  v.description('M2ts Arib Captions Pid Control'),
)

export type M2tsAribCaptionsPidControl = v.InferOutput<typeof M2tsAribCaptionsPidControlSchema>

export const M2tsAudioBufferModelSchema = v.pipe(
  v.picklist(['ATSC', 'DVB']),
  v.description('M2ts Audio Buffer Model'),
)

export type M2tsAudioBufferModel = v.InferOutput<typeof M2tsAudioBufferModelSchema>

export const M2tsAudioStreamTypeSchema = v.pipe(
  v.picklist(['ATSC', 'DVB']),
  v.description('M2ts Audio Stream Type'),
)

export type M2tsAudioStreamType = v.InferOutput<typeof M2tsAudioStreamTypeSchema>

export const M2tsBufferModelSchema = v.pipe(
  v.picklist(['MULTIPLEX', 'NONE']),
  v.description('M2ts Buffer Model'),
)

export type M2tsBufferModel = v.InferOutput<typeof M2tsBufferModelSchema>

export const M2tsCcDescriptorSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('M2ts Cc Descriptor'),
)

export type M2tsCcDescriptor = v.InferOutput<typeof M2tsCcDescriptorSchema>

export const IntegerMin0Max65536Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65536)),
  v.description('Placeholder documentation for __integerMin0Max65536'),
)

export type IntegerMin0Max65536 = v.InferOutput<typeof IntegerMin0Max65536Schema>

export const StringMin1Max256Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description('Placeholder documentation for __stringMin1Max256'),
)

export type StringMin1Max256 = v.InferOutput<typeof StringMin1Max256Schema>

export const IntegerMin25Max10000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(25), v.maxValue(10000)),
  v.description('Placeholder documentation for __integerMin25Max10000'),
)

export type IntegerMin25Max10000 = v.InferOutput<typeof IntegerMin25Max10000Schema>

export const DvbNitSettingsSchema = v.pipe(
  v.object({
    NetworkId: v.intersect([
      IntegerMin0Max65536Schema,
      v.pipe(
        v.any(),
        v.description('The numeric value placed in the Network Information Table (NIT).'),
      ),
    ]),
    NetworkName: v.intersect([
      StringMin1Max256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The network name text placed in the networkNameDescriptor inside the Network Information Table. Maximum length is 256 characters.',
        ),
      ),
    ]),
    RepInterval: v.optional(
      v.intersect([
        IntegerMin25Max10000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds between instances of this table in the output transport stream.',
          ),
        ),
      ]),
    ),
  }),
  v.description('DVB Network Information Table (NIT)'),
)

export type DvbNitSettings = v.InferOutput<typeof DvbNitSettingsSchema>

export const DvbSdtOutputSdtSchema = v.pipe(
  v.picklist(['SDT_FOLLOW', 'SDT_FOLLOW_IF_PRESENT', 'SDT_MANUAL', 'SDT_NONE']),
  v.description('Dvb Sdt Output Sdt'),
)

export type DvbSdtOutputSdt = v.InferOutput<typeof DvbSdtOutputSdtSchema>

export const IntegerMin25Max2000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(25), v.maxValue(2000)),
  v.description('Placeholder documentation for __integerMin25Max2000'),
)

export type IntegerMin25Max2000 = v.InferOutput<typeof IntegerMin25Max2000Schema>

export const DvbSdtSettingsSchema = v.pipe(
  v.partial(
    v.object({
      OutputSdt: v.intersect([
        DvbSdtOutputSdtSchema,
        v.pipe(
          v.any(),
          v.description(
            'Selects method of inserting SDT information into output stream. The sdtFollow setting copies SDT information from input stream to output stream. The sdtFollowIfPresent setting copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. The sdtManual setting means user will enter the SDT information. The sdtNone setting means output stream will not contain SDT information.',
          ),
        ),
      ]),
      RepInterval: v.intersect([
        IntegerMin25Max2000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds between instances of this table in the output transport stream.',
          ),
        ),
      ]),
      ServiceName: v.intersect([
        StringMin1Max256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The service name placed in the serviceDescriptor in the Service Description Table. Maximum length is 256 characters.',
          ),
        ),
      ]),
      ServiceProviderName: v.intersect([
        StringMin1Max256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The service provider name placed in the serviceDescriptor in the Service Description Table. Maximum length is 256 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DVB Service Description Table (SDT)'),
)

export type DvbSdtSettings = v.InferOutput<typeof DvbSdtSettingsSchema>

export const IntegerMin1000Max30000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(30000)),
  v.description('Placeholder documentation for __integerMin1000Max30000'),
)

export type IntegerMin1000Max30000 = v.InferOutput<typeof IntegerMin1000Max30000Schema>

export const DvbTdtSettingsSchema = v.pipe(
  v.partial(
    v.object({
      RepInterval: v.intersect([
        IntegerMin1000Max30000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds between instances of this table in the output transport stream.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DVB Time and Date Table (SDT)'),
)

export type DvbTdtSettings = v.InferOutput<typeof DvbTdtSettingsSchema>

export const M2tsEbifControlSchema = v.pipe(
  v.picklist(['NONE', 'PASSTHROUGH']),
  v.description('M2ts Ebif Control'),
)

export type M2tsEbifControl = v.InferOutput<typeof M2tsEbifControlSchema>

export const M2tsAudioIntervalSchema = v.pipe(
  v.picklist(['VIDEO_AND_FIXED_INTERVALS', 'VIDEO_INTERVAL']),
  v.description('M2ts Audio Interval'),
)

export type M2tsAudioInterval = v.InferOutput<typeof M2tsAudioIntervalSchema>

export const M2tsEbpPlacementSchema = v.pipe(
  v.picklist(['VIDEO_AND_AUDIO_PIDS', 'VIDEO_PID']),
  v.description('M2ts Ebp Placement'),
)

export type M2tsEbpPlacement = v.InferOutput<typeof M2tsEbpPlacementSchema>

export const M2tsEsRateInPesSchema = v.pipe(
  v.picklist(['EXCLUDE', 'INCLUDE']),
  v.description('M2ts Es Rate In Pes'),
)

export type M2tsEsRateInPes = v.InferOutput<typeof M2tsEsRateInPesSchema>

export const DoubleMin0Schema = v.pipe(
  v.number(),
  v.description('Placeholder documentation for __doubleMin0'),
)

export type DoubleMin0 = v.InferOutput<typeof DoubleMin0Schema>

export const M2tsKlvSchema = v.pipe(v.picklist(['NONE', 'PASSTHROUGH']), v.description('M2ts Klv'))

export type M2tsKlv = v.InferOutput<typeof M2tsKlvSchema>

export const M2tsNielsenId3BehaviorSchema = v.pipe(
  v.picklist(['NO_PASSTHROUGH', 'PASSTHROUGH']),
  v.description('M2ts Nielsen Id3 Behavior'),
)

export type M2tsNielsenId3Behavior = v.InferOutput<typeof M2tsNielsenId3BehaviorSchema>

export const IntegerMin0Max1000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.description('Placeholder documentation for __integerMin0Max1000'),
)

export type IntegerMin0Max1000 = v.InferOutput<typeof IntegerMin0Max1000Schema>

export const M2tsPcrControlSchema = v.pipe(
  v.picklist(['CONFIGURED_PCR_PERIOD', 'PCR_EVERY_PES_PACKET']),
  v.description('M2ts Pcr Control'),
)

export type M2tsPcrControl = v.InferOutput<typeof M2tsPcrControlSchema>

export const IntegerMin0Max500Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
  v.description('Placeholder documentation for __integerMin0Max500'),
)

export type IntegerMin0Max500 = v.InferOutput<typeof IntegerMin0Max500Schema>

export const IntegerMin0Max65535Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  v.description('Placeholder documentation for __integerMin0Max65535'),
)

export type IntegerMin0Max65535 = v.InferOutput<typeof IntegerMin0Max65535Schema>

export const M2tsRateModeSchema = v.pipe(
  v.picklist(['CBR', 'VBR']),
  v.description('M2ts Rate Mode'),
)

export type M2tsRateMode = v.InferOutput<typeof M2tsRateModeSchema>

export const M2tsScte35ControlSchema = v.pipe(
  v.picklist(['NONE', 'PASSTHROUGH']),
  v.description('M2ts Scte35 Control'),
)

export type M2tsScte35Control = v.InferOutput<typeof M2tsScte35ControlSchema>

export const M2tsSegmentationMarkersSchema = v.pipe(
  v.picklist(['EBP', 'EBP_LEGACY', 'NONE', 'PSI_SEGSTART', 'RAI_ADAPT', 'RAI_SEGSTART']),
  v.description('M2ts Segmentation Markers'),
)

export type M2tsSegmentationMarkers = v.InferOutput<typeof M2tsSegmentationMarkersSchema>

export const M2tsSegmentationStyleSchema = v.pipe(
  v.picklist(['MAINTAIN_CADENCE', 'RESET_CADENCE']),
  v.description('M2ts Segmentation Style'),
)

export type M2tsSegmentationStyle = v.InferOutput<typeof M2tsSegmentationStyleSchema>

export const DoubleMin1Schema = v.pipe(
  v.number(),
  v.description('Placeholder documentation for __doubleMin1'),
)

export type DoubleMin1 = v.InferOutput<typeof DoubleMin1Schema>

export const M2tsTimedMetadataBehaviorSchema = v.pipe(
  v.picklist(['NO_PASSTHROUGH', 'PASSTHROUGH']),
  v.description('M2ts Timed Metadata Behavior'),
)

export type M2tsTimedMetadataBehavior = v.InferOutput<typeof M2tsTimedMetadataBehaviorSchema>

export const DoubleMin0Max5000Schema = v.pipe(
  v.number(),
  v.description('Placeholder documentation for __doubleMin0Max5000'),
)

export type DoubleMin0Max5000 = v.InferOutput<typeof DoubleMin0Max5000Schema>

export const M2tsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AbsentInputAudioBehavior: v.intersect([
        M2tsAbsentInputAudioBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to drop, output audio streams will be removed from the program if the selected input audio stream is removed from the input. This allows the output audio configuration to dynamically change based on input configuration. If this is set to encodeSilence, all output audio streams will output encoded silence when not connected to an active input stream.',
          ),
        ),
      ]),
      Arib: v.intersect([
        M2tsAribSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to enabled, uses ARIB-compliant field muxing and removes video descriptor.',
          ),
        ),
      ]),
      AribCaptionsPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for ARIB Captions in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      AribCaptionsPidControl: v.intersect([
        M2tsAribCaptionsPidControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to auto, pid number used for ARIB Captions will be auto-selected from unused pids.  If set to useConfigured, ARIB Captions will be on the configured pid number.',
          ),
        ),
      ]),
      AudioBufferModel: v.intersect([
        M2tsAudioBufferModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to dvb, uses DVB buffer model for Dolby Digital audio.  When set to atsc, the ATSC model is used.',
          ),
        ),
      ]),
      AudioFramesPerPes: v.intersect([
        IntegerMin0Schema,
        v.pipe(v.any(), v.description('The number of audio frames to insert for each PES packet.')),
      ]),
      AudioPids: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      AudioStreamType: v.intersect([
        M2tsAudioStreamTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to atsc, uses stream type = 0x81 for AC3 and stream type = 0x87 for EAC3. When set to dvb, uses stream type = 0x06.',
          ),
        ),
      ]),
      Bitrate: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'The output bitrate of the transport stream in bits per second. Setting to 0 lets the muxer automatically determine the appropriate bitrate.',
          ),
        ),
      ]),
      BufferModel: v.intersect([
        M2tsBufferModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Controls the timing accuracy for output network traffic. Leave as MULTIPLEX to ensure accurate network packet timing. Or set to NONE, which might result in lower latency but will result in more variability in output network packet timing. This variability might cause interruptions, jitter, or bursty behavior in your playback or receiving devices.',
          ),
        ),
      ]),
      CcDescriptor: v.intersect([
        M2tsCcDescriptorSchema,
        v.pipe(
          v.any(),
          v.description('When set to enabled, generates captionServiceDescriptor in PMT.'),
        ),
      ]),
      DvbNitSettings: v.intersect([
        DvbNitSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Inserts DVB Network Information Table (NIT) at the specified table repetition interval.',
          ),
        ),
      ]),
      DvbSdtSettings: v.intersect([
        DvbSdtSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Inserts DVB Service Description Table (SDT) at the specified table repetition interval.',
          ),
        ),
      ]),
      DvbSubPids: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for input source DVB Subtitle data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      DvbTdtSettings: v.intersect([
        DvbTdtSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Inserts DVB Time and Date Table (TDT) at the specified table repetition interval.',
          ),
        ),
      ]),
      DvbTeletextPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for input source DVB Teletext data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      Ebif: v.intersect([
        M2tsEbifControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to passthrough, passes any EBIF data from the input source to this output.',
          ),
        ),
      ]),
      EbpAudioInterval: v.intersect([
        M2tsAudioIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When videoAndFixedIntervals is selected, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. Only available when EBP Cablelabs segmentation markers are selected.  Partitions 1 and 2 will always follow the video interval.',
          ),
        ),
      ]),
      EbpLookaheadMs: v.intersect([
        IntegerMin0Max10000Schema,
        v.pipe(
          v.any(),
          v.description(
            'When set, enforces that Encoder Boundary Points do not come within the specified time interval of each other by looking ahead at input video. If another EBP is going to come in within the specified time interval, the current EBP is not emitted, and the segment is "stretched" to the next marker.  The lookahead value does not add latency to the system. The Live Event must be configured elsewhere to create sufficient latency to make the lookahead accurate.',
          ),
        ),
      ]),
      EbpPlacement: v.intersect([
        M2tsEbpPlacementSchema,
        v.pipe(
          v.any(),
          v.description(
            'Controls placement of EBP on Audio PIDs. If set to videoAndAudioPids, EBP markers will be placed on the video PID and all audio PIDs.  If set to videoPid, EBP markers will be placed on only the video PID.',
          ),
        ),
      ]),
      EcmPid: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This field is unused and deprecated.')),
      ]),
      EsRateInPes: v.intersect([
        M2tsEsRateInPesSchema,
        v.pipe(v.any(), v.description('Include or exclude the ES Rate field in the PES header.')),
      ]),
      EtvPlatformPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for input source ETV Platform data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      EtvSignalPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for input source ETV Signal data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      FragmentTime: v.intersect([
        DoubleMin0Schema,
        v.pipe(
          v.any(),
          v.description('The length in seconds of each fragment. Only used with EBP markers.'),
        ),
      ]),
      Klv: v.intersect([
        M2tsKlvSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to passthrough, passes any KLV data from the input source to this output.',
          ),
        ),
      ]),
      KlvDataPids: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for input source KLV data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      NielsenId3Behavior: v.intersect([
        M2tsNielsenId3BehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
          ),
        ),
      ]),
      NullPacketBitrate: v.intersect([
        DoubleMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Value in bits per second of extra null packets to insert into the transport stream. This can be used if a downstream encryption system requires periodic null packets.',
          ),
        ),
      ]),
      PatInterval: v.intersect([
        IntegerMin0Max1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds between instances of this table in the output transport stream.  Valid values are 0, 10..1000.',
          ),
        ),
      ]),
      PcrControl: v.intersect([
        M2tsPcrControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
          ),
        ),
      ]),
      PcrPeriod: v.intersect([
        IntegerMin0Max500Schema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum time in milliseconds between Program Clock Reference (PCRs) inserted into the transport stream.',
          ),
        ),
      ]),
      PcrPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      PmtInterval: v.intersect([
        IntegerMin0Max1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds between instances of this table in the output transport stream. Valid values are 0, 10..1000.',
          ),
        ),
      ]),
      PmtPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered as a decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      ProgramNum: v.intersect([
        IntegerMin0Max65535Schema,
        v.pipe(
          v.any(),
          v.description('The value of the program number field in the Program Map Table.'),
        ),
      ]),
      RateMode: v.intersect([
        M2tsRateModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When vbr, does not insert null packets into transport stream to fill specified bitrate. The bitrate setting acts as the maximum bitrate when vbr is set.',
          ),
        ),
      ]),
      Scte27Pids: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for input source SCTE-27 data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      Scte35Control: v.intersect([
        M2tsScte35ControlSchema,
        v.pipe(
          v.any(),
          v.description('Optionally pass SCTE-35 signals from the input source to this output.'),
        ),
      ]),
      Scte35Pid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      SegmentationMarkers: v.intersect([
        M2tsSegmentationMarkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Inserts segmentation markers at each segmentationTime period. raiSegstart sets the Random Access Indicator bit in the adaptation field. raiAdapt sets the RAI bit and adds the current timecode in the private data bytes. psiSegstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebpLegacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
          ),
        ),
      ]),
      SegmentationStyle: v.intersect([
        M2tsSegmentationStyleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted.\n\nWhen a segmentation style of "resetCadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of $segmentationTime seconds.\n\nWhen a segmentation style of "maintainCadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentationTime seconds. Note that EBP lookahead is a slight exception to this rule.',
          ),
        ),
      ]),
      SegmentationTime: v.intersect([
        DoubleMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The length in seconds of each segment. Required unless markers is set to _none_.',
          ),
        ),
      ]),
      TimedMetadataBehavior: v.intersect([
        M2tsTimedMetadataBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to passthrough, timed metadata will be passed through from input to output.',
          ),
        ),
      ]),
      TimedMetadataPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      TransportStreamId: v.intersect([
        IntegerMin0Max65535Schema,
        v.pipe(
          v.any(),
          v.description('The value of the transport stream ID field in the Program Map Table.'),
        ),
      ]),
      VideoPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      Scte35PrerollPullupMilliseconds: v.intersect([
        DoubleMin0Max5000Schema,
        v.pipe(
          v.any(),
          v.description(
            "Defines the amount SCTE-35 preroll will be increased (in milliseconds) on the output. Preroll is the amount of time between the presence of a SCTE-35 indication in a transport stream and the PTS of the video frame it references. Zero means don't add pullup (it doesn't mean set the preroll to zero). Negative pullup is not supported, which means that you can't make the preroll shorter. Be aware that latency in the output will increase by the pullup amount.",
          ),
        ),
      ]),
    }),
  ),
  v.description('M2ts Settings'),
)

export type M2tsSettings = v.InferOutput<typeof M2tsSettingsSchema>

export const RawSettingsSchema = v.pipe(v.partial(v.object({})), v.description('Raw Settings'))

export type RawSettings = v.InferOutput<typeof RawSettingsSchema>

export const ArchiveContainerSettingsSchema = v.pipe(
  v.partial(
    v.object({
      M2tsSettings: v.intersect([M2tsSettingsSchema, v.any()]),
      RawSettings: v.intersect([RawSettingsSchema, v.any()]),
    }),
  ),
  v.description('Archive Container Settings'),
)

export type ArchiveContainerSettings = v.InferOutput<typeof ArchiveContainerSettingsSchema>

export const ArchiveOutputSettingsSchema = v.pipe(
  v.object({
    ContainerSettings: v.intersect([
      ArchiveContainerSettingsSchema,
      v.pipe(v.any(), v.description('Settings specific to the container type of the file.')),
    ]),
    Extension: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Output file extension. If excluded, this will be auto-selected from the container type.',
          ),
        ),
      ]),
    ),
    NameModifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'String concatenated to the end of the destination filename.  Required for multiple outputs of the same type.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Archive Output Settings'),
)

export type ArchiveOutputSettings = v.InferOutput<typeof ArchiveOutputSettingsSchema>

export const FrameCaptureOutputSettingsSchema = v.pipe(
  v.partial(
    v.object({
      NameModifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Required if the output group contains more than one output. This modifier forms part of the output file name.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Frame Capture Output Settings'),
)

export type FrameCaptureOutputSettings = v.InferOutput<typeof FrameCaptureOutputSettingsSchema>

export const HlsH265PackagingTypeSchema = v.pipe(
  v.picklist(['HEV1', 'HVC1']),
  v.description('Hls H265 Packaging Type'),
)

export type HlsH265PackagingType = v.InferOutput<typeof HlsH265PackagingTypeSchema>

export const AudioOnlyHlsTrackTypeSchema = v.pipe(
  v.picklist([
    'ALTERNATE_AUDIO_AUTO_SELECT',
    'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT',
    'ALTERNATE_AUDIO_NOT_AUTO_SELECT',
    'AUDIO_ONLY_VARIANT_STREAM',
  ]),
  v.description('Audio Only Hls Track Type'),
)

export type AudioOnlyHlsTrackType = v.InferOutput<typeof AudioOnlyHlsTrackTypeSchema>

export const AudioOnlyHlsSegmentTypeSchema = v.pipe(
  v.picklist(['AAC', 'FMP4']),
  v.description('Audio Only Hls Segment Type'),
)

export type AudioOnlyHlsSegmentType = v.InferOutput<typeof AudioOnlyHlsSegmentTypeSchema>

export const AudioOnlyHlsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AudioGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the group to which the audio Rendition belongs.')),
      ]),
      AudioOnlyImage: v.intersect([
        InputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. Specifies the .jpg or .png image to use as the cover art for an audio-only output. We recommend a low bit-size file because the image increases the output audio bandwidth.\n\nThe image is attached to the audio as an ID3 tag, frame type APIC, picture type 0x10, as per the "ID3 tag version 2.4.0 - Native Frames" standard.',
          ),
        ),
      ]),
      AudioTrackType: v.intersect([
        AudioOnlyHlsTrackTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Four types of audio-only tracks are supported:\n\nAudio-Only Variant Stream\nThe client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest.\n\nAlternate Audio, Auto Select, Default\nAlternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES\n\nAlternate Audio, Auto Select, Not Default\nAlternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES\n\nAlternate Audio, not Auto Select\nAlternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
          ),
        ),
      ]),
      SegmentType: v.intersect([
        AudioOnlyHlsSegmentTypeSchema,
        v.pipe(v.any(), v.description('Specifies the segment type.')),
      ]),
    }),
  ),
  v.description('Audio Only Hls Settings'),
)

export type AudioOnlyHlsSettings = v.InferOutput<typeof AudioOnlyHlsSettingsSchema>

export const Fmp4NielsenId3BehaviorSchema = v.pipe(
  v.picklist(['NO_PASSTHROUGH', 'PASSTHROUGH']),
  v.description('Fmp4 Nielsen Id3 Behavior'),
)

export type Fmp4NielsenId3Behavior = v.InferOutput<typeof Fmp4NielsenId3BehaviorSchema>

export const Fmp4TimedMetadataBehaviorSchema = v.pipe(
  v.picklist(['NO_PASSTHROUGH', 'PASSTHROUGH']),
  v.description('Fmp4 Timed Metadata Behavior'),
)

export type Fmp4TimedMetadataBehavior = v.InferOutput<typeof Fmp4TimedMetadataBehaviorSchema>

export const Fmp4HlsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AudioRenditionSets: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
          ),
        ),
      ]),
      NielsenId3Behavior: v.intersect([
        Fmp4NielsenId3BehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
          ),
        ),
      ]),
      TimedMetadataBehavior: v.intersect([
        Fmp4TimedMetadataBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to passthrough, timed metadata is passed through from input to output.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Fmp4 Hls Settings'),
)

export type Fmp4HlsSettings = v.InferOutput<typeof Fmp4HlsSettingsSchema>

export const FrameCaptureHlsSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Frame Capture Hls Settings'),
)

export type FrameCaptureHlsSettings = v.InferOutput<typeof FrameCaptureHlsSettingsSchema>

export const M3u8NielsenId3BehaviorSchema = v.pipe(
  v.picklist(['NO_PASSTHROUGH', 'PASSTHROUGH']),
  v.description('M3u8 Nielsen Id3 Behavior'),
)

export type M3u8NielsenId3Behavior = v.InferOutput<typeof M3u8NielsenId3BehaviorSchema>

export const M3u8PcrControlSchema = v.pipe(
  v.picklist(['CONFIGURED_PCR_PERIOD', 'PCR_EVERY_PES_PACKET']),
  v.description('M3u8 Pcr Control'),
)

export type M3u8PcrControl = v.InferOutput<typeof M3u8PcrControlSchema>

export const M3u8Scte35BehaviorSchema = v.pipe(
  v.picklist(['NO_PASSTHROUGH', 'PASSTHROUGH']),
  v.description('M3u8 Scte35 Behavior'),
)

export type M3u8Scte35Behavior = v.InferOutput<typeof M3u8Scte35BehaviorSchema>

export const M3u8TimedMetadataBehaviorSchema = v.pipe(
  v.picklist(['NO_PASSTHROUGH', 'PASSTHROUGH']),
  v.description('M3u8 Timed Metadata Behavior'),
)

export type M3u8TimedMetadataBehavior = v.InferOutput<typeof M3u8TimedMetadataBehaviorSchema>

export const M3u8SettingsSchema = v.pipe(
  v.partial(
    v.object({
      AudioFramesPerPes: v.intersect([
        IntegerMin0Schema,
        v.pipe(v.any(), v.description('The number of audio frames to insert for each PES packet.')),
      ]),
      AudioPids: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.',
          ),
        ),
      ]),
      EcmPid: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This parameter is unused and deprecated.')),
      ]),
      NielsenId3Behavior: v.intersect([
        M3u8NielsenId3BehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
          ),
        ),
      ]),
      PatInterval: v.intersect([
        IntegerMin0Max1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds between instances of this table in the output transport stream. A value of \\"0\\" writes out the PMT once per segment file.',
          ),
        ),
      ]),
      PcrControl: v.intersect([
        M3u8PcrControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
          ),
        ),
      ]),
      PcrPeriod: v.intersect([
        IntegerMin0Max500Schema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum time in milliseconds between Program Clock References (PCRs) inserted into the transport stream.',
          ),
        ),
      ]),
      PcrPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID. Can be entered as a decimal or hexadecimal value.',
          ),
        ),
      ]),
      PmtInterval: v.intersect([
        IntegerMin0Max1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds between instances of this table in the output transport stream. A value of \\"0\\" writes out the PMT once per segment file.',
          ),
        ),
      ]),
      PmtPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered as a decimal or hexadecimal value.',
          ),
        ),
      ]),
      ProgramNum: v.intersect([
        IntegerMin0Max65535Schema,
        v.pipe(
          v.any(),
          v.description('The value of the program number field in the Program Map Table.'),
        ),
      ]),
      Scte35Behavior: v.intersect([
        M3u8Scte35BehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to passthrough, passes any SCTE-35 signals from the input source to this output.',
          ),
        ),
      ]),
      Scte35Pid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a decimal or hexadecimal value.',
          ),
        ),
      ]),
      TimedMetadataBehavior: v.intersect([
        M3u8TimedMetadataBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to passthrough, timed metadata is passed through from input to output.',
          ),
        ),
      ]),
      TimedMetadataPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          ),
        ),
      ]),
      TransportStreamId: v.intersect([
        IntegerMin0Max65535Schema,
        v.pipe(
          v.any(),
          v.description('The value of the transport stream ID field in the Program Map Table.'),
        ),
      ]),
      VideoPid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered as a decimal or hexadecimal value.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Settings information for the .m3u8 container'),
)

export type M3u8Settings = v.InferOutput<typeof M3u8SettingsSchema>

export const StandardHlsSettingsSchema = v.pipe(
  v.object({
    AudioRenditionSets: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
          ),
        ),
      ]),
    ),
    M3u8Settings: v.intersect([M3u8SettingsSchema, v.any()]),
  }),
  v.description('Standard Hls Settings'),
)

export type StandardHlsSettings = v.InferOutput<typeof StandardHlsSettingsSchema>

export const HlsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AudioOnlyHlsSettings: v.intersect([AudioOnlyHlsSettingsSchema, v.any()]),
      Fmp4HlsSettings: v.intersect([Fmp4HlsSettingsSchema, v.any()]),
      FrameCaptureHlsSettings: v.intersect([FrameCaptureHlsSettingsSchema, v.any()]),
      StandardHlsSettings: v.intersect([StandardHlsSettingsSchema, v.any()]),
    }),
  ),
  v.description('Hls Settings'),
)

export type HlsSettings = v.InferOutput<typeof HlsSettingsSchema>

export const HlsOutputSettingsSchema = v.pipe(
  v.object({
    H265PackagingType: v.optional(
      v.intersect([
        HlsH265PackagingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Only applicable when this output is referencing an H.265 video description.\nSpecifies whether MP4 segments should be packaged as HEV1 or HVC1.',
          ),
        ),
      ]),
    ),
    HlsSettings: v.intersect([
      HlsSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Settings regarding the underlying stream. These settings are different for audio-only outputs.',
        ),
      ),
    ]),
    NameModifier: v.optional(
      v.intersect([
        StringMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'String concatenated to the end of the destination filename. Accepts \\"Format Identifiers\\":#formatIdentifierParameters.',
          ),
        ),
      ]),
    ),
    SegmentModifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('String concatenated to end of segment filenames.')),
      ]),
    ),
  }),
  v.description('Hls Output Settings'),
)

export type HlsOutputSettings = v.InferOutput<typeof HlsOutputSettingsSchema>

export const MediaPackageOutputSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Media Package Output Settings'),
)

export type MediaPackageOutputSettings = v.InferOutput<typeof MediaPackageOutputSettingsSchema>

export const MsSmoothH265PackagingTypeSchema = v.pipe(
  v.picklist(['HEV1', 'HVC1']),
  v.description('Ms Smooth H265 Packaging Type'),
)

export type MsSmoothH265PackagingType = v.InferOutput<typeof MsSmoothH265PackagingTypeSchema>

export const MsSmoothOutputSettingsSchema = v.pipe(
  v.partial(
    v.object({
      H265PackagingType: v.intersect([
        MsSmoothH265PackagingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Only applicable when this output is referencing an H.265 video description.\nSpecifies whether MP4 segments should be packaged as HEV1 or HVC1.',
          ),
        ),
      ]),
      NameModifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'String concatenated to the end of the destination filename.  Required for multiple outputs of the same type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Ms Smooth Output Settings'),
)

export type MsSmoothOutputSettings = v.InferOutput<typeof MsSmoothOutputSettingsSchema>

export const MultiplexOutputSettingsSchema = v.pipe(
  v.object({
    Destination: v.intersect([
      OutputLocationRefSchema,
      v.pipe(v.any(), v.description('Destination is a Multiplex.')),
    ]),
  }),
  v.description('Multiplex Output Settings'),
)

export type MultiplexOutputSettings = v.InferOutput<typeof MultiplexOutputSettingsSchema>

export const RtmpOutputCertificateModeSchema = v.pipe(
  v.picklist(['SELF_SIGNED', 'VERIFY_AUTHENTICITY']),
  v.description('Rtmp Output Certificate Mode'),
)

export type RtmpOutputCertificateMode = v.InferOutput<typeof RtmpOutputCertificateModeSchema>

export const RtmpOutputSettingsSchema = v.pipe(
  v.object({
    CertificateMode: v.optional(
      v.intersect([
        RtmpOutputCertificateModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to verifyAuthenticity, verify the tls certificate chain to a trusted Certificate Authority (CA).  This will cause rtmps outputs with self-signed certificates to fail.',
          ),
        ),
      ]),
    ),
    ConnectionRetryInterval: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of seconds to wait before retrying a connection to the Flash Media server if the connection is lost.',
          ),
        ),
      ]),
    ),
    Destination: v.intersect([
      OutputLocationRefSchema,
      v.pipe(
        v.any(),
        v.description(
          'The RTMP endpoint excluding the stream name (eg. rtmp://host/appname). For connection to Akamai, a username and password must be supplied. URI fields accept format identifiers.',
        ),
      ),
    ]),
    NumRetries: v.optional(
      v.intersect([IntegerMin0Schema, v.pipe(v.any(), v.description('Number of retry attempts.'))]),
    ),
  }),
  v.description('Rtmp Output Settings'),
)

export type RtmpOutputSettings = v.InferOutput<typeof RtmpOutputSettingsSchema>

export const UdpContainerSettingsSchema = v.pipe(
  v.partial(v.object({ M2tsSettings: v.intersect([M2tsSettingsSchema, v.any()]) })),
  v.description('Udp Container Settings'),
)

export type UdpContainerSettings = v.InferOutput<typeof UdpContainerSettingsSchema>

export const IntegerMin4Max20Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(4), v.maxValue(20)),
  v.description('Placeholder documentation for __integerMin4Max20'),
)

export type IntegerMin4Max20 = v.InferOutput<typeof IntegerMin4Max20Schema>

export const FecOutputIncludeFecSchema = v.pipe(
  v.picklist(['COLUMN', 'COLUMN_AND_ROW']),
  v.description('Fec Output Include Fec'),
)

export type FecOutputIncludeFec = v.InferOutput<typeof FecOutputIncludeFecSchema>

export const IntegerMin1Max20Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
  v.description('Placeholder documentation for __integerMin1Max20'),
)

export type IntegerMin1Max20 = v.InferOutput<typeof IntegerMin1Max20Schema>

export const FecOutputSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ColumnDepth: v.intersect([
        IntegerMin4Max20Schema,
        v.pipe(
          v.any(),
          v.description(
            'Parameter D from SMPTE 2022-1. The height of the FEC protection matrix.  The number of transport stream packets per column error correction packet. Must be between 4 and 20, inclusive.',
          ),
        ),
      ]),
      IncludeFec: v.intersect([
        FecOutputIncludeFecSchema,
        v.pipe(v.any(), v.description('Enables column only or column and row based FEC')),
      ]),
      RowLength: v.intersect([
        IntegerMin1Max20Schema,
        v.pipe(
          v.any(),
          v.description(
            'Parameter L from SMPTE 2022-1. The width of the FEC protection matrix.  Must be between 1 and 20, inclusive. If only Column FEC is used, then larger values increase robustness.  If Row FEC is used, then this is the number of transport stream packets per row error correction packet, and the value must be between 4 and 20, inclusive, if includeFec is columnAndRow. If includeFec is column, this value must be 1 to 20, inclusive.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Fec Output Settings'),
)

export type FecOutputSettings = v.InferOutput<typeof FecOutputSettingsSchema>

export const UdpOutputSettingsSchema = v.pipe(
  v.object({
    BufferMsec: v.optional(
      v.intersect([
        IntegerMin0Max10000Schema,
        v.pipe(
          v.any(),
          v.description(
            'UDP output buffering in milliseconds. Larger values increase latency through the transcoder but simultaneously assist the transcoder in maintaining a constant, low-jitter UDP/RTP output while accommodating clock recovery, input switching, input disruptions, picture reordering, etc.',
          ),
        ),
      ]),
    ),
    ContainerSettings: v.intersect([UdpContainerSettingsSchema, v.any()]),
    Destination: v.intersect([
      OutputLocationRefSchema,
      v.pipe(
        v.any(),
        v.description(
          'Destination address and port number for RTP or UDP packets. Can be unicast or multicast RTP or UDP (eg. rtp://239.10.10.10:5001 or udp://10.100.100.100:5002).',
        ),
      ),
    ]),
    FecOutputSettings: v.optional(
      v.intersect([
        FecOutputSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings for enabling and adjusting Forward Error Correction on UDP outputs.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Udp Output Settings'),
)

export type UdpOutputSettings = v.InferOutput<typeof UdpOutputSettingsSchema>

export const OutputSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ArchiveOutputSettings: v.intersect([ArchiveOutputSettingsSchema, v.any()]),
      FrameCaptureOutputSettings: v.intersect([FrameCaptureOutputSettingsSchema, v.any()]),
      HlsOutputSettings: v.intersect([HlsOutputSettingsSchema, v.any()]),
      MediaPackageOutputSettings: v.intersect([MediaPackageOutputSettingsSchema, v.any()]),
      MsSmoothOutputSettings: v.intersect([MsSmoothOutputSettingsSchema, v.any()]),
      MultiplexOutputSettings: v.intersect([MultiplexOutputSettingsSchema, v.any()]),
      RtmpOutputSettings: v.intersect([RtmpOutputSettingsSchema, v.any()]),
      UdpOutputSettings: v.intersect([UdpOutputSettingsSchema, v.any()]),
    }),
  ),
  v.description('Output Settings'),
)

export type OutputSettings = v.InferOutput<typeof OutputSettingsSchema>

export const OutputSchema = v.pipe(
  v.object({
    AudioDescriptionNames: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of the AudioDescriptions used as audio sources for this output.',
          ),
        ),
      ]),
    ),
    CaptionDescriptionNames: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of the CaptionDescriptions used as caption sources for this output.',
          ),
        ),
      ]),
    ),
    OutputName: v.optional(
      v.intersect([
        StringMin1Max255Schema,
        v.pipe(v.any(), v.description('The name used to identify an output.')),
      ]),
    ),
    OutputSettings: v.intersect([
      OutputSettingsSchema,
      v.pipe(v.any(), v.description('Output type-specific settings.')),
    ]),
    VideoDescriptionName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the VideoDescription used as the source for this output.'),
        ),
      ]),
    ),
  }),
  v.description('Output settings. There can be multiple outputs within a group.'),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const ListOfOutputSchema = v.pipe(
  v.array(OutputSchema),
  v.description('Placeholder documentation for __listOfOutput'),
)

export type ListOfOutput = v.InferOutput<typeof ListOfOutputSchema>

export const OutputGroupSchema = v.pipe(
  v.object({
    Name: v.optional(
      v.intersect([
        StringMax32Schema,
        v.pipe(v.any(), v.description('Custom output group name optionally defined by the user.')),
      ]),
    ),
    OutputGroupSettings: v.intersect([
      OutputGroupSettingsSchema,
      v.pipe(v.any(), v.description('Settings associated with the output group.')),
    ]),
    Outputs: v.intersect([ListOfOutputSchema, v.any()]),
  }),
  v.description(
    'Output groups for this Live Event. Output groups contain information about where streams should be distributed.',
  ),
)

export type OutputGroup = v.InferOutput<typeof OutputGroupSchema>

export const ListOfOutputGroupSchema = v.pipe(
  v.array(OutputGroupSchema),
  v.description('Placeholder documentation for __listOfOutputGroup'),
)

export type ListOfOutputGroup = v.InferOutput<typeof ListOfOutputGroupSchema>

export const TimecodeConfigSourceSchema = v.pipe(
  v.picklist(['EMBEDDED', 'SYSTEMCLOCK', 'ZEROBASED']),
  v.description('Timecode Config Source'),
)

export type TimecodeConfigSource = v.InferOutput<typeof TimecodeConfigSourceSchema>

export const IntegerMin1Max1000000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
  v.description('Placeholder documentation for __integerMin1Max1000000'),
)

export type IntegerMin1Max1000000 = v.InferOutput<typeof IntegerMin1Max1000000Schema>

export const TimecodeConfigSchema = v.pipe(
  v.object({
    Source: v.intersect([
      TimecodeConfigSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifies the source for the timecode that will be associated with the events outputs.\n-Embedded (embedded): Initialize the output timecode with timecode from the the source.  If no embedded timecode is detected in the source, the system falls back to using "Start at 0" (zerobased).\n-System Clock (systemclock): Use the UTC time.\n-Start at 0 (zerobased): The time of the first frame of the event will be 00:00:00:00.',
        ),
      ),
    ]),
    SyncThreshold: v.optional(
      v.intersect([
        IntegerMin1Max1000000Schema,
        v.pipe(
          v.any(),
          v.description(
            'Threshold in frames beyond which output timecode is resynchronized to the input timecode. Discrepancies below this threshold are permitted to avoid unnecessary discontinuities in the output timecode. No timecode sync when this is not specified.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Timecode Config'),
)

export type TimecodeConfig = v.InferOutput<typeof TimecodeConfigSchema>

export const IntegerMin1Max3600000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3600000)),
  v.description('Placeholder documentation for __integerMin1Max3600000'),
)

export type IntegerMin1Max3600000 = v.InferOutput<typeof IntegerMin1Max3600000Schema>

export const FrameCaptureIntervalUnitSchema = v.pipe(
  v.picklist(['MILLISECONDS', 'SECONDS']),
  v.description('Frame Capture Interval Unit'),
)

export type FrameCaptureIntervalUnit = v.InferOutput<typeof FrameCaptureIntervalUnitSchema>

export const TimecodeBurninFontSizeSchema = v.pipe(
  v.picklist(['EXTRA_SMALL_10', 'LARGE_48', 'MEDIUM_32', 'SMALL_16']),
  v.description('Timecode Burnin Font Size'),
)

export type TimecodeBurninFontSize = v.InferOutput<typeof TimecodeBurninFontSizeSchema>

export const TimecodeBurninPositionSchema = v.pipe(
  v.picklist([
    'BOTTOM_CENTER',
    'BOTTOM_LEFT',
    'BOTTOM_RIGHT',
    'MIDDLE_CENTER',
    'MIDDLE_LEFT',
    'MIDDLE_RIGHT',
    'TOP_CENTER',
    'TOP_LEFT',
    'TOP_RIGHT',
  ]),
  v.description('Timecode Burnin Position'),
)

export type TimecodeBurninPosition = v.InferOutput<typeof TimecodeBurninPositionSchema>

export const TimecodeBurninSettingsSchema = v.pipe(
  v.object({
    FontSize: v.intersect([
      TimecodeBurninFontSizeSchema,
      v.pipe(v.any(), v.description('Choose a timecode burn-in font size')),
    ]),
    Position: v.intersect([
      TimecodeBurninPositionSchema,
      v.pipe(v.any(), v.description('Choose a timecode burn-in output position')),
    ]),
    Prefix: v.optional(
      v.intersect([
        StringMax255Schema,
        v.pipe(v.any(), v.description('Create a timecode burn-in prefix (optional)')),
      ]),
    ),
  }),
  v.description('Timecode Burnin Settings'),
)

export type TimecodeBurninSettings = v.InferOutput<typeof TimecodeBurninSettingsSchema>

export const FrameCaptureSettingsSchema = v.pipe(
  v.partial(
    v.object({
      CaptureInterval: v.intersect([
        IntegerMin1Max3600000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The frequency at which to capture frames for inclusion in the output. May be specified in either seconds or milliseconds, as specified by captureIntervalUnits.',
          ),
        ),
      ]),
      CaptureIntervalUnits: v.intersect([
        FrameCaptureIntervalUnitSchema,
        v.pipe(v.any(), v.description('Unit for the frame capture interval.')),
      ]),
      TimecodeBurninSettings: v.intersect([
        TimecodeBurninSettingsSchema,
        v.pipe(v.any(), v.description('Timecode burn-in settings')),
      ]),
    }),
  ),
  v.description('Frame Capture Settings'),
)

export type FrameCaptureSettings = v.InferOutput<typeof FrameCaptureSettingsSchema>

export const H264AdaptiveQuantizationSchema = v.pipe(
  v.picklist(['AUTO', 'HIGH', 'HIGHER', 'LOW', 'MAX', 'MEDIUM', 'OFF']),
  v.description('H264 Adaptive Quantization'),
)

export type H264AdaptiveQuantization = v.InferOutput<typeof H264AdaptiveQuantizationSchema>

export const AfdSignalingSchema = v.pipe(
  v.picklist(['AUTO', 'FIXED', 'NONE']),
  v.description('Afd Signaling'),
)

export type AfdSignaling = v.InferOutput<typeof AfdSignalingSchema>

export const IntegerMin1000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1000)),
  v.description('Placeholder documentation for __integerMin1000'),
)

export type IntegerMin1000 = v.InferOutput<typeof IntegerMin1000Schema>

export const H264ColorMetadataSchema = v.pipe(
  v.picklist(['IGNORE', 'INSERT']),
  v.description('H264 Color Metadata'),
)

export type H264ColorMetadata = v.InferOutput<typeof H264ColorMetadataSchema>

export const ColorSpacePassthroughSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Passthrough applies no color space conversion to the output'),
)

export type ColorSpacePassthroughSettings = v.InferOutput<
  typeof ColorSpacePassthroughSettingsSchema
>

export const Rec601SettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Rec601 Settings'),
)

export type Rec601Settings = v.InferOutput<typeof Rec601SettingsSchema>

export const Rec709SettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Rec709 Settings'),
)

export type Rec709Settings = v.InferOutput<typeof Rec709SettingsSchema>

export const H264ColorSpaceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ColorSpacePassthroughSettings: v.intersect([ColorSpacePassthroughSettingsSchema, v.any()]),
      Rec601Settings: v.intersect([Rec601SettingsSchema, v.any()]),
      Rec709Settings: v.intersect([Rec709SettingsSchema, v.any()]),
    }),
  ),
  v.description('H264 Color Space Settings'),
)

export type H264ColorSpaceSettings = v.InferOutput<typeof H264ColorSpaceSettingsSchema>

export const H264EntropyEncodingSchema = v.pipe(
  v.picklist(['CABAC', 'CAVLC']),
  v.description('H264 Entropy Encoding'),
)

export type H264EntropyEncoding = v.InferOutput<typeof H264EntropyEncodingSchema>

export const TemporalFilterPostFilterSharpeningSchema = v.pipe(
  v.picklist(['AUTO', 'DISABLED', 'ENABLED']),
  v.description('Temporal Filter Post Filter Sharpening'),
)

export type TemporalFilterPostFilterSharpening = v.InferOutput<
  typeof TemporalFilterPostFilterSharpeningSchema
>

export const TemporalFilterStrengthSchema = v.pipe(
  v.picklist([
    'AUTO',
    'STRENGTH_1',
    'STRENGTH_2',
    'STRENGTH_3',
    'STRENGTH_4',
    'STRENGTH_5',
    'STRENGTH_6',
    'STRENGTH_7',
    'STRENGTH_8',
    'STRENGTH_9',
    'STRENGTH_10',
    'STRENGTH_11',
    'STRENGTH_12',
    'STRENGTH_13',
    'STRENGTH_14',
    'STRENGTH_15',
    'STRENGTH_16',
  ]),
  v.description('Temporal Filter Strength'),
)

export type TemporalFilterStrength = v.InferOutput<typeof TemporalFilterStrengthSchema>

export const TemporalFilterSettingsSchema = v.pipe(
  v.partial(
    v.object({
      PostFilterSharpening: v.intersect([
        TemporalFilterPostFilterSharpeningSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you enable this filter, the results are the following:\n- If the source content is noisy (it contains excessive digital artifacts), the filter cleans up the source.\n- If the source content is already clean, the filter tends to decrease the bitrate, especially when the rate control mode is QVBR.',
          ),
        ),
      ]),
      Strength: v.intersect([
        TemporalFilterStrengthSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose a filter strength. We recommend a strength of 1 or 2. A higher strength might take out good information, resulting in an image that is overly soft.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Temporal Filter Settings'),
)

export type TemporalFilterSettings = v.InferOutput<typeof TemporalFilterSettingsSchema>

export const H264FilterSettingsSchema = v.pipe(
  v.partial(
    v.object({ TemporalFilterSettings: v.intersect([TemporalFilterSettingsSchema, v.any()]) }),
  ),
  v.description('H264 Filter Settings'),
)

export type H264FilterSettings = v.InferOutput<typeof H264FilterSettingsSchema>

export const FixedAfdSchema = v.pipe(
  v.picklist([
    'AFD_0000',
    'AFD_0010',
    'AFD_0011',
    'AFD_0100',
    'AFD_1000',
    'AFD_1001',
    'AFD_1010',
    'AFD_1011',
    'AFD_1101',
    'AFD_1110',
    'AFD_1111',
  ]),
  v.description('Fixed Afd'),
)

export type FixedAfd = v.InferOutput<typeof FixedAfdSchema>

export const H264FlickerAqSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('H264 Flicker Aq'),
)

export type H264FlickerAq = v.InferOutput<typeof H264FlickerAqSchema>

export const H264ForceFieldPicturesSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('H264 Force Field Pictures'),
)

export type H264ForceFieldPictures = v.InferOutput<typeof H264ForceFieldPicturesSchema>

export const H264FramerateControlSchema = v.pipe(
  v.picklist(['INITIALIZE_FROM_SOURCE', 'SPECIFIED']),
  v.description('H264 Framerate Control'),
)

export type H264FramerateControl = v.InferOutput<typeof H264FramerateControlSchema>

export const H264GopBReferenceSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('H264 Gop BReference'),
)

export type H264GopBReference = v.InferOutput<typeof H264GopBReferenceSchema>

export const H264GopSizeUnitsSchema = v.pipe(
  v.picklist(['FRAMES', 'SECONDS']),
  v.description('H264 Gop Size Units'),
)

export type H264GopSizeUnits = v.InferOutput<typeof H264GopSizeUnitsSchema>

export const H264LevelSchema = v.pipe(
  v.picklist([
    'H264_LEVEL_1',
    'H264_LEVEL_1_1',
    'H264_LEVEL_1_2',
    'H264_LEVEL_1_3',
    'H264_LEVEL_2',
    'H264_LEVEL_2_1',
    'H264_LEVEL_2_2',
    'H264_LEVEL_3',
    'H264_LEVEL_3_1',
    'H264_LEVEL_3_2',
    'H264_LEVEL_4',
    'H264_LEVEL_4_1',
    'H264_LEVEL_4_2',
    'H264_LEVEL_5',
    'H264_LEVEL_5_1',
    'H264_LEVEL_5_2',
    'H264_LEVEL_AUTO',
  ]),
  v.description('H264 Level'),
)

export type H264Level = v.InferOutput<typeof H264LevelSchema>

export const H264LookAheadRateControlSchema = v.pipe(
  v.picklist(['HIGH', 'LOW', 'MEDIUM']),
  v.description('H264 Look Ahead Rate Control'),
)

export type H264LookAheadRateControl = v.InferOutput<typeof H264LookAheadRateControlSchema>

export const IntegerMin0Max30Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)),
  v.description('Placeholder documentation for __integerMin0Max30'),
)

export type IntegerMin0Max30 = v.InferOutput<typeof IntegerMin0Max30Schema>

export const IntegerMin1Max6Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(6)),
  v.description('Placeholder documentation for __integerMin1Max6'),
)

export type IntegerMin1Max6 = v.InferOutput<typeof IntegerMin1Max6Schema>

export const H264ParControlSchema = v.pipe(
  v.picklist(['INITIALIZE_FROM_SOURCE', 'SPECIFIED']),
  v.description('H264 Par Control'),
)

export type H264ParControl = v.InferOutput<typeof H264ParControlSchema>

export const H264ProfileSchema = v.pipe(
  v.picklist(['BASELINE', 'HIGH', 'HIGH_10BIT', 'HIGH_422', 'HIGH_422_10BIT', 'MAIN']),
  v.description('H264 Profile'),
)

export type H264Profile = v.InferOutput<typeof H264ProfileSchema>

export const H264QualityLevelSchema = v.pipe(
  v.picklist(['ENHANCED_QUALITY', 'STANDARD_QUALITY']),
  v.description('H264 Quality Level'),
)

export type H264QualityLevel = v.InferOutput<typeof H264QualityLevelSchema>

export const IntegerMin1Max10Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.description('Placeholder documentation for __integerMin1Max10'),
)

export type IntegerMin1Max10 = v.InferOutput<typeof IntegerMin1Max10Schema>

export const H264RateControlModeSchema = v.pipe(
  v.picklist(['CBR', 'MULTIPLEX', 'QVBR', 'VBR']),
  v.description('H264 Rate Control Mode'),
)

export type H264RateControlMode = v.InferOutput<typeof H264RateControlModeSchema>

export const H264ScanTypeSchema = v.pipe(
  v.picklist(['INTERLACED', 'PROGRESSIVE']),
  v.description('H264 Scan Type'),
)

export type H264ScanType = v.InferOutput<typeof H264ScanTypeSchema>

export const H264SceneChangeDetectSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('H264 Scene Change Detect'),
)

export type H264SceneChangeDetect = v.InferOutput<typeof H264SceneChangeDetectSchema>

export const IntegerMin1Max32Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32)),
  v.description('Placeholder documentation for __integerMin1Max32'),
)

export type IntegerMin1Max32 = v.InferOutput<typeof IntegerMin1Max32Schema>

export const IntegerMin0Max128Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(128)),
  v.description('Placeholder documentation for __integerMin0Max128'),
)

export type IntegerMin0Max128 = v.InferOutput<typeof IntegerMin0Max128Schema>

export const H264SpatialAqSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('H264 Spatial Aq'),
)

export type H264SpatialAq = v.InferOutput<typeof H264SpatialAqSchema>

export const H264SubGopLengthSchema = v.pipe(
  v.picklist(['DYNAMIC', 'FIXED']),
  v.description('H264 Sub Gop Length'),
)

export type H264SubGopLength = v.InferOutput<typeof H264SubGopLengthSchema>

export const H264SyntaxSchema = v.pipe(
  v.picklist(['DEFAULT', 'RP2027']),
  v.description('H264 Syntax'),
)

export type H264Syntax = v.InferOutput<typeof H264SyntaxSchema>

export const H264TemporalAqSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('H264 Temporal Aq'),
)

export type H264TemporalAq = v.InferOutput<typeof H264TemporalAqSchema>

export const H264TimecodeInsertionBehaviorSchema = v.pipe(
  v.picklist(['DISABLED', 'PIC_TIMING_SEI']),
  v.description('H264 Timecode Insertion Behavior'),
)

export type H264TimecodeInsertionBehavior = v.InferOutput<
  typeof H264TimecodeInsertionBehaviorSchema
>

export const H264SettingsSchema = v.pipe(
  v.partial(
    v.object({
      AdaptiveQuantization: v.intersect([
        H264AdaptiveQuantizationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables adaptive quantization, which is a technique MediaLive can apply to video on a frame-by-frame basis to produce more compression without losing quality. There are three types of adaptive quantization: flicker, spatial, and temporal. Set the field in one of these ways: Set to Auto. Recommended. For each type of AQ, MediaLive will determine if AQ is needed, and if so, the appropriate strength. Set a strength (a value other than Auto or Disable). This strength will apply to any of the AQ fields that you choose to enable. Set to Disabled to disable all types of adaptive quantization.',
          ),
        ),
      ]),
      AfdSignaling: v.intersect([
        AfdSignalingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.',
          ),
        ),
      ]),
      Bitrate: v.intersect([
        IntegerMin1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.',
          ),
        ),
      ]),
      BufFillPct: v.intersect([
        IntegerMin0Max100Schema,
        v.pipe(
          v.any(),
          v.description(
            'Percentage of the buffer that should initially be filled (HRD buffer model).',
          ),
        ),
      ]),
      BufSize: v.intersect([
        IntegerMin0Schema,
        v.pipe(v.any(), v.description('Size of buffer (HRD buffer model) in bits.')),
      ]),
      ColorMetadata: v.intersect([
        H264ColorMetadataSchema,
        v.pipe(v.any(), v.description('Includes colorspace metadata in the output.')),
      ]),
      ColorSpaceSettings: v.intersect([
        H264ColorSpaceSettingsSchema,
        v.pipe(v.any(), v.description('Color Space settings')),
      ]),
      EntropyEncoding: v.intersect([
        H264EntropyEncodingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Entropy encoding mode.  Use cabac (must be in Main or High profile) or cavlc.',
          ),
        ),
      ]),
      FilterSettings: v.intersect([
        H264FilterSettingsSchema,
        v.pipe(v.any(), v.description('Optional filters that you can apply to an encode.')),
      ]),
      FixedAfd: v.intersect([
        FixedAfdSchema,
        v.pipe(
          v.any(),
          v.description(
            "Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.",
          ),
        ),
      ]),
      FlickerAq: v.intersect([
        H264FlickerAqSchema,
        v.pipe(
          v.any(),
          v.description(
            "Flicker AQ makes adjustments within each frame to reduce flicker or 'pop' on I-frames. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if flicker AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply flicker AQ using the specified strength. Disabled: MediaLive won't apply flicker AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply flicker AQ.",
          ),
        ),
      ]),
      ForceFieldPictures: v.intersect([
        H264ForceFieldPicturesSchema,
        v.pipe(
          v.any(),
          v.description(
            'This setting applies only when scan type is "interlaced." It controls whether coding is performed on a field basis or on a frame basis. (When the video is progressive, the coding is always performed on a frame basis.)\nenabled: Force MediaLive to code on a field basis, so that odd and even sets of fields are coded separately.\ndisabled: Code the two sets of fields separately (on a field basis) or together (on a frame basis using PAFF), depending on what is most appropriate for the content.',
          ),
        ),
      ]),
      FramerateControl: v.intersect([
        H264FramerateControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field indicates how the output video frame rate is specified.  If "specified" is selected then the output video frame rate is determined by framerateNumerator and framerateDenominator, else if "initializeFromSource" is selected then the output video frame rate will be set equal to the input video frame rate of the first input.',
          ),
        ),
      ]),
      FramerateDenominator: v.intersect([
        IntegerMin1Schema,
        v.pipe(v.any(), v.description('Framerate denominator.')),
      ]),
      FramerateNumerator: v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.',
          ),
        ),
      ]),
      GopBReference: v.intersect([
        H264GopBReferenceSchema,
        v.pipe(v.any(), v.description('Documentation update needed')),
      ]),
      GopClosedCadence: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
          ),
        ),
      ]),
      GopNumBFrames: v.intersect([
        IntegerMin0Max7Schema,
        v.pipe(v.any(), v.description('Number of B-frames between reference frames.')),
      ]),
      GopSize: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.\nIf gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.',
          ),
        ),
      ]),
      GopSizeUnits: v.intersect([
        H264GopSizeUnitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run time.',
          ),
        ),
      ]),
      Level: v.intersect([H264LevelSchema, v.pipe(v.any(), v.description('H.264 Level.'))]),
      LookAheadRateControl: v.intersect([
        H264LookAheadRateControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.',
          ),
        ),
      ]),
      MaxBitrate: v.intersect([
        IntegerMin1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'For QVBR: See the tooltip for Quality level\n\nFor VBR: Set the maximum bitrate in order to accommodate expected spikes in the complexity of the video.',
          ),
        ),
      ]),
      MinIInterval: v.intersect([
        IntegerMin0Max30Schema,
        v.pipe(
          v.any(),
          v.description(
            'Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1',
          ),
        ),
      ]),
      NumRefFrames: v.intersect([
        IntegerMin1Max6Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.',
          ),
        ),
      ]),
      ParControl: v.intersect([
        H264ParControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field indicates how the output pixel aspect ratio is specified.  If "specified" is selected then the output video pixel aspect ratio is determined by parNumerator and parDenominator, else if "initializeFromSource" is selected then the output pixsel aspect ratio will be set equal to the input video pixel aspect ratio of the first input.',
          ),
        ),
      ]),
      ParDenominator: v.intersect([
        IntegerMin1Schema,
        v.pipe(v.any(), v.description('Pixel Aspect Ratio denominator.')),
      ]),
      ParNumerator: v.intersect([
        IntegerMin1Schema,
        v.pipe(v.any(), v.description('Pixel Aspect Ratio numerator.')),
      ]),
      Profile: v.intersect([H264ProfileSchema, v.pipe(v.any(), v.description('H.264 Profile.'))]),
      QualityLevel: v.intersect([
        H264QualityLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Leave as STANDARD_QUALITY or choose a different value (which might result in additional costs to run the channel).\n- ENHANCED_QUALITY: Produces a slightly better video quality without an increase in the bitrate. Has an effect only when the Rate control mode is QVBR or CBR. If this channel is in a MediaLive multiplex, the value must be ENHANCED_QUALITY.\n- STANDARD_QUALITY: Valid for any Rate control mode.',
          ),
        ),
      ]),
      QvbrQualityLevel: v.intersect([
        IntegerMin1Max10Schema,
        v.pipe(
          v.any(),
          v.description(
            'Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. You can set a target quality or you can let MediaLive determine the best quality. To set a target quality, enter values in the QVBR quality level field and the Max bitrate field. Enter values that suit your most important viewing devices. Recommended values are:\n- Primary screen: Quality level: 8 to 10. Max bitrate: 4M\n- PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M\n- Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M\nTo let MediaLive decide, leave the QVBR quality level field empty, and in Max bitrate enter the maximum rate you want in the video. For more information, see the section called "Video - rate control mode" in the MediaLive user guide',
          ),
        ),
      ]),
      RateControlMode: v.intersect([
        H264RateControlModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Rate control mode.\n\nQVBR: Quality will match the specified quality level except when it is constrained by the\nmaximum bitrate.  Recommended if you or your viewers pay for bandwidth.\n\nVBR: Quality and bitrate vary, depending on the video complexity. Recommended instead of QVBR\nif you want to maintain a specific average bitrate over the duration of the channel.\n\nCBR: Quality varies, depending on the video complexity. Recommended only if you distribute\nyour assets to devices that cannot handle variable bitrates.\n\nMultiplex: This rate control mode is only supported (and is required) when the video is being\ndelivered to a MediaLive Multiplex in which case the rate control configuration is controlled\nby the properties within the Multiplex Program.',
          ),
        ),
      ]),
      ScanType: v.intersect([
        H264ScanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the scan type of the output to progressive or top-field-first interlaced.',
          ),
        ),
      ]),
      SceneChangeDetect: v.intersect([
        H264SceneChangeDetectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Scene change detection.\n\n- On: inserts I-frames when scene change is detected.\n- Off: does not force an I-frame when scene change is detected.',
          ),
        ),
      ]),
      Slices: v.intersect([
        IntegerMin1Max32Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.\nThis field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.',
          ),
        ),
      ]),
      Softness: v.intersect([
        IntegerMin0Max128Schema,
        v.pipe(
          v.any(),
          v.description(
            'Softness. Selects quantizer matrix, larger values reduce high-frequency content in the encoded image.  If not set to zero, must be greater than 15.',
          ),
        ),
      ]),
      SpatialAq: v.intersect([
        H264SpatialAqSchema,
        v.pipe(
          v.any(),
          v.description(
            "Spatial AQ makes adjustments within each frame based on spatial variation of content complexity. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if spatial AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply spatial AQ using the specified strength. Disabled: MediaLive won't apply spatial AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply spatial AQ.",
          ),
        ),
      ]),
      SubgopLength: v.intersect([
        H264SubGopLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to fixed, use gopNumBFrames B-frames per sub-GOP. If set to dynamic, optimize the number of B-frames used for each sub-GOP to improve visual quality.',
          ),
        ),
      ]),
      Syntax: v.intersect([
        H264SyntaxSchema,
        v.pipe(v.any(), v.description('Produces a bitstream compliant with SMPTE RP-2027.')),
      ]),
      TemporalAq: v.intersect([
        H264TemporalAqSchema,
        v.pipe(
          v.any(),
          v.description(
            "Temporal makes adjustments within each frame based on temporal variation of content complexity. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if temporal AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply temporal AQ using the specified strength. Disabled: MediaLive won't apply temporal AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply temporal AQ.",
          ),
        ),
      ]),
      TimecodeInsertion: v.intersect([
        H264TimecodeInsertionBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines how timecodes should be inserted into the video elementary stream.\n- 'disabled': Do not include timecodes\n- 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config",
          ),
        ),
      ]),
      TimecodeBurninSettings: v.intersect([
        TimecodeBurninSettingsSchema,
        v.pipe(v.any(), v.description('Timecode burn-in settings')),
      ]),
    }),
  ),
  v.description('H264 Settings'),
)

export type H264Settings = v.InferOutput<typeof H264SettingsSchema>

export const H265AdaptiveQuantizationSchema = v.pipe(
  v.picklist(['AUTO', 'HIGH', 'HIGHER', 'LOW', 'MAX', 'MEDIUM', 'OFF']),
  v.description('H265 Adaptive Quantization'),
)

export type H265AdaptiveQuantization = v.InferOutput<typeof H265AdaptiveQuantizationSchema>

export const H265AlternativeTransferFunctionSchema = v.pipe(
  v.picklist(['INSERT', 'OMIT']),
  v.description('H265 Alternative Transfer Function'),
)

export type H265AlternativeTransferFunction = v.InferOutput<
  typeof H265AlternativeTransferFunctionSchema
>

export const IntegerMin100000Max40000000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100000), v.maxValue(40000000)),
  v.description('Placeholder documentation for __integerMin100000Max40000000'),
)

export type IntegerMin100000Max40000000 = v.InferOutput<typeof IntegerMin100000Max40000000Schema>

export const IntegerMin100000Max80000000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100000), v.maxValue(80000000)),
  v.description('Placeholder documentation for __integerMin100000Max80000000'),
)

export type IntegerMin100000Max80000000 = v.InferOutput<typeof IntegerMin100000Max80000000Schema>

export const H265ColorMetadataSchema = v.pipe(
  v.picklist(['IGNORE', 'INSERT']),
  v.description('H265 Color Metadata'),
)

export type H265ColorMetadata = v.InferOutput<typeof H265ColorMetadataSchema>

export const DolbyVision81SettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Dolby Vision81 Settings'),
)

export type DolbyVision81Settings = v.InferOutput<typeof DolbyVision81SettingsSchema>

export const IntegerMin0Max32768Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32768)),
  v.description('Placeholder documentation for __integerMin0Max32768'),
)

export type IntegerMin0Max32768 = v.InferOutput<typeof IntegerMin0Max32768Schema>

export const Hdr10SettingsSchema = v.pipe(
  v.partial(
    v.object({
      MaxCll: v.intersect([
        IntegerMin0Max32768Schema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum Content Light Level\nAn integer metadata value defining the maximum light level, in nits,\nof any single pixel within an encoded HDR video stream or file.',
          ),
        ),
      ]),
      MaxFall: v.intersect([
        IntegerMin0Max32768Schema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum Frame Average Light Level\nAn integer metadata value defining the maximum average light level, in nits,\nfor any single frame within an encoded HDR video stream or file.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Hdr10 Settings'),
)

export type Hdr10Settings = v.InferOutput<typeof Hdr10SettingsSchema>

export const H265ColorSpaceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ColorSpacePassthroughSettings: v.intersect([ColorSpacePassthroughSettingsSchema, v.any()]),
      DolbyVision81Settings: v.intersect([DolbyVision81SettingsSchema, v.any()]),
      Hdr10Settings: v.intersect([Hdr10SettingsSchema, v.any()]),
      Rec601Settings: v.intersect([Rec601SettingsSchema, v.any()]),
      Rec709Settings: v.intersect([Rec709SettingsSchema, v.any()]),
    }),
  ),
  v.description('H265 Color Space Settings'),
)

export type H265ColorSpaceSettings = v.InferOutput<typeof H265ColorSpaceSettingsSchema>

export const H265FilterSettingsSchema = v.pipe(
  v.partial(
    v.object({ TemporalFilterSettings: v.intersect([TemporalFilterSettingsSchema, v.any()]) }),
  ),
  v.description('H265 Filter Settings'),
)

export type H265FilterSettings = v.InferOutput<typeof H265FilterSettingsSchema>

export const H265FlickerAqSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('H265 Flicker Aq'),
)

export type H265FlickerAq = v.InferOutput<typeof H265FlickerAqSchema>

export const IntegerMin1Max3003Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3003)),
  v.description('Placeholder documentation for __integerMin1Max3003'),
)

export type IntegerMin1Max3003 = v.InferOutput<typeof IntegerMin1Max3003Schema>

export const H265GopSizeUnitsSchema = v.pipe(
  v.picklist(['FRAMES', 'SECONDS']),
  v.description('H265 Gop Size Units'),
)

export type H265GopSizeUnits = v.InferOutput<typeof H265GopSizeUnitsSchema>

export const H265LevelSchema = v.pipe(
  v.picklist([
    'H265_LEVEL_1',
    'H265_LEVEL_2',
    'H265_LEVEL_2_1',
    'H265_LEVEL_3',
    'H265_LEVEL_3_1',
    'H265_LEVEL_4',
    'H265_LEVEL_4_1',
    'H265_LEVEL_5',
    'H265_LEVEL_5_1',
    'H265_LEVEL_5_2',
    'H265_LEVEL_6',
    'H265_LEVEL_6_1',
    'H265_LEVEL_6_2',
    'H265_LEVEL_AUTO',
  ]),
  v.description('H265 Level'),
)

export type H265Level = v.InferOutput<typeof H265LevelSchema>

export const H265LookAheadRateControlSchema = v.pipe(
  v.picklist(['HIGH', 'LOW', 'MEDIUM']),
  v.description('H265 Look Ahead Rate Control'),
)

export type H265LookAheadRateControl = v.InferOutput<typeof H265LookAheadRateControlSchema>

export const H265ProfileSchema = v.pipe(
  v.picklist(['MAIN', 'MAIN_10BIT']),
  v.description('H265 Profile'),
)

export type H265Profile = v.InferOutput<typeof H265ProfileSchema>

export const H265RateControlModeSchema = v.pipe(
  v.picklist(['CBR', 'MULTIPLEX', 'QVBR']),
  v.description('H265 Rate Control Mode'),
)

export type H265RateControlMode = v.InferOutput<typeof H265RateControlModeSchema>

export const H265ScanTypeSchema = v.pipe(
  v.picklist(['INTERLACED', 'PROGRESSIVE']),
  v.description('H265 Scan Type'),
)

export type H265ScanType = v.InferOutput<typeof H265ScanTypeSchema>

export const H265SceneChangeDetectSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('H265 Scene Change Detect'),
)

export type H265SceneChangeDetect = v.InferOutput<typeof H265SceneChangeDetectSchema>

export const H265TierSchema = v.pipe(v.picklist(['HIGH', 'MAIN']), v.description('H265 Tier'))

export type H265Tier = v.InferOutput<typeof H265TierSchema>

export const H265TimecodeInsertionBehaviorSchema = v.pipe(
  v.picklist(['DISABLED', 'PIC_TIMING_SEI']),
  v.description('H265 Timecode Insertion Behavior'),
)

export type H265TimecodeInsertionBehavior = v.InferOutput<
  typeof H265TimecodeInsertionBehaviorSchema
>

export const H265SettingsSchema = v.pipe(
  v.object({
    AdaptiveQuantization: v.optional(
      v.intersect([
        H265AdaptiveQuantizationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Adaptive quantization. Allows intra-frame quantizers to vary to improve visual quality.',
          ),
        ),
      ]),
    ),
    AfdSignaling: v.optional(
      v.intersect([
        AfdSignalingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.',
          ),
        ),
      ]),
    ),
    AlternativeTransferFunction: v.optional(
      v.intersect([
        H265AlternativeTransferFunctionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether or not EML should insert an Alternative Transfer Function SEI message to support backwards compatibility with non-HDR decoders and displays.',
          ),
        ),
      ]),
    ),
    Bitrate: v.optional(
      v.intersect([
        IntegerMin100000Max40000000Schema,
        v.pipe(
          v.any(),
          v.description(
            'Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.',
          ),
        ),
      ]),
    ),
    BufSize: v.optional(
      v.intersect([
        IntegerMin100000Max80000000Schema,
        v.pipe(v.any(), v.description('Size of buffer (HRD buffer model) in bits.')),
      ]),
    ),
    ColorMetadata: v.optional(
      v.intersect([
        H265ColorMetadataSchema,
        v.pipe(v.any(), v.description('Includes colorspace metadata in the output.')),
      ]),
    ),
    ColorSpaceSettings: v.optional(
      v.intersect([
        H265ColorSpaceSettingsSchema,
        v.pipe(v.any(), v.description('Color Space settings')),
      ]),
    ),
    FilterSettings: v.optional(
      v.intersect([
        H265FilterSettingsSchema,
        v.pipe(v.any(), v.description('Optional filters that you can apply to an encode.')),
      ]),
    ),
    FixedAfd: v.optional(
      v.intersect([
        FixedAfdSchema,
        v.pipe(
          v.any(),
          v.description(
            "Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.",
          ),
        ),
      ]),
    ),
    FlickerAq: v.optional(
      v.intersect([
        H265FlickerAqSchema,
        v.pipe(
          v.any(),
          v.description(
            "If set to enabled, adjust quantization within each frame to reduce flicker or 'pop' on I-frames.",
          ),
        ),
      ]),
    ),
    FramerateDenominator: v.intersect([
      IntegerMin1Max3003Schema,
      v.pipe(v.any(), v.description('Framerate denominator.')),
    ]),
    FramerateNumerator: v.intersect([
      IntegerMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.',
        ),
      ),
    ]),
    GopClosedCadence: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
          ),
        ),
      ]),
    ),
    GopSize: v.optional(
      v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.\nIf gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.',
          ),
        ),
      ]),
    ),
    GopSizeUnits: v.optional(
      v.intersect([
        H265GopSizeUnitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run time.',
          ),
        ),
      ]),
    ),
    Level: v.optional(
      v.intersect([H265LevelSchema, v.pipe(v.any(), v.description('H.265 Level.'))]),
    ),
    LookAheadRateControl: v.optional(
      v.intersect([
        H265LookAheadRateControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.',
          ),
        ),
      ]),
    ),
    MaxBitrate: v.optional(
      v.intersect([
        IntegerMin100000Max40000000Schema,
        v.pipe(v.any(), v.description('For QVBR: See the tooltip for Quality level')),
      ]),
    ),
    MinIInterval: v.optional(
      v.intersect([
        IntegerMin0Max30Schema,
        v.pipe(
          v.any(),
          v.description(
            'Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1',
          ),
        ),
      ]),
    ),
    ParDenominator: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(v.any(), v.description('Pixel Aspect Ratio denominator.')),
      ]),
    ),
    ParNumerator: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(v.any(), v.description('Pixel Aspect Ratio numerator.')),
      ]),
    ),
    Profile: v.optional(
      v.intersect([H265ProfileSchema, v.pipe(v.any(), v.description('H.265 Profile.'))]),
    ),
    QvbrQualityLevel: v.optional(
      v.intersect([
        IntegerMin1Max10Schema,
        v.pipe(
          v.any(),
          v.description(
            'Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. Set values for the QVBR quality level field and Max bitrate field that suit your most important viewing devices. Recommended values are:\n- Primary screen: Quality level: 8 to 10. Max bitrate: 4M\n- PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M\n- Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M',
          ),
        ),
      ]),
    ),
    RateControlMode: v.optional(
      v.intersect([
        H265RateControlModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Rate control mode.\n\nQVBR: Quality will match the specified quality level except when it is constrained by the\nmaximum bitrate.  Recommended if you or your viewers pay for bandwidth.\n\nCBR: Quality varies, depending on the video complexity. Recommended only if you distribute\nyour assets to devices that cannot handle variable bitrates.\n\nMultiplex: This rate control mode is only supported (and is required) when the video is being\ndelivered to a MediaLive Multiplex in which case the rate control configuration is controlled\nby the properties within the Multiplex Program.',
          ),
        ),
      ]),
    ),
    ScanType: v.optional(
      v.intersect([
        H265ScanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the scan type of the output to progressive or top-field-first interlaced.',
          ),
        ),
      ]),
    ),
    SceneChangeDetect: v.optional(
      v.intersect([
        H265SceneChangeDetectSchema,
        v.pipe(v.any(), v.description('Scene change detection.')),
      ]),
    ),
    Slices: v.optional(
      v.intersect([
        IntegerMin1Max16Schema,
        v.pipe(
          v.any(),
          v.description(
            'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.\nThis field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.',
          ),
        ),
      ]),
    ),
    Tier: v.optional(v.intersect([H265TierSchema, v.pipe(v.any(), v.description('H.265 Tier.'))])),
    TimecodeInsertion: v.optional(
      v.intersect([
        H265TimecodeInsertionBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines how timecodes should be inserted into the video elementary stream.\n- 'disabled': Do not include timecodes\n- 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config",
          ),
        ),
      ]),
    ),
    TimecodeBurninSettings: v.optional(
      v.intersect([
        TimecodeBurninSettingsSchema,
        v.pipe(v.any(), v.description('Timecode burn-in settings')),
      ]),
    ),
  }),
  v.description('H265 Settings'),
)

export type H265Settings = v.InferOutput<typeof H265SettingsSchema>

export const Mpeg2AdaptiveQuantizationSchema = v.pipe(
  v.picklist(['AUTO', 'HIGH', 'LOW', 'MEDIUM', 'OFF']),
  v.description('Mpeg2 Adaptive Quantization'),
)

export type Mpeg2AdaptiveQuantization = v.InferOutput<typeof Mpeg2AdaptiveQuantizationSchema>

export const Mpeg2ColorMetadataSchema = v.pipe(
  v.picklist(['IGNORE', 'INSERT']),
  v.description('Mpeg2 Color Metadata'),
)

export type Mpeg2ColorMetadata = v.InferOutput<typeof Mpeg2ColorMetadataSchema>

export const Mpeg2ColorSpaceSchema = v.pipe(
  v.picklist(['AUTO', 'PASSTHROUGH']),
  v.description('Mpeg2 Color Space'),
)

export type Mpeg2ColorSpace = v.InferOutput<typeof Mpeg2ColorSpaceSchema>

export const Mpeg2DisplayRatioSchema = v.pipe(
  v.picklist(['DISPLAYRATIO16X9', 'DISPLAYRATIO4X3']),
  v.description('Mpeg2 Display Ratio'),
)

export type Mpeg2DisplayRatio = v.InferOutput<typeof Mpeg2DisplayRatioSchema>

export const Mpeg2FilterSettingsSchema = v.pipe(
  v.partial(
    v.object({ TemporalFilterSettings: v.intersect([TemporalFilterSettingsSchema, v.any()]) }),
  ),
  v.description('Mpeg2 Filter Settings'),
)

export type Mpeg2FilterSettings = v.InferOutput<typeof Mpeg2FilterSettingsSchema>

export const Mpeg2GopSizeUnitsSchema = v.pipe(
  v.picklist(['FRAMES', 'SECONDS']),
  v.description('Mpeg2 Gop Size Units'),
)

export type Mpeg2GopSizeUnits = v.InferOutput<typeof Mpeg2GopSizeUnitsSchema>

export const Mpeg2ScanTypeSchema = v.pipe(
  v.picklist(['INTERLACED', 'PROGRESSIVE']),
  v.description('Mpeg2 Scan Type'),
)

export type Mpeg2ScanType = v.InferOutput<typeof Mpeg2ScanTypeSchema>

export const Mpeg2SubGopLengthSchema = v.pipe(
  v.picklist(['DYNAMIC', 'FIXED']),
  v.description('Mpeg2 Sub Gop Length'),
)

export type Mpeg2SubGopLength = v.InferOutput<typeof Mpeg2SubGopLengthSchema>

export const Mpeg2TimecodeInsertionBehaviorSchema = v.pipe(
  v.picklist(['DISABLED', 'GOP_TIMECODE']),
  v.description('Mpeg2 Timecode Insertion Behavior'),
)

export type Mpeg2TimecodeInsertionBehavior = v.InferOutput<
  typeof Mpeg2TimecodeInsertionBehaviorSchema
>

export const Mpeg2SettingsSchema = v.pipe(
  v.object({
    AdaptiveQuantization: v.optional(
      v.intersect([
        Mpeg2AdaptiveQuantizationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose Off to disable adaptive quantization. Or choose another value to enable the quantizer and set its strength. The strengths are: Auto, Off, Low, Medium, High. When you enable this field, MediaLive allows intra-frame quantizers to vary, which might improve visual quality.',
          ),
        ),
      ]),
    ),
    AfdSignaling: v.optional(
      v.intersect([
        AfdSignalingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the AFD values that MediaLive will write into the video encode. If you do not know what AFD signaling is, or if your downstream system has not given you guidance, choose AUTO.\nAUTO: MediaLive will try to preserve the input AFD value (in cases where multiple AFD values are valid).\nFIXED: MediaLive will use the value you specify in fixedAFD.',
          ),
        ),
      ]),
    ),
    ColorMetadata: v.optional(
      v.intersect([
        Mpeg2ColorMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to include the color space metadata. The metadata describes the color space that applies to the video (the colorSpace field). We recommend that you insert the metadata.',
          ),
        ),
      ]),
    ),
    ColorSpace: v.optional(
      v.intersect([
        Mpeg2ColorSpaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose the type of color space conversion to apply to the output. For detailed information on setting up both the input and the output to obtain the desired color space in the output, see the section on \\"MediaLive Features - Video - color space\\" in the MediaLive User Guide.\nPASSTHROUGH: Keep the color space of the input content - do not convert it.\nAUTO:Convert all content that is SD to rec 601, and convert all content that is HD to rec 709.',
          ),
        ),
      ]),
    ),
    DisplayAspectRatio: v.optional(
      v.intersect([
        Mpeg2DisplayRatioSchema,
        v.pipe(v.any(), v.description('Sets the pixel aspect ratio for the encode.')),
      ]),
    ),
    FilterSettings: v.optional(
      v.intersect([
        Mpeg2FilterSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optionally specify a noise reduction filter, which can improve quality of compressed content. If you do not choose a filter, no filter will be applied.\nTEMPORAL: This filter is useful for both source content that is noisy (when it has excessive digital artifacts) and source content that is clean.\nWhen the content is noisy, the filter cleans up the source content before the encoding phase, with these two effects: First, it improves the output video quality because the content has been cleaned up. Secondly, it decreases the bandwidth because MediaLive does not waste bits on encoding noise.\nWhen the content is reasonably clean, the filter tends to decrease the bitrate.',
          ),
        ),
      ]),
    ),
    FixedAfd: v.optional(
      v.intersect([
        FixedAfdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Complete this field only when afdSignaling is set to FIXED. Enter the AFD value (4 bits) to write on all frames of the video encode.',
          ),
        ),
      ]),
    ),
    FramerateDenominator: v.intersect([
      IntegerMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'description": "The framerate denominator. For example, 1001. The framerate is the numerator divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.',
        ),
      ),
    ]),
    FramerateNumerator: v.intersect([
      IntegerMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'The framerate numerator. For example, 24000. The framerate is the numerator divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.',
        ),
      ),
    ]),
    GopClosedCadence: v.optional(
      v.intersect([
        IntegerMin0Schema,
        v.pipe(v.any(), v.description('MPEG2: default is open GOP.')),
      ]),
    ),
    GopNumBFrames: v.optional(
      v.intersect([
        IntegerMin0Max7Schema,
        v.pipe(
          v.any(),
          v.description(
            'Relates to the GOP structure. The number of B-frames between reference frames. If you do not know what a B-frame is, use the default.',
          ),
        ),
      ]),
    ),
    GopSize: v.optional(
      v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Relates to the GOP structure. The GOP size (keyframe interval) in the units specified in gopSizeUnits. If you do not know what GOP is, use the default.\nIf gopSizeUnits is frames, then the gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, the gopSize must be greater than 0, but does not need to be an integer.',
          ),
        ),
      ]),
    ),
    GopSizeUnits: v.optional(
      v.intersect([
        Mpeg2GopSizeUnitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Relates to the GOP structure. Specifies whether the gopSize is specified in frames or seconds. If you do not plan to change the default gopSize, leave the default. If you specify SECONDS, MediaLive will internally convert the gop size to a frame count.',
          ),
        ),
      ]),
    ),
    ScanType: v.optional(
      v.intersect([
        Mpeg2ScanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set the scan type of the output to PROGRESSIVE or INTERLACED (top field first).',
          ),
        ),
      ]),
    ),
    SubgopLength: v.optional(
      v.intersect([
        Mpeg2SubGopLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            'Relates to the GOP structure. If you do not know what GOP is, use the default.\nFIXED: Set the number of B-frames in each sub-GOP to the value in gopNumBFrames.\nDYNAMIC: Let MediaLive optimize the number of B-frames in each sub-GOP, to improve visual quality.',
          ),
        ),
      ]),
    ),
    TimecodeInsertion: v.optional(
      v.intersect([
        Mpeg2TimecodeInsertionBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines how MediaLive inserts timecodes in the output video. For detailed information about setting up the input and the output for a timecode, see the section on \\"MediaLive Features - Timecode configuration\\" in the MediaLive User Guide.\nDISABLED: do not include timecodes.\nGOP_TIMECODE: Include timecode metadata in the GOP header.',
          ),
        ),
      ]),
    ),
    TimecodeBurninSettings: v.optional(
      v.intersect([
        TimecodeBurninSettingsSchema,
        v.pipe(v.any(), v.description('Timecode burn-in settings')),
      ]),
    ),
  }),
  v.description('Mpeg2 Settings'),
)

export type Mpeg2Settings = v.InferOutput<typeof Mpeg2SettingsSchema>

export const VideoCodecSettingsSchema = v.pipe(
  v.partial(
    v.object({
      FrameCaptureSettings: v.intersect([FrameCaptureSettingsSchema, v.any()]),
      H264Settings: v.intersect([H264SettingsSchema, v.any()]),
      H265Settings: v.intersect([H265SettingsSchema, v.any()]),
      Mpeg2Settings: v.intersect([Mpeg2SettingsSchema, v.any()]),
    }),
  ),
  v.description('Video Codec Settings'),
)

export type VideoCodecSettings = v.InferOutput<typeof VideoCodecSettingsSchema>

export const VideoDescriptionRespondToAfdSchema = v.pipe(
  v.picklist(['NONE', 'PASSTHROUGH', 'RESPOND']),
  v.description('Video Description Respond To Afd'),
)

export type VideoDescriptionRespondToAfd = v.InferOutput<typeof VideoDescriptionRespondToAfdSchema>

export const VideoDescriptionScalingBehaviorSchema = v.pipe(
  v.picklist(['DEFAULT', 'STRETCH_TO_OUTPUT']),
  v.description('Video Description Scaling Behavior'),
)

export type VideoDescriptionScalingBehavior = v.InferOutput<
  typeof VideoDescriptionScalingBehaviorSchema
>

export const VideoDescriptionSchema = v.pipe(
  v.object({
    CodecSettings: v.optional(
      v.intersect([
        VideoCodecSettingsSchema,
        v.pipe(v.any(), v.description('Video codec settings.')),
      ]),
    ),
    Height: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Output video height, in pixels. Must be an even number. For most codecs, you can leave this field and width blank in order to use the height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec, height and width are required.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of this VideoDescription. Outputs will use this name to uniquely identify this Description.  Description names should be unique within this Live Event.',
        ),
      ),
    ]),
    RespondToAfd: v.optional(
      v.intersect([
        VideoDescriptionRespondToAfdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates how MediaLive will respond to the AFD values that might be in the input video. If you do not know what AFD signaling is, or if your downstream system has not given you guidance, choose PASSTHROUGH.\nRESPOND: MediaLive clips the input video using a formula that uses the AFD values (configured in afdSignaling ), the input display aspect ratio, and the output display aspect ratio. MediaLive also includes the AFD values in the output, unless the codec for this encode is FRAME_CAPTURE.\nPASSTHROUGH: MediaLive ignores the AFD values and does not clip the video. But MediaLive does include the values in the output.\nNONE: MediaLive does not clip the input video and does not include the AFD values in the output',
          ),
        ),
      ]),
    ),
    ScalingBehavior: v.optional(
      v.intersect([
        VideoDescriptionScalingBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'STRETCH_TO_OUTPUT configures the output position to stretch the video to the specified output resolution (height and width). This option will override any position value. DEFAULT may insert black boxes (pillar boxes or letter boxes) around the video to provide the specified output resolution.',
          ),
        ),
      ]),
    ),
    Sharpness: v.optional(
      v.intersect([
        IntegerMin0Max100Schema,
        v.pipe(
          v.any(),
          v.description(
            'Changes the strength of the anti-alias filter used for scaling. 0 is the softest setting, 100 is the sharpest. A setting of 50 is recommended for most content.',
          ),
        ),
      ]),
    ),
    Width: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Output video width, in pixels. Must be an even number. For most codecs, you can leave this field and height blank in order to use the height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec, height and width are required.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Video settings for this stream.'),
)

export type VideoDescription = v.InferOutput<typeof VideoDescriptionSchema>

export const ListOfVideoDescriptionSchema = v.pipe(
  v.array(VideoDescriptionSchema),
  v.description('Placeholder documentation for __listOfVideoDescription'),
)

export type ListOfVideoDescription = v.InferOutput<typeof ListOfVideoDescriptionSchema>

export const EncoderSettingsSchema = v.pipe(
  v.object({
    AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
    AvailBlanking: v.optional(
      v.intersect([
        AvailBlankingSchema,
        v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
      ]),
    ),
    AvailConfiguration: v.optional(
      v.intersect([
        AvailConfigurationSchema,
        v.pipe(v.any(), v.description('Event-wide configuration settings for ad avail insertion.')),
      ]),
    ),
    BlackoutSlate: v.optional(
      v.intersect([
        BlackoutSlateSchema,
        v.pipe(v.any(), v.description('Settings for blackout slate.')),
      ]),
    ),
    CaptionDescriptions: v.optional(
      v.intersect([
        ListOfCaptionDescriptionSchema,
        v.pipe(v.any(), v.description('Settings for caption decriptions')),
      ]),
    ),
    FeatureActivations: v.optional(
      v.intersect([
        FeatureActivationsSchema,
        v.pipe(v.any(), v.description('Feature Activations')),
      ]),
    ),
    GlobalConfiguration: v.optional(
      v.intersect([
        GlobalConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration settings that apply to the event as a whole.'),
        ),
      ]),
    ),
    MotionGraphicsConfiguration: v.optional(
      v.intersect([
        MotionGraphicsConfigurationSchema,
        v.pipe(v.any(), v.description('Settings for motion graphics.')),
      ]),
    ),
    NielsenConfiguration: v.optional(
      v.intersect([
        NielsenConfigurationSchema,
        v.pipe(v.any(), v.description('Nielsen configuration settings.')),
      ]),
    ),
    OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
    TimecodeConfig: v.intersect([
      TimecodeConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains settings used to acquire and adjust timecode information from inputs.',
        ),
      ),
    ]),
    VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
  }),
  v.description('Encoder Settings'),
)

export type EncoderSettings = v.InferOutput<typeof EncoderSettingsSchema>

export const AudioSilenceFailoverSettingsSchema = v.pipe(
  v.object({
    AudioSelectorName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the audio selector in the input that MediaLive should monitor to detect silence. Select your most important rendition. If you didn't create an audio selector in this input, leave blank.",
        ),
      ),
    ]),
    AudioSilenceThresholdMsec: v.optional(
      v.intersect([
        IntegerMin1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time (in milliseconds) that the active input must be silent before automatic input failover occurs. Silence is defined as audio loss or audio quieter than -50 dBFS.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Placeholder documentation for AudioSilenceFailoverSettings'),
)

export type AudioSilenceFailoverSettings = v.InferOutput<typeof AudioSilenceFailoverSettingsSchema>

export const IntegerMin100Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100)),
  v.description('Placeholder documentation for __integerMin100'),
)

export type IntegerMin100 = v.InferOutput<typeof IntegerMin100Schema>

export const InputLossFailoverSettingsSchema = v.pipe(
  v.partial(
    v.object({
      InputLossThresholdMsec: v.intersect([
        IntegerMin100Schema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time (in milliseconds) that no input is detected. After that time, an input failover will occur.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'MediaLive will perform a failover if content is not detected in this input for the specified period.',
  ),
)

export type InputLossFailoverSettings = v.InferOutput<typeof InputLossFailoverSettingsSchema>

export const DoubleMin0Max1Schema = v.pipe(
  v.number(),
  v.description('Placeholder documentation for __doubleMin0Max1'),
)

export type DoubleMin0Max1 = v.InferOutput<typeof DoubleMin0Max1Schema>

export const VideoBlackFailoverSettingsSchema = v.pipe(
  v.partial(
    v.object({
      BlackDetectThreshold: v.intersect([
        DoubleMin0Max1Schema,
        v.pipe(
          v.any(),
          v.description(
            "A value used in calculating the threshold below which MediaLive considers a pixel to be 'black'. For the input to be considered black, every pixel in a frame must be below this threshold. The threshold is calculated as a percentage (expressed as a decimal) of white. Therefore .1 means 10% white (or 90% black). Note how the formula works for any color depth. For example, if you set this field to 0.1 in 10-bit color depth: (1023*0.1=102.3), which means a pixel value of 102 or less is 'black'. If you set this field to .1 in an 8-bit color depth: (255*0.1=25.5), which means a pixel value of 25 or less is 'black'. The range is 0.0 to 1.0, with any number of decimal places.",
          ),
        ),
      ]),
      VideoBlackThresholdMsec: v.intersect([
        IntegerMin1000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time (in milliseconds) that the active input must be black before automatic input failover occurs.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for VideoBlackFailoverSettings'),
)

export type VideoBlackFailoverSettings = v.InferOutput<typeof VideoBlackFailoverSettingsSchema>

export const FailoverConditionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AudioSilenceSettings: v.intersect([
        AudioSilenceFailoverSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'MediaLive will perform a failover if the specified audio selector is silent for the specified period.',
          ),
        ),
      ]),
      InputLossSettings: v.intersect([
        InputLossFailoverSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'MediaLive will perform a failover if content is not detected in this input for the specified period.',
          ),
        ),
      ]),
      VideoBlackSettings: v.intersect([
        VideoBlackFailoverSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'MediaLive will perform a failover if content is considered black for the specified period.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Settings for one failover condition.'),
)

export type FailoverConditionSettings = v.InferOutput<typeof FailoverConditionSettingsSchema>

export const FailoverConditionSchema = v.pipe(
  v.partial(
    v.object({
      FailoverConditionSettings: v.intersect([
        FailoverConditionSettingsSchema,
        v.pipe(v.any(), v.description('Failover condition type-specific settings.')),
      ]),
    }),
  ),
  v.description(
    'Failover Condition settings. There can be multiple failover conditions inside AutomaticInputFailoverSettings.',
  ),
)

export type FailoverCondition = v.InferOutput<typeof FailoverConditionSchema>

export const ListOfFailoverConditionSchema = v.pipe(
  v.array(FailoverConditionSchema),
  v.description('Placeholder documentation for __listOfFailoverCondition'),
)

export type ListOfFailoverCondition = v.InferOutput<typeof ListOfFailoverConditionSchema>

export const InputPreferenceSchema = v.pipe(
  v.picklist(['EQUAL_INPUT_PREFERENCE', 'PRIMARY_INPUT_PREFERRED']),
  v.description(
    'Input preference when deciding which input to make active when a previously failed input has recovered.\nIf \\"EQUAL_INPUT_PREFERENCE\\", then the active input will stay active as long as it is healthy.\nIf \\"PRIMARY_INPUT_PREFERRED\\", then always switch back to the primary input when it is healthy.\n',
  ),
)

export type InputPreference = v.InferOutput<typeof InputPreferenceSchema>

export const AutomaticInputFailoverSettingsSchema = v.pipe(
  v.object({
    ErrorClearTimeMsec: v.optional(
      v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'This clear time defines the requirement a recovered input must meet to be considered healthy. The input must have no failover conditions for this length of time. Enter a time in milliseconds. This value is particularly important if the input_preference for the failover pair is set to PRIMARY_INPUT_PREFERRED, because after this time, MediaLive will switch back to the primary input.',
          ),
        ),
      ]),
    ),
    FailoverConditions: v.optional(
      v.intersect([
        ListOfFailoverConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of failover conditions. If any of these conditions occur, MediaLive will perform a failover to the other input.',
          ),
        ),
      ]),
    ),
    InputPreference: v.optional(
      v.intersect([
        InputPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Input preference when deciding which input to make active when a previously failed input has recovered.',
          ),
        ),
      ]),
    ),
    SecondaryInputId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The input ID of the secondary input in the automatic input failover pair.'),
      ),
    ]),
  }),
  v.description('The settings for Automatic Input Failover.'),
)

export type AutomaticInputFailoverSettings = v.InferOutput<
  typeof AutomaticInputFailoverSettingsSchema
>

export const AudioHlsRenditionSelectionSchema = v.pipe(
  v.object({
    GroupId: v.intersect([
      StringMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the GROUP-ID in the #EXT-X-MEDIA tag of the target HLS audio rendition.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the NAME in the #EXT-X-MEDIA tag of the target HLS audio rendition.',
        ),
      ),
    ]),
  }),
  v.description('Audio Hls Rendition Selection'),
)

export type AudioHlsRenditionSelection = v.InferOutput<typeof AudioHlsRenditionSelectionSchema>

export const AudioLanguageSelectionPolicySchema = v.pipe(
  v.picklist(['LOOSE', 'STRICT']),
  v.description('Audio Language Selection Policy'),
)

export type AudioLanguageSelectionPolicy = v.InferOutput<typeof AudioLanguageSelectionPolicySchema>

export const AudioLanguageSelectionSchema = v.pipe(
  v.object({
    LanguageCode: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Selects a specific three-letter language code from within an audio source.'),
      ),
    ]),
    LanguageSelectionPolicy: v.optional(
      v.intersect([
        AudioLanguageSelectionPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to "strict", the transport stream demux strictly identifies audio streams by their language descriptor. If a PMT update occurs such that an audio stream matching the initially selected language is no longer present then mute will be encoded until the language returns. If "loose", then on a PMT update the demux will choose another audio stream in the program with the same stream type if it can\'t find one with the same language.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Audio Language Selection'),
)

export type AudioLanguageSelection = v.InferOutput<typeof AudioLanguageSelectionSchema>

export const IntegerMin0Max8191Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(8191)),
  v.description('Placeholder documentation for __integerMin0Max8191'),
)

export type IntegerMin0Max8191 = v.InferOutput<typeof IntegerMin0Max8191Schema>

export const AudioPidSelectionSchema = v.pipe(
  v.object({
    Pid: v.intersect([
      IntegerMin0Max8191Schema,
      v.pipe(v.any(), v.description('Selects a specific PID from within a source.')),
    ]),
  }),
  v.description('Audio Pid Selection'),
)

export type AudioPidSelection = v.InferOutput<typeof AudioPidSelectionSchema>

export const AudioTrackSchema = v.pipe(
  v.object({
    Track: v.intersect([
      IntegerMin1Schema,
      v.pipe(v.any(), v.description('1-based integer value that maps to a specific audio track')),
    ]),
  }),
  v.description('Audio Track'),
)

export type AudioTrack = v.InferOutput<typeof AudioTrackSchema>

export const ListOfAudioTrackSchema = v.pipe(
  v.array(AudioTrackSchema),
  v.description('Placeholder documentation for __listOfAudioTrack'),
)

export type ListOfAudioTrack = v.InferOutput<typeof ListOfAudioTrackSchema>

export const DolbyEProgramSelectionSchema = v.pipe(
  v.picklist([
    'ALL_CHANNELS',
    'PROGRAM_1',
    'PROGRAM_2',
    'PROGRAM_3',
    'PROGRAM_4',
    'PROGRAM_5',
    'PROGRAM_6',
    'PROGRAM_7',
    'PROGRAM_8',
  ]),
  v.description('Dolby EProgram Selection'),
)

export type DolbyEProgramSelection = v.InferOutput<typeof DolbyEProgramSelectionSchema>

export const AudioDolbyEDecodeSchema = v.pipe(
  v.object({
    ProgramSelection: v.intersect([
      DolbyEProgramSelectionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Applies only to Dolby E. Enter the program ID (according to the metadata in the audio) of the Dolby E program to extract from the specified track. One program extracted per audio selector. To select multiple programs, create multiple selectors with the same Track and different Program numbers. “All channels” means to ignore the program IDs and include all the channels in this selector; useful if metadata is known to be incorrect.',
        ),
      ),
    ]),
  }),
  v.description('Audio Dolby EDecode'),
)

export type AudioDolbyEDecode = v.InferOutput<typeof AudioDolbyEDecodeSchema>

export const AudioTrackSelectionSchema = v.pipe(
  v.object({
    Tracks: v.intersect([
      ListOfAudioTrackSchema,
      v.pipe(
        v.any(),
        v.description('Selects one or more unique audio tracks from within a source.'),
      ),
    ]),
    DolbyEDecode: v.optional(
      v.intersect([
        AudioDolbyEDecodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configure decoding options for Dolby E streams - these should be Dolby E frames carried in PCM streams tagged with SMPTE-337',
          ),
        ),
      ]),
    ),
  }),
  v.description('Audio Track Selection'),
)

export type AudioTrackSelection = v.InferOutput<typeof AudioTrackSelectionSchema>

export const AudioSelectorSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AudioHlsRenditionSelection: v.intersect([AudioHlsRenditionSelectionSchema, v.any()]),
      AudioLanguageSelection: v.intersect([AudioLanguageSelectionSchema, v.any()]),
      AudioPidSelection: v.intersect([AudioPidSelectionSchema, v.any()]),
      AudioTrackSelection: v.intersect([AudioTrackSelectionSchema, v.any()]),
    }),
  ),
  v.description('Audio Selector Settings'),
)

export type AudioSelectorSettings = v.InferOutput<typeof AudioSelectorSettingsSchema>

export const AudioSelectorSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name of this AudioSelector. AudioDescriptions will use this name to uniquely identify this Selector.  Selector names should be unique per input.',
        ),
      ),
    ]),
    SelectorSettings: v.optional(
      v.intersect([
        AudioSelectorSettingsSchema,
        v.pipe(v.any(), v.description('The audio selector settings.')),
      ]),
    ),
  }),
  v.description('Audio Selector'),
)

export type AudioSelector = v.InferOutput<typeof AudioSelectorSchema>

export const ListOfAudioSelectorSchema = v.pipe(
  v.array(AudioSelectorSchema),
  v.description('Placeholder documentation for __listOfAudioSelector'),
)

export type ListOfAudioSelector = v.InferOutput<typeof ListOfAudioSelectorSchema>

export const AncillarySourceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      SourceAncillaryChannelNumber: v.intersect([
        IntegerMin1Max4Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number (1 to 4) of the captions channel you want to extract from the ancillary captions. If you plan to convert the ancillary captions to another format, complete this field. If you plan to choose Embedded as the captions destination in the output (to pass through all the channels in the ancillary captions), leave this field blank because MediaLive ignores the field.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Ancillary Source Settings'),
)

export type AncillarySourceSettings = v.InferOutput<typeof AncillarySourceSettingsSchema>

export const AribSourceSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Arib Source Settings'),
)

export type AribSourceSettings = v.InferOutput<typeof AribSourceSettingsSchema>

export const DvbSubOcrLanguageSchema = v.pipe(
  v.picklist(['DEU', 'ENG', 'FRA', 'NLD', 'POR', 'SPA']),
  v.description('Dvb Sub Ocr Language'),
)

export type DvbSubOcrLanguage = v.InferOutput<typeof DvbSubOcrLanguageSchema>

export const DvbSubSourceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      OcrLanguage: v.intersect([
        DvbSubOcrLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you will configure a WebVTT caption description that references this caption selector, use this field to\nprovide the language to consider when translating the image-based source to text.',
          ),
        ),
      ]),
      Pid: v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'When using DVB-Sub with Burn-In or SMPTE-TT, use this PID for the source content. Unused for DVB-Sub passthrough. All DVB-Sub content is passed through, regardless of selectors.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Dvb Sub Source Settings'),
)

export type DvbSubSourceSettings = v.InferOutput<typeof DvbSubSourceSettingsSchema>

export const EmbeddedConvert608To708Schema = v.pipe(
  v.picklist(['DISABLED', 'UPCONVERT']),
  v.description('Embedded Convert608 To708'),
)

export type EmbeddedConvert608To708 = v.InferOutput<typeof EmbeddedConvert608To708Schema>

export const EmbeddedScte20DetectionSchema = v.pipe(
  v.picklist(['AUTO', 'OFF']),
  v.description('Embedded Scte20 Detection'),
)

export type EmbeddedScte20Detection = v.InferOutput<typeof EmbeddedScte20DetectionSchema>

export const IntegerMin1Max5Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
  v.description('Placeholder documentation for __integerMin1Max5'),
)

export type IntegerMin1Max5 = v.InferOutput<typeof IntegerMin1Max5Schema>

export const EmbeddedSourceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Convert608To708: v.intersect([
        EmbeddedConvert608To708Schema,
        v.pipe(
          v.any(),
          v.description(
            'If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708 wrapper as well as translated into 708. 708 data present in the source content will be discarded.',
          ),
        ),
      ]),
      Scte20Detection: v.intersect([
        EmbeddedScte20DetectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to "auto" to handle streams with intermittent and/or non-aligned SCTE-20 and Embedded captions.',
          ),
        ),
      ]),
      Source608ChannelNumber: v.intersect([
        IntegerMin1Max4Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
          ),
        ),
      ]),
      Source608TrackNumber: v.intersect([
        IntegerMin1Max5Schema,
        v.pipe(v.any(), v.description('This field is unused and deprecated.')),
      ]),
    }),
  ),
  v.description('Embedded Source Settings'),
)

export type EmbeddedSourceSettings = v.InferOutput<typeof EmbeddedSourceSettingsSchema>

export const Scte20Convert608To708Schema = v.pipe(
  v.picklist(['DISABLED', 'UPCONVERT']),
  v.description('Scte20 Convert608 To708'),
)

export type Scte20Convert608To708 = v.InferOutput<typeof Scte20Convert608To708Schema>

export const Scte20SourceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Convert608To708: v.intersect([
        Scte20Convert608To708Schema,
        v.pipe(
          v.any(),
          v.description(
            'If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708 wrapper as well as translated into 708. 708 data present in the source content will be discarded.',
          ),
        ),
      ]),
      Source608ChannelNumber: v.intersect([
        IntegerMin1Max4Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Scte20 Source Settings'),
)

export type Scte20SourceSettings = v.InferOutput<typeof Scte20SourceSettingsSchema>

export const Scte27OcrLanguageSchema = v.pipe(
  v.picklist(['DEU', 'ENG', 'FRA', 'NLD', 'POR', 'SPA']),
  v.description('Scte27 Ocr Language'),
)

export type Scte27OcrLanguage = v.InferOutput<typeof Scte27OcrLanguageSchema>

export const Scte27SourceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      OcrLanguage: v.intersect([
        Scte27OcrLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you will configure a WebVTT caption description that references this caption selector, use this field to\nprovide the language to consider when translating the image-based source to text.',
          ),
        ),
      ]),
      Pid: v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The pid field is used in conjunction with the caption selector languageCode field as follows:\n  - Specify PID and Language: Extracts captions from that PID; the language is "informational".\n  - Specify PID and omit Language: Extracts the specified PID.\n  - Omit PID and specify Language: Extracts the specified language, whichever PID that happens to be.\n  - Omit PID and omit Language: Valid only if source is DVB-Sub that is being passed through; all languages will be passed through.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Scte27 Source Settings'),
)

export type Scte27SourceSettings = v.InferOutput<typeof Scte27SourceSettingsSchema>

export const DoubleMin0Max100Schema = v.pipe(
  v.number(),
  v.description('Placeholder documentation for __doubleMin0Max100'),
)

export type DoubleMin0Max100 = v.InferOutput<typeof DoubleMin0Max100Schema>

export const CaptionRectangleSchema = v.pipe(
  v.object({
    Height: v.intersect([
      DoubleMin0Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'See the description in leftOffset.\nFor height, specify the entire height of the rectangle as a percentage of the underlying frame height. For example, \\"80\\" means the rectangle height is 80% of the underlying frame height. The topOffset and rectangleHeight must add up to 100% or less.\nThis field corresponds to tts:extent - Y in the TTML standard.',
        ),
      ),
    ]),
    LeftOffset: v.intersect([
      DoubleMin0Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Applies only if you plan to convert these source captions to EBU-TT-D or TTML in an output. (Make sure to leave the default if you don\'t have either of these formats in the output.) You can define a display rectangle for the captions that is smaller than the underlying video frame. You define the rectangle by specifying the position of the left edge, top edge, bottom edge, and right edge of the rectangle, all within the underlying video frame. The units for the measurements are percentages.\nIf you specify a value for one of these fields, you must specify a value for all of them.\nFor leftOffset, specify the position of the left edge of the rectangle, as a percentage of the underlying frame width, and relative to the left edge of the frame. For example, \\"10\\" means the measurement is 10% of the underlying frame width. The rectangle left edge starts at that position from the left edge of the frame.\nThis field corresponds to tts:origin - X in the TTML standard.',
        ),
      ),
    ]),
    TopOffset: v.intersect([
      DoubleMin0Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'See the description in leftOffset.\nFor topOffset, specify the position of the top edge of the rectangle, as a percentage of the underlying frame height, and relative to the top edge of the frame. For example, \\"10\\" means the measurement is 10% of the underlying frame height. The rectangle top edge starts at that position from the top edge of the frame.\nThis field corresponds to tts:origin - Y in the TTML standard.',
        ),
      ),
    ]),
    Width: v.intersect([
      DoubleMin0Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'See the description in leftOffset.\nFor width, specify the entire width of the rectangle as a percentage of the underlying frame width. For example, \\"80\\" means the rectangle width is 80% of the underlying frame width. The leftOffset and rectangleWidth must add up to 100% or less.\nThis field corresponds to tts:extent - X in the TTML standard.',
        ),
      ),
    ]),
  }),
  v.description('Caption Rectangle'),
)

export type CaptionRectangle = v.InferOutput<typeof CaptionRectangleSchema>

export const TeletextSourceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      OutputRectangle: v.intersect([
        CaptionRectangleSchema,
        v.pipe(
          v.any(),
          v.description('Optionally defines a region where TTML style captions will be displayed'),
        ),
      ]),
      PageNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the teletext page number within the data stream from which to extract captions. Range of 0x100 (256) to 0x8FF (2303). Unused for passthrough. Should be specified as a hexadecimal string with no "0x" prefix.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Teletext Source Settings'),
)

export type TeletextSourceSettings = v.InferOutput<typeof TeletextSourceSettingsSchema>

export const CaptionSelectorSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AncillarySourceSettings: v.intersect([AncillarySourceSettingsSchema, v.any()]),
      AribSourceSettings: v.intersect([AribSourceSettingsSchema, v.any()]),
      DvbSubSourceSettings: v.intersect([DvbSubSourceSettingsSchema, v.any()]),
      EmbeddedSourceSettings: v.intersect([EmbeddedSourceSettingsSchema, v.any()]),
      Scte20SourceSettings: v.intersect([Scte20SourceSettingsSchema, v.any()]),
      Scte27SourceSettings: v.intersect([Scte27SourceSettingsSchema, v.any()]),
      TeletextSourceSettings: v.intersect([TeletextSourceSettingsSchema, v.any()]),
    }),
  ),
  v.description('Caption Selector Settings'),
)

export type CaptionSelectorSettings = v.InferOutput<typeof CaptionSelectorSettingsSchema>

export const CaptionSelectorSchema = v.pipe(
  v.object({
    LanguageCode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'When specified this field indicates the three letter language code of the caption track to extract from the source.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'Name identifier for a caption selector.  This name is used to associate this caption selector with one or more caption descriptions.  Names must be unique within an event.',
        ),
      ),
    ]),
    SelectorSettings: v.optional(
      v.intersect([
        CaptionSelectorSettingsSchema,
        v.pipe(v.any(), v.description('Caption selector settings.')),
      ]),
    ),
  }),
  v.description('Caption Selector'),
)

export type CaptionSelector = v.InferOutput<typeof CaptionSelectorSchema>

export const ListOfCaptionSelectorSchema = v.pipe(
  v.array(CaptionSelectorSchema),
  v.description('Placeholder documentation for __listOfCaptionSelector'),
)

export type ListOfCaptionSelector = v.InferOutput<typeof ListOfCaptionSelectorSchema>

export const InputDeblockFilterSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Input Deblock Filter'),
)

export type InputDeblockFilter = v.InferOutput<typeof InputDeblockFilterSchema>

export const InputDenoiseFilterSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED']),
  v.description('Input Denoise Filter'),
)

export type InputDenoiseFilter = v.InferOutput<typeof InputDenoiseFilterSchema>

export const InputFilterSchema = v.pipe(
  v.picklist(['AUTO', 'DISABLED', 'FORCED']),
  v.description('Input Filter'),
)

export type InputFilter = v.InferOutput<typeof InputFilterSchema>

export const HlsScte35SourceTypeSchema = v.pipe(
  v.picklist(['MANIFEST', 'SEGMENTS']),
  v.description('Hls Scte35 Source Type'),
)

export type HlsScte35SourceType = v.InferOutput<typeof HlsScte35SourceTypeSchema>

export const HlsInputSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Bandwidth: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'When specified the HLS stream with the m3u8 BANDWIDTH that most closely matches this value will be chosen, otherwise the highest bandwidth stream in the m3u8 will be chosen.  The bitrate is specified in bits per second, as in an HLS manifest.',
          ),
        ),
      ]),
      BufferSegments: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'When specified, reading of the HLS input will begin this many buffer segments from the end (most recently written segment).  When not specified, the HLS input will begin with the first segment specified in the m3u8.',
          ),
        ),
      ]),
      Retries: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of consecutive times that attempts to read a manifest or segment must fail before the input is considered unavailable.',
          ),
        ),
      ]),
      RetryInterval: v.intersect([
        IntegerMin0Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of seconds between retries when an attempt to read a manifest or segment fails.',
          ),
        ),
      ]),
      Scte35Source: v.intersect([
        HlsScte35SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the source for the SCTE-35 messages that MediaLive will ingest. Messages can be ingested from the content segments (in the stream) or from tags in the playlist (the HLS manifest). MediaLive ignores SCTE-35 information in the source that is not selected.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Hls Input Settings'),
)

export type HlsInputSettings = v.InferOutput<typeof HlsInputSettingsSchema>

export const NetworkInputServerValidationSchema = v.pipe(
  v.picklist(['CHECK_CRYPTOGRAPHY_AND_VALIDATE_NAME', 'CHECK_CRYPTOGRAPHY_ONLY']),
  v.description('Network Input Server Validation'),
)

export type NetworkInputServerValidation = v.InferOutput<typeof NetworkInputServerValidationSchema>

export const NetworkInputSettingsSchema = v.pipe(
  v.partial(
    v.object({
      HlsInputSettings: v.intersect([
        HlsInputSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies HLS input settings when the uri is for a HLS manifest.'),
        ),
      ]),
      ServerValidation: v.intersect([
        NetworkInputServerValidationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Check HTTPS server certificates. When set to checkCryptographyOnly, cryptography in the certificate will be checked, but not the server's name. Certain subdomains (notably S3 buckets that use dots in the bucket name) do not strictly match the corresponding certificate's wildcard pattern and would otherwise cause the event to error. This setting is ignored for protocols that do not use https.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Network source to transcode. Must be accessible to the Elemental Live node that is running the live event through a network connection.',
  ),
)

export type NetworkInputSettings = v.InferOutput<typeof NetworkInputSettingsSchema>

export const IntegerMin32Max8191Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(32), v.maxValue(8191)),
  v.description('Placeholder documentation for __integerMin32Max8191'),
)

export type IntegerMin32Max8191 = v.InferOutput<typeof IntegerMin32Max8191Schema>

export const Smpte2038DataPreferenceSchema = v.pipe(
  v.picklist(['IGNORE', 'PREFER']),
  v.description('Smpte2038 Data Preference'),
)

export type Smpte2038DataPreference = v.InferOutput<typeof Smpte2038DataPreferenceSchema>

export const InputSourceEndBehaviorSchema = v.pipe(
  v.picklist(['CONTINUE', 'LOOP']),
  v.description('Input Source End Behavior'),
)

export type InputSourceEndBehavior = v.InferOutput<typeof InputSourceEndBehaviorSchema>

export const VideoSelectorColorSpaceSchema = v.pipe(
  v.picklist(['FOLLOW', 'HDR10', 'HLG_2020', 'REC_601', 'REC_709']),
  v.description('Video Selector Color Space'),
)

export type VideoSelectorColorSpace = v.InferOutput<typeof VideoSelectorColorSpaceSchema>

export const VideoSelectorColorSpaceSettingsSchema = v.pipe(
  v.partial(v.object({ Hdr10Settings: v.intersect([Hdr10SettingsSchema, v.any()]) })),
  v.description('Video Selector Color Space Settings'),
)

export type VideoSelectorColorSpaceSettings = v.InferOutput<
  typeof VideoSelectorColorSpaceSettingsSchema
>

export const VideoSelectorColorSpaceUsageSchema = v.pipe(
  v.picklist(['FALLBACK', 'FORCE']),
  v.description('Video Selector Color Space Usage'),
)

export type VideoSelectorColorSpaceUsage = v.InferOutput<typeof VideoSelectorColorSpaceUsageSchema>

export const VideoSelectorPidSchema = v.pipe(
  v.partial(
    v.object({
      Pid: v.intersect([
        IntegerMin0Max8191Schema,
        v.pipe(v.any(), v.description('Selects a specific PID from within a video source.')),
      ]),
    }),
  ),
  v.description('Video Selector Pid'),
)

export type VideoSelectorPid = v.InferOutput<typeof VideoSelectorPidSchema>

export const VideoSelectorProgramIdSchema = v.pipe(
  v.partial(
    v.object({
      ProgramId: v.intersect([
        IntegerMin0Max65536Schema,
        v.pipe(
          v.any(),
          v.description(
            "Selects a specific program from within a multi-program transport stream. If the program doesn't exist, the first program within the transport stream will be selected by default.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Video Selector Program Id'),
)

export type VideoSelectorProgramId = v.InferOutput<typeof VideoSelectorProgramIdSchema>

export const VideoSelectorSettingsSchema = v.pipe(
  v.partial(
    v.object({
      VideoSelectorPid: v.intersect([VideoSelectorPidSchema, v.any()]),
      VideoSelectorProgramId: v.intersect([VideoSelectorProgramIdSchema, v.any()]),
    }),
  ),
  v.description('Video Selector Settings'),
)

export type VideoSelectorSettings = v.InferOutput<typeof VideoSelectorSettingsSchema>

export const VideoSelectorSchema = v.pipe(
  v.partial(
    v.object({
      ColorSpace: v.intersect([
        VideoSelectorColorSpaceSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the color space of an input. This setting works in tandem with colorSpaceUsage and a video description's colorSpaceSettingsChoice to determine if any conversion will be performed.",
          ),
        ),
      ]),
      ColorSpaceSettings: v.intersect([
        VideoSelectorColorSpaceSettingsSchema,
        v.pipe(v.any(), v.description('Color space settings')),
      ]),
      ColorSpaceUsage: v.intersect([
        VideoSelectorColorSpaceUsageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only if colorSpace is a value other than follow. This field controls how the value in the colorSpace field will be used. fallback means that when the input does include color space data, that data will be used, but when the input has no color space data, the value in colorSpace will be used. Choose fallback if your input is sometimes missing color space data, but when it does have color space data, that data is correct. force means to always use the value in colorSpace. Choose force if your input usually has no color space data or might have unreliable color space data.',
          ),
        ),
      ]),
      SelectorSettings: v.intersect([
        VideoSelectorSettingsSchema,
        v.pipe(v.any(), v.description('The video selector settings.')),
      ]),
    }),
  ),
  v.description(
    'Specifies a particular video stream within an input source. An input may have only a single video selector.',
  ),
)

export type VideoSelector = v.InferOutput<typeof VideoSelectorSchema>

export const InputSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AudioSelectors: v.intersect([
        ListOfAudioSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to select the audio stream to decode for inputs that have multiple available.',
          ),
        ),
      ]),
      CaptionSelectors: v.intersect([
        ListOfCaptionSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to select the caption input to use for inputs that have multiple available.',
          ),
        ),
      ]),
      DeblockFilter: v.intersect([
        InputDeblockFilterSchema,
        v.pipe(v.any(), v.description('Enable or disable the deblock filter when filtering.')),
      ]),
      DenoiseFilter: v.intersect([
        InputDenoiseFilterSchema,
        v.pipe(v.any(), v.description('Enable or disable the denoise filter when filtering.')),
      ]),
      FilterStrength: v.intersect([
        IntegerMin1Max5Schema,
        v.pipe(
          v.any(),
          v.description('Adjusts the magnitude of filtering from 1 (minimal) to 5 (strongest).'),
        ),
      ]),
      InputFilter: v.intersect([
        InputFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Turns on the filter for this input. MPEG-2 inputs have the deblocking filter enabled by default.\n1) auto - filtering will be applied depending on input type/quality\n2) disabled - no filtering will be applied to the input\n3) forced - filtering will be applied regardless of input type',
          ),
        ),
      ]),
      NetworkInputSettings: v.intersect([
        NetworkInputSettingsSchema,
        v.pipe(v.any(), v.description('Input settings.')),
      ]),
      Scte35Pid: v.intersect([
        IntegerMin32Max8191Schema,
        v.pipe(
          v.any(),
          v.description(
            'PID from which to read SCTE-35 messages. If left undefined, EML will select the first SCTE-35 PID found in the input.',
          ),
        ),
      ]),
      Smpte2038DataPreference: v.intersect([
        Smpte2038DataPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to extract applicable ancillary data from a SMPTE-2038 source in this input. Applicable data types are captions, timecode, AFD, and SCTE-104 messages.\n- PREFER: Extract from SMPTE-2038 if present in this input, otherwise extract from another source (if any).\n- IGNORE: Never extract any ancillary data from SMPTE-2038.',
          ),
        ),
      ]),
      SourceEndBehavior: v.intersect([
        InputSourceEndBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Loop input if it is a file. This allows a file input to be streamed indefinitely.',
          ),
        ),
      ]),
      VideoSelector: v.intersect([
        VideoSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Informs which video elementary stream to decode for input types that have multiple available.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Live Event input parameters. There can be multiple inputs in a single Live Event.',
  ),
)

export type InputSettings = v.InferOutput<typeof InputSettingsSchema>

export const InputAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      AutomaticInputFailoverSettings: v.intersect([
        AutomaticInputFailoverSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'User-specified settings for defining what the conditions are for declaring the input unhealthy and failing over to a different input.',
          ),
        ),
      ]),
      InputAttachmentName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'User-specified name for the attachment. This is required if the user wants to use this input in an input switch action.',
          ),
        ),
      ]),
      InputId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the input'))]),
      InputSettings: v.intersect([
        InputSettingsSchema,
        v.pipe(v.any(), v.description('Settings of an input (caption selector, etc.)')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for InputAttachment'),
)

export type InputAttachment = v.InferOutput<typeof InputAttachmentSchema>

export const ListOfInputAttachmentSchema = v.pipe(
  v.array(InputAttachmentSchema),
  v.description('Placeholder documentation for __listOfInputAttachment'),
)

export type ListOfInputAttachment = v.InferOutput<typeof ListOfInputAttachmentSchema>

export const InputCodecSchema = v.pipe(
  v.picklist(['MPEG2', 'AVC', 'HEVC']),
  v.description('codec in increasing order of complexity'),
)

export type InputCodec = v.InferOutput<typeof InputCodecSchema>

export const InputMaximumBitrateSchema = v.pipe(
  v.picklist(['MAX_10_MBPS', 'MAX_20_MBPS', 'MAX_50_MBPS']),
  v.description(
    'Maximum input bitrate in megabits per second. Bitrates up to 50 Mbps are supported currently.',
  ),
)

export type InputMaximumBitrate = v.InferOutput<typeof InputMaximumBitrateSchema>

export const InputResolutionSchema = v.pipe(
  v.picklist(['SD', 'HD', 'UHD']),
  v.description(
    'Input resolution based on lines of vertical resolution in the input; SD is less than 720 lines, HD is 720 to 1080 lines, UHD is greater than 1080 lines\n',
  ),
)

export type InputResolution = v.InferOutput<typeof InputResolutionSchema>

export const InputSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      Codec: v.intersect([InputCodecSchema, v.pipe(v.any(), v.description('Input codec'))]),
      MaximumBitrate: v.intersect([
        InputMaximumBitrateSchema,
        v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
      ]),
      Resolution: v.intersect([
        InputResolutionSchema,
        v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for InputSpecification'),
)

export type InputSpecification = v.InferOutput<typeof InputSpecificationSchema>

export const LogLevelSchema = v.pipe(
  v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
  v.description('The log level the user wants for their channel.'),
)

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const MaintenanceDaySchema = v.pipe(
  v.picklist(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
  v.description('The currently selected maintenance day.'),
)

export type MaintenanceDay = v.InferOutput<typeof MaintenanceDaySchema>

export const MaintenanceStatusSchema = v.pipe(
  v.partial(
    v.object({
      MaintenanceDay: v.intersect([
        MaintenanceDaySchema,
        v.pipe(v.any(), v.description('The currently selected maintenance day.')),
      ]),
      MaintenanceDeadline: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maintenance is required by the displayed date and time. Date and time is in ISO.',
          ),
        ),
      ]),
      MaintenanceScheduledDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The currently scheduled maintenance date and time. Date and time is in ISO.',
          ),
        ),
      ]),
      MaintenanceStartTime: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The currently selected maintenance start time. Time is in UTC.'),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for MaintenanceStatus'),
)

export type MaintenanceStatus = v.InferOutput<typeof MaintenanceStatusSchema>

export const PipelineDetailSchema = v.pipe(
  v.partial(
    v.object({
      ActiveInputAttachmentName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the active input attachment currently being ingested by this pipeline.',
          ),
        ),
      ]),
      ActiveInputSwitchActionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the input switch schedule action that occurred most recently and that resulted in the switch to the current input attachment for this pipeline.',
          ),
        ),
      ]),
      ActiveMotionGraphicsActionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the motion graphics activate action that occurred most recently and that resulted in the current graphics URI for this pipeline.',
          ),
        ),
      ]),
      ActiveMotionGraphicsUri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The current URI being used for HTML5 motion graphics for this pipeline.'),
        ),
      ]),
      PipelineId: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pipeline ID'))]),
    }),
  ),
  v.description('Runtime details of a pipeline when a channel is running.'),
)

export type PipelineDetail = v.InferOutput<typeof PipelineDetailSchema>

export const ListOfPipelineDetailSchema = v.pipe(
  v.array(PipelineDetailSchema),
  v.description('Placeholder documentation for __listOfPipelineDetail'),
)

export type ListOfPipelineDetail = v.InferOutput<typeof ListOfPipelineDetailSchema>

export const ChannelStateSchema = v.pipe(
  v.picklist([
    'CREATING',
    'CREATE_FAILED',
    'IDLE',
    'STARTING',
    'RUNNING',
    'RECOVERING',
    'STOPPING',
    'DELETING',
    'DELETED',
    'UPDATING',
    'UPDATE_FAILED',
  ]),
  v.description('Placeholder documentation for ChannelState'),
)

export type ChannelState = v.InferOutput<typeof ChannelStateSchema>

export const TagsSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.description('Placeholder documentation for Tags'),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const VpcOutputSettingsDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZones: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zones where the vpc subnets are located.\nThe first Availability Zone applies to the first subnet in the list of subnets.\nThe second Availability Zone applies to the second subnet.\n',
          ),
        ),
      ]),
      NetworkInterfaceIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of Elastic Network Interfaces created by MediaLive in the customer's VPC\n",
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up EC2 VPC security group IDs attached to the Output VPC network interfaces.\n',
          ),
        ),
      ]),
      SubnetIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
          ),
        ),
      ]),
    }),
  ),
  v.description('The properties for a private VPC Output\n'),
)

export type VpcOutputSettingsDescription = v.InferOutput<typeof VpcOutputSettingsDescriptionSchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the channel.')),
      ]),
      CdiInputSpecification: v.intersect([
        CdiInputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of CDI inputs for this channel')),
      ]),
      ChannelClass: v.intersect([
        ChannelClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          ),
        ),
      ]),
      Destinations: v.intersect([
        ListOfOutputDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          ),
        ),
      ]),
      EgressEndpoints: v.intersect([
        ListOfChannelEgressEndpointSchema,
        v.pipe(v.any(), v.description('The endpoints where outgoing connections initiate from')),
      ]),
      EncoderSettings: v.intersect([EncoderSettingsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the channel.')),
      ]),
      InputAttachments: v.intersect([
        ListOfInputAttachmentSchema,
        v.pipe(v.any(), v.description('List of input attachments for channel.')),
      ]),
      InputSpecification: v.intersect([
        InputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of network and file inputs for this channel')),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The log level being written to CloudWatch Logs.')),
      ]),
      Maintenance: v.intersect([
        MaintenanceStatusSchema,
        v.pipe(v.any(), v.description('Maintenance settings for this channel.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the channel. (user-mutable)')),
      ]),
      PipelineDetails: v.intersect([
        ListOfPipelineDetailSchema,
        v.pipe(v.any(), v.description('Runtime details for the pipelines of a running channel.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          ),
        ),
      ]),
      State: v.intersect([ChannelStateSchema, v.any()]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Vpc: v.intersect([
        VpcOutputSettingsDescriptionSchema,
        v.pipe(v.any(), v.description('Settings for VPC output')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for Channel'),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const CreateChannelResponseSchema = v.pipe(
  v.partial(v.object({ Channel: v.intersect([ChannelSchema, v.any()]) })),
  v.description('Placeholder documentation for CreateChannelResponse'),
)

export type CreateChannelResponse = v.InferOutput<typeof CreateChannelResponseSchema>

export const StringPattern010920300Schema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0,1]?[0-9]|2[0-3]):00$/)),
  v.description('Placeholder documentation for __stringPattern010920300'),
)

export type StringPattern010920300 = v.InferOutput<typeof StringPattern010920300Schema>

export const InputDestinationVpcSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The availability zone of the Input destination.\n')),
      ]),
      NetworkInterfaceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The network interface ID of the Input destination in the VPC.\n'),
        ),
      ]),
    }),
  ),
  v.description('The properties for a VPC type input destination.'),
)

export type InputDestinationVpc = v.InferOutput<typeof InputDestinationVpcSchema>

export const InputDestinationSchema = v.pipe(
  v.partial(
    v.object({
      Ip: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system-generated static IP address of endpoint.\nIt remains fixed for the lifetime of the input.\n',
          ),
        ),
      ]),
      Port: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The port number for the input.')),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This represents the endpoint that the customer stream will be\npushed to.\n',
          ),
        ),
      ]),
      Vpc: v.intersect([InputDestinationVpcSchema, v.any()]),
    }),
  ),
  v.description('The settings for a PUSH type input.'),
)

export type InputDestination = v.InferOutput<typeof InputDestinationSchema>

export const ListOfInputDestinationSchema = v.pipe(
  v.array(InputDestinationSchema),
  v.description('Placeholder documentation for __listOfInputDestination'),
)

export type ListOfInputDestination = v.InferOutput<typeof ListOfInputDestinationSchema>

export const InputClassSchema = v.pipe(
  v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
  v.description('A standard input has two sources and a single pipeline input only has one.'),
)

export type InputClass = v.InferOutput<typeof InputClassSchema>

export const InputDeviceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID for the device.')),
      ]),
    }),
  ),
  v.description('Settings for an input device.'),
)

export type InputDeviceSettings = v.InferOutput<typeof InputDeviceSettingsSchema>

export const ListOfInputDeviceSettingsSchema = v.pipe(
  v.array(InputDeviceSettingsSchema),
  v.description('Placeholder documentation for __listOfInputDeviceSettings'),
)

export type ListOfInputDeviceSettings = v.InferOutput<typeof ListOfInputDeviceSettingsSchema>

export const InputSourceTypeSchema = v.pipe(
  v.picklist(['STATIC', 'DYNAMIC']),
  v.description(
    'There are two types of input sources, static and dynamic. If an input source is dynamic you can\nchange the source url of the input dynamically using an input switch action. Currently, two input types\nsupport a dynamic url at this time, MP4_FILE and TS_FILE. By default all input sources are static.\n',
  ),
)

export type InputSourceType = v.InferOutput<typeof InputSourceTypeSchema>

export const MediaConnectFlowSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique ARN of the MediaConnect Flow being used as a source.'),
        ),
      ]),
    }),
  ),
  v.description('The settings for a MediaConnect Flow.'),
)

export type MediaConnectFlow = v.InferOutput<typeof MediaConnectFlowSchema>

export const ListOfMediaConnectFlowSchema = v.pipe(
  v.array(MediaConnectFlowSchema),
  v.description('Placeholder documentation for __listOfMediaConnectFlow'),
)

export type ListOfMediaConnectFlow = v.InferOutput<typeof ListOfMediaConnectFlowSchema>

export const InputSourceSchema = v.pipe(
  v.partial(
    v.object({
      PasswordParam: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The key used to extract the password from EC2 Parameter store.'),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "This represents the customer's source URL where stream is\npulled from.\n",
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The username for the input source.')),
      ]),
    }),
  ),
  v.description('The settings for a PULL type input.'),
)

export type InputSource = v.InferOutput<typeof InputSourceSchema>

export const ListOfInputSourceSchema = v.pipe(
  v.array(InputSourceSchema),
  v.description('Placeholder documentation for __listOfInputSource'),
)

export type ListOfInputSource = v.InferOutput<typeof ListOfInputSourceSchema>

export const InputStateSchema = v.pipe(
  v.picklist(['CREATING', 'DETACHED', 'ATTACHED', 'DELETING', 'DELETED']),
  v.description('Placeholder documentation for InputState'),
)

export type InputState = v.InferOutput<typeof InputStateSchema>

export const InputTypeSchema = v.pipe(
  v.picklist([
    'UDP_PUSH',
    'RTP_PUSH',
    'RTMP_PUSH',
    'RTMP_PULL',
    'URL_PULL',
    'MP4_FILE',
    'MEDIACONNECT',
    'INPUT_DEVICE',
    'AWS_CDI',
    'TS_FILE',
  ]),
  v.description('The different types of inputs that AWS Elemental MediaLive supports.'),
)

export type InputType = v.InferOutput<typeof InputTypeSchema>

export const InputSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Unique ARN of the input (generated, immutable).')),
      ]),
      AttachedChannels: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).',
          ),
        ),
      ]),
      Destinations: v.intersect([
        ListOfInputDestinationSchema,
        v.pipe(v.any(), v.description('A list of the destinations of the input (PUSH-type).')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The generated ID of the input (unique for user account, immutable).'),
        ),
      ]),
      InputClass: v.intersect([
        InputClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first source fails.\nSINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also  SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.\n',
          ),
        ),
      ]),
      InputDevices: v.intersect([
        ListOfInputDeviceSettingsSchema,
        v.pipe(v.any(), v.description('Settings for the input devices.')),
      ]),
      InputPartnerIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('A list of IDs for all Inputs which are partners of this one.'),
        ),
      ]),
      InputSourceType: v.intersect([
        InputSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes\nduring input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.\n",
          ),
        ),
      ]),
      MediaConnectFlows: v.intersect([
        ListOfMediaConnectFlowSchema,
        v.pipe(v.any(), v.description('A list of MediaConnect Flows for this input.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user-assigned name (This is a mutable value).')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
          ),
        ),
      ]),
      SecurityGroups: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('A list of IDs for all the Input Security Groups attached to the input.'),
        ),
      ]),
      Sources: v.intersect([
        ListOfInputSourceSchema,
        v.pipe(v.any(), v.description('A list of the sources of the input (PULL-type).')),
      ]),
      State: v.intersect([InputStateSchema, v.any()]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Type: v.intersect([InputTypeSchema, v.any()]),
    }),
  ),
  v.description('Placeholder documentation for Input'),
)

export type Input = v.InferOutput<typeof InputSchema>

export const CreateInputResponseSchema = v.pipe(
  v.partial(v.object({ Input: v.intersect([InputSchema, v.any()]) })),
  v.description('Placeholder documentation for CreateInputResponse'),
)

export type CreateInputResponse = v.InferOutput<typeof CreateInputResponseSchema>

export const InputDestinationRequestSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A unique name for the location the RTMP stream is being pushed\nto.\n'),
        ),
      ]),
    }),
  ),
  v.description('Endpoint settings for a PUSH type input.'),
)

export type InputDestinationRequest = v.InferOutput<typeof InputDestinationRequestSchema>

export const MediaConnectFlowRequestSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the MediaConnect Flow that you want to use as a source.'),
        ),
      ]),
    }),
  ),
  v.description('The settings for a MediaConnect Flow.'),
)

export type MediaConnectFlowRequest = v.InferOutput<typeof MediaConnectFlowRequestSchema>

export const InputSourceRequestSchema = v.pipe(
  v.partial(
    v.object({
      PasswordParam: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The key used to extract the password from EC2 Parameter store.'),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "This represents the customer's source URL where stream is\npulled from.\n",
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The username for the input source.')),
      ]),
    }),
  ),
  v.description('Settings for for a PULL type input.'),
)

export type InputSourceRequest = v.InferOutput<typeof InputSourceRequestSchema>

export const InputSecurityGroupStateSchema = v.pipe(
  v.picklist(['IDLE', 'IN_USE', 'UPDATING', 'DELETED']),
  v.description('Placeholder documentation for InputSecurityGroupState'),
)

export type InputSecurityGroupState = v.InferOutput<typeof InputSecurityGroupStateSchema>

export const InputWhitelistRuleSchema = v.pipe(
  v.partial(
    v.object({
      Cidr: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The IPv4 CIDR that's whitelisted.")),
      ]),
    }),
  ),
  v.description('Whitelist rule'),
)

export type InputWhitelistRule = v.InferOutput<typeof InputWhitelistRuleSchema>

export const ListOfInputWhitelistRuleSchema = v.pipe(
  v.array(InputWhitelistRuleSchema),
  v.description('Placeholder documentation for __listOfInputWhitelistRule'),
)

export type ListOfInputWhitelistRule = v.InferOutput<typeof ListOfInputWhitelistRuleSchema>

export const InputSecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique ARN of Input Security Group')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Id of the Input Security Group')),
      ]),
      Inputs: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('The list of inputs currently using this Input Security Group.'),
        ),
      ]),
      State: v.intersect([
        InputSecurityGroupStateSchema,
        v.pipe(v.any(), v.description('The current state of the Input Security Group.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      WhitelistRules: v.intersect([
        ListOfInputWhitelistRuleSchema,
        v.pipe(v.any(), v.description('Whitelist rules and their sync status')),
      ]),
    }),
  ),
  v.description('An Input Security Group'),
)

export type InputSecurityGroup = v.InferOutput<typeof InputSecurityGroupSchema>

export const CreateInputSecurityGroupResponseSchema = v.pipe(
  v.partial(v.object({ SecurityGroup: v.intersect([InputSecurityGroupSchema, v.any()]) })),
  v.description('Placeholder documentation for CreateInputSecurityGroupResponse'),
)

export type CreateInputSecurityGroupResponse = v.InferOutput<
  typeof CreateInputSecurityGroupResponseSchema
>

export const InputWhitelistRuleCidrSchema = v.pipe(
  v.partial(
    v.object({
      Cidr: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IPv4 CIDR to whitelist.')),
      ]),
    }),
  ),
  v.description('An IPv4 CIDR to whitelist.'),
)

export type InputWhitelistRuleCidr = v.InferOutput<typeof InputWhitelistRuleCidrSchema>

export const MultiplexMediaConnectOutputDestinationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      EntitlementArn: v.intersect([
        StringMin1Schema,
        v.pipe(
          v.any(),
          v.description('The MediaConnect entitlement ARN available as a Flow source.'),
        ),
      ]),
    }),
  ),
  v.description('Multiplex MediaConnect output destination settings.'),
)

export type MultiplexMediaConnectOutputDestinationSettings = v.InferOutput<
  typeof MultiplexMediaConnectOutputDestinationSettingsSchema
>

export const MultiplexOutputDestinationSchema = v.pipe(
  v.partial(
    v.object({
      MediaConnectSettings: v.intersect([
        MultiplexMediaConnectOutputDestinationSettingsSchema,
        v.pipe(v.any(), v.description('Multiplex MediaConnect output destination settings.')),
      ]),
    }),
  ),
  v.description('Multiplex output destination settings'),
)

export type MultiplexOutputDestination = v.InferOutput<typeof MultiplexOutputDestinationSchema>

export const ListOfMultiplexOutputDestinationSchema = v.pipe(
  v.array(MultiplexOutputDestinationSchema),
  v.description('Placeholder documentation for __listOfMultiplexOutputDestination'),
)

export type ListOfMultiplexOutputDestination = v.InferOutput<
  typeof ListOfMultiplexOutputDestinationSchema
>

export const IntegerMin800Max3000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(800), v.maxValue(3000)),
  v.description('Placeholder documentation for __integerMin800Max3000'),
)

export type IntegerMin800Max3000 = v.InferOutput<typeof IntegerMin800Max3000Schema>

export const IntegerMin1000000Max100000000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1000000), v.maxValue(100000000)),
  v.description('Placeholder documentation for __integerMin1000000Max100000000'),
)

export type IntegerMin1000000Max100000000 = v.InferOutput<
  typeof IntegerMin1000000Max100000000Schema
>

export const IntegerMin0Max100000000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000000)),
  v.description('Placeholder documentation for __integerMin0Max100000000'),
)

export type IntegerMin0Max100000000 = v.InferOutput<typeof IntegerMin0Max100000000Schema>

export const MultiplexSettingsSchema = v.pipe(
  v.object({
    MaximumVideoBufferDelayMilliseconds: v.optional(
      v.intersect([
        IntegerMin800Max3000Schema,
        v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
      ]),
    ),
    TransportStreamBitrate: v.intersect([
      IntegerMin1000000Max100000000Schema,
      v.pipe(v.any(), v.description('Transport stream bit rate.')),
    ]),
    TransportStreamId: v.intersect([
      IntegerMin0Max65535Schema,
      v.pipe(v.any(), v.description('Transport stream ID.')),
    ]),
    TransportStreamReservedBitrate: v.optional(
      v.intersect([
        IntegerMin0Max100000000Schema,
        v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
      ]),
    ),
  }),
  v.description('Contains configuration for a Multiplex event'),
)

export type MultiplexSettings = v.InferOutput<typeof MultiplexSettingsSchema>

export const MultiplexStateSchema = v.pipe(
  v.picklist([
    'CREATING',
    'CREATE_FAILED',
    'IDLE',
    'STARTING',
    'RUNNING',
    'RECOVERING',
    'STOPPING',
    'DELETING',
    'DELETED',
  ]),
  v.description('The current state of the multiplex.'),
)

export type MultiplexState = v.InferOutput<typeof MultiplexStateSchema>

export const MultiplexSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the multiplex.')),
      ]),
      AvailabilityZones: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of availability zones for the multiplex.')),
      ]),
      Destinations: v.intersect([
        ListOfMultiplexOutputDestinationSchema,
        v.pipe(v.any(), v.description('A list of the multiplex output destinations.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the multiplex.')),
      ]),
      MultiplexSettings: v.intersect([
        MultiplexSettingsSchema,
        v.pipe(v.any(), v.description('Configuration for a multiplex event.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      ProgramCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of programs in the multiplex.')),
      ]),
      State: v.intersect([
        MultiplexStateSchema,
        v.pipe(v.any(), v.description('The current state of the multiplex.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('The multiplex object.'),
)

export type Multiplex = v.InferOutput<typeof MultiplexSchema>

export const CreateMultiplexResponseSchema = v.pipe(
  v.partial(
    v.object({
      Multiplex: v.intersect([
        MultiplexSchema,
        v.pipe(v.any(), v.description('The newly created multiplex.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for CreateMultiplexResponse'),
)

export type CreateMultiplexResponse = v.InferOutput<typeof CreateMultiplexResponseSchema>

export const PreferredChannelPipelineSchema = v.pipe(
  v.picklist(['CURRENTLY_ACTIVE', 'PIPELINE_0', 'PIPELINE_1']),
  v.description(
    'Indicates which pipeline is preferred by the multiplex for program ingest.\nIf set to \\"PIPELINE_0\\" or \\"PIPELINE_1\\" and an unhealthy ingest causes the multiplex to switch to the non-preferred pipeline,\nit will switch back once that ingest is healthy again. If set to \\"CURRENTLY_ACTIVE\\",\nit will not switch back to the other pipeline based on it recovering to a healthy state,\nit will only switch if the active pipeline becomes unhealthy.\n',
  ),
)

export type PreferredChannelPipeline = v.InferOutput<typeof PreferredChannelPipelineSchema>

export const MultiplexProgramServiceDescriptorSchema = v.pipe(
  v.object({
    ProviderName: v.intersect([
      StringMax256Schema,
      v.pipe(v.any(), v.description('Name of the provider.')),
    ]),
    ServiceName: v.intersect([
      StringMax256Schema,
      v.pipe(v.any(), v.description('Name of the service.')),
    ]),
  }),
  v.description('Transport stream service descriptor configuration for the Multiplex program.'),
)

export type MultiplexProgramServiceDescriptor = v.InferOutput<
  typeof MultiplexProgramServiceDescriptorSchema
>

export const IntegerMin100000Max100000000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100000), v.maxValue(100000000)),
  v.description('Placeholder documentation for __integerMin100000Max100000000'),
)

export type IntegerMin100000Max100000000 = v.InferOutput<typeof IntegerMin100000Max100000000Schema>

export const IntegerMinNegative5Max5Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-5), v.maxValue(5)),
  v.description('Placeholder documentation for __integerMinNegative5Max5'),
)

export type IntegerMinNegative5Max5 = v.InferOutput<typeof IntegerMinNegative5Max5Schema>

export const MultiplexStatmuxVideoSettingsSchema = v.pipe(
  v.partial(
    v.object({
      MaximumBitrate: v.intersect([
        IntegerMin100000Max100000000Schema,
        v.pipe(v.any(), v.description('Maximum statmux bitrate.')),
      ]),
      MinimumBitrate: v.intersect([
        IntegerMin100000Max100000000Schema,
        v.pipe(v.any(), v.description('Minimum statmux bitrate.')),
      ]),
      Priority: v.intersect([
        IntegerMinNegative5Max5Schema,
        v.pipe(
          v.any(),
          v.description(
            'The purpose of the priority is to use a combination of the\\nmultiplex rate control algorithm and the QVBR capability of the\\nencoder to prioritize the video quality of some channels in a\\nmultiplex over others.  Channels that have a higher priority will\\nget higher video quality at the expense of the video quality of\\nother channels in the multiplex with lower priority.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Statmux rate control settings'),
)

export type MultiplexStatmuxVideoSettings = v.InferOutput<
  typeof MultiplexStatmuxVideoSettingsSchema
>

export const MultiplexVideoSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ConstantBitrate: v.intersect([
        IntegerMin100000Max100000000Schema,
        v.pipe(
          v.any(),
          v.description(
            'The constant bitrate configuration for the video encode.\nWhen this field is defined, StatmuxSettings must be undefined.',
          ),
        ),
      ]),
      StatmuxSettings: v.intersect([
        MultiplexStatmuxVideoSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Statmux rate control settings.\nWhen this field is defined, ConstantBitrate must be undefined.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The video configuration for each program in a multiplex.'),
)

export type MultiplexVideoSettings = v.InferOutput<typeof MultiplexVideoSettingsSchema>

export const MultiplexProgramSettingsSchema = v.pipe(
  v.object({
    PreferredChannelPipeline: v.optional(
      v.intersect([
        PreferredChannelPipelineSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates which pipeline is preferred by the multiplex for program ingest.',
          ),
        ),
      ]),
    ),
    ProgramNumber: v.intersect([
      IntegerMin0Max65535Schema,
      v.pipe(v.any(), v.description('Unique program number.')),
    ]),
    ServiceDescriptor: v.optional(
      v.intersect([
        MultiplexProgramServiceDescriptorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Transport stream service descriptor configuration for the Multiplex program.',
          ),
        ),
      ]),
    ),
    VideoSettings: v.optional(
      v.intersect([
        MultiplexVideoSettingsSchema,
        v.pipe(v.any(), v.description('Program video settings configuration.')),
      ]),
    ),
  }),
  v.description('Multiplex Program settings configuration.'),
)

export type MultiplexProgramSettings = v.InferOutput<typeof MultiplexProgramSettingsSchema>

export const ListOfIntegerSchema = v.pipe(
  v.array(IntegerSchema),
  v.description('Placeholder documentation for __listOf__integer'),
)

export type ListOfInteger = v.InferOutput<typeof ListOfIntegerSchema>

export const MultiplexProgramPacketIdentifiersMapSchema = v.pipe(
  v.partial(
    v.object({
      AudioPids: v.intersect([ListOfIntegerSchema, v.any()]),
      DvbSubPids: v.intersect([ListOfIntegerSchema, v.any()]),
      DvbTeletextPid: v.intersect([IntegerSchema, v.any()]),
      EtvPlatformPid: v.intersect([IntegerSchema, v.any()]),
      EtvSignalPid: v.intersect([IntegerSchema, v.any()]),
      KlvDataPids: v.intersect([ListOfIntegerSchema, v.any()]),
      PcrPid: v.intersect([IntegerSchema, v.any()]),
      PmtPid: v.intersect([IntegerSchema, v.any()]),
      PrivateMetadataPid: v.intersect([IntegerSchema, v.any()]),
      Scte27Pids: v.intersect([ListOfIntegerSchema, v.any()]),
      Scte35Pid: v.intersect([IntegerSchema, v.any()]),
      TimedMetadataPid: v.intersect([IntegerSchema, v.any()]),
      VideoPid: v.intersect([IntegerSchema, v.any()]),
    }),
  ),
  v.description('Packet identifiers map for a given Multiplex program.'),
)

export type MultiplexProgramPacketIdentifiersMap = v.InferOutput<
  typeof MultiplexProgramPacketIdentifiersMapSchema
>

export const MultiplexProgramPipelineDetailSchema = v.pipe(
  v.partial(
    v.object({
      ActiveChannelPipeline: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the channel pipeline that is currently active for the pipeline (identified by PipelineId) in the multiplex.',
          ),
        ),
      ]),
      PipelineId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Identifies a specific pipeline in the multiplex.')),
      ]),
    }),
  ),
  v.description('The current source for one of the pipelines in the multiplex.'),
)

export type MultiplexProgramPipelineDetail = v.InferOutput<
  typeof MultiplexProgramPipelineDetailSchema
>

export const ListOfMultiplexProgramPipelineDetailSchema = v.pipe(
  v.array(MultiplexProgramPipelineDetailSchema),
  v.description('Placeholder documentation for __listOfMultiplexProgramPipelineDetail'),
)

export type ListOfMultiplexProgramPipelineDetail = v.InferOutput<
  typeof ListOfMultiplexProgramPipelineDetailSchema
>

export const MultiplexProgramSchema = v.pipe(
  v.partial(
    v.object({
      ChannelId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The MediaLive channel associated with the program.')),
      ]),
      MultiplexProgramSettings: v.intersect([
        MultiplexProgramSettingsSchema,
        v.pipe(v.any(), v.description('The settings for this multiplex program.')),
      ]),
      PacketIdentifiersMap: v.intersect([
        MultiplexProgramPacketIdentifiersMapSchema,
        v.pipe(v.any(), v.description('The packet identifier map for this multiplex program.')),
      ]),
      PipelineDetails: v.intersect([
        ListOfMultiplexProgramPipelineDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
          ),
        ),
      ]),
      ProgramName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex program.')),
      ]),
    }),
  ),
  v.description('The multiplex program object.'),
)

export type MultiplexProgram = v.InferOutput<typeof MultiplexProgramSchema>

export const CreateMultiplexProgramResponseSchema = v.pipe(
  v.partial(
    v.object({
      MultiplexProgram: v.intersect([
        MultiplexProgramSchema,
        v.pipe(v.any(), v.description('The newly created multiplex program.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for CreateMultiplexProgramResponse'),
)

export type CreateMultiplexProgramResponse = v.InferOutput<
  typeof CreateMultiplexProgramResponseSchema
>

export const CreatePartnerInputResponseSchema = v.pipe(
  v.partial(v.object({ Input: v.intersect([InputSchema, v.any()]) })),
  v.description('Placeholder documentation for CreatePartnerInputResponse'),
)

export type CreatePartnerInputResponse = v.InferOutput<typeof CreatePartnerInputResponseSchema>

export const DeleteChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the channel.')),
      ]),
      CdiInputSpecification: v.intersect([
        CdiInputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of CDI inputs for this channel')),
      ]),
      ChannelClass: v.intersect([
        ChannelClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          ),
        ),
      ]),
      Destinations: v.intersect([
        ListOfOutputDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          ),
        ),
      ]),
      EgressEndpoints: v.intersect([
        ListOfChannelEgressEndpointSchema,
        v.pipe(v.any(), v.description('The endpoints where outgoing connections initiate from')),
      ]),
      EncoderSettings: v.intersect([EncoderSettingsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the channel.')),
      ]),
      InputAttachments: v.intersect([
        ListOfInputAttachmentSchema,
        v.pipe(v.any(), v.description('List of input attachments for channel.')),
      ]),
      InputSpecification: v.intersect([
        InputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of network and file inputs for this channel')),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The log level being written to CloudWatch Logs.')),
      ]),
      Maintenance: v.intersect([
        MaintenanceStatusSchema,
        v.pipe(v.any(), v.description('Maintenance settings for this channel.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the channel. (user-mutable)')),
      ]),
      PipelineDetails: v.intersect([
        ListOfPipelineDetailSchema,
        v.pipe(v.any(), v.description('Runtime details for the pipelines of a running channel.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          ),
        ),
      ]),
      State: v.intersect([ChannelStateSchema, v.any()]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Vpc: v.intersect([
        VpcOutputSettingsDescriptionSchema,
        v.pipe(v.any(), v.description('Settings for VPC output')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DeleteChannelResponse'),
)

export type DeleteChannelResponse = v.InferOutput<typeof DeleteChannelResponseSchema>

export const DeleteInputResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteInputResponse'),
)

export type DeleteInputResponse = v.InferOutput<typeof DeleteInputResponseSchema>

export const DeleteInputSecurityGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteInputSecurityGroupResponse'),
)

export type DeleteInputSecurityGroupResponse = v.InferOutput<
  typeof DeleteInputSecurityGroupResponseSchema
>

export const DeleteMultiplexResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the multiplex.')),
      ]),
      AvailabilityZones: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of availability zones for the multiplex.')),
      ]),
      Destinations: v.intersect([
        ListOfMultiplexOutputDestinationSchema,
        v.pipe(v.any(), v.description('A list of the multiplex output destinations.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the multiplex.')),
      ]),
      MultiplexSettings: v.intersect([
        MultiplexSettingsSchema,
        v.pipe(v.any(), v.description('Configuration for a multiplex event.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      ProgramCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of programs in the multiplex.')),
      ]),
      State: v.intersect([
        MultiplexStateSchema,
        v.pipe(v.any(), v.description('The current state of the multiplex.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DeleteMultiplexResponse'),
)

export type DeleteMultiplexResponse = v.InferOutput<typeof DeleteMultiplexResponseSchema>

export const DeleteMultiplexProgramResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The MediaLive channel associated with the program.')),
      ]),
      MultiplexProgramSettings: v.intersect([
        MultiplexProgramSettingsSchema,
        v.pipe(v.any(), v.description('The settings for this multiplex program.')),
      ]),
      PacketIdentifiersMap: v.intersect([
        MultiplexProgramPacketIdentifiersMapSchema,
        v.pipe(v.any(), v.description('The packet identifier map for this multiplex program.')),
      ]),
      PipelineDetails: v.intersect([
        ListOfMultiplexProgramPipelineDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
          ),
        ),
      ]),
      ProgramName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex program.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DeleteMultiplexProgramResponse'),
)

export type DeleteMultiplexProgramResponse = v.InferOutput<
  typeof DeleteMultiplexProgramResponseSchema
>

export const OfferingDurationUnitsSchema = v.pipe(
  v.literal('MONTHS'),
  v.description("Units for duration, e.g. 'MONTHS'"),
)

export type OfferingDurationUnits = v.InferOutput<typeof OfferingDurationUnitsSchema>

export const OfferingTypeSchema = v.pipe(
  v.literal('NO_UPFRONT'),
  v.description("Offering type, e.g. 'NO_UPFRONT'"),
)

export type OfferingType = v.InferOutput<typeof OfferingTypeSchema>

export const ReservationAutomaticRenewalSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED', 'UNAVAILABLE']),
  v.description('Automatic Renewal Status for Reservation'),
)

export type ReservationAutomaticRenewal = v.InferOutput<typeof ReservationAutomaticRenewalSchema>

export const RenewalSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AutomaticRenewal: v.intersect([
        ReservationAutomaticRenewalSchema,
        v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
      ]),
      RenewalCount: v.intersect([
        IntegerMin1Schema,
        v.pipe(v.any(), v.description('Count for the reservation renewal')),
      ]),
    }),
  ),
  v.description('The Renewal settings for Reservations'),
)

export type RenewalSettings = v.InferOutput<typeof RenewalSettingsSchema>

export const ReservationCodecSchema = v.pipe(
  v.picklist(['MPEG2', 'AVC', 'HEVC', 'AUDIO', 'LINK']),
  v.description("Codec, 'MPEG2', 'AVC', 'HEVC', or 'AUDIO'"),
)

export type ReservationCodec = v.InferOutput<typeof ReservationCodecSchema>

export const ReservationMaximumBitrateSchema = v.pipe(
  v.picklist(['MAX_10_MBPS', 'MAX_20_MBPS', 'MAX_50_MBPS']),
  v.description('Maximum bitrate in megabits per second'),
)

export type ReservationMaximumBitrate = v.InferOutput<typeof ReservationMaximumBitrateSchema>

export const ReservationMaximumFramerateSchema = v.pipe(
  v.picklist(['MAX_30_FPS', 'MAX_60_FPS']),
  v.description('Maximum framerate in frames per second (Outputs only)'),
)

export type ReservationMaximumFramerate = v.InferOutput<typeof ReservationMaximumFramerateSchema>

export const ReservationResolutionSchema = v.pipe(
  v.picklist(['SD', 'HD', 'FHD', 'UHD']),
  v.description(
    'Resolution based on lines of vertical resolution; SD is less than 720 lines, HD is 720 to 1080 lines, FHD is 1080 lines, UHD is greater than 1080 lines\n',
  ),
)

export type ReservationResolution = v.InferOutput<typeof ReservationResolutionSchema>

export const ReservationResourceTypeSchema = v.pipe(
  v.picklist(['INPUT', 'OUTPUT', 'MULTIPLEX', 'CHANNEL']),
  v.description("Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'"),
)

export type ReservationResourceType = v.InferOutput<typeof ReservationResourceTypeSchema>

export const ReservationSpecialFeatureSchema = v.pipe(
  v.picklist(['ADVANCED_AUDIO', 'AUDIO_NORMALIZATION', 'MGHD', 'MGUHD']),
  v.description("Special features, 'ADVANCED_AUDIO' 'AUDIO_NORMALIZATION' 'MGHD' or 'MGUHD'"),
)

export type ReservationSpecialFeature = v.InferOutput<typeof ReservationSpecialFeatureSchema>

export const ReservationVideoQualitySchema = v.pipe(
  v.picklist(['STANDARD', 'ENHANCED', 'PREMIUM']),
  v.description("Video quality, e.g. 'STANDARD' (Outputs only)"),
)

export type ReservationVideoQuality = v.InferOutput<typeof ReservationVideoQualitySchema>

export const ReservationResourceSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      ChannelClass: v.intersect([
        ChannelClassSchema,
        v.pipe(v.any(), v.description("Channel class, e.g. 'STANDARD'")),
      ]),
      Codec: v.intersect([
        ReservationCodecSchema,
        v.pipe(v.any(), v.description("Codec, e.g. 'AVC'")),
      ]),
      MaximumBitrate: v.intersect([
        ReservationMaximumBitrateSchema,
        v.pipe(v.any(), v.description("Maximum bitrate, e.g. 'MAX_20_MBPS'")),
      ]),
      MaximumFramerate: v.intersect([
        ReservationMaximumFramerateSchema,
        v.pipe(v.any(), v.description("Maximum framerate, e.g. 'MAX_30_FPS' (Outputs only)")),
      ]),
      Resolution: v.intersect([
        ReservationResolutionSchema,
        v.pipe(v.any(), v.description("Resolution, e.g. 'HD'")),
      ]),
      ResourceType: v.intersect([
        ReservationResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description("Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'"),
        ),
      ]),
      SpecialFeature: v.intersect([
        ReservationSpecialFeatureSchema,
        v.pipe(
          v.any(),
          v.description("Special feature, e.g. 'AUDIO_NORMALIZATION' (Channels only)"),
        ),
      ]),
      VideoQuality: v.intersect([
        ReservationVideoQualitySchema,
        v.pipe(v.any(), v.description("Video quality, e.g. 'STANDARD' (Outputs only)")),
      ]),
    }),
  ),
  v.description('Resource configuration (codec, resolution, bitrate, ...)'),
)

export type ReservationResourceSpecification = v.InferOutput<
  typeof ReservationResourceSpecificationSchema
>

export const ReservationStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'EXPIRED', 'CANCELED', 'DELETED']),
  v.description('Current reservation state'),
)

export type ReservationState = v.InferOutput<typeof ReservationStateSchema>

export const DeleteReservationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
          ),
        ),
      ]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of reserved resources')),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description("Lease duration, e.g. '12'")),
      ]),
      DurationUnits: v.intersect([
        OfferingDurationUnitsSchema,
        v.pipe(v.any(), v.description("Units for duration, e.g. 'MONTHS'")),
      ]),
      End: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
          ),
        ),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('User specified reservation name')),
      ]),
      OfferingDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          ),
        ),
      ]),
      OfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Unique offering ID, e.g. '87654321'")),
      ]),
      OfferingType: v.intersect([
        OfferingTypeSchema,
        v.pipe(v.any(), v.description("Offering type, e.g. 'NO_UPFRONT'")),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("AWS region, e.g. 'us-west-2'")),
      ]),
      RenewalSettings: v.intersect([
        RenewalSettingsSchema,
        v.pipe(v.any(), v.description('Renewal settings for the reservation')),
      ]),
      ReservationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Unique reservation ID, e.g. '1234567'")),
      ]),
      ResourceSpecification: v.intersect([
        ReservationResourceSpecificationSchema,
        v.pipe(v.any(), v.description('Resource configuration details')),
      ]),
      Start: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
          ),
        ),
      ]),
      State: v.intersect([
        ReservationStateSchema,
        v.pipe(v.any(), v.description("Current state of reservation, e.g. 'ACTIVE'")),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs')),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description("Recurring usage charge for each reserved resource, e.g. '157.0'"),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DeleteReservationResponse'),
)

export type DeleteReservationResponse = v.InferOutput<typeof DeleteReservationResponseSchema>

export const DeleteScheduleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteScheduleResponse'),
)

export type DeleteScheduleResponse = v.InferOutput<typeof DeleteScheduleResponseSchema>

export const DescribeChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the channel.')),
      ]),
      CdiInputSpecification: v.intersect([
        CdiInputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of CDI inputs for this channel')),
      ]),
      ChannelClass: v.intersect([
        ChannelClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          ),
        ),
      ]),
      Destinations: v.intersect([
        ListOfOutputDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          ),
        ),
      ]),
      EgressEndpoints: v.intersect([
        ListOfChannelEgressEndpointSchema,
        v.pipe(v.any(), v.description('The endpoints where outgoing connections initiate from')),
      ]),
      EncoderSettings: v.intersect([EncoderSettingsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the channel.')),
      ]),
      InputAttachments: v.intersect([
        ListOfInputAttachmentSchema,
        v.pipe(v.any(), v.description('List of input attachments for channel.')),
      ]),
      InputSpecification: v.intersect([
        InputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of network and file inputs for this channel')),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The log level being written to CloudWatch Logs.')),
      ]),
      Maintenance: v.intersect([
        MaintenanceStatusSchema,
        v.pipe(v.any(), v.description('Maintenance settings for this channel.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the channel. (user-mutable)')),
      ]),
      PipelineDetails: v.intersect([
        ListOfPipelineDetailSchema,
        v.pipe(v.any(), v.description('Runtime details for the pipelines of a running channel.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          ),
        ),
      ]),
      State: v.intersect([ChannelStateSchema, v.any()]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Vpc: v.intersect([
        VpcOutputSettingsDescriptionSchema,
        v.pipe(v.any(), v.description('Settings for VPC output')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeChannelResponse'),
)

export type DescribeChannelResponse = v.InferOutput<typeof DescribeChannelResponseSchema>

export const DescribeInputResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Unique ARN of the input (generated, immutable).')),
      ]),
      AttachedChannels: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).',
          ),
        ),
      ]),
      Destinations: v.intersect([
        ListOfInputDestinationSchema,
        v.pipe(v.any(), v.description('A list of the destinations of the input (PUSH-type).')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The generated ID of the input (unique for user account, immutable).'),
        ),
      ]),
      InputClass: v.intersect([
        InputClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first source fails.\nSINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also  SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.\n',
          ),
        ),
      ]),
      InputDevices: v.intersect([
        ListOfInputDeviceSettingsSchema,
        v.pipe(v.any(), v.description('Settings for the input devices.')),
      ]),
      InputPartnerIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('A list of IDs for all Inputs which are partners of this one.'),
        ),
      ]),
      InputSourceType: v.intersect([
        InputSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes\nduring input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.\n",
          ),
        ),
      ]),
      MediaConnectFlows: v.intersect([
        ListOfMediaConnectFlowSchema,
        v.pipe(v.any(), v.description('A list of MediaConnect Flows for this input.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user-assigned name (This is a mutable value).')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
          ),
        ),
      ]),
      SecurityGroups: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('A list of IDs for all the Input Security Groups attached to the input.'),
        ),
      ]),
      Sources: v.intersect([
        ListOfInputSourceSchema,
        v.pipe(v.any(), v.description('A list of the sources of the input (PULL-type).')),
      ]),
      State: v.intersect([InputStateSchema, v.any()]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Type: v.intersect([InputTypeSchema, v.any()]),
    }),
  ),
  v.description('Placeholder documentation for DescribeInputResponse'),
)

export type DescribeInputResponse = v.InferOutput<typeof DescribeInputResponseSchema>

export const InputDeviceConnectionStateSchema = v.pipe(
  v.picklist(['DISCONNECTED', 'CONNECTED']),
  v.description('The state of the connection between the input device and AWS.'),
)

export type InputDeviceConnectionState = v.InferOutput<typeof InputDeviceConnectionStateSchema>

export const DeviceSettingsSyncStateSchema = v.pipe(
  v.picklist(['SYNCED', 'SYNCING']),
  v.description(
    'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
  ),
)

export type DeviceSettingsSyncState = v.InferOutput<typeof DeviceSettingsSyncStateSchema>

export const DeviceUpdateStatusSchema = v.pipe(
  v.picklist(['UP_TO_DATE', 'NOT_UP_TO_DATE', 'UPDATING']),
  v.description('The status of software on the input device.'),
)

export type DeviceUpdateStatus = v.InferOutput<typeof DeviceUpdateStatusSchema>

export const InputDeviceActiveInputSchema = v.pipe(
  v.picklist(['HDMI', 'SDI']),
  v.description('The source at the input device that is currently active.'),
)

export type InputDeviceActiveInput = v.InferOutput<typeof InputDeviceActiveInputSchema>

export const InputDeviceConfiguredInputSchema = v.pipe(
  v.picklist(['AUTO', 'HDMI', 'SDI']),
  v.description('The source to activate (use) from the input device.'),
)

export type InputDeviceConfiguredInput = v.InferOutput<typeof InputDeviceConfiguredInputSchema>

export const InputDeviceStateSchema = v.pipe(
  v.picklist(['IDLE', 'STREAMING']),
  v.description('The state of the input device.'),
)

export type InputDeviceState = v.InferOutput<typeof InputDeviceStateSchema>

export const InputDeviceScanTypeSchema = v.pipe(
  v.picklist(['INTERLACED', 'PROGRESSIVE']),
  v.description('The scan type of the video source.'),
)

export type InputDeviceScanType = v.InferOutput<typeof InputDeviceScanTypeSchema>

export const InputDeviceHdSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ActiveInput: v.intersect([
        InputDeviceActiveInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specified Auto as the configured input, specifies which of the sources is currently active (SDI or HDMI).',
          ),
        ),
      ]),
      ConfiguredInput: v.intersect([
        InputDeviceConfiguredInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source at the input device that is currently active. You can specify this source.',
          ),
        ),
      ]),
      DeviceState: v.intersect([
        InputDeviceStateSchema,
        v.pipe(v.any(), v.description('The state of the input device.')),
      ]),
      Framerate: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The frame rate of the video source.')),
      ]),
      Height: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The height of the video source, in pixels.')),
      ]),
      MaxBitrate: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current maximum bitrate for ingesting this source, in bits per second. You can specify this maximum.',
          ),
        ),
      ]),
      ScanType: v.intersect([
        InputDeviceScanTypeSchema,
        v.pipe(v.any(), v.description('The scan type of the video source.')),
      ]),
      Width: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The width of the video source, in pixels.')),
      ]),
      LatencyMs: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Link device's buffer size (latency) in milliseconds (ms). You can specify this value.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Settings that describe the active source from the input device, and the video characteristics of that source.',
  ),
)

export type InputDeviceHdSettings = v.InferOutput<typeof InputDeviceHdSettingsSchema>

export const InputDeviceIpSchemeSchema = v.pipe(
  v.picklist(['STATIC', 'DHCP']),
  v.description(
    'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
  ),
)

export type InputDeviceIpScheme = v.InferOutput<typeof InputDeviceIpSchemeSchema>

export const InputDeviceNetworkSettingsSchema = v.pipe(
  v.partial(
    v.object({
      DnsAddresses: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('The DNS addresses of the input device.')),
      ]),
      Gateway: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network gateway IP address.')),
      ]),
      IpAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IP address of the input device.')),
      ]),
      IpScheme: v.intersect([
        InputDeviceIpSchemeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
          ),
        ),
      ]),
      SubnetMask: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The subnet mask of the input device.')),
      ]),
    }),
  ),
  v.description('The network settings for the input device.'),
)

export type InputDeviceNetworkSettings = v.InferOutput<typeof InputDeviceNetworkSettingsSchema>

export const InputDeviceTypeSchema = v.pipe(
  v.picklist(['HD', 'UHD']),
  v.description(
    'The type of the input device. For an AWS Elemental Link device that outputs resolutions up to 1080, choose "HD".',
  ),
)

export type InputDeviceType = v.InferOutput<typeof InputDeviceTypeSchema>

export const InputDeviceUhdSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ActiveInput: v.intersect([
        InputDeviceActiveInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specified Auto as the configured input, specifies which of the sources is currently active (SDI or HDMI).',
          ),
        ),
      ]),
      ConfiguredInput: v.intersect([
        InputDeviceConfiguredInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source at the input device that is currently active. You can specify this source.',
          ),
        ),
      ]),
      DeviceState: v.intersect([
        InputDeviceStateSchema,
        v.pipe(v.any(), v.description('The state of the input device.')),
      ]),
      Framerate: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The frame rate of the video source.')),
      ]),
      Height: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The height of the video source, in pixels.')),
      ]),
      MaxBitrate: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current maximum bitrate for ingesting this source, in bits per second. You can specify this maximum.',
          ),
        ),
      ]),
      ScanType: v.intersect([
        InputDeviceScanTypeSchema,
        v.pipe(v.any(), v.description('The scan type of the video source.')),
      ]),
      Width: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The width of the video source, in pixels.')),
      ]),
      LatencyMs: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Link device's buffer size (latency) in milliseconds (ms). You can specify this value.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Settings that describe the active source from the input device, and the video characteristics of that source.',
  ),
)

export type InputDeviceUhdSettings = v.InferOutput<typeof InputDeviceUhdSettingsSchema>

export const DescribeInputDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ARN of the input device.')),
      ]),
      ConnectionState: v.intersect([
        InputDeviceConnectionStateSchema,
        v.pipe(
          v.any(),
          v.description('The state of the connection between the input device and AWS.'),
        ),
      ]),
      DeviceSettingsSyncState: v.intersect([
        DeviceSettingsSyncStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
          ),
        ),
      ]),
      DeviceUpdateStatus: v.intersect([
        DeviceUpdateStatusSchema,
        v.pipe(v.any(), v.description('The status of software on the input device.')),
      ]),
      HdDeviceSettings: v.intersect([
        InputDeviceHdSettingsSchema,
        v.pipe(v.any(), v.description('Settings that describe an input device that is type HD.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the input device.')),
      ]),
      MacAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network MAC address of the input device.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A name that you specify for the input device.')),
      ]),
      NetworkSettings: v.intersect([
        InputDeviceNetworkSettingsSchema,
        v.pipe(v.any(), v.description('The network settings for the input device.')),
      ]),
      SerialNumber: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique serial number of the input device.')),
      ]),
      Type: v.intersect([
        InputDeviceTypeSchema,
        v.pipe(v.any(), v.description('The type of the input device.')),
      ]),
      UhdDeviceSettings: v.intersect([
        InputDeviceUhdSettingsSchema,
        v.pipe(v.any(), v.description('Settings that describe an input device that is type UHD.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeInputDeviceResponse'),
)

export type DescribeInputDeviceResponse = v.InferOutput<typeof DescribeInputDeviceResponseSchema>

export const InputDeviceThumbnailSchema = v.pipe(
  v.string(),
  v.description(
    'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
  ),
)

export type InputDeviceThumbnail = v.InferOutput<typeof InputDeviceThumbnailSchema>

export const DescribeInputDeviceThumbnailResponseSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        InputDeviceThumbnailSchema,
        v.pipe(
          v.any(),
          v.description(
            'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeInputDeviceThumbnailResponse'),
)

export type DescribeInputDeviceThumbnailResponse = v.InferOutput<
  typeof DescribeInputDeviceThumbnailResponseSchema
>

export const DescribeInputSecurityGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique ARN of Input Security Group')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Id of the Input Security Group')),
      ]),
      Inputs: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('The list of inputs currently using this Input Security Group.'),
        ),
      ]),
      State: v.intersect([
        InputSecurityGroupStateSchema,
        v.pipe(v.any(), v.description('The current state of the Input Security Group.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      WhitelistRules: v.intersect([
        ListOfInputWhitelistRuleSchema,
        v.pipe(v.any(), v.description('Whitelist rules and their sync status')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeInputSecurityGroupResponse'),
)

export type DescribeInputSecurityGroupResponse = v.InferOutput<
  typeof DescribeInputSecurityGroupResponseSchema
>

export const DescribeMultiplexResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the multiplex.')),
      ]),
      AvailabilityZones: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of availability zones for the multiplex.')),
      ]),
      Destinations: v.intersect([
        ListOfMultiplexOutputDestinationSchema,
        v.pipe(v.any(), v.description('A list of the multiplex output destinations.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the multiplex.')),
      ]),
      MultiplexSettings: v.intersect([
        MultiplexSettingsSchema,
        v.pipe(v.any(), v.description('Configuration for a multiplex event.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      ProgramCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of programs in the multiplex.')),
      ]),
      State: v.intersect([
        MultiplexStateSchema,
        v.pipe(v.any(), v.description('The current state of the multiplex.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeMultiplexResponse'),
)

export type DescribeMultiplexResponse = v.InferOutput<typeof DescribeMultiplexResponseSchema>

export const DescribeMultiplexProgramResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The MediaLive channel associated with the program.')),
      ]),
      MultiplexProgramSettings: v.intersect([
        MultiplexProgramSettingsSchema,
        v.pipe(v.any(), v.description('The settings for this multiplex program.')),
      ]),
      PacketIdentifiersMap: v.intersect([
        MultiplexProgramPacketIdentifiersMapSchema,
        v.pipe(v.any(), v.description('The packet identifier map for this multiplex program.')),
      ]),
      PipelineDetails: v.intersect([
        ListOfMultiplexProgramPipelineDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
          ),
        ),
      ]),
      ProgramName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex program.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeMultiplexProgramResponse'),
)

export type DescribeMultiplexProgramResponse = v.InferOutput<
  typeof DescribeMultiplexProgramResponseSchema
>

export const DescribeOfferingResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'",
          ),
        ),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description("Lease duration, e.g. '12'")),
      ]),
      DurationUnits: v.intersect([
        OfferingDurationUnitsSchema,
        v.pipe(v.any(), v.description("Units for duration, e.g. 'MONTHS'")),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          ),
        ),
      ]),
      OfferingDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          ),
        ),
      ]),
      OfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Unique offering ID, e.g. '87654321'")),
      ]),
      OfferingType: v.intersect([
        OfferingTypeSchema,
        v.pipe(v.any(), v.description("Offering type, e.g. 'NO_UPFRONT'")),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("AWS region, e.g. 'us-west-2'")),
      ]),
      ResourceSpecification: v.intersect([
        ReservationResourceSpecificationSchema,
        v.pipe(v.any(), v.description('Resource configuration details')),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description("Recurring usage charge for each reserved resource, e.g. '157.0'"),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeOfferingResponse'),
)

export type DescribeOfferingResponse = v.InferOutput<typeof DescribeOfferingResponseSchema>

export const DescribeReservationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
          ),
        ),
      ]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of reserved resources')),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description("Lease duration, e.g. '12'")),
      ]),
      DurationUnits: v.intersect([
        OfferingDurationUnitsSchema,
        v.pipe(v.any(), v.description("Units for duration, e.g. 'MONTHS'")),
      ]),
      End: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
          ),
        ),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('User specified reservation name')),
      ]),
      OfferingDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          ),
        ),
      ]),
      OfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Unique offering ID, e.g. '87654321'")),
      ]),
      OfferingType: v.intersect([
        OfferingTypeSchema,
        v.pipe(v.any(), v.description("Offering type, e.g. 'NO_UPFRONT'")),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("AWS region, e.g. 'us-west-2'")),
      ]),
      RenewalSettings: v.intersect([
        RenewalSettingsSchema,
        v.pipe(v.any(), v.description('Renewal settings for the reservation')),
      ]),
      ReservationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Unique reservation ID, e.g. '1234567'")),
      ]),
      ResourceSpecification: v.intersect([
        ReservationResourceSpecificationSchema,
        v.pipe(v.any(), v.description('Resource configuration details')),
      ]),
      Start: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
          ),
        ),
      ]),
      State: v.intersect([
        ReservationStateSchema,
        v.pipe(v.any(), v.description("Current state of reservation, e.g. 'ACTIVE'")),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs')),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description("Recurring usage charge for each reserved resource, e.g. '157.0'"),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeReservationResponse'),
)

export type DescribeReservationResponse = v.InferOutput<typeof DescribeReservationResponseSchema>

export const DescribeScheduleResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The next token; for use in pagination.')),
      ]),
      ScheduleActions: v.intersect([
        ListOfScheduleActionSchema,
        v.pipe(v.any(), v.description('The list of actions in the schedule.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for DescribeScheduleResponse'),
)

export type DescribeScheduleResponse = v.InferOutput<typeof DescribeScheduleResponseSchema>

export const ChannelSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the channel.')),
      ]),
      CdiInputSpecification: v.intersect([
        CdiInputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of CDI inputs for this channel')),
      ]),
      ChannelClass: v.intersect([
        ChannelClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          ),
        ),
      ]),
      Destinations: v.intersect([
        ListOfOutputDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          ),
        ),
      ]),
      EgressEndpoints: v.intersect([
        ListOfChannelEgressEndpointSchema,
        v.pipe(v.any(), v.description('The endpoints where outgoing connections initiate from')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the channel.')),
      ]),
      InputAttachments: v.intersect([
        ListOfInputAttachmentSchema,
        v.pipe(v.any(), v.description('List of input attachments for channel.')),
      ]),
      InputSpecification: v.intersect([
        InputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of network and file inputs for this channel')),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The log level being written to CloudWatch Logs.')),
      ]),
      Maintenance: v.intersect([
        MaintenanceStatusSchema,
        v.pipe(v.any(), v.description('Maintenance settings for this channel.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the channel. (user-mutable)')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          ),
        ),
      ]),
      State: v.intersect([ChannelStateSchema, v.any()]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Vpc: v.intersect([
        VpcOutputSettingsDescriptionSchema,
        v.pipe(v.any(), v.description('Settings for any VPC outputs.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for ChannelSummary'),
)

export type ChannelSummary = v.InferOutput<typeof ChannelSummarySchema>

export const ListOfChannelSummarySchema = v.pipe(
  v.array(ChannelSummarySchema),
  v.description('Placeholder documentation for __listOfChannelSummary'),
)

export type ListOfChannelSummary = v.InferOutput<typeof ListOfChannelSummarySchema>

export const ListChannelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Channels: v.intersect([ListOfChannelSummarySchema, v.any()]),
      NextToken: v.intersect([StringSchema, v.any()]),
    }),
  ),
  v.description('Placeholder documentation for ListChannelsResponse'),
)

export type ListChannelsResponse = v.InferOutput<typeof ListChannelsResponseSchema>

export const InputDeviceTransferTypeSchema = v.pipe(
  v.picklist(['OUTGOING', 'INCOMING']),
  v.description(
    'The type of device transfer. INCOMING for an input device that is being transferred to you, OUTGOING for an input device that you are transferring to another AWS account.',
  ),
)

export type InputDeviceTransferType = v.InferOutput<typeof InputDeviceTransferTypeSchema>

export const TransferringInputDeviceSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the input device.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The optional message that the sender has attached to the transfer.'),
        ),
      ]),
      TargetCustomerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The AWS account ID for the recipient of the input device transfer.'),
        ),
      ]),
      TransferType: v.intersect([
        InputDeviceTransferTypeSchema,
        v.pipe(v.any(), v.description('The type (direction) of the input device transfer.')),
      ]),
    }),
  ),
  v.description('Details about the input device that is being transferred.'),
)

export type TransferringInputDeviceSummary = v.InferOutput<
  typeof TransferringInputDeviceSummarySchema
>

export const ListOfTransferringInputDeviceSummarySchema = v.pipe(
  v.array(TransferringInputDeviceSummarySchema),
  v.description('Placeholder documentation for __listOfTransferringInputDeviceSummary'),
)

export type ListOfTransferringInputDeviceSummary = v.InferOutput<
  typeof ListOfTransferringInputDeviceSummarySchema
>

export const ListInputDeviceTransfersResponseSchema = v.pipe(
  v.partial(
    v.object({
      InputDeviceTransfers: v.intersect([
        ListOfTransferringInputDeviceSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of devices that you are transferring or are being transferred to you.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A token to get additional list results.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for ListInputDeviceTransfersResponse'),
)

export type ListInputDeviceTransfersResponse = v.InferOutput<
  typeof ListInputDeviceTransfersResponseSchema
>

export const InputDeviceSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ARN of the input device.')),
      ]),
      ConnectionState: v.intersect([
        InputDeviceConnectionStateSchema,
        v.pipe(
          v.any(),
          v.description('The state of the connection between the input device and AWS.'),
        ),
      ]),
      DeviceSettingsSyncState: v.intersect([
        DeviceSettingsSyncStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
          ),
        ),
      ]),
      DeviceUpdateStatus: v.intersect([
        DeviceUpdateStatusSchema,
        v.pipe(v.any(), v.description('The status of software on the input device.')),
      ]),
      HdDeviceSettings: v.intersect([
        InputDeviceHdSettingsSchema,
        v.pipe(v.any(), v.description('Settings that describe an input device that is type HD.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the input device.')),
      ]),
      MacAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network MAC address of the input device.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A name that you specify for the input device.')),
      ]),
      NetworkSettings: v.intersect([
        InputDeviceNetworkSettingsSchema,
        v.pipe(v.any(), v.description('Network settings for the input device.')),
      ]),
      SerialNumber: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique serial number of the input device.')),
      ]),
      Type: v.intersect([
        InputDeviceTypeSchema,
        v.pipe(v.any(), v.description('The type of the input device.')),
      ]),
      UhdDeviceSettings: v.intersect([
        InputDeviceUhdSettingsSchema,
        v.pipe(v.any(), v.description('Settings that describe an input device that is type UHD.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('Details of the input device.'),
)

export type InputDeviceSummary = v.InferOutput<typeof InputDeviceSummarySchema>

export const ListOfInputDeviceSummarySchema = v.pipe(
  v.array(InputDeviceSummarySchema),
  v.description('Placeholder documentation for __listOfInputDeviceSummary'),
)

export type ListOfInputDeviceSummary = v.InferOutput<typeof ListOfInputDeviceSummarySchema>

export const ListInputDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      InputDevices: v.intersect([
        ListOfInputDeviceSummarySchema,
        v.pipe(v.any(), v.description('The list of input devices.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A token to get additional list results.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for ListInputDevicesResponse'),
)

export type ListInputDevicesResponse = v.InferOutput<typeof ListInputDevicesResponseSchema>

export const ListOfInputSecurityGroupSchema = v.pipe(
  v.array(InputSecurityGroupSchema),
  v.description('Placeholder documentation for __listOfInputSecurityGroup'),
)

export type ListOfInputSecurityGroup = v.InferOutput<typeof ListOfInputSecurityGroupSchema>

export const ListInputSecurityGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      InputSecurityGroups: v.intersect([
        ListOfInputSecurityGroupSchema,
        v.pipe(v.any(), v.description('List of input security groups')),
      ]),
      NextToken: v.intersect([StringSchema, v.any()]),
    }),
  ),
  v.description('Placeholder documentation for ListInputSecurityGroupsResponse'),
)

export type ListInputSecurityGroupsResponse = v.InferOutput<
  typeof ListInputSecurityGroupsResponseSchema
>

export const ListOfInputSchema = v.pipe(
  v.array(InputSchema),
  v.description('Placeholder documentation for __listOfInput'),
)

export type ListOfInput = v.InferOutput<typeof ListOfInputSchema>

export const ListInputsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Inputs: v.intersect([ListOfInputSchema, v.any()]),
      NextToken: v.intersect([StringSchema, v.any()]),
    }),
  ),
  v.description('Placeholder documentation for ListInputsResponse'),
)

export type ListInputsResponse = v.InferOutput<typeof ListInputsResponseSchema>

export const MultiplexProgramSummarySchema = v.pipe(
  v.partial(
    v.object({
      ChannelId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The MediaLive Channel associated with the program.')),
      ]),
      ProgramName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex program.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for MultiplexProgramSummary'),
)

export type MultiplexProgramSummary = v.InferOutput<typeof MultiplexProgramSummarySchema>

export const ListOfMultiplexProgramSummarySchema = v.pipe(
  v.array(MultiplexProgramSummarySchema),
  v.description('Placeholder documentation for __listOfMultiplexProgramSummary'),
)

export type ListOfMultiplexProgramSummary = v.InferOutput<
  typeof ListOfMultiplexProgramSummarySchema
>

export const ListMultiplexProgramsResponseSchema = v.pipe(
  v.partial(
    v.object({
      MultiplexPrograms: v.intersect([
        ListOfMultiplexProgramSummarySchema,
        v.pipe(v.any(), v.description('List of multiplex programs.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Token for the next ListMultiplexProgram request.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for ListMultiplexProgramsResponse'),
)

export type ListMultiplexProgramsResponse = v.InferOutput<
  typeof ListMultiplexProgramsResponseSchema
>

export const MultiplexSettingsSummarySchema = v.pipe(
  v.partial(
    v.object({
      TransportStreamBitrate: v.intersect([
        IntegerMin1000000Max100000000Schema,
        v.pipe(v.any(), v.description('Transport stream bit rate.')),
      ]),
    }),
  ),
  v.description('Contains summary configuration for a Multiplex event.'),
)

export type MultiplexSettingsSummary = v.InferOutput<typeof MultiplexSettingsSummarySchema>

export const MultiplexSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the multiplex.')),
      ]),
      AvailabilityZones: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of availability zones for the multiplex.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the multiplex.')),
      ]),
      MultiplexSettings: v.intersect([
        MultiplexSettingsSummarySchema,
        v.pipe(v.any(), v.description('Configuration for a multiplex event.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      ProgramCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of programs in the multiplex.')),
      ]),
      State: v.intersect([
        MultiplexStateSchema,
        v.pipe(v.any(), v.description('The current state of the multiplex.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for MultiplexSummary'),
)

export type MultiplexSummary = v.InferOutput<typeof MultiplexSummarySchema>

export const ListOfMultiplexSummarySchema = v.pipe(
  v.array(MultiplexSummarySchema),
  v.description('Placeholder documentation for __listOfMultiplexSummary'),
)

export type ListOfMultiplexSummary = v.InferOutput<typeof ListOfMultiplexSummarySchema>

export const ListMultiplexesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Multiplexes: v.intersect([
        ListOfMultiplexSummarySchema,
        v.pipe(v.any(), v.description('List of multiplexes.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Token for the next ListMultiplexes request.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for ListMultiplexesResponse'),
)

export type ListMultiplexesResponse = v.InferOutput<typeof ListMultiplexesResponseSchema>

export const OfferingSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'",
          ),
        ),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description("Lease duration, e.g. '12'")),
      ]),
      DurationUnits: v.intersect([
        OfferingDurationUnitsSchema,
        v.pipe(v.any(), v.description("Units for duration, e.g. 'MONTHS'")),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          ),
        ),
      ]),
      OfferingDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          ),
        ),
      ]),
      OfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Unique offering ID, e.g. '87654321'")),
      ]),
      OfferingType: v.intersect([
        OfferingTypeSchema,
        v.pipe(v.any(), v.description("Offering type, e.g. 'NO_UPFRONT'")),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("AWS region, e.g. 'us-west-2'")),
      ]),
      ResourceSpecification: v.intersect([
        ReservationResourceSpecificationSchema,
        v.pipe(v.any(), v.description('Resource configuration details')),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description("Recurring usage charge for each reserved resource, e.g. '157.0'"),
        ),
      ]),
    }),
  ),
  v.description('Reserved resources available for purchase'),
)

export type Offering = v.InferOutput<typeof OfferingSchema>

export const ListOfOfferingSchema = v.pipe(
  v.array(OfferingSchema),
  v.description('Placeholder documentation for __listOfOffering'),
)

export type ListOfOffering = v.InferOutput<typeof ListOfOfferingSchema>

export const ListOfferingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Token to retrieve the next page of results')),
      ]),
      Offerings: v.intersect([
        ListOfOfferingSchema,
        v.pipe(v.any(), v.description('List of offerings')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for ListOfferingsResponse'),
)

export type ListOfferingsResponse = v.InferOutput<typeof ListOfferingsResponseSchema>

export const ReservationSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
          ),
        ),
      ]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of reserved resources')),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description("Lease duration, e.g. '12'")),
      ]),
      DurationUnits: v.intersect([
        OfferingDurationUnitsSchema,
        v.pipe(v.any(), v.description("Units for duration, e.g. 'MONTHS'")),
      ]),
      End: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
          ),
        ),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('User specified reservation name')),
      ]),
      OfferingDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          ),
        ),
      ]),
      OfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Unique offering ID, e.g. '87654321'")),
      ]),
      OfferingType: v.intersect([
        OfferingTypeSchema,
        v.pipe(v.any(), v.description("Offering type, e.g. 'NO_UPFRONT'")),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("AWS region, e.g. 'us-west-2'")),
      ]),
      RenewalSettings: v.intersect([
        RenewalSettingsSchema,
        v.pipe(v.any(), v.description('Renewal settings for the reservation')),
      ]),
      ReservationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Unique reservation ID, e.g. '1234567'")),
      ]),
      ResourceSpecification: v.intersect([
        ReservationResourceSpecificationSchema,
        v.pipe(v.any(), v.description('Resource configuration details')),
      ]),
      Start: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
          ),
        ),
      ]),
      State: v.intersect([
        ReservationStateSchema,
        v.pipe(v.any(), v.description("Current state of reservation, e.g. 'ACTIVE'")),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs')),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description("Recurring usage charge for each reserved resource, e.g. '157.0'"),
        ),
      ]),
    }),
  ),
  v.description('Reserved resources available to use'),
)

export type Reservation = v.InferOutput<typeof ReservationSchema>

export const ListOfReservationSchema = v.pipe(
  v.array(ReservationSchema),
  v.description('Placeholder documentation for __listOfReservation'),
)

export type ListOfReservation = v.InferOutput<typeof ListOfReservationSchema>

export const ListReservationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Token to retrieve the next page of results')),
      ]),
      Reservations: v.intersect([
        ListOfReservationSchema,
        v.pipe(v.any(), v.description('List of reservations')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for ListReservationsResponse'),
)

export type ListReservationsResponse = v.InferOutput<typeof ListReservationsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(v.object({ Tags: v.intersect([TagsSchema, v.any()]) })),
  v.description('Placeholder documentation for ListTagsForResourceResponse'),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PurchaseOfferingResponseSchema = v.pipe(
  v.partial(v.object({ Reservation: v.intersect([ReservationSchema, v.any()]) })),
  v.description('Placeholder documentation for PurchaseOfferingResponse'),
)

export type PurchaseOfferingResponse = v.InferOutput<typeof PurchaseOfferingResponseSchema>

export const RebootInputDeviceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for RebootInputDeviceResponse'),
)

export type RebootInputDeviceResponse = v.InferOutput<typeof RebootInputDeviceResponseSchema>

export const RejectInputDeviceTransferResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for RejectInputDeviceTransferResponse'),
)

export type RejectInputDeviceTransferResponse = v.InferOutput<
  typeof RejectInputDeviceTransferResponseSchema
>

export const StartChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the channel.')),
      ]),
      CdiInputSpecification: v.intersect([
        CdiInputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of CDI inputs for this channel')),
      ]),
      ChannelClass: v.intersect([
        ChannelClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          ),
        ),
      ]),
      Destinations: v.intersect([
        ListOfOutputDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          ),
        ),
      ]),
      EgressEndpoints: v.intersect([
        ListOfChannelEgressEndpointSchema,
        v.pipe(v.any(), v.description('The endpoints where outgoing connections initiate from')),
      ]),
      EncoderSettings: v.intersect([EncoderSettingsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the channel.')),
      ]),
      InputAttachments: v.intersect([
        ListOfInputAttachmentSchema,
        v.pipe(v.any(), v.description('List of input attachments for channel.')),
      ]),
      InputSpecification: v.intersect([
        InputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of network and file inputs for this channel')),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The log level being written to CloudWatch Logs.')),
      ]),
      Maintenance: v.intersect([
        MaintenanceStatusSchema,
        v.pipe(v.any(), v.description('Maintenance settings for this channel.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the channel. (user-mutable)')),
      ]),
      PipelineDetails: v.intersect([
        ListOfPipelineDetailSchema,
        v.pipe(v.any(), v.description('Runtime details for the pipelines of a running channel.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          ),
        ),
      ]),
      State: v.intersect([ChannelStateSchema, v.any()]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Vpc: v.intersect([
        VpcOutputSettingsDescriptionSchema,
        v.pipe(v.any(), v.description('Settings for VPC output')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for StartChannelResponse'),
)

export type StartChannelResponse = v.InferOutput<typeof StartChannelResponseSchema>

export const StartInputDeviceMaintenanceWindowResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for StartInputDeviceMaintenanceWindowResponse'),
)

export type StartInputDeviceMaintenanceWindowResponse = v.InferOutput<
  typeof StartInputDeviceMaintenanceWindowResponseSchema
>

export const StartMultiplexResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the multiplex.')),
      ]),
      AvailabilityZones: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of availability zones for the multiplex.')),
      ]),
      Destinations: v.intersect([
        ListOfMultiplexOutputDestinationSchema,
        v.pipe(v.any(), v.description('A list of the multiplex output destinations.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the multiplex.')),
      ]),
      MultiplexSettings: v.intersect([
        MultiplexSettingsSchema,
        v.pipe(v.any(), v.description('Configuration for a multiplex event.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      ProgramCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of programs in the multiplex.')),
      ]),
      State: v.intersect([
        MultiplexStateSchema,
        v.pipe(v.any(), v.description('The current state of the multiplex.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for StartMultiplexResponse'),
)

export type StartMultiplexResponse = v.InferOutput<typeof StartMultiplexResponseSchema>

export const StopChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the channel.')),
      ]),
      CdiInputSpecification: v.intersect([
        CdiInputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of CDI inputs for this channel')),
      ]),
      ChannelClass: v.intersect([
        ChannelClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          ),
        ),
      ]),
      Destinations: v.intersect([
        ListOfOutputDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          ),
        ),
      ]),
      EgressEndpoints: v.intersect([
        ListOfChannelEgressEndpointSchema,
        v.pipe(v.any(), v.description('The endpoints where outgoing connections initiate from')),
      ]),
      EncoderSettings: v.intersect([EncoderSettingsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the channel.')),
      ]),
      InputAttachments: v.intersect([
        ListOfInputAttachmentSchema,
        v.pipe(v.any(), v.description('List of input attachments for channel.')),
      ]),
      InputSpecification: v.intersect([
        InputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of network and file inputs for this channel')),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The log level being written to CloudWatch Logs.')),
      ]),
      Maintenance: v.intersect([
        MaintenanceStatusSchema,
        v.pipe(v.any(), v.description('Maintenance settings for this channel.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the channel. (user-mutable)')),
      ]),
      PipelineDetails: v.intersect([
        ListOfPipelineDetailSchema,
        v.pipe(v.any(), v.description('Runtime details for the pipelines of a running channel.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          ),
        ),
      ]),
      State: v.intersect([ChannelStateSchema, v.any()]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Vpc: v.intersect([
        VpcOutputSettingsDescriptionSchema,
        v.pipe(v.any(), v.description('Settings for VPC output')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for StopChannelResponse'),
)

export type StopChannelResponse = v.InferOutput<typeof StopChannelResponseSchema>

export const StopMultiplexResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique arn of the multiplex.')),
      ]),
      AvailabilityZones: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of availability zones for the multiplex.')),
      ]),
      Destinations: v.intersect([
        ListOfMultiplexOutputDestinationSchema,
        v.pipe(v.any(), v.description('A list of the multiplex output destinations.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique id of the multiplex.')),
      ]),
      MultiplexSettings: v.intersect([
        MultiplexSettingsSchema,
        v.pipe(v.any(), v.description('Configuration for a multiplex event.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the multiplex.')),
      ]),
      PipelinesRunningCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of currently healthy pipelines.')),
      ]),
      ProgramCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of programs in the multiplex.')),
      ]),
      State: v.intersect([
        MultiplexStateSchema,
        v.pipe(v.any(), v.description('The current state of the multiplex.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for StopMultiplexResponse'),
)

export type StopMultiplexResponse = v.InferOutput<typeof StopMultiplexResponseSchema>

export const TransferInputDeviceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for TransferInputDeviceResponse'),
)

export type TransferInputDeviceResponse = v.InferOutput<typeof TransferInputDeviceResponseSchema>

export const UpdateChannelResponseSchema = v.pipe(
  v.partial(v.object({ Channel: v.intersect([ChannelSchema, v.any()]) })),
  v.description('Placeholder documentation for UpdateChannelResponse'),
)

export type UpdateChannelResponse = v.InferOutput<typeof UpdateChannelResponseSchema>

export const UpdateChannelClassResponseSchema = v.pipe(
  v.partial(v.object({ Channel: v.intersect([ChannelSchema, v.any()]) })),
  v.description('Placeholder documentation for UpdateChannelClassResponse'),
)

export type UpdateChannelClassResponse = v.InferOutput<typeof UpdateChannelClassResponseSchema>

export const UpdateInputResponseSchema = v.pipe(
  v.partial(v.object({ Input: v.intersect([InputSchema, v.any()]) })),
  v.description('Placeholder documentation for UpdateInputResponse'),
)

export type UpdateInputResponse = v.InferOutput<typeof UpdateInputResponseSchema>

export const InputDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID for the device.')),
      ]),
    }),
  ),
  v.description('Settings for an input device.'),
)

export type InputDeviceRequest = v.InferOutput<typeof InputDeviceRequestSchema>

export const UpdateInputDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ARN of the input device.')),
      ]),
      ConnectionState: v.intersect([
        InputDeviceConnectionStateSchema,
        v.pipe(
          v.any(),
          v.description('The state of the connection between the input device and AWS.'),
        ),
      ]),
      DeviceSettingsSyncState: v.intersect([
        DeviceSettingsSyncStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
          ),
        ),
      ]),
      DeviceUpdateStatus: v.intersect([
        DeviceUpdateStatusSchema,
        v.pipe(v.any(), v.description('The status of software on the input device.')),
      ]),
      HdDeviceSettings: v.intersect([
        InputDeviceHdSettingsSchema,
        v.pipe(v.any(), v.description('Settings that describe an input device that is type HD.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the input device.')),
      ]),
      MacAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network MAC address of the input device.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A name that you specify for the input device.')),
      ]),
      NetworkSettings: v.intersect([
        InputDeviceNetworkSettingsSchema,
        v.pipe(v.any(), v.description('The network settings for the input device.')),
      ]),
      SerialNumber: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique serial number of the input device.')),
      ]),
      Type: v.intersect([
        InputDeviceTypeSchema,
        v.pipe(v.any(), v.description('The type of the input device.')),
      ]),
      UhdDeviceSettings: v.intersect([
        InputDeviceUhdSettingsSchema,
        v.pipe(v.any(), v.description('Settings that describe an input device that is type UHD.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for UpdateInputDeviceResponse'),
)

export type UpdateInputDeviceResponse = v.InferOutput<typeof UpdateInputDeviceResponseSchema>

export const UpdateInputSecurityGroupResponseSchema = v.pipe(
  v.partial(v.object({ SecurityGroup: v.intersect([InputSecurityGroupSchema, v.any()]) })),
  v.description('Placeholder documentation for UpdateInputSecurityGroupResponse'),
)

export type UpdateInputSecurityGroupResponse = v.InferOutput<
  typeof UpdateInputSecurityGroupResponseSchema
>

export const UpdateMultiplexResponseSchema = v.pipe(
  v.partial(
    v.object({
      Multiplex: v.intersect([
        MultiplexSchema,
        v.pipe(v.any(), v.description('The updated multiplex.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for UpdateMultiplexResponse'),
)

export type UpdateMultiplexResponse = v.InferOutput<typeof UpdateMultiplexResponseSchema>

export const UpdateMultiplexProgramResponseSchema = v.pipe(
  v.partial(
    v.object({
      MultiplexProgram: v.intersect([
        MultiplexProgramSchema,
        v.pipe(v.any(), v.description('The updated multiplex program.')),
      ]),
    }),
  ),
  v.description('Placeholder documentation for UpdateMultiplexProgramResponse'),
)

export type UpdateMultiplexProgramResponse = v.InferOutput<
  typeof UpdateMultiplexProgramResponseSchema
>

export const UpdateReservationResponseSchema = v.pipe(
  v.partial(v.object({ Reservation: v.intersect([ReservationSchema, v.any()]) })),
  v.description('Placeholder documentation for UpdateReservationResponse'),
)

export type UpdateReservationResponse = v.InferOutput<typeof UpdateReservationResponseSchema>

export const AcceptInputDeviceTransferRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for AcceptInputDeviceTransferRequest'),
)

export type AcceptInputDeviceTransferRequest = v.InferOutput<
  typeof AcceptInputDeviceTransferRequestSchema
>

export const BatchDeleteRequestSchema = v.pipe(
  v.partial(
    v.object({
      ChannelIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('List of channel IDs')),
      ]),
      InputIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('List of input IDs')),
      ]),
      InputSecurityGroupIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('List of input security group IDs')),
      ]),
      MultiplexIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('List of multiplex IDs')),
      ]),
    }),
  ),
  v.description('A request to delete resources'),
)

export type BatchDeleteRequest = v.InferOutput<typeof BatchDeleteRequestSchema>

export const BatchScheduleActionCreateRequestSchema = v.pipe(
  v.object({
    ScheduleActions: v.intersect([
      ListOfScheduleActionSchema,
      v.pipe(v.any(), v.description('A list of schedule actions to create.')),
    ]),
  }),
  v.description(
    'A list of schedule actions to create (in a request) or that have been created (in a response).',
  ),
)

export type BatchScheduleActionCreateRequest = v.InferOutput<
  typeof BatchScheduleActionCreateRequestSchema
>

export const BatchScheduleActionDeleteRequestSchema = v.pipe(
  v.object({
    ActionNames: v.intersect([
      ListOfStringSchema,
      v.pipe(v.any(), v.description('A list of schedule actions to delete.')),
    ]),
  }),
  v.description('A list of schedule actions to delete.'),
)

export type BatchScheduleActionDeleteRequest = v.InferOutput<
  typeof BatchScheduleActionDeleteRequestSchema
>

export const BatchStartRequestSchema = v.pipe(
  v.partial(
    v.object({
      ChannelIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('List of channel IDs')),
      ]),
      MultiplexIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('List of multiplex IDs')),
      ]),
    }),
  ),
  v.description('A request to start resources'),
)

export type BatchStartRequest = v.InferOutput<typeof BatchStartRequestSchema>

export const BatchStopRequestSchema = v.pipe(
  v.partial(
    v.object({
      ChannelIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('List of channel IDs')),
      ]),
      MultiplexIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('List of multiplex IDs')),
      ]),
    }),
  ),
  v.description('A request to stop resources'),
)

export type BatchStopRequest = v.InferOutput<typeof BatchStopRequestSchema>

export const BatchUpdateScheduleRequestSchema = v.pipe(
  v.partial(
    v.object({
      Creates: v.intersect([
        BatchScheduleActionCreateRequestSchema,
        v.pipe(v.any(), v.description('Schedule actions to create in the schedule.')),
      ]),
      Deletes: v.intersect([
        BatchScheduleActionDeleteRequestSchema,
        v.pipe(v.any(), v.description('Schedule actions to delete from the schedule.')),
      ]),
    }),
  ),
  v.description('List of actions to create and list of actions to delete.'),
)

export type BatchUpdateScheduleRequest = v.InferOutput<typeof BatchUpdateScheduleRequestSchema>

export const CancelInputDeviceTransferRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for CancelInputDeviceTransferRequest'),
)

export type CancelInputDeviceTransferRequest = v.InferOutput<
  typeof CancelInputDeviceTransferRequestSchema
>

export const ClaimDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The id of the device you want to claim.')),
      ]),
    }),
  ),
  v.description(
    'A request to claim an AWS Elemental device that you have purchased from a third-party vendor.',
  ),
)

export type ClaimDeviceRequest = v.InferOutput<typeof ClaimDeviceRequestSchema>

export const MaintenanceCreateSettingsSchema = v.pipe(
  v.partial(
    v.object({
      MaintenanceDay: v.intersect([
        MaintenanceDaySchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
          ),
        ),
      ]),
      MaintenanceStartTime: v.intersect([
        StringPattern010920300Schema,
        v.pipe(
          v.any(),
          v.description(
            'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for MaintenanceCreateSettings'),
)

export type MaintenanceCreateSettings = v.InferOutput<typeof MaintenanceCreateSettingsSchema>

export const VpcOutputSettingsSchema = v.pipe(
  v.object({
    PublicAddressAllocationIds: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
          ),
        ),
      ]),
    ),
    SecurityGroupIds: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
          ),
        ),
      ]),
    ),
    SubnetIds: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
        ),
      ),
    ]),
  }),
  v.description(
    'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
  ),
)

export type VpcOutputSettings = v.InferOutput<typeof VpcOutputSettingsSchema>

export const CreateChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      CdiInputSpecification: v.intersect([
        CdiInputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of CDI inputs for this channel')),
      ]),
      ChannelClass: v.intersect([
        ChannelClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          ),
        ),
      ]),
      Destinations: v.intersect([ListOfOutputDestinationSchema, v.any()]),
      EncoderSettings: v.intersect([EncoderSettingsSchema, v.any()]),
      InputAttachments: v.intersect([
        ListOfInputAttachmentSchema,
        v.pipe(v.any(), v.description('List of input attachments for channel.')),
      ]),
      InputSpecification: v.intersect([
        InputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of network and file inputs for this channel')),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The log level to write to CloudWatch Logs.')),
      ]),
      Maintenance: v.intersect([
        MaintenanceCreateSettingsSchema,
        v.pipe(v.any(), v.description('Maintenance settings for this channel.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of channel.'))]),
      RequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique request ID to be specified. This is needed to prevent retries from\ncreating multiple resources.\n',
          ),
        ),
      ]),
      Reserved: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("Deprecated field that's only usable by whitelisted customers."),
          v.metadata({ deprecated: true }),
        ),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional Amazon Resource Name (ARN) of the role to assume when running the Channel.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Vpc: v.intersect([
        VpcOutputSettingsSchema,
        v.pipe(v.any(), v.description('Settings for the VPC outputs')),
      ]),
    }),
  ),
  v.description('A request to create a channel'),
)

export type CreateChannelRequest = v.InferOutput<typeof CreateChannelRequestSchema>

export const ListOfInputDestinationRequestSchema = v.pipe(
  v.array(InputDestinationRequestSchema),
  v.description('Placeholder documentation for __listOfInputDestinationRequest'),
)

export type ListOfInputDestinationRequest = v.InferOutput<
  typeof ListOfInputDestinationRequestSchema
>

export const ListOfMediaConnectFlowRequestSchema = v.pipe(
  v.array(MediaConnectFlowRequestSchema),
  v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
)

export type ListOfMediaConnectFlowRequest = v.InferOutput<
  typeof ListOfMediaConnectFlowRequestSchema
>

export const ListOfInputSourceRequestSchema = v.pipe(
  v.array(InputSourceRequestSchema),
  v.description('Placeholder documentation for __listOfInputSourceRequest'),
)

export type ListOfInputSourceRequest = v.InferOutput<typeof ListOfInputSourceRequestSchema>

export const InputVpcRequestSchema = v.pipe(
  v.object({
    SecurityGroupIds: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
          ),
        ),
      ]),
    ),
    SubnetIds: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
        ),
      ),
    ]),
  }),
  v.description(
    'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
  ),
)

export type InputVpcRequest = v.InferOutput<typeof InputVpcRequestSchema>

export const CreateInputRequestSchema = v.pipe(
  v.partial(
    v.object({
      Destinations: v.intersect([
        ListOfInputDestinationRequestSchema,
        v.pipe(v.any(), v.description('Destination settings for PUSH type inputs.')),
      ]),
      InputDevices: v.intersect([
        ListOfInputDeviceSettingsSchema,
        v.pipe(v.any(), v.description('Settings for the devices.')),
      ]),
      InputSecurityGroups: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('A list of security groups referenced by IDs to attach to the input.'),
        ),
      ]),
      MediaConnectFlows: v.intersect([
        ListOfMediaConnectFlowRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the MediaConnect Flows that you want to use in this input. You can specify as few as one\nFlow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a\nseparate Availability Zone as this ensures your EML input is redundant to AZ issues.\n',
          ),
        ),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of the input.'))]),
      RequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier of the request to ensure the request is handled\nexactly once in case of retries.\n',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
          ),
        ),
      ]),
      Sources: v.intersect([
        ListOfInputSourceRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source URLs for a PULL-type input. Every PULL type input needs\nexactly two source URLs for redundancy.\nOnly specify sources for PULL type Inputs. Leave Destinations empty.\n',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      Type: v.intersect([InputTypeSchema, v.any()]),
      Vpc: v.intersect([InputVpcRequestSchema, v.any()]),
    }),
  ),
  v.description('The name of the input'),
)

export type CreateInputRequest = v.InferOutput<typeof CreateInputRequestSchema>

export const ListOfInputWhitelistRuleCidrSchema = v.pipe(
  v.array(InputWhitelistRuleCidrSchema),
  v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
)

export type ListOfInputWhitelistRuleCidr = v.InferOutput<typeof ListOfInputWhitelistRuleCidrSchema>

export const CreateInputSecurityGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      WhitelistRules: v.intersect([
        ListOfInputWhitelistRuleCidrSchema,
        v.pipe(v.any(), v.description('List of IPv4 CIDR addresses to whitelist')),
      ]),
    }),
  ),
  v.description('The IPv4 CIDRs to whitelist for this Input Security Group'),
)

export type CreateInputSecurityGroupRequest = v.InferOutput<
  typeof CreateInputSecurityGroupRequestSchema
>

export const CreateMultiplexProgramRequestSchema = v.pipe(
  v.object({
    MultiplexProgramSettings: v.intersect([
      MultiplexProgramSettingsSchema,
      v.pipe(v.any(), v.description('The settings for this multiplex program.')),
    ]),
    ProgramName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Name of multiplex program.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique request ID. This prevents retries from creating multiple\nresources.\n',
        ),
      ),
    ]),
  }),
  v.description('A request to create a program in a multiplex.'),
)

export type CreateMultiplexProgramRequest = v.InferOutput<
  typeof CreateMultiplexProgramRequestSchema
>

export const CreateMultiplexRequestSchema = v.pipe(
  v.object({
    AvailabilityZones: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of availability zones for the multiplex. You must specify exactly two.',
        ),
      ),
    ]),
    MultiplexSettings: v.intersect([
      MultiplexSettingsSchema,
      v.pipe(v.any(), v.description('Configuration for a multiplex event.')),
    ]),
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of multiplex.'))]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique request ID. This prevents retries from creating multiple\nresources.\n',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([TagsSchema, v.pipe(v.any(), v.description('A collection of key-value pairs.'))]),
    ),
  }),
  v.description('A request to create a multiplex.'),
)

export type CreateMultiplexRequest = v.InferOutput<typeof CreateMultiplexRequestSchema>

export const CreatePartnerInputRequestSchema = v.pipe(
  v.partial(
    v.object({
      RequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier of the request to ensure the request is handled\nexactly once in case of retries.\n',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
    }),
  ),
  v.description('A request to create a partner input'),
)

export type CreatePartnerInputRequest = v.InferOutput<typeof CreatePartnerInputRequestSchema>

export const CreateTagsRequestSchema = v.pipe(
  v.partial(v.object({ Tags: v.intersect([TagsSchema, v.any()]) })),
  v.description('Placeholder documentation for CreateTagsRequest'),
)

export type CreateTagsRequest = v.InferOutput<typeof CreateTagsRequestSchema>

export const DeleteChannelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteChannelRequest'),
)

export type DeleteChannelRequest = v.InferOutput<typeof DeleteChannelRequestSchema>

export const DeleteInputRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteInputRequest'),
)

export type DeleteInputRequest = v.InferOutput<typeof DeleteInputRequestSchema>

export const DeleteInputSecurityGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteInputSecurityGroupRequest'),
)

export type DeleteInputSecurityGroupRequest = v.InferOutput<
  typeof DeleteInputSecurityGroupRequestSchema
>

export const DeleteMultiplexProgramRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteMultiplexProgramRequest'),
)

export type DeleteMultiplexProgramRequest = v.InferOutput<
  typeof DeleteMultiplexProgramRequestSchema
>

export const DeleteMultiplexRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteMultiplexRequest'),
)

export type DeleteMultiplexRequest = v.InferOutput<typeof DeleteMultiplexRequestSchema>

export const DeleteReservationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteReservationRequest'),
)

export type DeleteReservationRequest = v.InferOutput<typeof DeleteReservationRequestSchema>

export const DeleteScheduleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteScheduleRequest'),
)

export type DeleteScheduleRequest = v.InferOutput<typeof DeleteScheduleRequestSchema>

export const DeleteTagsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DeleteTagsRequest'),
)

export type DeleteTagsRequest = v.InferOutput<typeof DeleteTagsRequestSchema>

export const DescribeChannelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeChannelRequest'),
)

export type DescribeChannelRequest = v.InferOutput<typeof DescribeChannelRequestSchema>

export const DescribeInputDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeInputDeviceRequest'),
)

export type DescribeInputDeviceRequest = v.InferOutput<typeof DescribeInputDeviceRequestSchema>

export const AcceptHeaderSchema = v.pipe(
  v.literal('image/jpeg'),
  v.description('The HTTP Accept header. Indicates the requested type fothe thumbnail.'),
)

export type AcceptHeader = v.InferOutput<typeof AcceptHeaderSchema>

export const DescribeInputDeviceThumbnailRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeInputDeviceThumbnailRequest'),
)

export type DescribeInputDeviceThumbnailRequest = v.InferOutput<
  typeof DescribeInputDeviceThumbnailRequestSchema
>

export const ContentTypeSchema = v.pipe(
  v.literal('image/jpeg'),
  v.description('Specifies the media type of the thumbnail.'),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const LongSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Placeholder documentation for __long'),
)

export type Long = v.InferOutput<typeof LongSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Placeholder documentation for __timestamp'),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const DescribeInputRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeInputRequest'),
)

export type DescribeInputRequest = v.InferOutput<typeof DescribeInputRequestSchema>

export const DescribeInputSecurityGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeInputSecurityGroupRequest'),
)

export type DescribeInputSecurityGroupRequest = v.InferOutput<
  typeof DescribeInputSecurityGroupRequestSchema
>

export const DescribeMultiplexProgramRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeMultiplexProgramRequest'),
)

export type DescribeMultiplexProgramRequest = v.InferOutput<
  typeof DescribeMultiplexProgramRequestSchema
>

export const DescribeMultiplexRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeMultiplexRequest'),
)

export type DescribeMultiplexRequest = v.InferOutput<typeof DescribeMultiplexRequestSchema>

export const DescribeOfferingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeOfferingRequest'),
)

export type DescribeOfferingRequest = v.InferOutput<typeof DescribeOfferingRequestSchema>

export const DescribeReservationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeReservationRequest'),
)

export type DescribeReservationRequest = v.InferOutput<typeof DescribeReservationRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.description('Placeholder documentation for MaxResults'),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeScheduleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for DescribeScheduleRequest'),
)

export type DescribeScheduleRequest = v.InferOutput<typeof DescribeScheduleRequestSchema>

export const InputDeviceConfigurableSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ConfiguredInput: v.intersect([
        InputDeviceConfiguredInputSchema,
        v.pipe(
          v.any(),
          v.description(
            "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
          ),
        ),
      ]),
      MaxBitrate: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
          ),
        ),
      ]),
      LatencyMs: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
        ),
      ]),
    }),
  ),
  v.description('Configurable settings for the input device.'),
)

export type InputDeviceConfigurableSettings = v.InferOutput<
  typeof InputDeviceConfigurableSettingsSchema
>

export const ListChannelsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListChannelsRequest'),
)

export type ListChannelsRequest = v.InferOutput<typeof ListChannelsRequestSchema>

export const ListInputDeviceTransfersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListInputDeviceTransfersRequest'),
)

export type ListInputDeviceTransfersRequest = v.InferOutput<
  typeof ListInputDeviceTransfersRequestSchema
>

export const ListInputDevicesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListInputDevicesRequest'),
)

export type ListInputDevicesRequest = v.InferOutput<typeof ListInputDevicesRequestSchema>

export const ListInputSecurityGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListInputSecurityGroupsRequest'),
)

export type ListInputSecurityGroupsRequest = v.InferOutput<
  typeof ListInputSecurityGroupsRequestSchema
>

export const ListInputsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListInputsRequest'),
)

export type ListInputsRequest = v.InferOutput<typeof ListInputsRequestSchema>

export const ListMultiplexProgramsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListMultiplexProgramsRequest'),
)

export type ListMultiplexProgramsRequest = v.InferOutput<typeof ListMultiplexProgramsRequestSchema>

export const ListMultiplexesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListMultiplexesRequest'),
)

export type ListMultiplexesRequest = v.InferOutput<typeof ListMultiplexesRequestSchema>

export const ListOfferingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListOfferingsRequest'),
)

export type ListOfferingsRequest = v.InferOutput<typeof ListOfferingsRequestSchema>

export const ListReservationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListReservationsRequest'),
)

export type ListReservationsRequest = v.InferOutput<typeof ListReservationsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for ListTagsForResourceRequest'),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const MaintenanceUpdateSettingsSchema = v.pipe(
  v.partial(
    v.object({
      MaintenanceDay: v.intersect([
        MaintenanceDaySchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
          ),
        ),
      ]),
      MaintenanceScheduledDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
          ),
        ),
      ]),
      MaintenanceStartTime: v.intersect([
        StringPattern010920300Schema,
        v.pipe(
          v.any(),
          v.description(
            'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Placeholder documentation for MaintenanceUpdateSettings'),
)

export type MaintenanceUpdateSettings = v.InferOutput<typeof MaintenanceUpdateSettingsSchema>

export const PurchaseOfferingRequestSchema = v.pipe(
  v.object({
    Count: v.intersect([IntegerMin1Schema, v.pipe(v.any(), v.description('Number of resources'))]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Name for the new reservation'))]),
    ),
    RenewalSettings: v.optional(
      v.intersect([
        RenewalSettingsSchema,
        v.pipe(v.any(), v.description('Renewal settings for the reservation')),
      ]),
    ),
    RequestId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique request ID to be specified. This is needed to prevent retries from creating multiple resources.',
          ),
        ),
      ]),
    ),
    Start: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Requested reservation start time (UTC) in ISO-8601 format. The specified time must be between the first day of the current month and one year from now. If no value is given, the default is now.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([TagsSchema, v.pipe(v.any(), v.description('A collection of key-value pairs'))]),
    ),
  }),
  v.description('Placeholder documentation for PurchaseOfferingRequest'),
)

export type PurchaseOfferingRequest = v.InferOutput<typeof PurchaseOfferingRequestSchema>

export const RebootInputDeviceForceSchema = v.pipe(
  v.picklist(['NO', 'YES']),
  v.description('Whether or not to force reboot the input device.'),
)

export type RebootInputDeviceForce = v.InferOutput<typeof RebootInputDeviceForceSchema>

export const RebootInputDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      Force: v.intersect([
        RebootInputDeviceForceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Force a reboot of an input device. If the device is streaming, it will stop streaming and begin rebooting within a few seconds of sending the command. If the device was streaming prior to the reboot, the device will resume streaming when the reboot completes.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to reboot an AWS Elemental device.'),
)

export type RebootInputDeviceRequest = v.InferOutput<typeof RebootInputDeviceRequestSchema>

export const RejectInputDeviceTransferRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for RejectInputDeviceTransferRequest'),
)

export type RejectInputDeviceTransferRequest = v.InferOutput<
  typeof RejectInputDeviceTransferRequestSchema
>

export const StartChannelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for StartChannelRequest'),
)

export type StartChannelRequest = v.InferOutput<typeof StartChannelRequestSchema>

export const StartInputDeviceMaintenanceWindowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for StartInputDeviceMaintenanceWindowRequest'),
)

export type StartInputDeviceMaintenanceWindowRequest = v.InferOutput<
  typeof StartInputDeviceMaintenanceWindowRequestSchema
>

export const StartMultiplexRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for StartMultiplexRequest'),
)

export type StartMultiplexRequest = v.InferOutput<typeof StartMultiplexRequestSchema>

export const StopChannelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for StopChannelRequest'),
)

export type StopChannelRequest = v.InferOutput<typeof StopChannelRequestSchema>

export const StopMultiplexRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder documentation for StopMultiplexRequest'),
)

export type StopMultiplexRequest = v.InferOutput<typeof StopMultiplexRequestSchema>

export const TransferInputDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      TargetCustomerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The AWS account ID (12 digits) for the recipient of the device transfer.'),
        ),
      ]),
      TargetRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The target AWS region to transfer the device.')),
      ]),
      TransferMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('An optional message for the recipient. Maximum 280 characters.'),
        ),
      ]),
    }),
  ),
  v.description('A request to transfer an input device.'),
)

export type TransferInputDeviceRequest = v.InferOutput<typeof TransferInputDeviceRequestSchema>

export const UpdateChannelClassRequestSchema = v.pipe(
  v.object({
    ChannelClass: v.intersect([
      ChannelClassSchema,
      v.pipe(
        v.any(),
        v.description('The channel class that you wish to update this channel to use.'),
      ),
    ]),
    Destinations: v.optional(
      v.intersect([
        ListOfOutputDestinationSchema,
        v.pipe(v.any(), v.description('A list of output destinations for this channel.')),
      ]),
    ),
  }),
  v.description('Channel class that the channel should be updated to.'),
)

export type UpdateChannelClassRequest = v.InferOutput<typeof UpdateChannelClassRequestSchema>

export const UpdateChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      CdiInputSpecification: v.intersect([
        CdiInputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of CDI inputs for this channel')),
      ]),
      Destinations: v.intersect([
        ListOfOutputDestinationSchema,
        v.pipe(v.any(), v.description('A list of output destinations for this channel.')),
      ]),
      EncoderSettings: v.intersect([
        EncoderSettingsSchema,
        v.pipe(v.any(), v.description('The encoder settings for this channel.')),
      ]),
      InputAttachments: v.intersect([ListOfInputAttachmentSchema, v.any()]),
      InputSpecification: v.intersect([
        InputSpecificationSchema,
        v.pipe(v.any(), v.description('Specification of network and file inputs for this channel')),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The log level to write to CloudWatch Logs.')),
      ]),
      Maintenance: v.intersect([
        MaintenanceUpdateSettingsSchema,
        v.pipe(v.any(), v.description('Maintenance settings for this channel.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the channel.'))]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional Amazon Resource Name (ARN) of the role to assume when running the Channel. If you do not specify this on an update call but the role was previously set that role will be removed.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to update a channel.'),
)

export type UpdateChannelRequest = v.InferOutput<typeof UpdateChannelRequestSchema>

export const UpdateInputDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      HdDeviceSettings: v.intersect([
        InputDeviceConfigurableSettingsSchema,
        v.pipe(
          v.any(),
          v.description('The settings that you want to apply to the HD input device.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name that you assigned to this input device (not the unique ID).'),
        ),
      ]),
      UhdDeviceSettings: v.intersect([
        InputDeviceConfigurableSettingsSchema,
        v.pipe(
          v.any(),
          v.description('The settings that you want to apply to the UHD input device.'),
        ),
      ]),
    }),
  ),
  v.description('A request to update an input device.'),
)

export type UpdateInputDeviceRequest = v.InferOutput<typeof UpdateInputDeviceRequestSchema>

export const ListOfInputDeviceRequestSchema = v.pipe(
  v.array(InputDeviceRequestSchema),
  v.description('Placeholder documentation for __listOfInputDeviceRequest'),
)

export type ListOfInputDeviceRequest = v.InferOutput<typeof ListOfInputDeviceRequestSchema>

export const UpdateInputRequestSchema = v.pipe(
  v.partial(
    v.object({
      Destinations: v.intersect([
        ListOfInputDestinationRequestSchema,
        v.pipe(v.any(), v.description('Destination settings for PUSH type inputs.')),
      ]),
      InputDevices: v.intersect([
        ListOfInputDeviceRequestSchema,
        v.pipe(v.any(), v.description('Settings for the devices.')),
      ]),
      InputSecurityGroups: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('A list of security groups referenced by IDs to attach to the input.'),
        ),
      ]),
      MediaConnectFlows: v.intersect([
        ListOfMediaConnectFlowRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the MediaConnect Flow ARNs that you want to use as the source of the input. You can specify as few as one\nFlow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a\nseparate Availability Zone as this ensures your EML input is redundant to AZ issues.\n',
          ),
        ),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of the input.'))]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
          ),
        ),
      ]),
      Sources: v.intersect([
        ListOfInputSourceRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source URLs for a PULL-type input. Every PULL type input needs\nexactly two source URLs for redundancy.\nOnly specify sources for PULL type Inputs. Leave Destinations empty.\n',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to update an input.'),
)

export type UpdateInputRequest = v.InferOutput<typeof UpdateInputRequestSchema>

export const UpdateInputSecurityGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of key-value pairs.')),
      ]),
      WhitelistRules: v.intersect([
        ListOfInputWhitelistRuleCidrSchema,
        v.pipe(v.any(), v.description('List of IPv4 CIDR addresses to whitelist')),
      ]),
    }),
  ),
  v.description(
    'The request to update some combination of the Input Security Group name and the IPv4 CIDRs the Input Security Group should allow.',
  ),
)

export type UpdateInputSecurityGroupRequest = v.InferOutput<
  typeof UpdateInputSecurityGroupRequestSchema
>

export const UpdateMultiplexProgramRequestSchema = v.pipe(
  v.partial(
    v.object({
      MultiplexProgramSettings: v.intersect([
        MultiplexProgramSettingsSchema,
        v.pipe(v.any(), v.description('The new settings for a multiplex program.')),
      ]),
    }),
  ),
  v.description('A request to update a program in a multiplex.'),
)

export type UpdateMultiplexProgramRequest = v.InferOutput<
  typeof UpdateMultiplexProgramRequestSchema
>

export const UpdateMultiplexRequestSchema = v.pipe(
  v.partial(
    v.object({
      MultiplexSettings: v.intersect([
        MultiplexSettingsSchema,
        v.pipe(v.any(), v.description('The new settings for a multiplex.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of the multiplex.'))]),
    }),
  ),
  v.description('A request to update a multiplex.'),
)

export type UpdateMultiplexRequest = v.InferOutput<typeof UpdateMultiplexRequestSchema>

export const UpdateReservationRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of the reservation'))]),
      RenewalSettings: v.intersect([
        RenewalSettingsSchema,
        v.pipe(v.any(), v.description('Renewal settings for the reservation')),
      ]),
    }),
  ),
  v.description('Request to update a reservation'),
)

export type UpdateReservationRequest = v.InferOutput<typeof UpdateReservationRequestSchema>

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

export const postProdInputDevicesInputDeviceIdAcceptHandler = defineHandler({
  param: v.object({
    inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: AcceptInputDeviceTransferResponseSchema,
})

export const postProdBatchDeleteHandler = defineHandler({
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
  json: v.partial(
    v.object({
      channelIds: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
      inputIds: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
      inputSecurityGroupIds: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
      multiplexIds: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
    }),
  ),
  response: BatchDeleteResponseSchema,
})

export const postProdBatchStartHandler = defineHandler({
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
  json: v.partial(
    v.object({
      channelIds: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
      multiplexIds: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
    }),
  ),
  response: BatchStartResponseSchema,
})

export const postProdBatchStopHandler = defineHandler({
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
  json: v.partial(
    v.object({
      channelIds: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
      multiplexIds: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
    }),
  ),
  response: BatchStopResponseSchema,
})

export const getProdChannelsChannelIdScheduleHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: DescribeScheduleResponseSchema,
})

export const putProdChannelsChannelIdScheduleHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      creates: v.pipe(
        v.partial(
          v.object({
            ScheduleActions: v.intersect([
              ListOfScheduleActionSchema,
              v.pipe(v.any(), v.description('A list of schedule actions to create.')),
            ]),
          }),
        ),
        v.description(
          'A list of schedule actions to create (in a request) or that have been created (in a response).',
        ),
      ),
      deletes: v.pipe(
        v.partial(
          v.object({
            ActionNames: v.intersect([
              ListOfStringSchema,
              v.pipe(v.any(), v.description('A list of schedule actions to delete.')),
            ]),
          }),
        ),
        v.description('A list of schedule actions to delete.'),
      ),
    }),
  ),
  response: BatchUpdateScheduleResponseSchema,
})

export const deleteProdChannelsChannelIdScheduleHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DeleteScheduleResponseSchema,
})

export const postProdInputDevicesInputDeviceIdCancelHandler = defineHandler({
  param: v.object({
    inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: CancelInputDeviceTransferResponseSchema,
})

export const postProdClaimDeviceHandler = defineHandler({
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
  json: v.partial(
    v.object({ id: v.pipe(v.string(), v.description('Placeholder documentation for __string')) }),
  ),
  response: ClaimDeviceResponseSchema,
})

export const getProdChannelsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListChannelsResponseSchema,
})

export const postProdChannelsHandler = defineHandler({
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
  json: v.partial(
    v.object({
      cdiInputSpecification: v.pipe(
        v.partial(
          v.object({
            Resolution: v.intersect([
              CdiInputResolutionSchema,
              v.pipe(v.any(), v.description('Maximum CDI input resolution')),
            ]),
          }),
        ),
        v.description('Placeholder documentation for CdiInputSpecification'),
      ),
      channelClass: v.pipe(
        v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
        v.description(
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
        ),
      ),
      destinations: v.pipe(
        v.array(OutputDestinationSchema),
        v.description('Placeholder documentation for __listOfOutputDestination'),
      ),
      encoderSettings: v.pipe(
        v.partial(
          v.object({
            AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
            AvailBlanking: v.intersect([
              AvailBlankingSchema,
              v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
            ]),
            AvailConfiguration: v.intersect([
              AvailConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Event-wide configuration settings for ad avail insertion.'),
              ),
            ]),
            BlackoutSlate: v.intersect([
              BlackoutSlateSchema,
              v.pipe(v.any(), v.description('Settings for blackout slate.')),
            ]),
            CaptionDescriptions: v.intersect([
              ListOfCaptionDescriptionSchema,
              v.pipe(v.any(), v.description('Settings for caption decriptions')),
            ]),
            FeatureActivations: v.intersect([
              FeatureActivationsSchema,
              v.pipe(v.any(), v.description('Feature Activations')),
            ]),
            GlobalConfiguration: v.intersect([
              GlobalConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Configuration settings that apply to the event as a whole.'),
              ),
            ]),
            MotionGraphicsConfiguration: v.intersect([
              MotionGraphicsConfigurationSchema,
              v.pipe(v.any(), v.description('Settings for motion graphics.')),
            ]),
            NielsenConfiguration: v.intersect([
              NielsenConfigurationSchema,
              v.pipe(v.any(), v.description('Nielsen configuration settings.')),
            ]),
            OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
            TimecodeConfig: v.intersect([
              TimecodeConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains settings used to acquire and adjust timecode information from inputs.',
                ),
              ),
            ]),
            VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
          }),
        ),
        v.description('Encoder Settings'),
      ),
      inputAttachments: v.pipe(
        v.array(InputAttachmentSchema),
        v.description('Placeholder documentation for __listOfInputAttachment'),
      ),
      inputSpecification: v.pipe(
        v.partial(
          v.object({
            Codec: v.intersect([InputCodecSchema, v.pipe(v.any(), v.description('Input codec'))]),
            MaximumBitrate: v.intersect([
              InputMaximumBitrateSchema,
              v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
            ]),
            Resolution: v.intersect([
              InputResolutionSchema,
              v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
            ]),
          }),
        ),
        v.description('Placeholder documentation for InputSpecification'),
      ),
      logLevel: v.pipe(
        v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
        v.description('The log level the user wants for their channel.'),
      ),
      maintenance: v.pipe(
        v.partial(
          v.object({
            MaintenanceDay: v.intersect([
              MaintenanceDaySchema,
              v.pipe(
                v.any(),
                v.description(
                  'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                ),
              ),
            ]),
            MaintenanceStartTime: v.intersect([
              StringPattern010920300Schema,
              v.pipe(
                v.any(),
                v.description(
                  'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Placeholder documentation for MaintenanceCreateSettings'),
      ),
      name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      reserved: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Placeholder documentation for Tags'),
      ),
      vpc: v.pipe(
        v.partial(
          v.object({
            PublicAddressAllocationIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                ),
              ),
            ]),
            SecurityGroupIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                ),
              ),
            ]),
            SubnetIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
        ),
      ),
    }),
  ),
  response: CreateChannelResponseSchema,
})

export const getProdInputsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListInputsResponseSchema,
})

export const postProdInputsHandler = defineHandler({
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
  json: v.partial(
    v.object({
      destinations: v.pipe(
        v.array(InputDestinationRequestSchema),
        v.description('Placeholder documentation for __listOfInputDestinationRequest'),
      ),
      inputDevices: v.pipe(
        v.array(InputDeviceSettingsSchema),
        v.description('Placeholder documentation for __listOfInputDeviceSettings'),
      ),
      inputSecurityGroups: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
      mediaConnectFlows: v.pipe(
        v.array(MediaConnectFlowRequestSchema),
        v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
      ),
      name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      sources: v.pipe(
        v.array(InputSourceRequestSchema),
        v.description('Placeholder documentation for __listOfInputSourceRequest'),
      ),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Placeholder documentation for Tags'),
      ),
      type: v.pipe(
        v.picklist([
          'UDP_PUSH',
          'RTP_PUSH',
          'RTMP_PUSH',
          'RTMP_PULL',
          'URL_PULL',
          'MP4_FILE',
          'MEDIACONNECT',
          'INPUT_DEVICE',
          'AWS_CDI',
          'TS_FILE',
        ]),
        v.description('The different types of inputs that AWS Elemental MediaLive supports.'),
      ),
      vpc: v.pipe(
        v.partial(
          v.object({
            SecurityGroupIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                ),
              ),
            ]),
            SubnetIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
        ),
      ),
    }),
  ),
  response: CreateInputResponseSchema,
})

export const getProdInputSecurityGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListInputSecurityGroupsResponseSchema,
})

export const postProdInputSecurityGroupsHandler = defineHandler({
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
  json: v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Placeholder documentation for Tags'),
      ),
      whitelistRules: v.pipe(
        v.array(InputWhitelistRuleCidrSchema),
        v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
      ),
    }),
  ),
  response: CreateInputSecurityGroupResponseSchema,
})

export const getProdMultiplexesHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListMultiplexesResponseSchema,
})

export const postProdMultiplexesHandler = defineHandler({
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
    availabilityZones: v.pipe(
      v.array(StringSchema),
      v.description('Placeholder documentation for __listOf__string'),
    ),
    multiplexSettings: v.pipe(
      v.partial(
        v.object({
          MaximumVideoBufferDelayMilliseconds: v.intersect([
            IntegerMin800Max3000Schema,
            v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
          ]),
          TransportStreamBitrate: v.intersect([
            IntegerMin1000000Max100000000Schema,
            v.pipe(v.any(), v.description('Transport stream bit rate.')),
          ]),
          TransportStreamId: v.intersect([
            IntegerMin0Max65535Schema,
            v.pipe(v.any(), v.description('Transport stream ID.')),
          ]),
          TransportStreamReservedBitrate: v.intersect([
            IntegerMin0Max100000000Schema,
            v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
          ]),
        }),
      ),
      v.description('Contains configuration for a Multiplex event'),
    ),
    name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Placeholder documentation for Tags'),
      ),
    ),
  }),
  response: CreateMultiplexResponseSchema,
})

export const getProdMultiplexesMultiplexIdProgramsHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListMultiplexProgramsResponseSchema,
})

export const postProdMultiplexesMultiplexIdProgramsHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
    multiplexProgramSettings: v.pipe(
      v.partial(
        v.object({
          PreferredChannelPipeline: v.intersect([
            PreferredChannelPipelineSchema,
            v.pipe(
              v.any(),
              v.description(
                'Indicates which pipeline is preferred by the multiplex for program ingest.',
              ),
            ),
          ]),
          ProgramNumber: v.intersect([
            IntegerMin0Max65535Schema,
            v.pipe(v.any(), v.description('Unique program number.')),
          ]),
          ServiceDescriptor: v.intersect([
            MultiplexProgramServiceDescriptorSchema,
            v.pipe(
              v.any(),
              v.description(
                'Transport stream service descriptor configuration for the Multiplex program.',
              ),
            ),
          ]),
          VideoSettings: v.intersect([
            MultiplexVideoSettingsSchema,
            v.pipe(v.any(), v.description('Program video settings configuration.')),
          ]),
        }),
      ),
      v.description('Multiplex Program settings configuration.'),
    ),
    programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
  response: CreateMultiplexProgramResponseSchema,
})

export const postProdInputsInputIdPartnersHandler = defineHandler({
  param: v.object({
    inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Placeholder documentation for Tags'),
      ),
    }),
  ),
  response: CreatePartnerInputResponseSchema,
})

export const getProdTagsResourceArnHandler = defineHandler({
  param: v.object({
    'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: ListTagsForResourceResponseSchema,
})

export const postProdTagsResourceArnHandler = defineHandler({
  param: v.object({
    'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Placeholder documentation for Tags'),
      ),
    }),
  ),
})

export const getProdChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DescribeChannelResponseSchema,
})

export const putProdChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      cdiInputSpecification: v.pipe(
        v.partial(
          v.object({
            Resolution: v.intersect([
              CdiInputResolutionSchema,
              v.pipe(v.any(), v.description('Maximum CDI input resolution')),
            ]),
          }),
        ),
        v.description('Placeholder documentation for CdiInputSpecification'),
      ),
      destinations: v.pipe(
        v.array(OutputDestinationSchema),
        v.description('Placeholder documentation for __listOfOutputDestination'),
      ),
      encoderSettings: v.pipe(
        v.partial(
          v.object({
            AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
            AvailBlanking: v.intersect([
              AvailBlankingSchema,
              v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
            ]),
            AvailConfiguration: v.intersect([
              AvailConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Event-wide configuration settings for ad avail insertion.'),
              ),
            ]),
            BlackoutSlate: v.intersect([
              BlackoutSlateSchema,
              v.pipe(v.any(), v.description('Settings for blackout slate.')),
            ]),
            CaptionDescriptions: v.intersect([
              ListOfCaptionDescriptionSchema,
              v.pipe(v.any(), v.description('Settings for caption decriptions')),
            ]),
            FeatureActivations: v.intersect([
              FeatureActivationsSchema,
              v.pipe(v.any(), v.description('Feature Activations')),
            ]),
            GlobalConfiguration: v.intersect([
              GlobalConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Configuration settings that apply to the event as a whole.'),
              ),
            ]),
            MotionGraphicsConfiguration: v.intersect([
              MotionGraphicsConfigurationSchema,
              v.pipe(v.any(), v.description('Settings for motion graphics.')),
            ]),
            NielsenConfiguration: v.intersect([
              NielsenConfigurationSchema,
              v.pipe(v.any(), v.description('Nielsen configuration settings.')),
            ]),
            OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
            TimecodeConfig: v.intersect([
              TimecodeConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains settings used to acquire and adjust timecode information from inputs.',
                ),
              ),
            ]),
            VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
          }),
        ),
        v.description('Encoder Settings'),
      ),
      inputAttachments: v.pipe(
        v.array(InputAttachmentSchema),
        v.description('Placeholder documentation for __listOfInputAttachment'),
      ),
      inputSpecification: v.pipe(
        v.partial(
          v.object({
            Codec: v.intersect([InputCodecSchema, v.pipe(v.any(), v.description('Input codec'))]),
            MaximumBitrate: v.intersect([
              InputMaximumBitrateSchema,
              v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
            ]),
            Resolution: v.intersect([
              InputResolutionSchema,
              v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
            ]),
          }),
        ),
        v.description('Placeholder documentation for InputSpecification'),
      ),
      logLevel: v.pipe(
        v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
        v.description('The log level the user wants for their channel.'),
      ),
      maintenance: v.pipe(
        v.partial(
          v.object({
            MaintenanceDay: v.intersect([
              MaintenanceDaySchema,
              v.pipe(
                v.any(),
                v.description(
                  'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                ),
              ),
            ]),
            MaintenanceScheduledDate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                ),
              ),
            ]),
            MaintenanceStartTime: v.intersect([
              StringPattern010920300Schema,
              v.pipe(
                v.any(),
                v.description(
                  'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Placeholder documentation for MaintenanceUpdateSettings'),
      ),
      name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    }),
  ),
  response: UpdateChannelResponseSchema,
})

export const deleteProdChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DeleteChannelResponseSchema,
})

export const getProdInputsInputIdHandler = defineHandler({
  param: v.object({
    inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DescribeInputResponseSchema,
})

export const putProdInputsInputIdHandler = defineHandler({
  param: v.object({
    inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      destinations: v.pipe(
        v.array(InputDestinationRequestSchema),
        v.description('Placeholder documentation for __listOfInputDestinationRequest'),
      ),
      inputDevices: v.pipe(
        v.array(InputDeviceRequestSchema),
        v.description('Placeholder documentation for __listOfInputDeviceRequest'),
      ),
      inputSecurityGroups: v.pipe(
        v.array(StringSchema),
        v.description('Placeholder documentation for __listOf__string'),
      ),
      mediaConnectFlows: v.pipe(
        v.array(MediaConnectFlowRequestSchema),
        v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
      ),
      name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      sources: v.pipe(
        v.array(InputSourceRequestSchema),
        v.description('Placeholder documentation for __listOfInputSourceRequest'),
      ),
    }),
  ),
  response: UpdateInputResponseSchema,
})

export const deleteProdInputsInputIdHandler = defineHandler({
  param: v.object({
    inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DeleteInputResponseSchema,
})

export const getProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: v.object({
    inputSecurityGroupId: v.pipe(
      v.string(),
      v.description('Placeholder documentation for __string'),
    ),
  }),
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
  response: DescribeInputSecurityGroupResponseSchema,
})

export const putProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: v.object({
    inputSecurityGroupId: v.pipe(
      v.string(),
      v.description('Placeholder documentation for __string'),
    ),
  }),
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
  json: v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Placeholder documentation for Tags'),
      ),
      whitelistRules: v.pipe(
        v.array(InputWhitelistRuleCidrSchema),
        v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
      ),
    }),
  ),
  response: UpdateInputSecurityGroupResponseSchema,
})

export const deleteProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: v.object({
    inputSecurityGroupId: v.pipe(
      v.string(),
      v.description('Placeholder documentation for __string'),
    ),
  }),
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
  response: DeleteInputSecurityGroupResponseSchema,
})

export const getProdMultiplexesMultiplexIdHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DescribeMultiplexResponseSchema,
})

export const putProdMultiplexesMultiplexIdHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      multiplexSettings: v.pipe(
        v.partial(
          v.object({
            MaximumVideoBufferDelayMilliseconds: v.intersect([
              IntegerMin800Max3000Schema,
              v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
            ]),
            TransportStreamBitrate: v.intersect([
              IntegerMin1000000Max100000000Schema,
              v.pipe(v.any(), v.description('Transport stream bit rate.')),
            ]),
            TransportStreamId: v.intersect([
              IntegerMin0Max65535Schema,
              v.pipe(v.any(), v.description('Transport stream ID.')),
            ]),
            TransportStreamReservedBitrate: v.intersect([
              IntegerMin0Max100000000Schema,
              v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
            ]),
          }),
        ),
        v.description('Contains configuration for a Multiplex event'),
      ),
      name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    }),
  ),
  response: UpdateMultiplexResponseSchema,
})

export const deleteProdMultiplexesMultiplexIdHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DeleteMultiplexResponseSchema,
})

export const getProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DescribeMultiplexProgramResponseSchema,
})

export const putProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      multiplexProgramSettings: v.pipe(
        v.partial(
          v.object({
            PreferredChannelPipeline: v.intersect([
              PreferredChannelPipelineSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Indicates which pipeline is preferred by the multiplex for program ingest.',
                ),
              ),
            ]),
            ProgramNumber: v.intersect([
              IntegerMin0Max65535Schema,
              v.pipe(v.any(), v.description('Unique program number.')),
            ]),
            ServiceDescriptor: v.intersect([
              MultiplexProgramServiceDescriptorSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Transport stream service descriptor configuration for the Multiplex program.',
                ),
              ),
            ]),
            VideoSettings: v.intersect([
              MultiplexVideoSettingsSchema,
              v.pipe(v.any(), v.description('Program video settings configuration.')),
            ]),
          }),
        ),
        v.description('Multiplex Program settings configuration.'),
      ),
    }),
  ),
  response: UpdateMultiplexProgramResponseSchema,
})

export const deleteProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DeleteMultiplexProgramResponseSchema,
})

export const getProdReservationsReservationIdHandler = defineHandler({
  param: v.object({
    reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DescribeReservationResponseSchema,
})

export const putProdReservationsReservationIdHandler = defineHandler({
  param: v.object({
    reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      renewalSettings: v.pipe(
        v.partial(
          v.object({
            AutomaticRenewal: v.intersect([
              ReservationAutomaticRenewalSchema,
              v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
            ]),
            RenewalCount: v.intersect([
              IntegerMin1Schema,
              v.pipe(v.any(), v.description('Count for the reservation renewal')),
            ]),
          }),
        ),
        v.description('The Renewal settings for Reservations'),
      ),
    }),
  ),
  response: UpdateReservationResponseSchema,
})

export const deleteProdReservationsReservationIdHandler = defineHandler({
  param: v.object({
    reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DeleteReservationResponseSchema,
})

export const deleteProdTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
      v.description('Placeholder documentation for __listOf__string'),
    ),
  }),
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
})

export const getProdInputDevicesInputDeviceIdHandler = defineHandler({
  param: v.object({
    inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DescribeInputDeviceResponseSchema,
})

export const putProdInputDevicesInputDeviceIdHandler = defineHandler({
  param: v.object({
    inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      hdDeviceSettings: v.pipe(
        v.partial(
          v.object({
            ConfiguredInput: v.intersect([
              InputDeviceConfiguredInputSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                ),
              ),
            ]),
            MaxBitrate: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                ),
              ),
            ]),
            LatencyMs: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
              ),
            ]),
          }),
        ),
        v.description('Configurable settings for the input device.'),
      ),
      name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      uhdDeviceSettings: v.pipe(
        v.partial(
          v.object({
            ConfiguredInput: v.intersect([
              InputDeviceConfiguredInputSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                ),
              ),
            ]),
            MaxBitrate: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                ),
              ),
            ]),
            LatencyMs: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
              ),
            ]),
          }),
        ),
        v.description('Configurable settings for the input device.'),
      ),
    }),
  ),
  response: UpdateInputDeviceResponseSchema,
})

export const getProdInputDevicesInputDeviceIdThumbnailDataAcceptHandler = defineHandler({
  param: v.object({
    inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    accept: v.pipe(
      v.literal('image/jpeg'),
      v.description('The HTTP Accept header. Indicates the requested type fothe thumbnail.'),
    ),
  }),
  response: DescribeInputDeviceThumbnailResponseSchema,
})

export const getProdOfferingsOfferingIdHandler = defineHandler({
  param: v.object({
    offeringId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: DescribeOfferingResponseSchema,
})

export const getProdInputDeviceTransfersTransferTypeHandler = defineHandler({
  query: v.object({
    maxResults: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    ),
    transferType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
  }),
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
  response: ListInputDeviceTransfersResponseSchema,
})

export const getProdInputDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListInputDevicesResponseSchema,
})

export const getProdOfferingsHandler = defineHandler({
  query: v.partial(
    v.object({
      channelClass: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      channelConfiguration: v.pipe(
        v.string(),
        v.description('Placeholder documentation for __string'),
      ),
      codec: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      duration: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      maximumBitrate: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      maximumFramerate: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      resolution: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      resourceType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      specialFeature: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      videoQuality: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListOfferingsResponseSchema,
})

export const getProdReservationsHandler = defineHandler({
  query: v.partial(
    v.object({
      channelClass: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      codec: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('Placeholder documentation for MaxResults'),
      ),
      maximumBitrate: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      maximumFramerate: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      resolution: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      resourceType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      specialFeature: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      videoQuality: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListReservationsResponseSchema,
})

export const postProdOfferingsOfferingIdPurchaseHandler = defineHandler({
  param: v.object({
    offeringId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Placeholder documentation for __integerMin1'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Placeholder documentation for __string'))),
    renewalSettings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AutomaticRenewal: v.intersect([
              ReservationAutomaticRenewalSchema,
              v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
            ]),
            RenewalCount: v.intersect([
              IntegerMin1Schema,
              v.pipe(v.any(), v.description('Count for the reservation renewal')),
            ]),
          }),
        ),
        v.description('The Renewal settings for Reservations'),
      ),
    ),
    requestId: v.optional(
      v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    ),
    start: v.optional(v.pipe(v.string(), v.description('Placeholder documentation for __string'))),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Placeholder documentation for Tags'),
      ),
    ),
  }),
  response: PurchaseOfferingResponseSchema,
})

export const postProdInputDevicesInputDeviceIdRebootHandler = defineHandler({
  param: v.object({
    inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      force: v.pipe(
        v.picklist(['NO', 'YES']),
        v.description('Whether or not to force reboot the input device.'),
      ),
    }),
  ),
  response: RebootInputDeviceResponseSchema,
})

export const postProdInputDevicesInputDeviceIdRejectHandler = defineHandler({
  param: v.object({
    inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: RejectInputDeviceTransferResponseSchema,
})

export const postProdChannelsChannelIdStartHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: StartChannelResponseSchema,
})

export const postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowHandler =
  defineHandler({
    param: v.object({
      inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    }),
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
    response: StartInputDeviceMaintenanceWindowResponseSchema,
  })

export const postProdMultiplexesMultiplexIdStartHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: StartMultiplexResponseSchema,
})

export const postProdChannelsChannelIdStopHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: StopChannelResponseSchema,
})

export const postProdMultiplexesMultiplexIdStopHandler = defineHandler({
  param: v.object({
    multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  response: StopMultiplexResponseSchema,
})

export const postProdInputDevicesInputDeviceIdTransferHandler = defineHandler({
  param: v.object({
    inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
  json: v.partial(
    v.object({
      targetCustomerId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      targetRegion: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      transferMessage: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
    }),
  ),
  response: TransferInputDeviceResponseSchema,
})

export const putProdChannelsChannelIdChannelClassHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
  }),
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
    channelClass: v.pipe(
      v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
      v.description(
        'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
      ),
    ),
    destinations: v.optional(
      v.pipe(
        v.array(OutputDestinationSchema),
        v.description('Placeholder documentation for __listOfOutputDestination'),
      ),
    ),
  }),
  response: UpdateChannelClassResponseSchema,
})
