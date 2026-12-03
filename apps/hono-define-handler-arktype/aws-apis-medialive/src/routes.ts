import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptInputDeviceTransferResponseSchema = type({}).describe(
  'Placeholder documentation for AcceptInputDeviceTransferResponse',
)

export type AcceptInputDeviceTransferResponse = typeof AcceptInputDeviceTransferResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const UnprocessableEntityExceptionSchema = type('unknown')

export type UnprocessableEntityException = typeof UnprocessableEntityExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const BadGatewayExceptionSchema = type('unknown')

export type BadGatewayException = typeof BadGatewayExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const GatewayTimeoutExceptionSchema = type('unknown')

export type GatewayTimeoutException = typeof GatewayTimeoutExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const StringSchema = type('string').describe('Placeholder documentation for __string')

export type String = typeof StringSchema.infer

export const BatchFailedResultModelSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('ARN of the resource')),
  'Code?': type(StringSchema).and(type('unknown').describe('Error code for the failed operation')),
  'Id?': type(StringSchema).and(type('unknown').describe('ID of the resource')),
  'Message?': type(StringSchema).and(
    type('unknown').describe('Error message for the failed operation'),
  ),
}).describe('Details from a failed operation')

export type BatchFailedResultModel = typeof BatchFailedResultModelSchema.infer

export const ListOfBatchFailedResultModelSchema = type(BatchFailedResultModelSchema)
  .array()
  .describe('Placeholder documentation for __listOfBatchFailedResultModel')

export type ListOfBatchFailedResultModel = typeof ListOfBatchFailedResultModelSchema.infer

export const BatchSuccessfulResultModelSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('ARN of the resource')),
  'Id?': type(StringSchema).and(type('unknown').describe('ID of the resource')),
  'State?': type(StringSchema).and(type('unknown').describe('Current state of the resource')),
}).describe('Details from a successful operation')

export type BatchSuccessfulResultModel = typeof BatchSuccessfulResultModelSchema.infer

export const ListOfBatchSuccessfulResultModelSchema = type(BatchSuccessfulResultModelSchema)
  .array()
  .describe('Placeholder documentation for __listOfBatchSuccessfulResultModel')

export type ListOfBatchSuccessfulResultModel = typeof ListOfBatchSuccessfulResultModelSchema.infer

export const BatchDeleteResponseSchema = type({
  'Failed?': type(ListOfBatchFailedResultModelSchema).and(
    type('unknown').describe('List of failed operations'),
  ),
  'Successful?': type(ListOfBatchSuccessfulResultModelSchema).and(
    type('unknown').describe('List of successful operations'),
  ),
}).describe('Placeholder documentation for BatchDeleteResponse')

export type BatchDeleteResponse = typeof BatchDeleteResponseSchema.infer

export const BatchStartResponseSchema = type({
  'Failed?': type(ListOfBatchFailedResultModelSchema).and(
    type('unknown').describe('List of failed operations'),
  ),
  'Successful?': type(ListOfBatchSuccessfulResultModelSchema).and(
    type('unknown').describe('List of successful operations'),
  ),
}).describe('Placeholder documentation for BatchStartResponse')

export type BatchStartResponse = typeof BatchStartResponseSchema.infer

export const BatchStopResponseSchema = type({
  'Failed?': type(ListOfBatchFailedResultModelSchema).and(
    type('unknown').describe('List of failed operations'),
  ),
  'Successful?': type(ListOfBatchSuccessfulResultModelSchema).and(
    type('unknown').describe('List of successful operations'),
  ),
}).describe('Placeholder documentation for BatchStopResponse')

export type BatchStopResponse = typeof BatchStopResponseSchema.infer

export const HlsId3SegmentTaggingScheduleActionSettingsSchema = type({
  'Tag?': type(StringSchema).and(
    type('unknown').describe(
      'ID3 tag to insert into each segment. Supports special keyword identifiers to substitute in segment-related values.\\nSupported keyword identifiers: https://docs.aws.amazon.com/medialive/latest/ug/variable-data-identifiers.html',
    ),
  ),
  'Id3?': type(StringSchema).and(
    type('unknown').describe(
      'Base64 string formatted according to the ID3 specification: http://id3.org/id3v2.4.0-structure',
    ),
  ),
}).describe('Settings for the action to insert a user-defined ID3 tag in each HLS segment')

export type HlsId3SegmentTaggingScheduleActionSettings =
  typeof HlsId3SegmentTaggingScheduleActionSettingsSchema.infer

export const HlsTimedMetadataScheduleActionSettingsSchema = type({
  Id3: type(StringSchema).and(
    type('unknown').describe(
      'Base64 string formatted according to the ID3 specification: http://id3.org/id3v2.4.0-structure',
    ),
  ),
}).describe('Settings for the action to emit HLS metadata')

export type HlsTimedMetadataScheduleActionSettings =
  typeof HlsTimedMetadataScheduleActionSettingsSchema.infer

export const InputTimecodeSourceSchema = type("'ZEROBASED' | 'EMBEDDED'").describe(
  'Documentation update needed',
)

export type InputTimecodeSource = typeof InputTimecodeSourceSchema.infer

export const StartTimecodeSchema = type({
  'Timecode?': type(StringSchema).and(
    type('unknown').describe(
      'The timecode for the frame where you want to start the clip. Optional; if not specified, the clip starts at first frame in the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.',
    ),
  ),
}).describe('Settings to identify the start of the clip.')

export type StartTimecode = typeof StartTimecodeSchema.infer

export const LastFrameClippingBehaviorSchema = type(
  "'EXCLUDE_LAST_FRAME' | 'INCLUDE_LAST_FRAME'",
).describe(
  'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
)

export type LastFrameClippingBehavior = typeof LastFrameClippingBehaviorSchema.infer

export const StopTimecodeSchema = type({
  'LastFrameClippingBehavior?': type(LastFrameClippingBehaviorSchema).and(
    type('unknown').describe(
      'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
    ),
  ),
  'Timecode?': type(StringSchema).and(
    type('unknown').describe(
      'The timecode for the frame where you want to stop the clip. Optional; if not specified, the clip continues to the end of the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.',
    ),
  ),
}).describe('Settings to identify the end of the clip.')

export type StopTimecode = typeof StopTimecodeSchema.infer

export const InputClippingSettingsSchema = type({
  InputTimecodeSource: type(InputTimecodeSourceSchema).and(
    type('unknown').describe('The source of the timecodes in the source being clipped.'),
  ),
  'StartTimecode?': type(StartTimecodeSchema).and(
    type('unknown').describe('Settings to identify the start of the clip.'),
  ),
  'StopTimecode?': type(StopTimecodeSchema).and(
    type('unknown').describe('Settings to identify the end of the clip.'),
  ),
}).describe(
  'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
)

export type InputClippingSettings = typeof InputClippingSettingsSchema.infer

export const ListOfStringSchema = type(StringSchema)
  .array()
  .describe('Placeholder documentation for __listOf__string')

export type ListOfString = typeof ListOfStringSchema.infer

export const InputPrepareScheduleActionSettingsSchema = type({
  'InputAttachmentNameReference?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the input attachment that should be prepared by this action. If no name is provided, the action will stop the most recent prepare (if any) when activated.',
    ),
  ),
  'InputClippingSettings?': type(InputClippingSettingsSchema).and(
    type('unknown').describe(
      'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
    ),
  ),
  'UrlPath?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The value for the variable portion of the URL for the dynamic input, for this instance of the input. Each time you use the same dynamic input in an input switch action, you can provide a different value, in order to connect the input to a different content source.',
    ),
  ),
}).describe('Action to prepare an input for a future immediate input switch.')

export type InputPrepareScheduleActionSettings =
  typeof InputPrepareScheduleActionSettingsSchema.infer

export const InputSwitchScheduleActionSettingsSchema = type({
  InputAttachmentNameReference: type(StringSchema).and(
    type('unknown').describe(
      'The name of the input attachment (not the name of the input!) to switch to. The name is specified in the channel configuration.',
    ),
  ),
  'InputClippingSettings?': type(InputClippingSettingsSchema).and(
    type('unknown').describe(
      'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
    ),
  ),
  'UrlPath?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The value for the variable portion of the URL for the dynamic input, for this instance of the input. Each time you use the same dynamic input in an input switch action, you can provide a different value, in order to connect the input to a different content source.',
    ),
  ),
}).describe(
  'Settings for the "switch input" action: to switch from ingesting one input to ingesting another input.',
)

export type InputSwitchScheduleActionSettings = typeof InputSwitchScheduleActionSettingsSchema.infer

export const LongMin0Max86400000Schema = type(
  'number.integer >= 0 & number.integer <= 86400000',
).describe('Placeholder documentation for __longMin0Max86400000')

export type LongMin0Max86400000 = typeof LongMin0Max86400000Schema.infer

export const MotionGraphicsActivateScheduleActionSettingsSchema = type({
  'Duration?': type(LongMin0Max86400000Schema).and(
    type('unknown').describe(
      'Duration (in milliseconds) that motion graphics should render on to the video stream. Leaving out this property or setting to 0 will result in rendering continuing until a deactivate action is processed.',
    ),
  ),
  'PasswordParam?': type(StringSchema).and(
    type('unknown').describe('Key used to extract the password from EC2 Parameter store'),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe('URI of the HTML5 content to be rendered into the live stream.'),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Documentation update needed')),
}).describe('Settings to specify the rendering of motion graphics into the video stream.')

export type MotionGraphicsActivateScheduleActionSettings =
  typeof MotionGraphicsActivateScheduleActionSettingsSchema.infer

export const MotionGraphicsDeactivateScheduleActionSettingsSchema = type({}).describe(
  'Settings to specify the ending of rendering motion graphics into the video stream.',
)

export type MotionGraphicsDeactivateScheduleActionSettings =
  typeof MotionGraphicsDeactivateScheduleActionSettingsSchema.infer

export const PipelineIdSchema = type("'PIPELINE_0' | 'PIPELINE_1'").describe('Pipeline ID')

export type PipelineId = typeof PipelineIdSchema.infer

export const PipelinePauseStateSettingsSchema = type({
  PipelineId: type(PipelineIdSchema).and(
    type('unknown').describe('Pipeline ID to pause ("PIPELINE_0" or "PIPELINE_1").'),
  ),
}).describe('Settings for pausing a pipeline.')

export type PipelinePauseStateSettings = typeof PipelinePauseStateSettingsSchema.infer

export const ListOfPipelinePauseStateSettingsSchema = type(PipelinePauseStateSettingsSchema)
  .array()
  .describe('Placeholder documentation for __listOfPipelinePauseStateSettings')

export type ListOfPipelinePauseStateSettings = typeof ListOfPipelinePauseStateSettingsSchema.infer

export const PauseStateScheduleActionSettingsSchema = type({
  'Pipelines?': type(ListOfPipelinePauseStateSettingsSchema).and('unknown'),
}).describe('Settings for the action to set pause state of a channel.')

export type PauseStateScheduleActionSettings = typeof PauseStateScheduleActionSettingsSchema.infer

export const Scte35InputModeSchema = type("'FIXED' | 'FOLLOW_ACTIVE'").describe(
  'Whether the SCTE-35 input should be the active input or a fixed input.',
)

export type Scte35InputMode = typeof Scte35InputModeSchema.infer

export const Scte35InputScheduleActionSettingsSchema = type({
  'InputAttachmentNameReference?': type(StringSchema).and(
    type('unknown').describe(
      'In fixed mode, enter the name of the input attachment that you want to use as a SCTE-35 input. (Don\'t enter the ID of the input.)"',
    ),
  ),
  Mode: type(Scte35InputModeSchema).and(
    type('unknown').describe(
      'Whether the SCTE-35 input should be the active input or a fixed input.',
    ),
  ),
}).describe('Scte35Input Schedule Action Settings')

export type Scte35InputScheduleActionSettings = typeof Scte35InputScheduleActionSettingsSchema.infer

export const LongMin0Max4294967295Schema = type(
  'number.integer >= 0 & number.integer <= 4294967295',
).describe('Placeholder documentation for __longMin0Max4294967295')

export type LongMin0Max4294967295 = typeof LongMin0Max4294967295Schema.infer

export const Scte35ReturnToNetworkScheduleActionSettingsSchema = type({
  SpliceEventId: type(LongMin0Max4294967295Schema).and(
    type('unknown').describe(
      'The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35.',
    ),
  ),
}).describe('Settings for a SCTE-35 return_to_network message.')

export type Scte35ReturnToNetworkScheduleActionSettings =
  typeof Scte35ReturnToNetworkScheduleActionSettingsSchema.infer

export const LongMin0Max8589934591Schema = type(
  'number.integer >= 0 & number.integer <= 8589934591',
).describe('Placeholder documentation for __longMin0Max8589934591')

export type LongMin0Max8589934591 = typeof LongMin0Max8589934591Schema.infer

export const Scte35SpliceInsertScheduleActionSettingsSchema = type({
  'Duration?': type(LongMin0Max8589934591Schema).and(
    type('unknown').describe(
      'Optional, the duration for the splice_insert, in 90 KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. If you enter a duration, there is an expectation that the downstream system can read the duration and cue in at that time. If you do not enter a duration, the splice_insert will continue indefinitely and there is an expectation that you will enter a return_to_network to end the splice_insert at the appropriate time.',
    ),
  ),
  SpliceEventId: type(LongMin0Max4294967295Schema).and(
    type('unknown').describe(
      'The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35.',
    ),
  ),
}).describe('Settings for a SCTE-35 splice_insert message.')

export type Scte35SpliceInsertScheduleActionSettings =
  typeof Scte35SpliceInsertScheduleActionSettingsSchema.infer

export const Scte35ArchiveAllowedFlagSchema = type(
  "'ARCHIVE_NOT_ALLOWED' | 'ARCHIVE_ALLOWED'",
).describe(
  'Corresponds to the archive_allowed parameter. A value of ARCHIVE_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
)

export type Scte35ArchiveAllowedFlag = typeof Scte35ArchiveAllowedFlagSchema.infer

export const Scte35DeviceRestrictionsSchema = type(
  "'NONE' | 'RESTRICT_GROUP0' | 'RESTRICT_GROUP1' | 'RESTRICT_GROUP2'",
).describe(
  'Corresponds to the device_restrictions parameter in a segmentation_descriptor. If you include one of the "restriction" flags then you must include all four of them.',
)

export type Scte35DeviceRestrictions = typeof Scte35DeviceRestrictionsSchema.infer

export const Scte35NoRegionalBlackoutFlagSchema = type(
  "'REGIONAL_BLACKOUT' | 'NO_REGIONAL_BLACKOUT'",
).describe(
  'Corresponds to the no_regional_blackout_flag parameter. A value of REGIONAL_BLACKOUT corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
)

export type Scte35NoRegionalBlackoutFlag = typeof Scte35NoRegionalBlackoutFlagSchema.infer

export const Scte35WebDeliveryAllowedFlagSchema = type(
  "'WEB_DELIVERY_NOT_ALLOWED' | 'WEB_DELIVERY_ALLOWED'",
).describe(
  'Corresponds to the web_delivery_allowed_flag parameter. A value of WEB_DELIVERY_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
)

export type Scte35WebDeliveryAllowedFlag = typeof Scte35WebDeliveryAllowedFlagSchema.infer

export const Scte35DeliveryRestrictionsSchema = type({
  ArchiveAllowedFlag: type(Scte35ArchiveAllowedFlagSchema).and(
    type('unknown').describe('Corresponds to SCTE-35 archive_allowed_flag.'),
  ),
  DeviceRestrictions: type(Scte35DeviceRestrictionsSchema).and(
    type('unknown').describe('Corresponds to SCTE-35 device_restrictions parameter.'),
  ),
  NoRegionalBlackoutFlag: type(Scte35NoRegionalBlackoutFlagSchema).and(
    type('unknown').describe('Corresponds to SCTE-35 no_regional_blackout_flag parameter.'),
  ),
  WebDeliveryAllowedFlag: type(Scte35WebDeliveryAllowedFlagSchema).and(
    type('unknown').describe('Corresponds to SCTE-35 web_delivery_allowed_flag parameter.'),
  ),
}).describe(
  'Corresponds to SCTE-35 delivery_not_restricted_flag parameter. To declare delivery restrictions, include this element and its four "restriction" flags. To declare that there are no restrictions, omit this element.',
)

export type Scte35DeliveryRestrictions = typeof Scte35DeliveryRestrictionsSchema.infer

export const IntegerMin0Max255Schema = type('number.integer >= 0 & number.integer <= 255').describe(
  'Placeholder documentation for __integerMin0Max255',
)

export type IntegerMin0Max255 = typeof IntegerMin0Max255Schema.infer

export const Scte35SegmentationCancelIndicatorSchema = type(
  "'SEGMENTATION_EVENT_NOT_CANCELED' | 'SEGMENTATION_EVENT_CANCELED'",
).describe(
  'Corresponds to SCTE-35 segmentation_event_cancel_indicator. SEGMENTATION_EVENT_NOT_CANCELED corresponds to 0 in the SCTE-35 specification and indicates that this is an insertion request. SEGMENTATION_EVENT_CANCELED corresponds to 1 in the SCTE-35 specification and indicates that this is a cancelation request, in which case complete this field and the existing event ID to cancel.',
)

export type Scte35SegmentationCancelIndicator = typeof Scte35SegmentationCancelIndicatorSchema.infer

export const LongMin0Max1099511627775Schema = type(
  'number.integer >= 0 & number.integer <= 1099511627775',
).describe('Placeholder documentation for __longMin0Max1099511627775')

export type LongMin0Max1099511627775 = typeof LongMin0Max1099511627775Schema.infer

export const Scte35SegmentationDescriptorSchema = type({
  'DeliveryRestrictions?': type(Scte35DeliveryRestrictionsSchema).and(
    type('unknown').describe('Holds the four SCTE-35 delivery restriction parameters.'),
  ),
  'SegmentNum?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Corresponds to SCTE-35 segment_num. A value that is valid for the specified segmentation_type_id.',
    ),
  ),
  SegmentationCancelIndicator: type(Scte35SegmentationCancelIndicatorSchema).and(
    type('unknown').describe('Corresponds to SCTE-35 segmentation_event_cancel_indicator.'),
  ),
  'SegmentationDuration?': type(LongMin0Max1099511627775Schema).and(
    type('unknown').describe(
      'Corresponds to SCTE-35 segmentation_duration. Optional. The duration for the time_signal, in 90 KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. Enter time in 90 KHz clock ticks. If you do not enter a duration, the time_signal will continue until you insert a cancellation message.',
    ),
  ),
  SegmentationEventId: type(LongMin0Max4294967295Schema).and(
    type('unknown').describe('Corresponds to SCTE-35 segmentation_event_id. '),
  ),
  'SegmentationTypeId?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Corresponds to SCTE-35 segmentation_type_id. One of the segmentation_type_id values listed in the SCTE-35 specification. On the console, enter the ID in decimal (for example, "52"). In the CLI, API, or an SDK, enter the ID in hex (for example, "0x34") or decimal (for example, "52").',
    ),
  ),
  'SegmentationUpid?': type(StringSchema).and(
    type('unknown').describe(
      'Corresponds to SCTE-35 segmentation_upid. Enter a string containing the hexadecimal representation of the characters that make up the SCTE-35 segmentation_upid value. Must contain an even number of hex characters. Do not include spaces between each hex pair. For example, the ASCII "ADS Information" becomes hex "41445320496e666f726d6174696f6e.',
    ),
  ),
  'SegmentationUpidType?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Corresponds to SCTE-35 segmentation_upid_type. On the console, enter one of the types listed in the SCTE-35 specification, converted to a decimal. For example, "0x0C" hex from the specification is "12" in decimal. In the CLI, API, or an SDK, enter one of the types listed in the SCTE-35 specification, in either hex (for example, "0x0C" ) or in decimal (for example, "12").',
    ),
  ),
  'SegmentsExpected?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Corresponds to SCTE-35 segments_expected. A value that is valid for the specified segmentation_type_id.',
    ),
  ),
  'SubSegmentNum?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Corresponds to SCTE-35 sub_segment_num. A value that is valid for the specified segmentation_type_id.',
    ),
  ),
  'SubSegmentsExpected?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Corresponds to SCTE-35 sub_segments_expected. A value that is valid for the specified segmentation_type_id.',
    ),
  ),
}).describe('Corresponds to SCTE-35 segmentation_descriptor.')

export type Scte35SegmentationDescriptor = typeof Scte35SegmentationDescriptorSchema.infer

export const Scte35DescriptorSettingsSchema = type({
  SegmentationDescriptorScte35DescriptorSettings: type(Scte35SegmentationDescriptorSchema).and(
    type('unknown').describe('SCTE-35 Segmentation Descriptor.'),
  ),
}).describe('SCTE-35 Descriptor settings.')

export type Scte35DescriptorSettings = typeof Scte35DescriptorSettingsSchema.infer

export const Scte35DescriptorSchema = type({
  Scte35DescriptorSettings: type(Scte35DescriptorSettingsSchema).and(
    type('unknown').describe('SCTE-35 Descriptor Settings.'),
  ),
}).describe('Holds one set of SCTE-35 Descriptor Settings.')

export type Scte35Descriptor = typeof Scte35DescriptorSchema.infer

export const ListOfScte35DescriptorSchema = type(Scte35DescriptorSchema)
  .array()
  .describe('Placeholder documentation for __listOfScte35Descriptor')

export type ListOfScte35Descriptor = typeof ListOfScte35DescriptorSchema.infer

export const Scte35TimeSignalScheduleActionSettingsSchema = type({
  Scte35Descriptors: type(ListOfScte35DescriptorSchema).and(
    type('unknown').describe(
      'The list of SCTE-35 descriptors accompanying the SCTE-35 time_signal.',
    ),
  ),
}).describe('Settings for a SCTE-35 time_signal.')

export type Scte35TimeSignalScheduleActionSettings =
  typeof Scte35TimeSignalScheduleActionSettingsSchema.infer

export const IntegerMin0Schema = type('number.integer >= 0').describe(
  'Placeholder documentation for __integerMin0',
)

export type IntegerMin0 = typeof IntegerMin0Schema.infer

export const IntegerMin1Schema = type('number.integer >= 1').describe(
  'Placeholder documentation for __integerMin1',
)

export type IntegerMin1 = typeof IntegerMin1Schema.infer

export const StringMax2048Schema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('Placeholder documentation for __stringMax2048')

export type StringMax2048 = typeof StringMax2048Schema.infer

export const InputLocationSchema = type({
  'PasswordParam?': type(StringSchema).and(
    type('unknown').describe('key used to extract the password from EC2 Parameter store'),
  ),
  Uri: type(StringMax2048Schema).and(
    type('unknown').describe(
      'Uniform Resource Identifier - This should be a path to a file accessible to the Live system (eg. a http:// URI) depending on the output type. For example, a RTMP destination should have a uri simliar to: "rtmp://fmsserver/live".',
    ),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Documentation update needed')),
}).describe('Input Location')

export type InputLocation = typeof InputLocationSchema.infer

export const IntegerMin0Max7Schema = type('number.integer >= 0 & number.integer <= 7').describe(
  'Placeholder documentation for __integerMin0Max7',
)

export type IntegerMin0Max7 = typeof IntegerMin0Max7Schema.infer

export const IntegerMin0Max100Schema = type('number.integer >= 0 & number.integer <= 100').describe(
  'Placeholder documentation for __integerMin0Max100',
)

export type IntegerMin0Max100 = typeof IntegerMin0Max100Schema.infer

export const StaticImageActivateScheduleActionSettingsSchema = type({
  'Duration?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'The duration in milliseconds for the image to remain on the video. If omitted or set to 0 the duration is unlimited and the image will remain until it is explicitly deactivated.',
    ),
  ),
  'FadeIn?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'The time in milliseconds for the image to fade in. The fade-in starts at the start time of the overlay. Default is 0 (no fade-in).',
    ),
  ),
  'FadeOut?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Applies only if a duration is specified. The time in milliseconds for the image to fade out. The fade-out starts when the duration time is hit, so it effectively extends the duration. Default is 0 (no fade-out).',
    ),
  ),
  'Height?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'The height of the image when inserted into the video, in pixels. The overlay will be scaled up or down to the specified height. Leave blank to use the native height of the overlay.',
    ),
  ),
  Image: type(InputLocationSchema).and(
    type('unknown').describe(
      'The location and filename of the image file to overlay on the video. The file must be a 32-bit BMP, PNG, or TGA file, and must not be larger (in pixels) than the input video.',
    ),
  ),
  'ImageX?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Placement of the left edge of the overlay relative to the left edge of the video frame, in pixels. 0 (the default) is the left edge of the frame. If the placement causes the overlay to extend beyond the right edge of the underlying video, then the overlay is cropped on the right.',
    ),
  ),
  'ImageY?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Placement of the top edge of the overlay relative to the top edge of the video frame, in pixels. 0 (the default) is the top edge of the frame. If the placement causes the overlay to extend beyond the bottom edge of the underlying video, then the overlay is cropped on the bottom.',
    ),
  ),
  'Layer?': type(IntegerMin0Max7Schema).and(
    type('unknown').describe(
      'The number of the layer, 0 to 7. There are 8 layers that can be overlaid on the video, each layer with a different image. The layers are in Z order, which means that overlays with higher values of layer are inserted on top of overlays with lower values of layer. Default is 0.',
    ),
  ),
  'Opacity?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Opacity of image where 0 is transparent and 100 is fully opaque. Default is 100.',
    ),
  ),
  'Width?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'The width of the image when inserted into the video, in pixels. The overlay will be scaled up or down to the specified width. Leave blank to use the native width of the overlay.',
    ),
  ),
}).describe('Settings for the action to activate a static image.')

export type StaticImageActivateScheduleActionSettings =
  typeof StaticImageActivateScheduleActionSettingsSchema.infer

export const StaticImageDeactivateScheduleActionSettingsSchema = type({
  'FadeOut?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'The time in milliseconds for the image to fade out. Default is 0 (no fade-out).',
    ),
  ),
  'Layer?': type(IntegerMin0Max7Schema).and(
    type('unknown').describe('The image overlay layer to deactivate, 0 to 7. Default is 0.'),
  ),
}).describe('Settings for the action to deactivate the image in a specific layer.')

export type StaticImageDeactivateScheduleActionSettings =
  typeof StaticImageDeactivateScheduleActionSettingsSchema.infer

export const ScheduleActionSettingsSchema = type({
  'HlsId3SegmentTaggingSettings?': type(HlsId3SegmentTaggingScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to insert HLS ID3 segment tagging'),
  ),
  'HlsTimedMetadataSettings?': type(HlsTimedMetadataScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to insert HLS metadata'),
  ),
  'InputPrepareSettings?': type(InputPrepareScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to prepare an input for a future immediate input switch'),
  ),
  'InputSwitchSettings?': type(InputSwitchScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to switch the input'),
  ),
  'MotionGraphicsImageActivateSettings?': type(
    MotionGraphicsActivateScheduleActionSettingsSchema,
  ).and(type('unknown').describe('Action to activate a motion graphics image overlay')),
  'MotionGraphicsImageDeactivateSettings?': type(
    MotionGraphicsDeactivateScheduleActionSettingsSchema,
  ).and(type('unknown').describe('Action to deactivate a motion graphics image overlay')),
  'PauseStateSettings?': type(PauseStateScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to pause or unpause one or both channel pipelines'),
  ),
  'Scte35InputSettings?': type(Scte35InputScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to specify scte35 input'),
  ),
  'Scte35ReturnToNetworkSettings?': type(Scte35ReturnToNetworkScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to insert SCTE-35 return_to_network message'),
  ),
  'Scte35SpliceInsertSettings?': type(Scte35SpliceInsertScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to insert SCTE-35 splice_insert message'),
  ),
  'Scte35TimeSignalSettings?': type(Scte35TimeSignalScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to insert SCTE-35 time_signal message'),
  ),
  'StaticImageActivateSettings?': type(StaticImageActivateScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to activate a static image overlay'),
  ),
  'StaticImageDeactivateSettings?': type(StaticImageDeactivateScheduleActionSettingsSchema).and(
    type('unknown').describe('Action to deactivate a static image overlay'),
  ),
}).describe('Holds the settings for a single schedule action.')

export type ScheduleActionSettings = typeof ScheduleActionSettingsSchema.infer

export const FixedModeScheduleActionStartSettingsSchema = type({
  Time: type(StringSchema).and(
    type('unknown').describe(
      'Start time for the action to start in the channel. (Not the time for the action to be added to the schedule: actions are always added to the schedule immediately.) UTC format: yyyy-mm-ddThh:mm:ss.nnnZ. All the letters are digits (for example, mm might be 01) except for the two constants "T" for time and "Z" for "UTC format".',
    ),
  ),
}).describe('Start time for the action.')

export type FixedModeScheduleActionStartSettings =
  typeof FixedModeScheduleActionStartSettingsSchema.infer

export const FollowPointSchema = type("'END' | 'START'").describe('Follow reference point.')

export type FollowPoint = typeof FollowPointSchema.infer

export const FollowModeScheduleActionStartSettingsSchema = type({
  FollowPoint: type(FollowPointSchema).and(
    type('unknown').describe(
      'Identifies whether this action starts relative to the start or relative to the end of the reference action.',
    ),
  ),
  ReferenceActionName: type(StringSchema).and(
    type('unknown').describe('The action name of another action that this one refers to.'),
  ),
}).describe('Settings to specify if an action follows another.')

export type FollowModeScheduleActionStartSettings =
  typeof FollowModeScheduleActionStartSettingsSchema.infer

export const ImmediateModeScheduleActionStartSettingsSchema = type({}).describe(
  'Settings to configure an action so that it occurs as soon as possible.',
)

export type ImmediateModeScheduleActionStartSettings =
  typeof ImmediateModeScheduleActionStartSettingsSchema.infer

export const ScheduleActionStartSettingsSchema = type({
  'FixedModeScheduleActionStartSettings?': type(FixedModeScheduleActionStartSettingsSchema).and(
    type('unknown').describe('Option for specifying the start time for an action.'),
  ),
  'FollowModeScheduleActionStartSettings?': type(FollowModeScheduleActionStartSettingsSchema).and(
    type('unknown').describe('Option for specifying an action as relative to another action.'),
  ),
  'ImmediateModeScheduleActionStartSettings?': type(
    ImmediateModeScheduleActionStartSettingsSchema,
  ).and(
    type('unknown').describe('Option for specifying an action that should be applied immediately.'),
  ),
}).describe(
  'Settings to specify when an action should occur. Only one of the options must be selected.',
)

export type ScheduleActionStartSettings = typeof ScheduleActionStartSettingsSchema.infer

export const ScheduleActionSchema = type({
  ActionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the action, must be unique within the schedule. This name provides the main reference to an action once it is added to the schedule. A name is unique if it is no longer in the schedule. The schedule is automatically cleaned up to remove actions with a start time of more than 1 hour ago (approximately) so at that point a name can be reused.',
    ),
  ),
  ScheduleActionSettings: type(ScheduleActionSettingsSchema).and(
    type('unknown').describe('Settings for this schedule action.'),
  ),
  ScheduleActionStartSettings: type(ScheduleActionStartSettingsSchema).and(
    type('unknown').describe('The time for the action to start in the channel.'),
  ),
}).describe('Contains information on a single schedule action.')

export type ScheduleAction = typeof ScheduleActionSchema.infer

export const ListOfScheduleActionSchema = type(ScheduleActionSchema)
  .array()
  .describe('Placeholder documentation for __listOfScheduleAction')

export type ListOfScheduleAction = typeof ListOfScheduleActionSchema.infer

export const BatchScheduleActionCreateResultSchema = type({
  ScheduleActions: type(ListOfScheduleActionSchema).and(
    type('unknown').describe('List of actions that have been created in the schedule.'),
  ),
}).describe('List of actions that have been created in the schedule.')

export type BatchScheduleActionCreateResult = typeof BatchScheduleActionCreateResultSchema.infer

export const BatchScheduleActionDeleteResultSchema = type({
  ScheduleActions: type(ListOfScheduleActionSchema).and(
    type('unknown').describe('List of actions that have been deleted from the schedule.'),
  ),
}).describe('List of actions that have been deleted from the schedule.')

export type BatchScheduleActionDeleteResult = typeof BatchScheduleActionDeleteResultSchema.infer

export const BatchUpdateScheduleResponseSchema = type({
  'Creates?': type(BatchScheduleActionCreateResultSchema).and(
    type('unknown').describe('Schedule actions created in the schedule.'),
  ),
  'Deletes?': type(BatchScheduleActionDeleteResultSchema).and(
    type('unknown').describe('Schedule actions deleted from the schedule.'),
  ),
}).describe('Placeholder documentation for BatchUpdateScheduleResponse')

export type BatchUpdateScheduleResponse = typeof BatchUpdateScheduleResponseSchema.infer

export const CancelInputDeviceTransferResponseSchema = type({}).describe(
  'Placeholder documentation for CancelInputDeviceTransferResponse',
)

export type CancelInputDeviceTransferResponse = typeof CancelInputDeviceTransferResponseSchema.infer

export const ClaimDeviceResponseSchema = type({}).describe(
  'Placeholder documentation for ClaimDeviceResponse',
)

export type ClaimDeviceResponse = typeof ClaimDeviceResponseSchema.infer

export const CdiInputResolutionSchema = type("'SD' | 'HD' | 'FHD' | 'UHD'").describe(
  'Maximum CDI input resolution; SD is 480i and 576i up to 30 frames-per-second (fps), HD is 720p up to 60 fps / 1080i up to 30 fps, FHD is 1080p up to 60 fps, UHD is 2160p up to 60 fps\n',
)

export type CdiInputResolution = typeof CdiInputResolutionSchema.infer

export const CdiInputSpecificationSchema = type({
  'Resolution?': type(CdiInputResolutionSchema).and(
    type('unknown').describe('Maximum CDI input resolution'),
  ),
}).describe('Placeholder documentation for CdiInputSpecification')

export type CdiInputSpecification = typeof CdiInputSpecificationSchema.infer

export const ChannelClassSchema = type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
  'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
)

export type ChannelClass = typeof ChannelClassSchema.infer

export const StringMin1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('Placeholder documentation for __stringMin1')

export type StringMin1 = typeof StringMin1Schema.infer

export const MediaPackageOutputDestinationSettingsSchema = type({
  'ChannelId?': type(StringMin1Schema).and(
    type('unknown').describe(
      'ID of the channel in MediaPackage that is the destination for this output group. You do not need to specify the individual inputs in MediaPackage; MediaLive will handle the connection of the two MediaLive pipelines to the two MediaPackage inputs. The MediaPackage channel and MediaLive channel must be in the same region.',
    ),
  ),
}).describe('MediaPackage Output Destination Settings')

export type MediaPackageOutputDestinationSettings =
  typeof MediaPackageOutputDestinationSettingsSchema.infer

export const ListOfMediaPackageOutputDestinationSettingsSchema = type(
  MediaPackageOutputDestinationSettingsSchema,
)
  .array()
  .describe('Placeholder documentation for __listOfMediaPackageOutputDestinationSettings')

export type ListOfMediaPackageOutputDestinationSettings =
  typeof ListOfMediaPackageOutputDestinationSettingsSchema.infer

export const MultiplexProgramChannelDestinationSettingsSchema = type({
  'MultiplexId?': type(StringMin1Schema).and(
    type('unknown').describe(
      'The ID of the Multiplex that the encoder is providing output to. You do not need to specify the individual inputs to the Multiplex; MediaLive will handle the connection of the two MediaLive pipelines to the two Multiplex instances.\nThe Multiplex must be in the same region as the Channel.',
    ),
  ),
  'ProgramName?': type(StringMin1Schema).and(
    type('unknown').describe(
      'The program name of the Multiplex program that the encoder is providing output to.',
    ),
  ),
}).describe('Multiplex Program Input Destination Settings for outputting a Channel to a Multiplex')

export type MultiplexProgramChannelDestinationSettings =
  typeof MultiplexProgramChannelDestinationSettingsSchema.infer

export const OutputDestinationSettingsSchema = type({
  'PasswordParam?': type(StringSchema).and(
    type('unknown').describe('key used to extract the password from EC2 Parameter store'),
  ),
  'StreamName?': type(StringSchema).and(
    type('unknown').describe('Stream name for RTMP destinations (URLs of type rtmp://)'),
  ),
  'Url?': type(StringSchema).and(type('unknown').describe('A URL specifying a destination')),
  'Username?': type(StringSchema).and(type('unknown').describe('username for destination')),
}).describe('Placeholder documentation for OutputDestinationSettings')

export type OutputDestinationSettings = typeof OutputDestinationSettingsSchema.infer

export const ListOfOutputDestinationSettingsSchema = type(OutputDestinationSettingsSchema)
  .array()
  .describe('Placeholder documentation for __listOfOutputDestinationSettings')

export type ListOfOutputDestinationSettings = typeof ListOfOutputDestinationSettingsSchema.infer

export const OutputDestinationSchema = type({
  'Id?': type(StringSchema).and(
    type('unknown').describe('User-specified id. This is used in an output group or an output.'),
  ),
  'MediaPackageSettings?': type(ListOfMediaPackageOutputDestinationSettingsSchema).and(
    type('unknown').describe(
      'Destination settings for a MediaPackage output; one destination for both encoders.',
    ),
  ),
  'MultiplexSettings?': type(MultiplexProgramChannelDestinationSettingsSchema).and(
    type('unknown').describe(
      'Destination settings for a Multiplex output; one destination for both encoders.',
    ),
  ),
  'Settings?': type(ListOfOutputDestinationSettingsSchema).and(
    type('unknown').describe(
      'Destination settings for a standard output; one destination for each redundant encoder.',
    ),
  ),
}).describe('Placeholder documentation for OutputDestination')

export type OutputDestination = typeof OutputDestinationSchema.infer

export const ListOfOutputDestinationSchema = type(OutputDestinationSchema)
  .array()
  .describe('Placeholder documentation for __listOfOutputDestination')

export type ListOfOutputDestination = typeof ListOfOutputDestinationSchema.infer

export const ChannelEgressEndpointSchema = type({
  'SourceIp?': type(StringSchema).and(
    type('unknown').describe("Public IP of where a channel's output comes from"),
  ),
}).describe('Placeholder documentation for ChannelEgressEndpoint')

export type ChannelEgressEndpoint = typeof ChannelEgressEndpointSchema.infer

export const ListOfChannelEgressEndpointSchema = type(ChannelEgressEndpointSchema)
  .array()
  .describe('Placeholder documentation for __listOfChannelEgressEndpoint')

export type ListOfChannelEgressEndpoint = typeof ListOfChannelEgressEndpointSchema.infer

export const AudioNormalizationAlgorithmSchema = type("'ITU_1770_1' | 'ITU_1770_2'").describe(
  'Audio Normalization Algorithm',
)

export type AudioNormalizationAlgorithm = typeof AudioNormalizationAlgorithmSchema.infer

export const AudioNormalizationAlgorithmControlSchema = type("'CORRECT_AUDIO'").describe(
  'Audio Normalization Algorithm Control',
)

export type AudioNormalizationAlgorithmControl =
  typeof AudioNormalizationAlgorithmControlSchema.infer

export const DoubleMinNegative59Max0Schema = type('number').describe(
  'Placeholder documentation for __doubleMinNegative59Max0',
)

export type DoubleMinNegative59Max0 = typeof DoubleMinNegative59Max0Schema.infer

export const AudioNormalizationSettingsSchema = type({
  'Algorithm?': type(AudioNormalizationAlgorithmSchema).and(
    type('unknown').describe(
      'Audio normalization algorithm to use. itu17701 conforms to the CALM Act specification, itu17702 conforms to the EBU R-128 specification.',
    ),
  ),
  'AlgorithmControl?': type(AudioNormalizationAlgorithmControlSchema).and(
    type('unknown').describe(
      'When set to correctAudio the output audio is corrected using the chosen algorithm. If set to measureOnly, the audio will be measured but not adjusted.',
    ),
  ),
  'TargetLkfs?': type(DoubleMinNegative59Max0Schema).and(
    type('unknown').describe(
      'Target LKFS(loudness) to adjust volume to. If no value is entered, a default value will be used according to the chosen algorithm.  The CALM Act (1770-1) recommends a target of -24 LKFS. The EBU R-128 specification (1770-2) recommends a target of -23 LKFS.',
    ),
  ),
}).describe('Audio Normalization Settings')

export type AudioNormalizationSettings = typeof AudioNormalizationSettingsSchema.infer

export const AudioTypeSchema = type(
  "'CLEAN_EFFECTS' | 'HEARING_IMPAIRED' | 'UNDEFINED' | 'VISUAL_IMPAIRED_COMMENTARY'",
).describe('Audio Type')

export type AudioType = typeof AudioTypeSchema.infer

export const AudioDescriptionAudioTypeControlSchema = type(
  "'FOLLOW_INPUT' | 'USE_CONFIGURED'",
).describe('Audio Description Audio Type Control')

export type AudioDescriptionAudioTypeControl = typeof AudioDescriptionAudioTypeControlSchema.infer

export const StringMin2Max2Schema = type('string')
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe('Placeholder documentation for __stringMin2Max2')

export type StringMin2Max2 = typeof StringMin2Max2Schema.infer

export const NielsenWatermarksCbetStepasideSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Nielsen Watermarks Cbet Stepaside',
)

export type NielsenWatermarksCbetStepaside = typeof NielsenWatermarksCbetStepasideSchema.infer

export const StringMin1Max7Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
  .describe('Placeholder documentation for __stringMin1Max7')

export type StringMin1Max7 = typeof StringMin1Max7Schema.infer

export const NielsenCBETSchema = type({
  CbetCheckDigitString: type(StringMin2Max2Schema).and(
    type('unknown').describe('Enter the CBET check digits to use in the watermark.'),
  ),
  CbetStepaside: type(NielsenWatermarksCbetStepasideSchema).and(
    type('unknown').describe(
      'Determines the method of CBET insertion mode when prior encoding is detected on the same layer.',
    ),
  ),
  Csid: type(StringMin1Max7Schema).and(
    type('unknown').describe('Enter the CBET Source ID (CSID) to use in the watermark'),
  ),
}).describe('Nielsen CBET')

export type NielsenCBET = typeof NielsenCBETSchema.infer

export const NielsenWatermarksDistributionTypesSchema = type(
  "'FINAL_DISTRIBUTOR' | 'PROGRAM_CONTENT'",
).describe('Nielsen Watermarks Distribution Types')

export type NielsenWatermarksDistributionTypes =
  typeof NielsenWatermarksDistributionTypesSchema.infer

export const DoubleMin1Max65535Schema = type('number').describe(
  'Placeholder documentation for __doubleMin1Max65535',
)

export type DoubleMin1Max65535 = typeof DoubleMin1Max65535Schema.infer

export const NielsenWatermarkTimezonesSchema = type(
  "'AMERICA_PUERTO_RICO' | 'US_ALASKA' | 'US_ARIZONA' | 'US_CENTRAL' | 'US_EASTERN' | 'US_HAWAII' | 'US_MOUNTAIN' | 'US_PACIFIC' | 'US_SAMOA' | 'UTC'",
).describe('Nielsen Watermark Timezones')

export type NielsenWatermarkTimezones = typeof NielsenWatermarkTimezonesSchema.infer

export const NielsenNaesIiNwSchema = type({
  CheckDigitString: type(StringMin2Max2Schema).and(
    type('unknown').describe('Enter the check digit string for the watermark'),
  ),
  Sid: type(DoubleMin1Max65535Schema).and(
    type('unknown').describe('Enter the Nielsen Source ID (SID) to include in the watermark'),
  ),
  'Timezone?': type(NielsenWatermarkTimezonesSchema).and(
    type('unknown').describe(
      'Choose the timezone for the time stamps in the watermark. If not provided,\nthe timestamps will be in Coordinated Universal Time (UTC)',
    ),
  ),
}).describe('Nielsen Naes Ii Nw')

export type NielsenNaesIiNw = typeof NielsenNaesIiNwSchema.infer

export const NielsenWatermarksSettingsSchema = type({
  'NielsenCbetSettings?': type(NielsenCBETSchema).and(
    type('unknown').describe(
      'Complete these fields only if you want to insert watermarks of type Nielsen CBET',
    ),
  ),
  'NielsenDistributionType?': type(NielsenWatermarksDistributionTypesSchema).and(
    type('unknown').describe(
      'Choose the distribution types that you want to assign to the watermarks:\n- PROGRAM_CONTENT\n- FINAL_DISTRIBUTOR',
    ),
  ),
  'NielsenNaesIiNwSettings?': type(NielsenNaesIiNwSchema).and(
    type('unknown').describe(
      'Complete these fields only if you want to insert watermarks of type Nielsen NAES II (N2) and Nielsen NAES VI (NW).',
    ),
  ),
}).describe('Nielsen Watermarks Settings')

export type NielsenWatermarksSettings = typeof NielsenWatermarksSettingsSchema.infer

export const AudioWatermarkSettingsSchema = type({
  'NielsenWatermarksSettings?': type(NielsenWatermarksSettingsSchema).and(
    type('unknown').describe('Settings to configure Nielsen Watermarks in the audio encode'),
  ),
}).describe('Audio Watermark Settings')

export type AudioWatermarkSettings = typeof AudioWatermarkSettingsSchema.infer

export const DoubleSchema = type('number').describe('Placeholder documentation for __double')

export type Double = typeof DoubleSchema.infer

export const AacCodingModeSchema = type(
  "'AD_RECEIVER_MIX' | 'CODING_MODE_1_0' | 'CODING_MODE_1_1' | 'CODING_MODE_2_0' | 'CODING_MODE_5_1'",
).describe('Aac Coding Mode')

export type AacCodingMode = typeof AacCodingModeSchema.infer

export const AacInputTypeSchema = type("'BROADCASTER_MIXED_AD' | 'NORMAL'").describe(
  'Aac Input Type',
)

export type AacInputType = typeof AacInputTypeSchema.infer

export const AacProfileSchema = type("'HEV1' | 'HEV2' | 'LC'").describe('Aac Profile')

export type AacProfile = typeof AacProfileSchema.infer

export const AacRateControlModeSchema = type("'CBR' | 'VBR'").describe('Aac Rate Control Mode')

export type AacRateControlMode = typeof AacRateControlModeSchema.infer

export const AacRawFormatSchema = type("'LATM_LOAS' | 'NONE'").describe('Aac Raw Format')

export type AacRawFormat = typeof AacRawFormatSchema.infer

export const AacSpecSchema = type("'MPEG2' | 'MPEG4'").describe('Aac Spec')

export type AacSpec = typeof AacSpecSchema.infer

export const AacVbrQualitySchema = type("'HIGH' | 'LOW' | 'MEDIUM_HIGH' | 'MEDIUM_LOW'").describe(
  'Aac Vbr Quality',
)

export type AacVbrQuality = typeof AacVbrQualitySchema.infer

export const AacSettingsSchema = type({
  'Bitrate?': type(DoubleSchema).and(
    type('unknown').describe(
      'Average bitrate in bits/second. Valid values depend on rate control mode and profile.',
    ),
  ),
  'CodingMode?': type(AacCodingModeSchema).and(
    type('unknown').describe(
      'Mono, Stereo, or 5.1 channel layout. Valid values depend on rate control mode and profile. The adReceiverMix setting receives a stereo description plus control track and emits a mono AAC encode of the description track, with control data emitted in the PES header as per ETSI TS 101 154 Annex E.',
    ),
  ),
  'InputType?': type(AacInputTypeSchema).and(
    type('unknown').describe(
      'Set to "broadcasterMixedAd" when input contains pre-mixed main audio + AD (narration) as a stereo pair.  The Audio Type field (audioType) will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. The values in audioTypeControl and audioType (in AudioDescription) are ignored when set to broadcasterMixedAd.\n\nLeave set to "normal" when input does not contain pre-mixed audio + AD.',
    ),
  ),
  'Profile?': type(AacProfileSchema).and(type('unknown').describe('AAC Profile.')),
  'RateControlMode?': type(AacRateControlModeSchema).and(
    type('unknown').describe('Rate Control Mode.'),
  ),
  'RawFormat?': type(AacRawFormatSchema).and(
    type('unknown').describe('Sets LATM / LOAS AAC output for raw containers.'),
  ),
  'SampleRate?': type(DoubleSchema).and(
    type('unknown').describe(
      'Sample rate in Hz. Valid values depend on rate control mode and profile.',
    ),
  ),
  'Spec?': type(AacSpecSchema).and(
    type('unknown').describe(
      'Use MPEG-2 AAC audio instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
    ),
  ),
  'VbrQuality?': type(AacVbrQualitySchema).and(
    type('unknown').describe('VBR Quality Level - Only used if rateControlMode is VBR.'),
  ),
}).describe('Aac Settings')

export type AacSettings = typeof AacSettingsSchema.infer

export const Ac3BitstreamModeSchema = type(
  "'COMMENTARY' | 'COMPLETE_MAIN' | 'DIALOGUE' | 'EMERGENCY' | 'HEARING_IMPAIRED' | 'MUSIC_AND_EFFECTS' | 'VISUALLY_IMPAIRED' | 'VOICE_OVER'",
).describe('Ac3 Bitstream Mode')

export type Ac3BitstreamMode = typeof Ac3BitstreamModeSchema.infer

export const Ac3CodingModeSchema = type(
  "'CODING_MODE_1_0' | 'CODING_MODE_1_1' | 'CODING_MODE_2_0' | 'CODING_MODE_3_2_LFE'",
).describe('Ac3 Coding Mode')

export type Ac3CodingMode = typeof Ac3CodingModeSchema.infer

export const IntegerMin1Max31Schema = type('number.integer >= 1 & number.integer <= 31').describe(
  'Placeholder documentation for __integerMin1Max31',
)

export type IntegerMin1Max31 = typeof IntegerMin1Max31Schema.infer

export const Ac3DrcProfileSchema = type("'FILM_STANDARD' | 'NONE'").describe('Ac3 Drc Profile')

export type Ac3DrcProfile = typeof Ac3DrcProfileSchema.infer

export const Ac3LfeFilterSchema = type("'DISABLED' | 'ENABLED'").describe('Ac3 Lfe Filter')

export type Ac3LfeFilter = typeof Ac3LfeFilterSchema.infer

export const Ac3MetadataControlSchema = type("'FOLLOW_INPUT' | 'USE_CONFIGURED'").describe(
  'Ac3 Metadata Control',
)

export type Ac3MetadataControl = typeof Ac3MetadataControlSchema.infer

export const Ac3SettingsSchema = type({
  'Bitrate?': type(DoubleSchema).and(
    type('unknown').describe(
      'Average bitrate in bits/second. Valid bitrates depend on the coding mode.',
    ),
  ),
  'BitstreamMode?': type(Ac3BitstreamModeSchema).and(
    type('unknown').describe(
      'Specifies the bitstream mode (bsmod) for the emitted AC-3 stream. See ATSC A/52-2012 for background on these values.',
    ),
  ),
  'CodingMode?': type(Ac3CodingModeSchema).and(
    type('unknown').describe('Dolby Digital coding mode. Determines number of channels.'),
  ),
  'Dialnorm?': type(IntegerMin1Max31Schema).and(
    type('unknown').describe(
      'Sets the dialnorm for the output. If excluded and input audio is Dolby Digital, dialnorm will be passed through.',
    ),
  ),
  'DrcProfile?': type(Ac3DrcProfileSchema).and(
    type('unknown').describe(
      'If set to filmStandard, adds dynamic range compression signaling to the output bitstream as defined in the Dolby Digital specification.',
    ),
  ),
  'LfeFilter?': type(Ac3LfeFilterSchema).and(
    type('unknown').describe(
      'When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid in codingMode32Lfe mode.',
    ),
  ),
  'MetadataControl?': type(Ac3MetadataControlSchema).and(
    type('unknown').describe(
      'When set to "followInput", encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
    ),
  ),
}).describe('Ac3 Settings')

export type Ac3Settings = typeof Ac3SettingsSchema.infer

export const Eac3AtmosCodingModeSchema = type(
  "'CODING_MODE_5_1_4' | 'CODING_MODE_7_1_4' | 'CODING_MODE_9_1_6'",
).describe('Eac3 Atmos Coding Mode')

export type Eac3AtmosCodingMode = typeof Eac3AtmosCodingModeSchema.infer

export const Eac3AtmosDrcLineSchema = type(
  "'FILM_LIGHT' | 'FILM_STANDARD' | 'MUSIC_LIGHT' | 'MUSIC_STANDARD' | 'NONE' | 'SPEECH'",
).describe('Eac3 Atmos Drc Line')

export type Eac3AtmosDrcLine = typeof Eac3AtmosDrcLineSchema.infer

export const Eac3AtmosDrcRfSchema = type(
  "'FILM_LIGHT' | 'FILM_STANDARD' | 'MUSIC_LIGHT' | 'MUSIC_STANDARD' | 'NONE' | 'SPEECH'",
).describe('Eac3 Atmos Drc Rf')

export type Eac3AtmosDrcRf = typeof Eac3AtmosDrcRfSchema.infer

export const Eac3AtmosSettingsSchema = type({
  'Bitrate?': type(DoubleSchema).and(
    type('unknown').describe(
      'Average bitrate in bits/second. Valid bitrates depend on the coding mode.\n//  * @affectsRightSizing true',
    ),
  ),
  'CodingMode?': type(Eac3AtmosCodingModeSchema).and(
    type('unknown').describe(
      'Dolby Digital Plus with Dolby Atmos coding mode. Determines number of channels.',
    ),
  ),
  'Dialnorm?': type(IntegerMin1Max31Schema).and(
    type('unknown').describe('Sets the dialnorm for the output. Default 23.'),
  ),
  'DrcLine?': type(Eac3AtmosDrcLineSchema).and(
    type('unknown').describe('Sets the Dolby dynamic range compression profile.'),
  ),
  'DrcRf?': type(Eac3AtmosDrcRfSchema).and(
    type('unknown').describe(
      'Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal peaks do not exceed specified levels.',
    ),
  ),
  'HeightTrim?': type(DoubleSchema).and(
    type('unknown').describe(
      'Height dimensional trim. Sets the maximum amount to attenuate the height channels when the downstream player isn??t configured to handle Dolby Digital Plus with Dolby Atmos and must remix the channels.',
    ),
  ),
  'SurroundTrim?': type(DoubleSchema).and(
    type('unknown').describe(
      "Surround dimensional trim. Sets the maximum amount to attenuate the surround channels when the downstream player isn't configured to handle Dolby Digital Plus with Dolby Atmos and must remix the channels.",
    ),
  ),
}).describe('Eac3 Atmos Settings')

export type Eac3AtmosSettings = typeof Eac3AtmosSettingsSchema.infer

export const Eac3AttenuationControlSchema = type("'ATTENUATE_3_DB' | 'NONE'").describe(
  'Eac3 Attenuation Control',
)

export type Eac3AttenuationControl = typeof Eac3AttenuationControlSchema.infer

export const Eac3BitstreamModeSchema = type(
  "'COMMENTARY' | 'COMPLETE_MAIN' | 'EMERGENCY' | 'HEARING_IMPAIRED' | 'VISUALLY_IMPAIRED'",
).describe('Eac3 Bitstream Mode')

export type Eac3BitstreamMode = typeof Eac3BitstreamModeSchema.infer

export const Eac3CodingModeSchema = type(
  "'CODING_MODE_1_0' | 'CODING_MODE_2_0' | 'CODING_MODE_3_2'",
).describe('Eac3 Coding Mode')

export type Eac3CodingMode = typeof Eac3CodingModeSchema.infer

export const Eac3DcFilterSchema = type("'DISABLED' | 'ENABLED'").describe('Eac3 Dc Filter')

export type Eac3DcFilter = typeof Eac3DcFilterSchema.infer

export const Eac3DrcLineSchema = type(
  "'FILM_LIGHT' | 'FILM_STANDARD' | 'MUSIC_LIGHT' | 'MUSIC_STANDARD' | 'NONE' | 'SPEECH'",
).describe('Eac3 Drc Line')

export type Eac3DrcLine = typeof Eac3DrcLineSchema.infer

export const Eac3DrcRfSchema = type(
  "'FILM_LIGHT' | 'FILM_STANDARD' | 'MUSIC_LIGHT' | 'MUSIC_STANDARD' | 'NONE' | 'SPEECH'",
).describe('Eac3 Drc Rf')

export type Eac3DrcRf = typeof Eac3DrcRfSchema.infer

export const Eac3LfeControlSchema = type("'LFE' | 'NO_LFE'").describe('Eac3 Lfe Control')

export type Eac3LfeControl = typeof Eac3LfeControlSchema.infer

export const Eac3LfeFilterSchema = type("'DISABLED' | 'ENABLED'").describe('Eac3 Lfe Filter')

export type Eac3LfeFilter = typeof Eac3LfeFilterSchema.infer

export const Eac3MetadataControlSchema = type("'FOLLOW_INPUT' | 'USE_CONFIGURED'").describe(
  'Eac3 Metadata Control',
)

export type Eac3MetadataControl = typeof Eac3MetadataControlSchema.infer

export const Eac3PassthroughControlSchema = type("'NO_PASSTHROUGH' | 'WHEN_POSSIBLE'").describe(
  'Eac3 Passthrough Control',
)

export type Eac3PassthroughControl = typeof Eac3PassthroughControlSchema.infer

export const Eac3PhaseControlSchema = type("'NO_SHIFT' | 'SHIFT_90_DEGREES'").describe(
  'Eac3 Phase Control',
)

export type Eac3PhaseControl = typeof Eac3PhaseControlSchema.infer

export const Eac3StereoDownmixSchema = type(
  "'DPL2' | 'LO_RO' | 'LT_RT' | 'NOT_INDICATED'",
).describe('Eac3 Stereo Downmix')

export type Eac3StereoDownmix = typeof Eac3StereoDownmixSchema.infer

export const Eac3SurroundExModeSchema = type("'DISABLED' | 'ENABLED' | 'NOT_INDICATED'").describe(
  'Eac3 Surround Ex Mode',
)

export type Eac3SurroundExMode = typeof Eac3SurroundExModeSchema.infer

export const Eac3SurroundModeSchema = type("'DISABLED' | 'ENABLED' | 'NOT_INDICATED'").describe(
  'Eac3 Surround Mode',
)

export type Eac3SurroundMode = typeof Eac3SurroundModeSchema.infer

export const Eac3SettingsSchema = type({
  'AttenuationControl?': type(Eac3AttenuationControlSchema).and(
    type('unknown').describe(
      'When set to attenuate3Db, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
    ),
  ),
  'Bitrate?': type(DoubleSchema).and(
    type('unknown').describe(
      'Average bitrate in bits/second. Valid bitrates depend on the coding mode.',
    ),
  ),
  'BitstreamMode?': type(Eac3BitstreamModeSchema).and(
    type('unknown').describe(
      'Specifies the bitstream mode (bsmod) for the emitted E-AC-3 stream. See ATSC A/52-2012 (Annex E) for background on these values.',
    ),
  ),
  'CodingMode?': type(Eac3CodingModeSchema).and(
    type('unknown').describe('Dolby Digital Plus coding mode. Determines number of channels.'),
  ),
  'DcFilter?': type(Eac3DcFilterSchema).and(
    type('unknown').describe(
      'When set to enabled, activates a DC highpass filter for all input channels.',
    ),
  ),
  'Dialnorm?': type(IntegerMin1Max31Schema).and(
    type('unknown').describe(
      'Sets the dialnorm for the output. If blank and input audio is Dolby Digital Plus, dialnorm will be passed through.',
    ),
  ),
  'DrcLine?': type(Eac3DrcLineSchema).and(
    type('unknown').describe('Sets the Dolby dynamic range compression profile.'),
  ),
  'DrcRf?': type(Eac3DrcRfSchema).and(
    type('unknown').describe(
      'Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal peaks do not exceed specified levels.',
    ),
  ),
  'LfeControl?': type(Eac3LfeControlSchema).and(
    type('unknown').describe('When encoding 3/2 audio, setting to lfe enables the LFE channel'),
  ),
  'LfeFilter?': type(Eac3LfeFilterSchema).and(
    type('unknown').describe(
      'When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with codingMode32 coding mode.',
    ),
  ),
  'LoRoCenterMixLevel?': type(DoubleSchema).and(
    type('unknown').describe(
      'Left only/Right only center mix level. Only used for 3/2 coding mode.',
    ),
  ),
  'LoRoSurroundMixLevel?': type(DoubleSchema).and(
    type('unknown').describe(
      'Left only/Right only surround mix level. Only used for 3/2 coding mode.',
    ),
  ),
  'LtRtCenterMixLevel?': type(DoubleSchema).and(
    type('unknown').describe(
      'Left total/Right total center mix level. Only used for 3/2 coding mode.',
    ),
  ),
  'LtRtSurroundMixLevel?': type(DoubleSchema).and(
    type('unknown').describe(
      'Left total/Right total surround mix level. Only used for 3/2 coding mode.',
    ),
  ),
  'MetadataControl?': type(Eac3MetadataControlSchema).and(
    type('unknown').describe(
      'When set to followInput, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
    ),
  ),
  'PassthroughControl?': type(Eac3PassthroughControlSchema).and(
    type('unknown').describe(
      'When set to whenPossible, input DD+ audio will be passed through if it is present on the input. This detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
    ),
  ),
  'PhaseControl?': type(Eac3PhaseControlSchema).and(
    type('unknown').describe(
      'When set to shift90Degrees, applies a 90-degree phase shift to the surround channels. Only used for 3/2 coding mode.',
    ),
  ),
  'StereoDownmix?': type(Eac3StereoDownmixSchema).and(
    type('unknown').describe('Stereo downmix preference. Only used for 3/2 coding mode.'),
  ),
  'SurroundExMode?': type(Eac3SurroundExModeSchema).and(
    type('unknown').describe(
      'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
    ),
  ),
  'SurroundMode?': type(Eac3SurroundModeSchema).and(
    type('unknown').describe(
      'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
    ),
  ),
}).describe('Eac3 Settings')

export type Eac3Settings = typeof Eac3SettingsSchema.infer

export const Mp2CodingModeSchema = type("'CODING_MODE_1_0' | 'CODING_MODE_2_0'").describe(
  'Mp2 Coding Mode',
)

export type Mp2CodingMode = typeof Mp2CodingModeSchema.infer

export const Mp2SettingsSchema = type({
  'Bitrate?': type(DoubleSchema).and(type('unknown').describe('Average bitrate in bits/second.')),
  'CodingMode?': type(Mp2CodingModeSchema).and(
    type('unknown').describe(
      'The MPEG2 Audio coding mode.  Valid values are codingMode10 (for mono) or codingMode20 (for stereo).',
    ),
  ),
  'SampleRate?': type(DoubleSchema).and(type('unknown').describe('Sample rate in Hz.')),
}).describe('Mp2 Settings')

export type Mp2Settings = typeof Mp2SettingsSchema.infer

export const PassThroughSettingsSchema = type({}).describe('Pass Through Settings')

export type PassThroughSettings = typeof PassThroughSettingsSchema.infer

export const WavCodingModeSchema = type(
  "'CODING_MODE_1_0' | 'CODING_MODE_2_0' | 'CODING_MODE_4_0' | 'CODING_MODE_8_0'",
).describe('Wav Coding Mode')

export type WavCodingMode = typeof WavCodingModeSchema.infer

export const WavSettingsSchema = type({
  'BitDepth?': type(DoubleSchema).and(type('unknown').describe('Bits per sample.')),
  'CodingMode?': type(WavCodingModeSchema).and(
    type('unknown').describe(
      'The audio coding mode for the WAV audio. The mode determines the number of channels in the audio.',
    ),
  ),
  'SampleRate?': type(DoubleSchema).and(type('unknown').describe('Sample rate in Hz.')),
}).describe('Wav Settings')

export type WavSettings = typeof WavSettingsSchema.infer

export const AudioCodecSettingsSchema = type({
  'AacSettings?': type(AacSettingsSchema).and('unknown'),
  'Ac3Settings?': type(Ac3SettingsSchema).and('unknown'),
  'Eac3AtmosSettings?': type(Eac3AtmosSettingsSchema).and('unknown'),
  'Eac3Settings?': type(Eac3SettingsSchema).and('unknown'),
  'Mp2Settings?': type(Mp2SettingsSchema).and('unknown'),
  'PassThroughSettings?': type(PassThroughSettingsSchema).and('unknown'),
  'WavSettings?': type(WavSettingsSchema).and('unknown'),
}).describe('Audio Codec Settings')

export type AudioCodecSettings = typeof AudioCodecSettingsSchema.infer

export const StringMin1Max35Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Placeholder documentation for __stringMin1Max35')

export type StringMin1Max35 = typeof StringMin1Max35Schema.infer

export const AudioDescriptionLanguageCodeControlSchema = type(
  "'FOLLOW_INPUT' | 'USE_CONFIGURED'",
).describe('Audio Description Language Code Control')

export type AudioDescriptionLanguageCodeControl =
  typeof AudioDescriptionLanguageCodeControlSchema.infer

export const StringMax255Schema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('Placeholder documentation for __stringMax255')

export type StringMax255 = typeof StringMax255Schema.infer

export const IntegerMinNegative60Max6Schema = type(
  'number.integer >= -60 & number.integer <= 6',
).describe('Placeholder documentation for __integerMinNegative60Max6')

export type IntegerMinNegative60Max6 = typeof IntegerMinNegative60Max6Schema.infer

export const IntegerMin0Max15Schema = type('number.integer >= 0 & number.integer <= 15').describe(
  'Placeholder documentation for __integerMin0Max15',
)

export type IntegerMin0Max15 = typeof IntegerMin0Max15Schema.infer

export const InputChannelLevelSchema = type({
  Gain: type(IntegerMinNegative60Max6Schema).and(
    type('unknown').describe(
      'Remixing value. Units are in dB and acceptable values are within the range from -60 (mute) and 6 dB.',
    ),
  ),
  InputChannel: type(IntegerMin0Max15Schema).and(
    type('unknown').describe('The index of the input channel used as a source.'),
  ),
}).describe('Input Channel Level')

export type InputChannelLevel = typeof InputChannelLevelSchema.infer

export const ListOfInputChannelLevelSchema = type(InputChannelLevelSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputChannelLevel')

export type ListOfInputChannelLevel = typeof ListOfInputChannelLevelSchema.infer

export const AudioChannelMappingSchema = type({
  InputChannelLevels: type(ListOfInputChannelLevelSchema).and(
    type('unknown').describe(
      'Indices and gain values for each input channel that should be remixed into this output channel.',
    ),
  ),
  OutputChannel: type(IntegerMin0Max7Schema).and(
    type('unknown').describe('The index of the output channel being produced.'),
  ),
}).describe('Audio Channel Mapping')

export type AudioChannelMapping = typeof AudioChannelMappingSchema.infer

export const ListOfAudioChannelMappingSchema = type(AudioChannelMappingSchema)
  .array()
  .describe('Placeholder documentation for __listOfAudioChannelMapping')

export type ListOfAudioChannelMapping = typeof ListOfAudioChannelMappingSchema.infer

export const IntegerMin1Max16Schema = type('number.integer >= 1 & number.integer <= 16').describe(
  'Placeholder documentation for __integerMin1Max16',
)

export type IntegerMin1Max16 = typeof IntegerMin1Max16Schema.infer

export const IntegerMin1Max8Schema = type('number.integer >= 1 & number.integer <= 8').describe(
  'Placeholder documentation for __integerMin1Max8',
)

export type IntegerMin1Max8 = typeof IntegerMin1Max8Schema.infer

export const RemixSettingsSchema = type({
  ChannelMappings: type(ListOfAudioChannelMappingSchema).and(
    type('unknown').describe(
      'Mapping of input channels to output channels, with appropriate gain adjustments.',
    ),
  ),
  'ChannelsIn?': type(IntegerMin1Max16Schema).and(
    type('unknown').describe('Number of input channels to be used.'),
  ),
  'ChannelsOut?': type(IntegerMin1Max8Schema).and(
    type('unknown').describe(
      'Number of output channels to be produced.\nValid values: 1, 2, 4, 6, 8',
    ),
  ),
}).describe('Remix Settings')

export type RemixSettings = typeof RemixSettingsSchema.infer

export const AudioDescriptionSchema = type({
  'AudioNormalizationSettings?': type(AudioNormalizationSettingsSchema).and(
    type('unknown').describe('Advanced audio normalization settings.'),
  ),
  AudioSelectorName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the AudioSelector used as the source for this AudioDescription.',
    ),
  ),
  'AudioType?': type(AudioTypeSchema).and(
    type('unknown').describe(
      'Applies only if audioTypeControl is useConfigured. The values for audioType are defined in ISO-IEC 13818-1.',
    ),
  ),
  'AudioTypeControl?': type(AudioDescriptionAudioTypeControlSchema).and(
    type('unknown').describe(
      'Determines how audio type is determined.\n  followInput: If the input contains an ISO 639 audioType, then that value is passed through to the output. If the input contains no ISO 639 audioType, the value in Audio Type is included in the output.\n  useConfigured: The value in Audio Type is included in the output.\nNote that this field and audioType are both ignored if inputType is broadcasterMixedAd.',
    ),
  ),
  'AudioWatermarkingSettings?': type(AudioWatermarkSettingsSchema).and(
    type('unknown').describe(
      'Settings to configure one or more solutions that insert audio watermarks in the audio encode',
    ),
  ),
  'CodecSettings?': type(AudioCodecSettingsSchema).and(
    type('unknown').describe('Audio codec settings.'),
  ),
  'LanguageCode?': type(StringMin1Max35Schema).and(
    type('unknown').describe(
      'RFC 5646 language code representing the language of the audio output track. Only used if languageControlMode is useConfigured, or there is no ISO 639 language code specified in the input.',
    ),
  ),
  'LanguageCodeControl?': type(AudioDescriptionLanguageCodeControlSchema).and(
    type('unknown').describe(
      'Choosing followInput will cause the ISO 639 language code of the output to follow the ISO 639 language code of the input. The languageCode will be used when useConfigured is set, or when followInput is selected but there is no ISO 639 language code specified by the input.',
    ),
  ),
  Name: type(StringMax255Schema).and(
    type('unknown').describe(
      'The name of this AudioDescription. Outputs will use this name to uniquely identify this AudioDescription.  Description names should be unique within this Live Event.',
    ),
  ),
  'RemixSettings?': type(RemixSettingsSchema).and(
    type('unknown').describe(
      'Settings that control how input audio channels are remixed into the output audio channels.',
    ),
  ),
  'StreamName?': type(StringSchema).and(
    type('unknown').describe(
      'Used for MS Smooth and Apple HLS outputs. Indicates the name displayed by the player (eg. English, or Director Commentary).',
    ),
  ),
}).describe('Audio Description')

export type AudioDescription = typeof AudioDescriptionSchema.infer

export const ListOfAudioDescriptionSchema = type(AudioDescriptionSchema)
  .array()
  .describe('Placeholder documentation for __listOfAudioDescription')

export type ListOfAudioDescription = typeof ListOfAudioDescriptionSchema.infer

export const AvailBlankingStateSchema =
  type("'DISABLED' | 'ENABLED'").describe('Avail Blanking State')

export type AvailBlankingState = typeof AvailBlankingStateSchema.infer

export const AvailBlankingSchema = type({
  'AvailBlankingImage?': type(InputLocationSchema).and(
    type('unknown').describe(
      'Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.',
    ),
  ),
  'State?': type(AvailBlankingStateSchema).and(
    type('unknown').describe(
      'When set to enabled, causes video, audio and captions to be blanked when insertion metadata is added.',
    ),
  ),
}).describe('Avail Blanking')

export type AvailBlanking = typeof AvailBlankingSchema.infer

export const StringMax256Schema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('Placeholder documentation for __stringMax256')

export type StringMax256 = typeof StringMax256Schema.infer

export const IntegerMinNegative1000Max1000Schema = type(
  'number.integer >= -1000 & number.integer <= 1000',
).describe('Placeholder documentation for __integerMinNegative1000Max1000')

export type IntegerMinNegative1000Max1000 = typeof IntegerMinNegative1000Max1000Schema.infer

export const EsamSchema = type({
  AcquisitionPointId: type(StringMax256Schema).and(
    type('unknown').describe(
      'Sent as acquisitionPointIdentity to identify the MediaLive channel to the POIS.',
    ),
  ),
  'AdAvailOffset?': type(IntegerMinNegative1000Max1000Schema).and(
    type('unknown').describe(
      'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
    ),
  ),
  'PasswordParam?': type(StringSchema).and(type('unknown').describe('Documentation update needed')),
  PoisEndpoint: type(StringMax2048Schema).and(
    type('unknown').describe(
      'The URL of the signal conditioner endpoint on the Placement Opportunity Information System (POIS). MediaLive sends SignalProcessingEvents here when SCTE-35 messages are read.',
    ),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Documentation update needed')),
  'ZoneIdentity?': type(StringMax256Schema).and(
    type('unknown').describe(
      'Optional data sent as zoneIdentity to identify the MediaLive channel to the POIS.',
    ),
  ),
}).describe('Esam')

export type Esam = typeof EsamSchema.infer

export const Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema = type(
  "'FOLLOW' | 'IGNORE'",
).describe('Scte35 Splice Insert No Regional Blackout Behavior')

export type Scte35SpliceInsertNoRegionalBlackoutBehavior =
  typeof Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema.infer

export const Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema = type(
  "'FOLLOW' | 'IGNORE'",
).describe('Scte35 Splice Insert Web Delivery Allowed Behavior')

export type Scte35SpliceInsertWebDeliveryAllowedBehavior =
  typeof Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema.infer

export const Scte35SpliceInsertSchema = type({
  'AdAvailOffset?': type(IntegerMinNegative1000Max1000Schema).and(
    type('unknown').describe(
      'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
    ),
  ),
  'NoRegionalBlackoutFlag?': type(Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema).and(
    type('unknown').describe(
      'When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
    ),
  ),
  'WebDeliveryAllowedFlag?': type(Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema).and(
    type('unknown').describe(
      'When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
    ),
  ),
}).describe(
  'Typical configuration that applies breaks on splice inserts in addition to time signal placement opportunities, breaks, and advertisements.',
)

export type Scte35SpliceInsert = typeof Scte35SpliceInsertSchema.infer

export const Scte35AposNoRegionalBlackoutBehaviorSchema = type("'FOLLOW' | 'IGNORE'").describe(
  'Scte35 Apos No Regional Blackout Behavior',
)

export type Scte35AposNoRegionalBlackoutBehavior =
  typeof Scte35AposNoRegionalBlackoutBehaviorSchema.infer

export const Scte35AposWebDeliveryAllowedBehaviorSchema = type("'FOLLOW' | 'IGNORE'").describe(
  'Scte35 Apos Web Delivery Allowed Behavior',
)

export type Scte35AposWebDeliveryAllowedBehavior =
  typeof Scte35AposWebDeliveryAllowedBehaviorSchema.infer

export const Scte35TimeSignalAposSchema = type({
  'AdAvailOffset?': type(IntegerMinNegative1000Max1000Schema).and(
    type('unknown').describe(
      'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
    ),
  ),
  'NoRegionalBlackoutFlag?': type(Scte35AposNoRegionalBlackoutBehaviorSchema).and(
    type('unknown').describe(
      'When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
    ),
  ),
  'WebDeliveryAllowedFlag?': type(Scte35AposWebDeliveryAllowedBehaviorSchema).and(
    type('unknown').describe(
      'When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
    ),
  ),
}).describe(
  'Atypical configuration that applies segment breaks only on SCTE-35 time signal placement opportunities and breaks.',
)

export type Scte35TimeSignalApos = typeof Scte35TimeSignalAposSchema.infer

export const AvailSettingsSchema = type({
  'Esam?': type(EsamSchema).and('unknown'),
  'Scte35SpliceInsert?': type(Scte35SpliceInsertSchema).and('unknown'),
  'Scte35TimeSignalApos?': type(Scte35TimeSignalAposSchema).and('unknown'),
}).describe('Avail Settings')

export type AvailSettings = typeof AvailSettingsSchema.infer

export const AvailConfigurationSchema = type({
  'AvailSettings?': type(AvailSettingsSchema).and(
    type('unknown').describe(
      'Controls how SCTE-35 messages create cues. Splice Insert mode treats all segmentation signals traditionally. With Time Signal APOS mode only Time Signal Placement Opportunity and Break messages create segment breaks. With ESAM mode, signals are forwarded to an ESAM server for possible update.',
    ),
  ),
}).describe('Avail Configuration')

export type AvailConfiguration = typeof AvailConfigurationSchema.infer

export const BlackoutSlateNetworkEndBlackoutSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Blackout Slate Network End Blackout',
)

export type BlackoutSlateNetworkEndBlackout = typeof BlackoutSlateNetworkEndBlackoutSchema.infer

export const StringMin34Max34Schema = type('string')
  .narrow((data, ctx) => [...data].length === 34 || ctx.mustBe('exactly 34 characters'))
  .describe('Placeholder documentation for __stringMin34Max34')

export type StringMin34Max34 = typeof StringMin34Max34Schema.infer

export const BlackoutSlateStateSchema =
  type("'DISABLED' | 'ENABLED'").describe('Blackout Slate State')

export type BlackoutSlateState = typeof BlackoutSlateStateSchema.infer

export const BlackoutSlateSchema = type({
  'BlackoutSlateImage?': type(InputLocationSchema).and(
    type('unknown').describe(
      'Blackout slate image to be used. Leave empty for solid black. Only bmp and png images are supported.',
    ),
  ),
  'NetworkEndBlackout?': type(BlackoutSlateNetworkEndBlackoutSchema).and(
    type('unknown').describe(
      'Setting to enabled causes the encoder to blackout the video, audio, and captions, and raise the "Network Blackout Image" slate when an SCTE104/35 Network End Segmentation Descriptor is encountered. The blackout will be lifted when the Network Start Segmentation Descriptor is encountered. The Network End and Network Start descriptors must contain a network ID that matches the value entered in "Network ID".',
    ),
  ),
  'NetworkEndBlackoutImage?': type(InputLocationSchema).and(
    type('unknown').describe(
      'Path to local file to use as Network End Blackout image. Image will be scaled to fill the entire output raster.',
    ),
  ),
  'NetworkId?': type(StringMin34Max34Schema).and(
    type('unknown').describe(
      'Provides Network ID that matches EIDR ID format (e.g., "10.XXXX/XXXX-XXXX-XXXX-XXXX-XXXX-C").',
    ),
  ),
  'State?': type(BlackoutSlateStateSchema).and(
    type('unknown').describe(
      'When set to enabled, causes video, audio and captions to be blanked when indicated by program metadata.',
    ),
  ),
}).describe('Blackout Slate')

export type BlackoutSlate = typeof BlackoutSlateSchema.infer

export const AccessibilityTypeSchema = type(
  "'DOES_NOT_IMPLEMENT_ACCESSIBILITY_FEATURES' | 'IMPLEMENTS_ACCESSIBILITY_FEATURES'",
).describe('Accessibility Type')

export type AccessibilityType = typeof AccessibilityTypeSchema.infer

export const AribDestinationSettingsSchema = type({}).describe('Arib Destination Settings')

export type AribDestinationSettings = typeof AribDestinationSettingsSchema.infer

export const BurnInAlignmentSchema = type("'CENTERED' | 'LEFT' | 'SMART'").describe(
  'Burn In Alignment',
)

export type BurnInAlignment = typeof BurnInAlignmentSchema.infer

export const BurnInBackgroundColorSchema = type("'BLACK' | 'NONE' | 'WHITE'").describe(
  'Burn In Background Color',
)

export type BurnInBackgroundColor = typeof BurnInBackgroundColorSchema.infer

export const BurnInFontColorSchema = type(
  "'BLACK' | 'BLUE' | 'GREEN' | 'RED' | 'WHITE' | 'YELLOW'",
).describe('Burn In Font Color')

export type BurnInFontColor = typeof BurnInFontColorSchema.infer

export const IntegerMin96Max600Schema = type(
  'number.integer >= 96 & number.integer <= 600',
).describe('Placeholder documentation for __integerMin96Max600')

export type IntegerMin96Max600 = typeof IntegerMin96Max600Schema.infer

export const BurnInOutlineColorSchema = type(
  "'BLACK' | 'BLUE' | 'GREEN' | 'RED' | 'WHITE' | 'YELLOW'",
).describe('Burn In Outline Color')

export type BurnInOutlineColor = typeof BurnInOutlineColorSchema.infer

export const IntegerMin0Max10Schema = type('number.integer >= 0 & number.integer <= 10').describe(
  'Placeholder documentation for __integerMin0Max10',
)

export type IntegerMin0Max10 = typeof IntegerMin0Max10Schema.infer

export const BurnInShadowColorSchema = type("'BLACK' | 'NONE' | 'WHITE'").describe(
  'Burn In Shadow Color',
)

export type BurnInShadowColor = typeof BurnInShadowColorSchema.infer

export const IntegerSchema = type('number.integer').describe(
  'Placeholder documentation for __integer',
)

export type Integer = typeof IntegerSchema.infer

export const BurnInTeletextGridControlSchema = type("'FIXED' | 'SCALED'").describe(
  'Burn In Teletext Grid Control',
)

export type BurnInTeletextGridControl = typeof BurnInTeletextGridControlSchema.infer

export const BurnInDestinationSettingsSchema = type({
  'Alignment?': type(BurnInAlignmentSchema).and(
    type('unknown').describe(
      'If no explicit xPosition or yPosition is provided, setting alignment to centered will place the captions at the bottom center of the output. Similarly, setting a left alignment will align captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify pre-recorded subtitles.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'BackgroundColor?': type(BurnInBackgroundColorSchema).and(
    type('unknown').describe(
      'Specifies the color of the rectangle behind the captions.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'BackgroundOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving this parameter out is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'Font?': type(InputLocationSchema).and(
    type('unknown').describe(
      "External font file used for caption burn-in. File extension must be 'ttf' or 'tte'.  Although the user can select output fonts for many different types of input captions,  embedded, STL and teletext sources use a strict grid system. Using external fonts with these caption sources could cause unexpected display of proportional fonts.  All burn-in and DVB-Sub font settings must match.",
    ),
  ),
  'FontColor?': type(BurnInFontColorSchema).and(
    type('unknown').describe(
      'Specifies the color of the burned-in captions.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'FontOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'FontResolution?': type(IntegerMin96Max600Schema).and(
    type('unknown').describe(
      'Font resolution in DPI (dots per inch); default is 96 dpi.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'FontSize?': type(StringSchema).and(
    type('unknown').describe(
      "When set to 'auto' fontSize will scale depending on the size of the output.  Giving a positive integer will specify the exact font size in points.  All burn-in and DVB-Sub font settings must match.",
    ),
  ),
  'OutlineColor?': type(BurnInOutlineColorSchema).and(
    type('unknown').describe(
      'Specifies font outline color. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'OutlineSize?': type(IntegerMin0Max10Schema).and(
    type('unknown').describe(
      'Specifies font outline size in pixels. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'ShadowColor?': type(BurnInShadowColorSchema).and(
    type('unknown').describe(
      'Specifies the color of the shadow cast by the captions.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'ShadowOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter out is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'ShadowXOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'ShadowYOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'TeletextGridControl?': type(BurnInTeletextGridControlSchema).and(
    type('unknown').describe(
      'Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only applicable for Teletext inputs and DVB-Sub/Burn-in outputs.',
    ),
  ),
  'XPosition?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Specifies the horizontal position of the caption relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit xPosition is provided, the horizontal caption position will be determined by the alignment parameter.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'YPosition?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Specifies the vertical position of the caption relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit yPosition is provided, the caption will be positioned towards the bottom of the output.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
}).describe('Burn In Destination Settings')

export type BurnInDestinationSettings = typeof BurnInDestinationSettingsSchema.infer

export const DvbSubDestinationAlignmentSchema = type("'CENTERED' | 'LEFT' | 'SMART'").describe(
  'Dvb Sub Destination Alignment',
)

export type DvbSubDestinationAlignment = typeof DvbSubDestinationAlignmentSchema.infer

export const DvbSubDestinationBackgroundColorSchema = type("'BLACK' | 'NONE' | 'WHITE'").describe(
  'Dvb Sub Destination Background Color',
)

export type DvbSubDestinationBackgroundColor = typeof DvbSubDestinationBackgroundColorSchema.infer

export const DvbSubDestinationFontColorSchema = type(
  "'BLACK' | 'BLUE' | 'GREEN' | 'RED' | 'WHITE' | 'YELLOW'",
).describe('Dvb Sub Destination Font Color')

export type DvbSubDestinationFontColor = typeof DvbSubDestinationFontColorSchema.infer

export const DvbSubDestinationOutlineColorSchema = type(
  "'BLACK' | 'BLUE' | 'GREEN' | 'RED' | 'WHITE' | 'YELLOW'",
).describe('Dvb Sub Destination Outline Color')

export type DvbSubDestinationOutlineColor = typeof DvbSubDestinationOutlineColorSchema.infer

export const DvbSubDestinationShadowColorSchema = type("'BLACK' | 'NONE' | 'WHITE'").describe(
  'Dvb Sub Destination Shadow Color',
)

export type DvbSubDestinationShadowColor = typeof DvbSubDestinationShadowColorSchema.infer

export const DvbSubDestinationTeletextGridControlSchema = type("'FIXED' | 'SCALED'").describe(
  'Dvb Sub Destination Teletext Grid Control',
)

export type DvbSubDestinationTeletextGridControl =
  typeof DvbSubDestinationTeletextGridControlSchema.infer

export const DvbSubDestinationSettingsSchema = type({
  'Alignment?': type(DvbSubDestinationAlignmentSchema).and(
    type('unknown').describe(
      'If no explicit xPosition or yPosition is provided, setting alignment to centered will place the captions at the bottom center of the output. Similarly, setting a left alignment will align captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify pre-recorded subtitles.  This option is not valid for source captions that are STL or 608/embedded.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'BackgroundColor?': type(DvbSubDestinationBackgroundColorSchema).and(
    type('unknown').describe(
      'Specifies the color of the rectangle behind the captions.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'BackgroundOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving this parameter blank is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'Font?': type(InputLocationSchema).and(
    type('unknown').describe(
      "External font file used for caption burn-in. File extension must be 'ttf' or 'tte'.  Although the user can select output fonts for many different types of input captions, embedded, STL and teletext sources use a strict grid system. Using external fonts with these caption sources could cause unexpected display of proportional fonts.  All burn-in and DVB-Sub font settings must match.",
    ),
  ),
  'FontColor?': type(DvbSubDestinationFontColorSchema).and(
    type('unknown').describe(
      'Specifies the color of the burned-in captions.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'FontOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'FontResolution?': type(IntegerMin96Max600Schema).and(
    type('unknown').describe(
      'Font resolution in DPI (dots per inch); default is 96 dpi.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'FontSize?': type(StringSchema).and(
    type('unknown').describe(
      'When set to auto fontSize will scale depending on the size of the output.  Giving a positive integer will specify the exact font size in points.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'OutlineColor?': type(DvbSubDestinationOutlineColorSchema).and(
    type('unknown').describe(
      'Specifies font outline color. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'OutlineSize?': type(IntegerMin0Max10Schema).and(
    type('unknown').describe(
      'Specifies font outline size in pixels. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'ShadowColor?': type(DvbSubDestinationShadowColorSchema).and(
    type('unknown').describe(
      'Specifies the color of the shadow cast by the captions.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'ShadowOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter blank is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'ShadowXOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'ShadowYOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'TeletextGridControl?': type(DvbSubDestinationTeletextGridControlSchema).and(
    type('unknown').describe(
      'Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only applicable for Teletext inputs and DVB-Sub/Burn-in outputs.',
    ),
  ),
  'XPosition?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Specifies the horizontal position of the caption relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit xPosition is provided, the horizontal caption position will be determined by the alignment parameter.  This option is not valid for source captions that are STL, 608/embedded or teletext. These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'YPosition?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Specifies the vertical position of the caption relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit yPosition is provided, the caption will be positioned towards the bottom of the output.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
    ),
  ),
}).describe('Dvb Sub Destination Settings')

export type DvbSubDestinationSettings = typeof DvbSubDestinationSettingsSchema.infer

export const StringMax1000Schema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('Placeholder documentation for __stringMax1000')

export type StringMax1000 = typeof StringMax1000Schema.infer

export const EbuTtDFillLineGapControlSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Ebu Tt DFill Line Gap Control',
)

export type EbuTtDFillLineGapControl = typeof EbuTtDFillLineGapControlSchema.infer

export const EbuTtDDestinationStyleControlSchema = type("'EXCLUDE' | 'INCLUDE'").describe(
  'Ebu Tt DDestination Style Control',
)

export type EbuTtDDestinationStyleControl = typeof EbuTtDDestinationStyleControlSchema.infer

export const EbuTtDDestinationSettingsSchema = type({
  'CopyrightHolder?': type(StringMax1000Schema).and(
    type('unknown').describe(
      'Complete this field if you want to include the name of the copyright holder in the copyright tag in the captions metadata.',
    ),
  ),
  'FillLineGap?': type(EbuTtDFillLineGapControlSchema).and(
    type('unknown').describe(
      'Specifies how to handle the gap between the lines (in multi-line captions).\n\n- enabled: Fill with the captions background color (as specified in the input captions).\n- disabled: Leave the gap unfilled.',
    ),
  ),
  'FontFamily?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the font family to include in the font data attached to the EBU-TT captions. Valid only if styleControl is set to include. If you leave this field empty, the font family is set to "monospaced". (If styleControl is set to exclude, the font family is always set to "monospaced".)\n\nYou specify only the font family. All other style information (color, bold, position and so on) is copied from the input captions. The size is always set to 100% to allow the downstream player to choose the size.\n\n- Enter a list of font families, as a comma-separated list of font names, in order of preference. The name can be a font family (such as “Arial”), or a generic font family (such as “serif”), or “default” (to let the downstream player choose the font).\n- Leave blank to set the family to “monospace”.',
    ),
  ),
  'StyleControl?': type(EbuTtDDestinationStyleControlSchema).and(
    type('unknown').describe(
      'Specifies the style information (font color, font position, and so on) to include in the font data that is attached to the EBU-TT captions.\n\n- include: Take the style information (font color, font position, and so on) from the source captions and include that information in the font data attached to the EBU-TT captions. This option is valid only if the source captions are Embedded or Teletext.\n- exclude: In the font data attached to the EBU-TT captions, set the font family to "monospaced". Do not include any other style information.',
    ),
  ),
}).describe('Ebu Tt DDestination Settings')

export type EbuTtDDestinationSettings = typeof EbuTtDDestinationSettingsSchema.infer

export const EmbeddedDestinationSettingsSchema = type({}).describe('Embedded Destination Settings')

export type EmbeddedDestinationSettings = typeof EmbeddedDestinationSettingsSchema.infer

export const EmbeddedPlusScte20DestinationSettingsSchema = type({}).describe(
  'Embedded Plus Scte20 Destination Settings',
)

export type EmbeddedPlusScte20DestinationSettings =
  typeof EmbeddedPlusScte20DestinationSettingsSchema.infer

export const RtmpCaptionInfoDestinationSettingsSchema = type({}).describe(
  'Rtmp Caption Info Destination Settings',
)

export type RtmpCaptionInfoDestinationSettings =
  typeof RtmpCaptionInfoDestinationSettingsSchema.infer

export const Scte20PlusEmbeddedDestinationSettingsSchema = type({}).describe(
  'Scte20 Plus Embedded Destination Settings',
)

export type Scte20PlusEmbeddedDestinationSettings =
  typeof Scte20PlusEmbeddedDestinationSettingsSchema.infer

export const Scte27DestinationSettingsSchema = type({}).describe('Scte27 Destination Settings')

export type Scte27DestinationSettings = typeof Scte27DestinationSettingsSchema.infer

export const SmpteTtDestinationSettingsSchema = type({}).describe('Smpte Tt Destination Settings')

export type SmpteTtDestinationSettings = typeof SmpteTtDestinationSettingsSchema.infer

export const TeletextDestinationSettingsSchema = type({}).describe('Teletext Destination Settings')

export type TeletextDestinationSettings = typeof TeletextDestinationSettingsSchema.infer

export const TtmlDestinationStyleControlSchema = type("'PASSTHROUGH' | 'USE_CONFIGURED'").describe(
  'Ttml Destination Style Control',
)

export type TtmlDestinationStyleControl = typeof TtmlDestinationStyleControlSchema.infer

export const TtmlDestinationSettingsSchema = type({
  'StyleControl?': type(TtmlDestinationStyleControlSchema).and(
    type('unknown').describe(
      'This field is not currently supported and will not affect the output styling. Leave the default value.',
    ),
  ),
}).describe('Ttml Destination Settings')

export type TtmlDestinationSettings = typeof TtmlDestinationSettingsSchema.infer

export const WebvttDestinationStyleControlSchema = type("'NO_STYLE_DATA' | 'PASSTHROUGH'").describe(
  'Webvtt Destination Style Control',
)

export type WebvttDestinationStyleControl = typeof WebvttDestinationStyleControlSchema.infer

export const WebvttDestinationSettingsSchema = type({
  'StyleControl?': type(WebvttDestinationStyleControlSchema).and(
    type('unknown').describe(
      "Controls whether the color and position of the source captions is passed through to the WebVTT output captions.  PASSTHROUGH - Valid only if the source captions are EMBEDDED or TELETEXT.  NO_STYLE_DATA - Don't pass through the style. The output captions will not contain any font styling information.",
    ),
  ),
}).describe('Webvtt Destination Settings')

export type WebvttDestinationSettings = typeof WebvttDestinationSettingsSchema.infer

export const CaptionDestinationSettingsSchema = type({
  'AribDestinationSettings?': type(AribDestinationSettingsSchema).and('unknown'),
  'BurnInDestinationSettings?': type(BurnInDestinationSettingsSchema).and('unknown'),
  'DvbSubDestinationSettings?': type(DvbSubDestinationSettingsSchema).and('unknown'),
  'EbuTtDDestinationSettings?': type(EbuTtDDestinationSettingsSchema).and('unknown'),
  'EmbeddedDestinationSettings?': type(EmbeddedDestinationSettingsSchema).and('unknown'),
  'EmbeddedPlusScte20DestinationSettings?': type(EmbeddedPlusScte20DestinationSettingsSchema).and(
    'unknown',
  ),
  'RtmpCaptionInfoDestinationSettings?': type(RtmpCaptionInfoDestinationSettingsSchema).and(
    'unknown',
  ),
  'Scte20PlusEmbeddedDestinationSettings?': type(Scte20PlusEmbeddedDestinationSettingsSchema).and(
    'unknown',
  ),
  'Scte27DestinationSettings?': type(Scte27DestinationSettingsSchema).and('unknown'),
  'SmpteTtDestinationSettings?': type(SmpteTtDestinationSettingsSchema).and('unknown'),
  'TeletextDestinationSettings?': type(TeletextDestinationSettingsSchema).and('unknown'),
  'TtmlDestinationSettings?': type(TtmlDestinationSettingsSchema).and('unknown'),
  'WebvttDestinationSettings?': type(WebvttDestinationSettingsSchema).and('unknown'),
}).describe('Caption Destination Settings')

export type CaptionDestinationSettings = typeof CaptionDestinationSettingsSchema.infer

export const CaptionDescriptionSchema = type({
  'Accessibility?': type(AccessibilityTypeSchema).and(
    type('unknown').describe(
      'Indicates whether the caption track implements accessibility features such as written descriptions of spoken dialog, music, and sounds.',
    ),
  ),
  CaptionSelectorName: type(StringSchema).and(
    type('unknown').describe(
      'Specifies which input caption selector to use as a caption source when generating output captions. This field should match a captionSelector name.',
    ),
  ),
  'DestinationSettings?': type(CaptionDestinationSettingsSchema).and(
    type('unknown').describe(
      'Additional settings for captions destination that depend on the destination type.',
    ),
  ),
  'LanguageCode?': type(StringSchema).and(
    type('unknown').describe('ISO 639-2 three-digit code: http://www.loc.gov/standards/iso639-2/'),
  ),
  'LanguageDescription?': type(StringSchema).and(
    type('unknown').describe(
      'Human readable information to indicate captions available for players (eg. English, or Spanish).',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'Name of the caption description.  Used to associate a caption description with an output.  Names must be unique within an event.',
    ),
  ),
}).describe('Caption Description')

export type CaptionDescription = typeof CaptionDescriptionSchema.infer

export const ListOfCaptionDescriptionSchema = type(CaptionDescriptionSchema)
  .array()
  .describe('Placeholder documentation for __listOfCaptionDescription')

export type ListOfCaptionDescription = typeof ListOfCaptionDescriptionSchema.infer

export const FeatureActivationsInputPrepareScheduleActionsSchema = type(
  "'DISABLED' | 'ENABLED'",
).describe('Feature Activations Input Prepare Schedule Actions')

export type FeatureActivationsInputPrepareScheduleActions =
  typeof FeatureActivationsInputPrepareScheduleActionsSchema.infer

export const FeatureActivationsSchema = type({
  'InputPrepareScheduleActions?': type(FeatureActivationsInputPrepareScheduleActionsSchema).and(
    type('unknown').describe(
      'Enables the Input Prepare feature. You can create Input Prepare actions in the schedule only if this feature is enabled.\nIf you disable the feature on an existing schedule, make sure that you first delete all input prepare actions from the schedule.',
    ),
  ),
}).describe('Feature Activations')

export type FeatureActivations = typeof FeatureActivationsSchema.infer

export const IntegerMinNegative60Max60Schema = type(
  'number.integer >= -60 & number.integer <= 60',
).describe('Placeholder documentation for __integerMinNegative60Max60')

export type IntegerMinNegative60Max60 = typeof IntegerMinNegative60Max60Schema.infer

export const GlobalConfigurationInputEndActionSchema = type(
  "'NONE' | 'SWITCH_AND_LOOP_INPUTS'",
).describe('Global Configuration Input End Action')

export type GlobalConfigurationInputEndAction = typeof GlobalConfigurationInputEndActionSchema.infer

export const IntegerMin0Max1000000Schema = type(
  'number.integer >= 0 & number.integer <= 1000000',
).describe('Placeholder documentation for __integerMin0Max1000000')

export type IntegerMin0Max1000000 = typeof IntegerMin0Max1000000Schema.infer

export const StringMin6Max6Schema = type('string')
  .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
  .describe('Placeholder documentation for __stringMin6Max6')

export type StringMin6Max6 = typeof StringMin6Max6Schema.infer

export const InputLossImageTypeSchema = type("'COLOR' | 'SLATE'").describe('Input Loss Image Type')

export type InputLossImageType = typeof InputLossImageTypeSchema.infer

export const InputLossBehaviorSchema = type({
  'BlackFrameMsec?': type(IntegerMin0Max1000000Schema).and(
    type('unknown').describe('Documentation update needed'),
  ),
  'InputLossImageColor?': type(StringMin6Max6Schema).and(
    type('unknown').describe(
      'When input loss image type is "color" this field specifies the color to use. Value: 6 hex characters representing the values of RGB.',
    ),
  ),
  'InputLossImageSlate?': type(InputLocationSchema).and(
    type('unknown').describe(
      'When input loss image type is "slate" these fields specify the parameters for accessing the slate.',
    ),
  ),
  'InputLossImageType?': type(InputLossImageTypeSchema).and(
    type('unknown').describe(
      'Indicates whether to substitute a solid color or a slate into the output after input loss exceeds blackFrameMsec.',
    ),
  ),
  'RepeatFrameMsec?': type(IntegerMin0Max1000000Schema).and(
    type('unknown').describe('Documentation update needed'),
  ),
}).describe('Input Loss Behavior')

export type InputLossBehavior = typeof InputLossBehaviorSchema.infer

export const GlobalConfigurationOutputLockingModeSchema = type(
  "'EPOCH_LOCKING' | 'PIPELINE_LOCKING'",
).describe('Global Configuration Output Locking Mode')

export type GlobalConfigurationOutputLockingMode =
  typeof GlobalConfigurationOutputLockingModeSchema.infer

export const GlobalConfigurationOutputTimingSourceSchema = type(
  "'INPUT_CLOCK' | 'SYSTEM_CLOCK'",
).describe('Global Configuration Output Timing Source')

export type GlobalConfigurationOutputTimingSource =
  typeof GlobalConfigurationOutputTimingSourceSchema.infer

export const GlobalConfigurationLowFramerateInputsSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Global Configuration Low Framerate Inputs',
)

export type GlobalConfigurationLowFramerateInputs =
  typeof GlobalConfigurationLowFramerateInputsSchema.infer

export const GlobalConfigurationSchema = type({
  'InitialAudioGain?': type(IntegerMinNegative60Max60Schema).and(
    type('unknown').describe('Value to set the initial audio gain for the Live Event.'),
  ),
  'InputEndAction?': type(GlobalConfigurationInputEndActionSchema).and(
    type('unknown').describe(
      'Indicates the action to take when the current input completes (e.g. end-of-file). When switchAndLoopInputs is configured the encoder will restart at the beginning of the first input.  When "none" is configured the encoder will transcode either black, a solid color, or a user specified slate images per the "Input Loss Behavior" configuration until the next input switch occurs (which is controlled through the Channel Schedule API).',
    ),
  ),
  'InputLossBehavior?': type(InputLossBehaviorSchema).and(
    type('unknown').describe('Settings for system actions when input is lost.'),
  ),
  'OutputLockingMode?': type(GlobalConfigurationOutputLockingModeSchema).and(
    type('unknown').describe(
      'Indicates how MediaLive pipelines are synchronized.\n\nPIPELINE_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the other.\nEPOCH_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the Unix epoch.',
    ),
  ),
  'OutputTimingSource?': type(GlobalConfigurationOutputTimingSourceSchema).and(
    type('unknown').describe(
      'Indicates whether the rate of frames emitted by the Live encoder should be paced by its system clock (which optionally may be locked to another source via NTP) or should be locked to the clock of the source that is providing the input stream.',
    ),
  ),
  'SupportLowFramerateInputs?': type(GlobalConfigurationLowFramerateInputsSchema).and(
    type('unknown').describe(
      'Adjusts video input buffer for streams with very low video framerates. This is commonly set to enabled for music channels with less than one video frame per second.',
    ),
  ),
}).describe('Global Configuration')

export type GlobalConfiguration = typeof GlobalConfigurationSchema.infer

export const MotionGraphicsInsertionSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Motion Graphics Insertion',
)

export type MotionGraphicsInsertion = typeof MotionGraphicsInsertionSchema.infer

export const HtmlMotionGraphicsSettingsSchema = type({}).describe('Html Motion Graphics Settings')

export type HtmlMotionGraphicsSettings = typeof HtmlMotionGraphicsSettingsSchema.infer

export const MotionGraphicsSettingsSchema = type({
  'HtmlMotionGraphicsSettings?': type(HtmlMotionGraphicsSettingsSchema).and('unknown'),
}).describe('Motion Graphics Settings')

export type MotionGraphicsSettings = typeof MotionGraphicsSettingsSchema.infer

export const MotionGraphicsConfigurationSchema = type({
  'MotionGraphicsInsertion?': type(MotionGraphicsInsertionSchema).and('unknown'),
  MotionGraphicsSettings: type(MotionGraphicsSettingsSchema).and(
    type('unknown').describe('Motion Graphics Settings'),
  ),
}).describe('Motion Graphics Configuration')

export type MotionGraphicsConfiguration = typeof MotionGraphicsConfigurationSchema.infer

export const NielsenPcmToId3TaggingStateSchema = type("'DISABLED' | 'ENABLED'").describe(
  'State of Nielsen PCM to ID3 tagging',
)

export type NielsenPcmToId3TaggingState = typeof NielsenPcmToId3TaggingStateSchema.infer

export const NielsenConfigurationSchema = type({
  'DistributorId?': type(StringSchema).and(
    type('unknown').describe('Enter the Distributor ID assigned to your organization by Nielsen.'),
  ),
  'NielsenPcmToId3Tagging?': type(NielsenPcmToId3TaggingStateSchema).and(
    type('unknown').describe('Enables Nielsen PCM to ID3 tagging'),
  ),
}).describe('Nielsen Configuration')

export type NielsenConfiguration = typeof NielsenConfigurationSchema.infer

export const StringMax32Schema = type('string')
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .describe('Placeholder documentation for __stringMax32')

export type StringMax32 = typeof StringMax32Schema.infer

export const S3CannedAclSchema = type(
  "'AUTHENTICATED_READ' | 'BUCKET_OWNER_FULL_CONTROL' | 'BUCKET_OWNER_READ' | 'PUBLIC_READ'",
).describe('S3 Canned Acl')

export type S3CannedAcl = typeof S3CannedAclSchema.infer

export const ArchiveS3SettingsSchema = type({
  'CannedAcl?': type(S3CannedAclSchema).and(
    type('unknown').describe(
      'Specify the canned ACL to apply to each S3 request. Defaults to none.',
    ),
  ),
}).describe('Archive S3 Settings')

export type ArchiveS3Settings = typeof ArchiveS3SettingsSchema.infer

export const ArchiveCdnSettingsSchema = type({
  'ArchiveS3Settings?': type(ArchiveS3SettingsSchema).and('unknown'),
}).describe('Archive Cdn Settings')

export type ArchiveCdnSettings = typeof ArchiveCdnSettingsSchema.infer

export const OutputLocationRefSchema = type({
  'DestinationRefId?': type(StringSchema).and('unknown'),
}).describe('Reference to an OutputDestination ID defined in the channel')

export type OutputLocationRef = typeof OutputLocationRefSchema.infer

export const ArchiveGroupSettingsSchema = type({
  'ArchiveCdnSettings?': type(ArchiveCdnSettingsSchema).and(
    type('unknown').describe('Parameters that control interactions with the CDN.'),
  ),
  Destination: type(OutputLocationRefSchema).and(
    type('unknown').describe(
      'A directory and base filename where archive files should be written.',
    ),
  ),
  'RolloverInterval?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Number of seconds to write to archive file before closing and starting a new one.',
    ),
  ),
}).describe('Archive Group Settings')

export type ArchiveGroupSettings = typeof ArchiveGroupSettingsSchema.infer

export const FrameCaptureS3SettingsSchema = type({
  'CannedAcl?': type(S3CannedAclSchema).and(
    type('unknown').describe(
      'Specify the canned ACL to apply to each S3 request. Defaults to none.',
    ),
  ),
}).describe('Frame Capture S3 Settings')

export type FrameCaptureS3Settings = typeof FrameCaptureS3SettingsSchema.infer

export const FrameCaptureCdnSettingsSchema = type({
  'FrameCaptureS3Settings?': type(FrameCaptureS3SettingsSchema).and('unknown'),
}).describe('Frame Capture Cdn Settings')

export type FrameCaptureCdnSettings = typeof FrameCaptureCdnSettingsSchema.infer

export const FrameCaptureGroupSettingsSchema = type({
  Destination: type(OutputLocationRefSchema).and(
    type('unknown').describe(
      'The destination for the frame capture files. Either the URI for an Amazon S3 bucket and object, plus a file name prefix (for example, s3ssl://sportsDelivery/highlights/20180820/curling-) or the URI for a MediaStore container, plus a file name prefix (for example, mediastoressl://sportsDelivery/20180820/curling-). The final file names consist of the prefix from the destination field (for example, "curling-") + name modifier + the counter (5 digits, starting from 00001) + extension (which is always .jpg).  For example, curling-low.00001.jpg',
    ),
  ),
  'FrameCaptureCdnSettings?': type(FrameCaptureCdnSettingsSchema).and(
    type('unknown').describe('Parameters that control interactions with the CDN.'),
  ),
}).describe('Frame Capture Group Settings')

export type FrameCaptureGroupSettings = typeof FrameCaptureGroupSettingsSchema.infer

export const HlsAdMarkersSchema = type("'ADOBE' | 'ELEMENTAL' | 'ELEMENTAL_SCTE35'").describe(
  'Hls Ad Markers',
)

export type HlsAdMarkers = typeof HlsAdMarkersSchema.infer

export const ListOfHlsAdMarkersSchema = type(HlsAdMarkersSchema)
  .array()
  .describe('Placeholder documentation for __listOfHlsAdMarkers')

export type ListOfHlsAdMarkers = typeof ListOfHlsAdMarkersSchema.infer

export const IntegerMin1Max4Schema = type('number.integer >= 1 & number.integer <= 4').describe(
  'Placeholder documentation for __integerMin1Max4',
)

export type IntegerMin1Max4 = typeof IntegerMin1Max4Schema.infer

export const StringMin3Max3Schema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe('Placeholder documentation for __stringMin3Max3')

export type StringMin3Max3 = typeof StringMin3Max3Schema.infer

export const CaptionLanguageMappingSchema = type({
  CaptionChannel: type(IntegerMin1Max4Schema).and(
    type('unknown').describe(
      'The closed caption channel being described by this CaptionLanguageMapping.  Each channel mapping must have a unique channel number (maximum of 4)',
    ),
  ),
  LanguageCode: type(StringMin3Max3Schema).and(
    type('unknown').describe(
      'Three character ISO 639-2 language code (see http://www.loc.gov/standards/iso639-2)',
    ),
  ),
  LanguageDescription: type(StringMin1Schema).and(
    type('unknown').describe('Textual description of language'),
  ),
}).describe(
  'Maps a caption channel to an ISO 693-2 language code (http://www.loc.gov/standards/iso639-2), with an optional description.',
)

export type CaptionLanguageMapping = typeof CaptionLanguageMappingSchema.infer

export const ListOfCaptionLanguageMappingSchema = type(CaptionLanguageMappingSchema)
  .array()
  .describe('Placeholder documentation for __listOfCaptionLanguageMapping')

export type ListOfCaptionLanguageMapping = typeof ListOfCaptionLanguageMappingSchema.infer

export const HlsCaptionLanguageSettingSchema = type("'INSERT' | 'NONE' | 'OMIT'").describe(
  'Hls Caption Language Setting',
)

export type HlsCaptionLanguageSetting = typeof HlsCaptionLanguageSettingSchema.infer

export const HlsClientCacheSchema = type("'DISABLED' | 'ENABLED'").describe('Hls Client Cache')

export type HlsClientCache = typeof HlsClientCacheSchema.infer

export const HlsCodecSpecificationSchema =
  type("'RFC_4281' | 'RFC_6381'").describe('Hls Codec Specification')

export type HlsCodecSpecification = typeof HlsCodecSpecificationSchema.infer

export const StringMin32Max32Schema = type('string')
  .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
  .describe('Placeholder documentation for __stringMin32Max32')

export type StringMin32Max32 = typeof StringMin32Max32Schema.infer

export const HlsDirectoryStructureSchema = type(
  "'SINGLE_DIRECTORY' | 'SUBDIRECTORY_PER_STREAM'",
).describe('Hls Directory Structure')

export type HlsDirectoryStructure = typeof HlsDirectoryStructureSchema.infer

export const HlsDiscontinuityTagsSchema = type("'INSERT' | 'NEVER_INSERT'").describe(
  'Hls Discontinuity Tags',
)

export type HlsDiscontinuityTags = typeof HlsDiscontinuityTagsSchema.infer

export const HlsEncryptionTypeSchema =
  type("'AES128' | 'SAMPLE_AES'").describe('Hls Encryption Type')

export type HlsEncryptionType = typeof HlsEncryptionTypeSchema.infer

export const IntegerMin0Max600Schema = type('number.integer >= 0 & number.integer <= 600').describe(
  'Placeholder documentation for __integerMin0Max600',
)

export type IntegerMin0Max600 = typeof IntegerMin0Max600Schema.infer

export const HlsAkamaiHttpTransferModeSchema = type("'CHUNKED' | 'NON_CHUNKED'").describe(
  'Hls Akamai Http Transfer Mode',
)

export type HlsAkamaiHttpTransferMode = typeof HlsAkamaiHttpTransferModeSchema.infer

export const HlsAkamaiSettingsSchema = type({
  'ConnectionRetryInterval?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
    ),
  ),
  'FilecacheDuration?': type(IntegerMin0Max600Schema).and(
    type('unknown').describe('Size in seconds of file cache for streaming outputs.'),
  ),
  'HttpTransferMode?': type(HlsAkamaiHttpTransferModeSchema).and(
    type('unknown').describe(
      'Specify whether or not to use chunked transfer encoding to Akamai. User should contact Akamai to enable this feature.',
    ),
  ),
  'NumRetries?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
    ),
  ),
  'RestartDelay?': type(IntegerMin0Max15Schema).and(
    type('unknown').describe(
      'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
    ),
  ),
  'Salt?': type(StringSchema).and(type('unknown').describe('Salt for authenticated Akamai.')),
  'Token?': type(StringSchema).and(
    type('unknown').describe(
      'Token parameter for authenticated akamai. If not specified, _gda_ is used.',
    ),
  ),
}).describe('Hls Akamai Settings')

export type HlsAkamaiSettings = typeof HlsAkamaiSettingsSchema.infer

export const HlsBasicPutSettingsSchema = type({
  'ConnectionRetryInterval?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
    ),
  ),
  'FilecacheDuration?': type(IntegerMin0Max600Schema).and(
    type('unknown').describe('Size in seconds of file cache for streaming outputs.'),
  ),
  'NumRetries?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
    ),
  ),
  'RestartDelay?': type(IntegerMin0Max15Schema).and(
    type('unknown').describe(
      'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
    ),
  ),
}).describe('Hls Basic Put Settings')

export type HlsBasicPutSettings = typeof HlsBasicPutSettingsSchema.infer

export const HlsMediaStoreStorageClassSchema = type("'TEMPORAL'").describe(
  'Hls Media Store Storage Class',
)

export type HlsMediaStoreStorageClass = typeof HlsMediaStoreStorageClassSchema.infer

export const HlsMediaStoreSettingsSchema = type({
  'ConnectionRetryInterval?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
    ),
  ),
  'FilecacheDuration?': type(IntegerMin0Max600Schema).and(
    type('unknown').describe('Size in seconds of file cache for streaming outputs.'),
  ),
  'MediaStoreStorageClass?': type(HlsMediaStoreStorageClassSchema).and(
    type('unknown').describe(
      'When set to temporal, output files are stored in non-persistent memory for faster reading and writing.',
    ),
  ),
  'NumRetries?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
    ),
  ),
  'RestartDelay?': type(IntegerMin0Max15Schema).and(
    type('unknown').describe(
      'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
    ),
  ),
}).describe('Hls Media Store Settings')

export type HlsMediaStoreSettings = typeof HlsMediaStoreSettingsSchema.infer

export const HlsS3SettingsSchema = type({
  'CannedAcl?': type(S3CannedAclSchema).and(
    type('unknown').describe(
      'Specify the canned ACL to apply to each S3 request. Defaults to none.',
    ),
  ),
}).describe('Hls S3 Settings')

export type HlsS3Settings = typeof HlsS3SettingsSchema.infer

export const HlsWebdavHttpTransferModeSchema = type("'CHUNKED' | 'NON_CHUNKED'").describe(
  'Hls Webdav Http Transfer Mode',
)

export type HlsWebdavHttpTransferMode = typeof HlsWebdavHttpTransferModeSchema.infer

export const HlsWebdavSettingsSchema = type({
  'ConnectionRetryInterval?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
    ),
  ),
  'FilecacheDuration?': type(IntegerMin0Max600Schema).and(
    type('unknown').describe('Size in seconds of file cache for streaming outputs.'),
  ),
  'HttpTransferMode?': type(HlsWebdavHttpTransferModeSchema).and(
    type('unknown').describe('Specify whether or not to use chunked transfer encoding to WebDAV.'),
  ),
  'NumRetries?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
    ),
  ),
  'RestartDelay?': type(IntegerMin0Max15Schema).and(
    type('unknown').describe(
      'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
    ),
  ),
}).describe('Hls Webdav Settings')

export type HlsWebdavSettings = typeof HlsWebdavSettingsSchema.infer

export const HlsCdnSettingsSchema = type({
  'HlsAkamaiSettings?': type(HlsAkamaiSettingsSchema).and('unknown'),
  'HlsBasicPutSettings?': type(HlsBasicPutSettingsSchema).and('unknown'),
  'HlsMediaStoreSettings?': type(HlsMediaStoreSettingsSchema).and('unknown'),
  'HlsS3Settings?': type(HlsS3SettingsSchema).and('unknown'),
  'HlsWebdavSettings?': type(HlsWebdavSettingsSchema).and('unknown'),
}).describe('Hls Cdn Settings')

export type HlsCdnSettings = typeof HlsCdnSettingsSchema.infer

export const HlsId3SegmentTaggingStateSchema = type("'DISABLED' | 'ENABLED'").describe(
  'State of HLS ID3 Segment Tagging',
)

export type HlsId3SegmentTaggingState = typeof HlsId3SegmentTaggingStateSchema.infer

export const IFrameOnlyPlaylistTypeSchema = type("'DISABLED' | 'STANDARD'").describe(
  'When set to "standard", an I-Frame only playlist will be written out for each video output in the output group. This I-Frame only playlist will contain byte range offsets pointing to the I-frame(s) in each segment.',
)

export type IFrameOnlyPlaylistType = typeof IFrameOnlyPlaylistTypeSchema.infer

export const HlsIncompleteSegmentBehaviorSchema = type("'AUTO' | 'SUPPRESS'").describe(
  'Hls Incomplete Segment Behavior',
)

export type HlsIncompleteSegmentBehavior = typeof HlsIncompleteSegmentBehaviorSchema.infer

export const IntegerMin3Schema = type('number.integer >= 3').describe(
  'Placeholder documentation for __integerMin3',
)

export type IntegerMin3 = typeof IntegerMin3Schema.infer

export const InputLossActionForHlsOutSchema = type("'EMIT_OUTPUT' | 'PAUSE_OUTPUT'").describe(
  'Input Loss Action For Hls Out',
)

export type InputLossActionForHlsOut = typeof InputLossActionForHlsOutSchema.infer

export const HlsIvInManifestSchema = type("'EXCLUDE' | 'INCLUDE'").describe('Hls Iv In Manifest')

export type HlsIvInManifest = typeof HlsIvInManifestSchema.infer

export const HlsIvSourceSchema = type("'EXPLICIT' | 'FOLLOWS_SEGMENT_NUMBER'").describe(
  'Hls Iv Source',
)

export type HlsIvSource = typeof HlsIvSourceSchema.infer

export const StaticKeySettingsSchema = type({
  'KeyProviderServer?': type(InputLocationSchema).and(
    type('unknown').describe('The URL of the license server used for protecting content.'),
  ),
  StaticKeyValue: type(StringMin32Max32Schema).and(
    type('unknown').describe('Static key value as a 32 character hexadecimal string.'),
  ),
}).describe('Static Key Settings')

export type StaticKeySettings = typeof StaticKeySettingsSchema.infer

export const KeyProviderSettingsSchema = type({
  'StaticKeySettings?': type(StaticKeySettingsSchema).and('unknown'),
}).describe('Key Provider Settings')

export type KeyProviderSettings = typeof KeyProviderSettingsSchema.infer

export const HlsManifestCompressionSchema = type("'GZIP' | 'NONE'").describe(
  'Hls Manifest Compression',
)

export type HlsManifestCompression = typeof HlsManifestCompressionSchema.infer

export const HlsManifestDurationFormatSchema = type("'FLOATING_POINT' | 'INTEGER'").describe(
  'Hls Manifest Duration Format',
)

export type HlsManifestDurationFormat = typeof HlsManifestDurationFormatSchema.infer

export const HlsModeSchema = type("'LIVE' | 'VOD'").describe('Hls Mode')

export type HlsMode = typeof HlsModeSchema.infer

export const HlsOutputSelectionSchema = type(
  "'MANIFESTS_AND_SEGMENTS' | 'SEGMENTS_ONLY' | 'VARIANT_MANIFESTS_AND_SEGMENTS'",
).describe('Hls Output Selection')

export type HlsOutputSelection = typeof HlsOutputSelectionSchema.infer

export const HlsProgramDateTimeSchema =
  type("'EXCLUDE' | 'INCLUDE'").describe('Hls Program Date Time')

export type HlsProgramDateTime = typeof HlsProgramDateTimeSchema.infer

export const HlsProgramDateTimeClockSchema = type(
  "'INITIALIZE_FROM_OUTPUT_TIMECODE' | 'SYSTEM_CLOCK'",
).describe('Hls Program Date Time Clock')

export type HlsProgramDateTimeClock = typeof HlsProgramDateTimeClockSchema.infer

export const IntegerMin0Max3600Schema = type(
  'number.integer >= 0 & number.integer <= 3600',
).describe('Placeholder documentation for __integerMin0Max3600')

export type IntegerMin0Max3600 = typeof IntegerMin0Max3600Schema.infer

export const HlsRedundantManifestSchema =
  type("'DISABLED' | 'ENABLED'").describe('Hls Redundant Manifest')

export type HlsRedundantManifest = typeof HlsRedundantManifestSchema.infer

export const HlsSegmentationModeSchema = type(
  "'USE_INPUT_SEGMENTATION' | 'USE_SEGMENT_DURATION'",
).describe('Hls Segmentation Mode')

export type HlsSegmentationMode = typeof HlsSegmentationModeSchema.infer

export const HlsStreamInfResolutionSchema = type("'EXCLUDE' | 'INCLUDE'").describe(
  'Hls Stream Inf Resolution',
)

export type HlsStreamInfResolution = typeof HlsStreamInfResolutionSchema.infer

export const HlsTimedMetadataId3FrameSchema = type("'NONE' | 'PRIV' | 'TDRL'").describe(
  'Hls Timed Metadata Id3 Frame',
)

export type HlsTimedMetadataId3Frame = typeof HlsTimedMetadataId3FrameSchema.infer

export const HlsTsFileModeSchema = type("'SEGMENTED_FILES' | 'SINGLE_FILE'").describe(
  'Hls Ts File Mode',
)

export type HlsTsFileMode = typeof HlsTsFileModeSchema.infer

export const HlsGroupSettingsSchema = type({
  'AdMarkers?': type(ListOfHlsAdMarkersSchema).and(
    type('unknown').describe(
      'Choose one or more ad marker types to pass SCTE35 signals through to this group of Apple HLS outputs.',
    ),
  ),
  'BaseUrlContent?': type(StringSchema).and(
    type('unknown').describe(
      'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
    ),
  ),
  'BaseUrlContent1?': type(StringSchema).and(
    type('unknown').describe(
      'Optional. One value per output group.\n\nThis field is required only if you are completing Base URL content A, and the downstream system has notified you that the media files for pipeline 1 of all outputs are in a location different from the media files for pipeline 0.',
    ),
  ),
  'BaseUrlManifest?': type(StringSchema).and(
    type('unknown').describe(
      'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
    ),
  ),
  'BaseUrlManifest1?': type(StringSchema).and(
    type('unknown').describe(
      'Optional. One value per output group.\n\nComplete this field only if you are completing Base URL manifest A, and the downstream system has notified you that the child manifest files for pipeline 1 of all outputs are in a location different from the child manifest files for pipeline 0.',
    ),
  ),
  'CaptionLanguageMappings?': type(ListOfCaptionLanguageMappingSchema).and(
    type('unknown').describe(
      'Mapping of up to 4 caption channels to caption languages.  Is only meaningful if captionLanguageSetting is set to "insert".',
    ),
  ),
  'CaptionLanguageSetting?': type(HlsCaptionLanguageSettingSchema).and(
    type('unknown').describe(
      'Applies only to 608 Embedded output captions.\ninsert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions.\nnone: Include CLOSED-CAPTIONS=NONE line in the manifest.\nomit: Omit any CLOSED-CAPTIONS line from the manifest.',
    ),
  ),
  'ClientCache?': type(HlsClientCacheSchema).and(
    type('unknown').describe(
      'When set to "disabled", sets the #EXT-X-ALLOW-CACHE:no tag in the manifest, which prevents clients from saving media segments for later replay.',
    ),
  ),
  'CodecSpecification?': type(HlsCodecSpecificationSchema).and(
    type('unknown').describe(
      'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
    ),
  ),
  'ConstantIv?': type(StringMin32Max32Schema).and(
    type('unknown').describe(
      'For use with encryptionType. This is a 128-bit, 16-byte hex value represented by a 32-character text string. If ivSource is set to "explicit" then this parameter is required and is used as the IV for encryption.',
    ),
  ),
  Destination: type(OutputLocationRefSchema).and(
    type('unknown').describe(
      'A directory or HTTP destination for the HLS segments, manifest files, and encryption keys (if enabled).',
    ),
  ),
  'DirectoryStructure?': type(HlsDirectoryStructureSchema).and(
    type('unknown').describe('Place segments in subdirectories.'),
  ),
  'DiscontinuityTags?': type(HlsDiscontinuityTagsSchema).and(
    type('unknown').describe(
      'Specifies whether to insert EXT-X-DISCONTINUITY tags in the HLS child manifests for this output group.\nTypically, choose Insert because these tags are required in the manifest (according to the HLS specification) and serve an important purpose.\nChoose Never Insert only if the downstream system is doing real-time failover (without using the MediaLive automatic failover feature) and only if that downstream system has advised you to exclude the tags.',
    ),
  ),
  'EncryptionType?': type(HlsEncryptionTypeSchema).and(
    type('unknown').describe(
      'Encrypts the segments with the given encryption scheme.  Exclude this parameter if no encryption is desired.',
    ),
  ),
  'HlsCdnSettings?': type(HlsCdnSettingsSchema).and(
    type('unknown').describe('Parameters that control interactions with the CDN.'),
  ),
  'HlsId3SegmentTagging?': type(HlsId3SegmentTaggingStateSchema).and(
    type('unknown').describe('State of HLS ID3 Segment Tagging'),
  ),
  'IFrameOnlyPlaylists?': type(IFrameOnlyPlaylistTypeSchema).and(
    type('unknown').describe(
      'DISABLED: Do not create an I-frame-only manifest, but do create the master and media manifests (according to the Output Selection field).\n\nSTANDARD: Create an I-frame-only manifest for each output that contains video, as well as the other manifests (according to the Output Selection field). The I-frame manifest contains a #EXT-X-I-FRAMES-ONLY tag to indicate it is I-frame only, and one or more #EXT-X-BYTERANGE entries identifying the I-frame position. For example, #EXT-X-BYTERANGE:160364@1461888"',
    ),
  ),
  'IncompleteSegmentBehavior?': type(HlsIncompleteSegmentBehaviorSchema).and(
    type('unknown').describe(
      'Specifies whether to include the final (incomplete) segment in the media output when the pipeline stops producing output because of a channel stop, a channel pause or a loss of input to the pipeline.\nAuto means that MediaLive decides whether to include the final segment, depending on the channel class and the types of output groups.\nSuppress means to never include the incomplete segment. We recommend you choose Auto and let MediaLive control the behavior.',
    ),
  ),
  'IndexNSegments?': type(IntegerMin3Schema).and(
    type('unknown').describe(
      'Applies only if Mode field is LIVE.\n\nSpecifies the maximum number of segments in the media manifest file. After this maximum, older segments are removed from the media manifest. This number must be smaller than the number in the Keep Segments field.',
    ),
  ),
  'InputLossAction?': type(InputLossActionForHlsOutSchema).and(
    type('unknown').describe('Parameter that control output group behavior on input loss.'),
  ),
  'IvInManifest?': type(HlsIvInManifestSchema).and(
    type('unknown').describe(
      'For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in conjunction with the key for encrypting blocks. If set to "include", IV is listed in the manifest, otherwise the IV is not in the manifest.',
    ),
  ),
  'IvSource?': type(HlsIvSourceSchema).and(
    type('unknown').describe(
      'For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in conjunction with the key for encrypting blocks. If this setting is "followsSegmentNumber", it will cause the IV to change every segment (to match the segment number). If this is set to "explicit", you must enter a constantIv value.',
    ),
  ),
  'KeepSegments?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Applies only if Mode field is LIVE.\n\nSpecifies the number of media segments to retain in the destination directory. This number should be bigger than indexNSegments (Num segments). We recommend (value = (2 x indexNsegments) + 1).\n\nIf this "keep segments" number is too low, the following might happen: the player is still reading a media manifest file that lists this segment, but that segment has been removed from the destination directory (as directed by indexNSegments). This situation would result in a 404 HTTP error on the player.',
    ),
  ),
  'KeyFormat?': type(StringSchema).and(
    type('unknown').describe(
      'The value specifies how the key is represented in the resource identified by the URI.  If parameter is absent, an implicit value of "identity" is used.  A reverse DNS string can also be given.',
    ),
  ),
  'KeyFormatVersions?': type(StringSchema).and(
    type('unknown').describe(
      'Either a single positive integer version value or a slash delimited list of version values (1/2/3).',
    ),
  ),
  'KeyProviderSettings?': type(KeyProviderSettingsSchema).and(
    type('unknown').describe('The key provider settings.'),
  ),
  'ManifestCompression?': type(HlsManifestCompressionSchema).and(
    type('unknown').describe('When set to gzip, compresses HLS playlist.'),
  ),
  'ManifestDurationFormat?': type(HlsManifestDurationFormatSchema).and(
    type('unknown').describe(
      'Indicates whether the output manifest should use floating point or integer values for segment duration.',
    ),
  ),
  'MinSegmentLength?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Minimum length of MPEG-2 Transport Stream segments in seconds. When set, minimum segment length is enforced by looking ahead and back within the specified range for a nearby avail and extending the segment size if needed.',
    ),
  ),
  'Mode?': type(HlsModeSchema).and(
    type('unknown').describe(
      'If "vod", all segments are indexed and kept permanently in the destination and manifest. If "live", only the number segments specified in keepSegments and indexNSegments are kept; newer segments replace older segments, which may prevent players from rewinding all the way to the beginning of the event.\n\nVOD mode uses HLS EXT-X-PLAYLIST-TYPE of EVENT while the channel is running, converting it to a "VOD" type manifest on completion of the stream.',
    ),
  ),
  'OutputSelection?': type(HlsOutputSelectionSchema).and(
    type('unknown').describe(
      'MANIFESTS_AND_SEGMENTS: Generates manifests (master manifest, if applicable, and media manifests) for this output group.\n\nVARIANT_MANIFESTS_AND_SEGMENTS: Generates media manifests for this output group, but not a master manifest.\n\nSEGMENTS_ONLY: Does not generate any manifests for this output group.',
    ),
  ),
  'ProgramDateTime?': type(HlsProgramDateTimeSchema).and(
    type('unknown').describe(
      'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated using the program date time clock.',
    ),
  ),
  'ProgramDateTimeClock?': type(HlsProgramDateTimeClockSchema).and(
    type('unknown').describe(
      'Specifies the algorithm used to drive the HLS EXT-X-PROGRAM-DATE-TIME clock. Options include:\n\nINITIALIZE_FROM_OUTPUT_TIMECODE: The PDT clock is initialized as a function of the first output timecode, then incremented by the EXTINF duration of each encoded segment.\n\nSYSTEM_CLOCK: The PDT clock is initialized as a function of the UTC wall clock, then incremented by the EXTINF duration of each encoded segment. If the PDT clock diverges from the wall clock by more than 500ms, it is resynchronized to the wall clock.',
    ),
  ),
  'ProgramDateTimePeriod?': type(IntegerMin0Max3600Schema).and(
    type('unknown').describe('Period of insertion of EXT-X-PROGRAM-DATE-TIME entry, in seconds.'),
  ),
  'RedundantManifest?': type(HlsRedundantManifestSchema).and(
    type('unknown').describe(
      'ENABLED: The master manifest (.m3u8 file) for each pipeline includes information about both pipelines: first its own media files, then the media files of the other pipeline. This feature allows playout device that support stale manifest detection to switch from one manifest to the other, when the current manifest seems to be stale. There are still two destinations and two master manifests, but both master manifests reference the media files from both pipelines.\n\nDISABLED: The master manifest (.m3u8 file) for each pipeline includes information about its own pipeline only.\n\nFor an HLS output group with MediaPackage as the destination, the DISABLED behavior is always followed. MediaPackage regenerates the manifests it serves to players so a redundant manifest from MediaLive is irrelevant.',
    ),
  ),
  'SegmentLength?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Length of MPEG-2 Transport Stream segments to create in seconds. Note that segments will end on the next keyframe after this duration, so actual segment length may be longer.',
    ),
  ),
  'SegmentationMode?': type(HlsSegmentationModeSchema).and(
    type('unknown').describe(
      'useInputSegmentation has been deprecated. The configured segment size is always used.',
    ),
  ),
  'SegmentsPerSubdirectory?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Number of segments to write to a subdirectory before starting a new one. directoryStructure must be subdirectoryPerStream for this setting to have an effect.',
    ),
  ),
  'StreamInfResolution?': type(HlsStreamInfResolutionSchema).and(
    type('unknown').describe(
      'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
    ),
  ),
  'TimedMetadataId3Frame?': type(HlsTimedMetadataId3FrameSchema).and(
    type('unknown').describe('Indicates ID3 frame that has the timecode.'),
  ),
  'TimedMetadataId3Period?': type(IntegerMin0Schema).and(
    type('unknown').describe('Timed Metadata interval in seconds.'),
  ),
  'TimestampDeltaMilliseconds?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Provides an extra millisecond delta offset to fine tune the timestamps.',
    ),
  ),
  'TsFileMode?': type(HlsTsFileModeSchema).and(
    type('unknown').describe(
      'SEGMENTED_FILES: Emit the program as segments - multiple .ts media files.\n\nSINGLE_FILE: Applies only if Mode field is VOD. Emit the program as a single .ts media file. The media manifest includes #EXT-X-BYTERANGE tags to index segments for playback. A typical use for this value is when sending the output to AWS Elemental MediaConvert, which can accept only a single media file. Playback while the channel is running is not guaranteed due to HTTP server caching.',
    ),
  ),
}).describe('Hls Group Settings')

export type HlsGroupSettings = typeof HlsGroupSettingsSchema.infer

export const MediaPackageGroupSettingsSchema = type({
  Destination: type(OutputLocationRefSchema).and(
    type('unknown').describe('MediaPackage channel destination.'),
  ),
}).describe('Media Package Group Settings')

export type MediaPackageGroupSettings = typeof MediaPackageGroupSettingsSchema.infer

export const SmoothGroupAudioOnlyTimecodeControlSchema = type(
  "'PASSTHROUGH' | 'USE_CONFIGURED_CLOCK'",
).describe('Smooth Group Audio Only Timecode Control')

export type SmoothGroupAudioOnlyTimecodeControl =
  typeof SmoothGroupAudioOnlyTimecodeControlSchema.infer

export const SmoothGroupCertificateModeSchema = type(
  "'SELF_SIGNED' | 'VERIFY_AUTHENTICITY'",
).describe('Smooth Group Certificate Mode')

export type SmoothGroupCertificateMode = typeof SmoothGroupCertificateModeSchema.infer

export const SmoothGroupEventIdModeSchema = type(
  "'NO_EVENT_ID' | 'USE_CONFIGURED' | 'USE_TIMESTAMP'",
).describe('Smooth Group Event Id Mode')

export type SmoothGroupEventIdMode = typeof SmoothGroupEventIdModeSchema.infer

export const SmoothGroupEventStopBehaviorSchema = type("'NONE' | 'SEND_EOS'").describe(
  'Smooth Group Event Stop Behavior',
)

export type SmoothGroupEventStopBehavior = typeof SmoothGroupEventStopBehaviorSchema.infer

export const InputLossActionForMsSmoothOutSchema = type("'EMIT_OUTPUT' | 'PAUSE_OUTPUT'").describe(
  'Input Loss Action For Ms Smooth Out',
)

export type InputLossActionForMsSmoothOut = typeof InputLossActionForMsSmoothOutSchema.infer

export const SmoothGroupSegmentationModeSchema = type(
  "'USE_INPUT_SEGMENTATION' | 'USE_SEGMENT_DURATION'",
).describe('Smooth Group Segmentation Mode')

export type SmoothGroupSegmentationMode = typeof SmoothGroupSegmentationModeSchema.infer

export const IntegerMin0Max10000Schema = type(
  'number.integer >= 0 & number.integer <= 10000',
).describe('Placeholder documentation for __integerMin0Max10000')

export type IntegerMin0Max10000 = typeof IntegerMin0Max10000Schema.infer

export const SmoothGroupSparseTrackTypeSchema = type(
  "'NONE' | 'SCTE_35' | 'SCTE_35_WITHOUT_SEGMENTATION'",
).describe('Smooth Group Sparse Track Type')

export type SmoothGroupSparseTrackType = typeof SmoothGroupSparseTrackTypeSchema.infer

export const SmoothGroupStreamManifestBehaviorSchema = type("'DO_NOT_SEND' | 'SEND'").describe(
  'Smooth Group Stream Manifest Behavior',
)

export type SmoothGroupStreamManifestBehavior = typeof SmoothGroupStreamManifestBehaviorSchema.infer

export const SmoothGroupTimestampOffsetModeSchema = type(
  "'USE_CONFIGURED_OFFSET' | 'USE_EVENT_START_DATE'",
).describe('Smooth Group Timestamp Offset Mode')

export type SmoothGroupTimestampOffsetMode = typeof SmoothGroupTimestampOffsetModeSchema.infer

export const MsSmoothGroupSettingsSchema = type({
  'AcquisitionPointId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID to include in each message in the sparse track. Ignored if sparseTrackType is NONE.',
    ),
  ),
  'AudioOnlyTimecodeControl?': type(SmoothGroupAudioOnlyTimecodeControlSchema).and(
    type('unknown').describe(
      'If set to passthrough for an audio-only MS Smooth output, the fragment absolute time will be set to the current timecode. This option does not write timecodes to the audio elementary stream.',
    ),
  ),
  'CertificateMode?': type(SmoothGroupCertificateModeSchema).and(
    type('unknown').describe(
      'If set to verifyAuthenticity, verify the https certificate chain to a trusted Certificate Authority (CA).  This will cause https outputs to self-signed certificates to fail.',
    ),
  ),
  'ConnectionRetryInterval?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of seconds to wait before retrying connection to the IIS server if the connection is lost. Content will be cached during this time and the cache will be be delivered to the IIS server once the connection is re-established.',
    ),
  ),
  Destination: type(OutputLocationRefSchema).and(
    type('unknown').describe(
      'Smooth Streaming publish point on an IIS server. Elemental Live acts as a "Push" encoder to IIS.',
    ),
  ),
  'EventId?': type(StringSchema).and(
    type('unknown').describe(
      'MS Smooth event ID to be sent to the IIS server.\n\nShould only be specified if eventIdMode is set to useConfigured.',
    ),
  ),
  'EventIdMode?': type(SmoothGroupEventIdModeSchema).and(
    type('unknown').describe(
      'Specifies whether or not to send an event ID to the IIS server. If no event ID is sent and the same Live Event is used without changing the publishing point, clients might see cached video from the previous run.\n\nOptions:\n- "useConfigured" - use the value provided in eventId\n- "useTimestamp" - generate and send an event ID based on the current timestamp\n- "noEventId" - do not send an event ID to the IIS server.',
    ),
  ),
  'EventStopBehavior?': type(SmoothGroupEventStopBehaviorSchema).and(
    type('unknown').describe(
      'When set to sendEos, send EOS signal to IIS server when stopping the event',
    ),
  ),
  'FilecacheDuration?': type(IntegerMin0Schema).and(
    type('unknown').describe('Size in seconds of file cache for streaming outputs.'),
  ),
  'FragmentLength?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Length of mp4 fragments to generate (in seconds). Fragment length must be compatible with GOP size and framerate.',
    ),
  ),
  'InputLossAction?': type(InputLossActionForMsSmoothOutSchema).and(
    type('unknown').describe('Parameter that control output group behavior on input loss.'),
  ),
  'NumRetries?': type(IntegerMin0Schema).and(type('unknown').describe('Number of retry attempts.')),
  'RestartDelay?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Number of seconds before initiating a restart due to output failure, due to exhausting the numRetries on one segment, or exceeding filecacheDuration.',
    ),
  ),
  'SegmentationMode?': type(SmoothGroupSegmentationModeSchema).and(
    type('unknown').describe(
      'useInputSegmentation has been deprecated. The configured segment size is always used.',
    ),
  ),
  'SendDelayMs?': type(IntegerMin0Max10000Schema).and(
    type('unknown').describe(
      'Number of milliseconds to delay the output from the second pipeline.',
    ),
  ),
  'SparseTrackType?': type(SmoothGroupSparseTrackTypeSchema).and(
    type('unknown').describe(
      "Identifies the type of data to place in the sparse track:\n- SCTE35: Insert SCTE-35 messages from the source content. With each message, insert an IDR frame to start a new segment.\n- SCTE35_WITHOUT_SEGMENTATION: Insert SCTE-35 messages from the source content. With each message, insert an IDR frame but don't start a new segment.\n- NONE: Don't generate a sparse track for any outputs in this output group.",
    ),
  ),
  'StreamManifestBehavior?': type(SmoothGroupStreamManifestBehaviorSchema).and(
    type('unknown').describe(
      "When set to send, send stream manifest so publishing point doesn't start until all streams start.",
    ),
  ),
  'TimestampOffset?': type(StringSchema).and(
    type('unknown').describe(
      'Timestamp offset for the event.  Only used if timestampOffsetMode is set to useConfiguredOffset.',
    ),
  ),
  'TimestampOffsetMode?': type(SmoothGroupTimestampOffsetModeSchema).and(
    type('unknown').describe(
      'Type of timestamp date offset to use.\n- useEventStartDate: Use the date the event was started as the offset\n- useConfiguredOffset: Use an explicitly configured date as the offset',
    ),
  ),
}).describe('Ms Smooth Group Settings')

export type MsSmoothGroupSettings = typeof MsSmoothGroupSettingsSchema.infer

export const MultiplexGroupSettingsSchema = type({}).describe('Multiplex Group Settings')

export type MultiplexGroupSettings = typeof MultiplexGroupSettingsSchema.infer

export const RtmpAdMarkersSchema = type("'ON_CUE_POINT_SCTE35'").describe('Rtmp Ad Markers')

export type RtmpAdMarkers = typeof RtmpAdMarkersSchema.infer

export const ListOfRtmpAdMarkersSchema = type(RtmpAdMarkersSchema)
  .array()
  .describe('Placeholder documentation for __listOfRtmpAdMarkers')

export type ListOfRtmpAdMarkers = typeof ListOfRtmpAdMarkersSchema.infer

export const AuthenticationSchemeSchema =
  type("'AKAMAI' | 'COMMON'").describe('Authentication Scheme')

export type AuthenticationScheme = typeof AuthenticationSchemeSchema.infer

export const RtmpCacheFullBehaviorSchema = type(
  "'DISCONNECT_IMMEDIATELY' | 'WAIT_FOR_SERVER'",
).describe('Rtmp Cache Full Behavior')

export type RtmpCacheFullBehavior = typeof RtmpCacheFullBehaviorSchema.infer

export const IntegerMin30Schema = type('number.integer >= 30').describe(
  'Placeholder documentation for __integerMin30',
)

export type IntegerMin30 = typeof IntegerMin30Schema.infer

export const RtmpCaptionDataSchema = type(
  "'ALL' | 'FIELD1_608' | 'FIELD1_AND_FIELD2_608'",
).describe('Rtmp Caption Data')

export type RtmpCaptionData = typeof RtmpCaptionDataSchema.infer

export const InputLossActionForRtmpOutSchema = type("'EMIT_OUTPUT' | 'PAUSE_OUTPUT'").describe(
  'Input Loss Action For Rtmp Out',
)

export type InputLossActionForRtmpOut = typeof InputLossActionForRtmpOutSchema.infer

export const RtmpGroupSettingsSchema = type({
  'AdMarkers?': type(ListOfRtmpAdMarkersSchema).and(
    type('unknown').describe(
      'Choose the ad marker type for this output group. MediaLive will create a message based on the content of each SCTE-35 message, format it for that marker type, and insert it in the datastream.',
    ),
  ),
  'AuthenticationScheme?': type(AuthenticationSchemeSchema).and(
    type('unknown').describe('Authentication scheme to use when connecting with CDN'),
  ),
  'CacheFullBehavior?': type(RtmpCacheFullBehaviorSchema).and(
    type('unknown').describe(
      "Controls behavior when content cache fills up. If remote origin server stalls the RTMP connection and does not accept content fast enough the 'Media Cache' will fill up. When the cache reaches the duration specified by cacheLength the cache will stop accepting new content. If set to disconnectImmediately, the RTMP output will force a disconnect. Clear the media cache, and reconnect after restartDelay seconds. If set to waitForServer, the RTMP output will wait up to 5 minutes to allow the origin server to begin accepting data again.",
    ),
  ),
  'CacheLength?': type(IntegerMin30Schema).and(
    type('unknown').describe('Cache length, in seconds, is used to calculate buffer size.'),
  ),
  'CaptionData?': type(RtmpCaptionDataSchema).and(
    type('unknown').describe(
      "Controls the types of data that passes to onCaptionInfo outputs.  If set to 'all' then 608 and 708 carried DTVCC data will be passed.  If set to 'field1AndField2608' then DTVCC data will be stripped out, but 608 data from both fields will be passed. If set to 'field1608' then only the data carried in 608 from field 1 video will be passed.",
    ),
  ),
  'InputLossAction?': type(InputLossActionForRtmpOutSchema).and(
    type('unknown').describe(
      'Controls the behavior of this RTMP group if input becomes unavailable.\n\n- emitOutput: Emit a slate until input returns.\n- pauseOutput: Stop transmitting data until input returns. This does not close the underlying RTMP connection.',
    ),
  ),
  'RestartDelay?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
    ),
  ),
}).describe('Rtmp Group Settings')

export type RtmpGroupSettings = typeof RtmpGroupSettingsSchema.infer

export const InputLossActionForUdpOutSchema = type(
  "'DROP_PROGRAM' | 'DROP_TS' | 'EMIT_PROGRAM'",
).describe('Input Loss Action For Udp Out')

export type InputLossActionForUdpOut = typeof InputLossActionForUdpOutSchema.infer

export const UdpTimedMetadataId3FrameSchema = type("'NONE' | 'PRIV' | 'TDRL'").describe(
  'Udp Timed Metadata Id3 Frame',
)

export type UdpTimedMetadataId3Frame = typeof UdpTimedMetadataId3FrameSchema.infer

export const UdpGroupSettingsSchema = type({
  'InputLossAction?': type(InputLossActionForUdpOutSchema).and(
    type('unknown').describe(
      'Specifies behavior of last resort when input video is lost, and no more backup inputs are available. When dropTs is selected the entire transport stream will stop being emitted.  When dropProgram is selected the program can be dropped from the transport stream (and replaced with null packets to meet the TS bitrate requirement).  Or, when emitProgram is chosen the transport stream will continue to be produced normally with repeat frames, black frames, or slate frames substituted for the absent input video.',
    ),
  ),
  'TimedMetadataId3Frame?': type(UdpTimedMetadataId3FrameSchema).and(
    type('unknown').describe('Indicates ID3 frame that has the timecode.'),
  ),
  'TimedMetadataId3Period?': type(IntegerMin0Schema).and(
    type('unknown').describe('Timed Metadata interval in seconds.'),
  ),
}).describe('Udp Group Settings')

export type UdpGroupSettings = typeof UdpGroupSettingsSchema.infer

export const OutputGroupSettingsSchema = type({
  'ArchiveGroupSettings?': type(ArchiveGroupSettingsSchema).and('unknown'),
  'FrameCaptureGroupSettings?': type(FrameCaptureGroupSettingsSchema).and('unknown'),
  'HlsGroupSettings?': type(HlsGroupSettingsSchema).and('unknown'),
  'MediaPackageGroupSettings?': type(MediaPackageGroupSettingsSchema).and('unknown'),
  'MsSmoothGroupSettings?': type(MsSmoothGroupSettingsSchema).and('unknown'),
  'MultiplexGroupSettings?': type(MultiplexGroupSettingsSchema).and('unknown'),
  'RtmpGroupSettings?': type(RtmpGroupSettingsSchema).and('unknown'),
  'UdpGroupSettings?': type(UdpGroupSettingsSchema).and('unknown'),
}).describe('Output Group Settings')

export type OutputGroupSettings = typeof OutputGroupSettingsSchema.infer

export const StringMin1Max255Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('Placeholder documentation for __stringMin1Max255')

export type StringMin1Max255 = typeof StringMin1Max255Schema.infer

export const M2tsAbsentInputAudioBehaviorSchema = type("'DROP' | 'ENCODE_SILENCE'").describe(
  'M2ts Absent Input Audio Behavior',
)

export type M2tsAbsentInputAudioBehavior = typeof M2tsAbsentInputAudioBehaviorSchema.infer

export const M2tsAribSchema = type("'DISABLED' | 'ENABLED'").describe('M2ts Arib')

export type M2tsArib = typeof M2tsAribSchema.infer

export const M2tsAribCaptionsPidControlSchema = type("'AUTO' | 'USE_CONFIGURED'").describe(
  'M2ts Arib Captions Pid Control',
)

export type M2tsAribCaptionsPidControl = typeof M2tsAribCaptionsPidControlSchema.infer

export const M2tsAudioBufferModelSchema = type("'ATSC' | 'DVB'").describe('M2ts Audio Buffer Model')

export type M2tsAudioBufferModel = typeof M2tsAudioBufferModelSchema.infer

export const M2tsAudioStreamTypeSchema = type("'ATSC' | 'DVB'").describe('M2ts Audio Stream Type')

export type M2tsAudioStreamType = typeof M2tsAudioStreamTypeSchema.infer

export const M2tsBufferModelSchema = type("'MULTIPLEX' | 'NONE'").describe('M2ts Buffer Model')

export type M2tsBufferModel = typeof M2tsBufferModelSchema.infer

export const M2tsCcDescriptorSchema = type("'DISABLED' | 'ENABLED'").describe('M2ts Cc Descriptor')

export type M2tsCcDescriptor = typeof M2tsCcDescriptorSchema.infer

export const IntegerMin0Max65536Schema = type(
  'number.integer >= 0 & number.integer <= 65536',
).describe('Placeholder documentation for __integerMin0Max65536')

export type IntegerMin0Max65536 = typeof IntegerMin0Max65536Schema.infer

export const StringMin1Max256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('Placeholder documentation for __stringMin1Max256')

export type StringMin1Max256 = typeof StringMin1Max256Schema.infer

export const IntegerMin25Max10000Schema = type(
  'number.integer >= 25 & number.integer <= 10000',
).describe('Placeholder documentation for __integerMin25Max10000')

export type IntegerMin25Max10000 = typeof IntegerMin25Max10000Schema.infer

export const DvbNitSettingsSchema = type({
  NetworkId: type(IntegerMin0Max65536Schema).and(
    type('unknown').describe('The numeric value placed in the Network Information Table (NIT).'),
  ),
  NetworkName: type(StringMin1Max256Schema).and(
    type('unknown').describe(
      'The network name text placed in the networkNameDescriptor inside the Network Information Table. Maximum length is 256 characters.',
    ),
  ),
  'RepInterval?': type(IntegerMin25Max10000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
}).describe('DVB Network Information Table (NIT)')

export type DvbNitSettings = typeof DvbNitSettingsSchema.infer

export const DvbSdtOutputSdtSchema = type(
  "'SDT_FOLLOW' | 'SDT_FOLLOW_IF_PRESENT' | 'SDT_MANUAL' | 'SDT_NONE'",
).describe('Dvb Sdt Output Sdt')

export type DvbSdtOutputSdt = typeof DvbSdtOutputSdtSchema.infer

export const IntegerMin25Max2000Schema = type(
  'number.integer >= 25 & number.integer <= 2000',
).describe('Placeholder documentation for __integerMin25Max2000')

export type IntegerMin25Max2000 = typeof IntegerMin25Max2000Schema.infer

export const DvbSdtSettingsSchema = type({
  'OutputSdt?': type(DvbSdtOutputSdtSchema).and(
    type('unknown').describe(
      'Selects method of inserting SDT information into output stream. The sdtFollow setting copies SDT information from input stream to output stream. The sdtFollowIfPresent setting copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. The sdtManual setting means user will enter the SDT information. The sdtNone setting means output stream will not contain SDT information.',
    ),
  ),
  'RepInterval?': type(IntegerMin25Max2000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
  'ServiceName?': type(StringMin1Max256Schema).and(
    type('unknown').describe(
      'The service name placed in the serviceDescriptor in the Service Description Table. Maximum length is 256 characters.',
    ),
  ),
  'ServiceProviderName?': type(StringMin1Max256Schema).and(
    type('unknown').describe(
      'The service provider name placed in the serviceDescriptor in the Service Description Table. Maximum length is 256 characters.',
    ),
  ),
}).describe('DVB Service Description Table (SDT)')

export type DvbSdtSettings = typeof DvbSdtSettingsSchema.infer

export const IntegerMin1000Max30000Schema = type(
  'number.integer >= 1000 & number.integer <= 30000',
).describe('Placeholder documentation for __integerMin1000Max30000')

export type IntegerMin1000Max30000 = typeof IntegerMin1000Max30000Schema.infer

export const DvbTdtSettingsSchema = type({
  'RepInterval?': type(IntegerMin1000Max30000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
}).describe('DVB Time and Date Table (SDT)')

export type DvbTdtSettings = typeof DvbTdtSettingsSchema.infer

export const M2tsEbifControlSchema = type("'NONE' | 'PASSTHROUGH'").describe('M2ts Ebif Control')

export type M2tsEbifControl = typeof M2tsEbifControlSchema.infer

export const M2tsAudioIntervalSchema = type(
  "'VIDEO_AND_FIXED_INTERVALS' | 'VIDEO_INTERVAL'",
).describe('M2ts Audio Interval')

export type M2tsAudioInterval = typeof M2tsAudioIntervalSchema.infer

export const M2tsEbpPlacementSchema = type("'VIDEO_AND_AUDIO_PIDS' | 'VIDEO_PID'").describe(
  'M2ts Ebp Placement',
)

export type M2tsEbpPlacement = typeof M2tsEbpPlacementSchema.infer

export const M2tsEsRateInPesSchema = type("'EXCLUDE' | 'INCLUDE'").describe('M2ts Es Rate In Pes')

export type M2tsEsRateInPes = typeof M2tsEsRateInPesSchema.infer

export const DoubleMin0Schema = type('number').describe(
  'Placeholder documentation for __doubleMin0',
)

export type DoubleMin0 = typeof DoubleMin0Schema.infer

export const M2tsKlvSchema = type("'NONE' | 'PASSTHROUGH'").describe('M2ts Klv')

export type M2tsKlv = typeof M2tsKlvSchema.infer

export const M2tsNielsenId3BehaviorSchema = type("'NO_PASSTHROUGH' | 'PASSTHROUGH'").describe(
  'M2ts Nielsen Id3 Behavior',
)

export type M2tsNielsenId3Behavior = typeof M2tsNielsenId3BehaviorSchema.infer

export const IntegerMin0Max1000Schema = type(
  'number.integer >= 0 & number.integer <= 1000',
).describe('Placeholder documentation for __integerMin0Max1000')

export type IntegerMin0Max1000 = typeof IntegerMin0Max1000Schema.infer

export const M2tsPcrControlSchema = type(
  "'CONFIGURED_PCR_PERIOD' | 'PCR_EVERY_PES_PACKET'",
).describe('M2ts Pcr Control')

export type M2tsPcrControl = typeof M2tsPcrControlSchema.infer

export const IntegerMin0Max500Schema = type('number.integer >= 0 & number.integer <= 500').describe(
  'Placeholder documentation for __integerMin0Max500',
)

export type IntegerMin0Max500 = typeof IntegerMin0Max500Schema.infer

export const IntegerMin0Max65535Schema = type(
  'number.integer >= 0 & number.integer <= 65535',
).describe('Placeholder documentation for __integerMin0Max65535')

export type IntegerMin0Max65535 = typeof IntegerMin0Max65535Schema.infer

export const M2tsRateModeSchema = type("'CBR' | 'VBR'").describe('M2ts Rate Mode')

export type M2tsRateMode = typeof M2tsRateModeSchema.infer

export const M2tsScte35ControlSchema =
  type("'NONE' | 'PASSTHROUGH'").describe('M2ts Scte35 Control')

export type M2tsScte35Control = typeof M2tsScte35ControlSchema.infer

export const M2tsSegmentationMarkersSchema = type(
  "'EBP' | 'EBP_LEGACY' | 'NONE' | 'PSI_SEGSTART' | 'RAI_ADAPT' | 'RAI_SEGSTART'",
).describe('M2ts Segmentation Markers')

export type M2tsSegmentationMarkers = typeof M2tsSegmentationMarkersSchema.infer

export const M2tsSegmentationStyleSchema = type("'MAINTAIN_CADENCE' | 'RESET_CADENCE'").describe(
  'M2ts Segmentation Style',
)

export type M2tsSegmentationStyle = typeof M2tsSegmentationStyleSchema.infer

export const DoubleMin1Schema = type('number').describe(
  'Placeholder documentation for __doubleMin1',
)

export type DoubleMin1 = typeof DoubleMin1Schema.infer

export const M2tsTimedMetadataBehaviorSchema = type("'NO_PASSTHROUGH' | 'PASSTHROUGH'").describe(
  'M2ts Timed Metadata Behavior',
)

export type M2tsTimedMetadataBehavior = typeof M2tsTimedMetadataBehaviorSchema.infer

export const DoubleMin0Max5000Schema = type('number').describe(
  'Placeholder documentation for __doubleMin0Max5000',
)

export type DoubleMin0Max5000 = typeof DoubleMin0Max5000Schema.infer

export const M2tsSettingsSchema = type({
  'AbsentInputAudioBehavior?': type(M2tsAbsentInputAudioBehaviorSchema).and(
    type('unknown').describe(
      'When set to drop, output audio streams will be removed from the program if the selected input audio stream is removed from the input. This allows the output audio configuration to dynamically change based on input configuration. If this is set to encodeSilence, all output audio streams will output encoded silence when not connected to an active input stream.',
    ),
  ),
  'Arib?': type(M2tsAribSchema).and(
    type('unknown').describe(
      'When set to enabled, uses ARIB-compliant field muxing and removes video descriptor.',
    ),
  ),
  'AribCaptionsPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for ARIB Captions in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'AribCaptionsPidControl?': type(M2tsAribCaptionsPidControlSchema).and(
    type('unknown').describe(
      'If set to auto, pid number used for ARIB Captions will be auto-selected from unused pids.  If set to useConfigured, ARIB Captions will be on the configured pid number.',
    ),
  ),
  'AudioBufferModel?': type(M2tsAudioBufferModelSchema).and(
    type('unknown').describe(
      'When set to dvb, uses DVB buffer model for Dolby Digital audio.  When set to atsc, the ATSC model is used.',
    ),
  ),
  'AudioFramesPerPes?': type(IntegerMin0Schema).and(
    type('unknown').describe('The number of audio frames to insert for each PES packet.'),
  ),
  'AudioPids?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'AudioStreamType?': type(M2tsAudioStreamTypeSchema).and(
    type('unknown').describe(
      'When set to atsc, uses stream type = 0x81 for AC3 and stream type = 0x87 for EAC3. When set to dvb, uses stream type = 0x06.',
    ),
  ),
  'Bitrate?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'The output bitrate of the transport stream in bits per second. Setting to 0 lets the muxer automatically determine the appropriate bitrate.',
    ),
  ),
  'BufferModel?': type(M2tsBufferModelSchema).and(
    type('unknown').describe(
      'Controls the timing accuracy for output network traffic. Leave as MULTIPLEX to ensure accurate network packet timing. Or set to NONE, which might result in lower latency but will result in more variability in output network packet timing. This variability might cause interruptions, jitter, or bursty behavior in your playback or receiving devices.',
    ),
  ),
  'CcDescriptor?': type(M2tsCcDescriptorSchema).and(
    type('unknown').describe('When set to enabled, generates captionServiceDescriptor in PMT.'),
  ),
  'DvbNitSettings?': type(DvbNitSettingsSchema).and(
    type('unknown').describe(
      'Inserts DVB Network Information Table (NIT) at the specified table repetition interval.',
    ),
  ),
  'DvbSdtSettings?': type(DvbSdtSettingsSchema).and(
    type('unknown').describe(
      'Inserts DVB Service Description Table (SDT) at the specified table repetition interval.',
    ),
  ),
  'DvbSubPids?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for input source DVB Subtitle data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'DvbTdtSettings?': type(DvbTdtSettingsSchema).and(
    type('unknown').describe(
      'Inserts DVB Time and Date Table (TDT) at the specified table repetition interval.',
    ),
  ),
  'DvbTeletextPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for input source DVB Teletext data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'Ebif?': type(M2tsEbifControlSchema).and(
    type('unknown').describe(
      'If set to passthrough, passes any EBIF data from the input source to this output.',
    ),
  ),
  'EbpAudioInterval?': type(M2tsAudioIntervalSchema).and(
    type('unknown').describe(
      'When videoAndFixedIntervals is selected, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. Only available when EBP Cablelabs segmentation markers are selected.  Partitions 1 and 2 will always follow the video interval.',
    ),
  ),
  'EbpLookaheadMs?': type(IntegerMin0Max10000Schema).and(
    type('unknown').describe(
      'When set, enforces that Encoder Boundary Points do not come within the specified time interval of each other by looking ahead at input video. If another EBP is going to come in within the specified time interval, the current EBP is not emitted, and the segment is "stretched" to the next marker.  The lookahead value does not add latency to the system. The Live Event must be configured elsewhere to create sufficient latency to make the lookahead accurate.',
    ),
  ),
  'EbpPlacement?': type(M2tsEbpPlacementSchema).and(
    type('unknown').describe(
      'Controls placement of EBP on Audio PIDs. If set to videoAndAudioPids, EBP markers will be placed on the video PID and all audio PIDs.  If set to videoPid, EBP markers will be placed on only the video PID.',
    ),
  ),
  'EcmPid?': type(StringSchema).and(
    type('unknown').describe('This field is unused and deprecated.'),
  ),
  'EsRateInPes?': type(M2tsEsRateInPesSchema).and(
    type('unknown').describe('Include or exclude the ES Rate field in the PES header.'),
  ),
  'EtvPlatformPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for input source ETV Platform data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'EtvSignalPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for input source ETV Signal data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'FragmentTime?': type(DoubleMin0Schema).and(
    type('unknown').describe('The length in seconds of each fragment. Only used with EBP markers.'),
  ),
  'Klv?': type(M2tsKlvSchema).and(
    type('unknown').describe(
      'If set to passthrough, passes any KLV data from the input source to this output.',
    ),
  ),
  'KlvDataPids?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for input source KLV data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'NielsenId3Behavior?': type(M2tsNielsenId3BehaviorSchema).and(
    type('unknown').describe(
      'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
    ),
  ),
  'NullPacketBitrate?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'Value in bits per second of extra null packets to insert into the transport stream. This can be used if a downstream encryption system requires periodic null packets.',
    ),
  ),
  'PatInterval?': type(IntegerMin0Max1000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.  Valid values are 0, 10..1000.',
    ),
  ),
  'PcrControl?': type(M2tsPcrControlSchema).and(
    type('unknown').describe(
      'When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
    ),
  ),
  'PcrPeriod?': type(IntegerMin0Max500Schema).and(
    type('unknown').describe(
      'Maximum time in milliseconds between Program Clock Reference (PCRs) inserted into the transport stream.',
    ),
  ),
  'PcrPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'PmtInterval?': type(IntegerMin0Max1000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream. Valid values are 0, 10..1000.',
    ),
  ),
  'PmtPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered as a decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'ProgramNum?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe('The value of the program number field in the Program Map Table.'),
  ),
  'RateMode?': type(M2tsRateModeSchema).and(
    type('unknown').describe(
      'When vbr, does not insert null packets into transport stream to fill specified bitrate. The bitrate setting acts as the maximum bitrate when vbr is set.',
    ),
  ),
  'Scte27Pids?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for input source SCTE-27 data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'Scte35Control?': type(M2tsScte35ControlSchema).and(
    type('unknown').describe(
      'Optionally pass SCTE-35 signals from the input source to this output.',
    ),
  ),
  'Scte35Pid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'SegmentationMarkers?': type(M2tsSegmentationMarkersSchema).and(
    type('unknown').describe(
      'Inserts segmentation markers at each segmentationTime period. raiSegstart sets the Random Access Indicator bit in the adaptation field. raiAdapt sets the RAI bit and adds the current timecode in the private data bytes. psiSegstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebpLegacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
    ),
  ),
  'SegmentationStyle?': type(M2tsSegmentationStyleSchema).and(
    type('unknown').describe(
      'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted.\n\nWhen a segmentation style of "resetCadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of $segmentationTime seconds.\n\nWhen a segmentation style of "maintainCadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentationTime seconds. Note that EBP lookahead is a slight exception to this rule.',
    ),
  ),
  'SegmentationTime?': type(DoubleMin1Schema).and(
    type('unknown').describe(
      'The length in seconds of each segment. Required unless markers is set to _none_.',
    ),
  ),
  'TimedMetadataBehavior?': type(M2tsTimedMetadataBehaviorSchema).and(
    type('unknown').describe(
      'When set to passthrough, timed metadata will be passed through from input to output.',
    ),
  ),
  'TimedMetadataPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      'The value of the transport stream ID field in the Program Map Table.',
    ),
  ),
  'VideoPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'Scte35PrerollPullupMilliseconds?': type(DoubleMin0Max5000Schema).and(
    type('unknown').describe(
      "Defines the amount SCTE-35 preroll will be increased (in milliseconds) on the output. Preroll is the amount of time between the presence of a SCTE-35 indication in a transport stream and the PTS of the video frame it references. Zero means don't add pullup (it doesn't mean set the preroll to zero). Negative pullup is not supported, which means that you can't make the preroll shorter. Be aware that latency in the output will increase by the pullup amount.",
    ),
  ),
}).describe('M2ts Settings')

export type M2tsSettings = typeof M2tsSettingsSchema.infer

export const RawSettingsSchema = type({}).describe('Raw Settings')

export type RawSettings = typeof RawSettingsSchema.infer

export const ArchiveContainerSettingsSchema = type({
  'M2tsSettings?': type(M2tsSettingsSchema).and('unknown'),
  'RawSettings?': type(RawSettingsSchema).and('unknown'),
}).describe('Archive Container Settings')

export type ArchiveContainerSettings = typeof ArchiveContainerSettingsSchema.infer

export const ArchiveOutputSettingsSchema = type({
  ContainerSettings: type(ArchiveContainerSettingsSchema).and(
    type('unknown').describe('Settings specific to the container type of the file.'),
  ),
  'Extension?': type(StringSchema).and(
    type('unknown').describe(
      'Output file extension. If excluded, this will be auto-selected from the container type.',
    ),
  ),
  'NameModifier?': type(StringSchema).and(
    type('unknown').describe(
      'String concatenated to the end of the destination filename.  Required for multiple outputs of the same type.',
    ),
  ),
}).describe('Archive Output Settings')

export type ArchiveOutputSettings = typeof ArchiveOutputSettingsSchema.infer

export const FrameCaptureOutputSettingsSchema = type({
  'NameModifier?': type(StringSchema).and(
    type('unknown').describe(
      'Required if the output group contains more than one output. This modifier forms part of the output file name.',
    ),
  ),
}).describe('Frame Capture Output Settings')

export type FrameCaptureOutputSettings = typeof FrameCaptureOutputSettingsSchema.infer

export const HlsH265PackagingTypeSchema =
  type("'HEV1' | 'HVC1'").describe('Hls H265 Packaging Type')

export type HlsH265PackagingType = typeof HlsH265PackagingTypeSchema.infer

export const AudioOnlyHlsTrackTypeSchema = type(
  "'ALTERNATE_AUDIO_AUTO_SELECT' | 'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT' | 'ALTERNATE_AUDIO_NOT_AUTO_SELECT' | 'AUDIO_ONLY_VARIANT_STREAM'",
).describe('Audio Only Hls Track Type')

export type AudioOnlyHlsTrackType = typeof AudioOnlyHlsTrackTypeSchema.infer

export const AudioOnlyHlsSegmentTypeSchema = type("'AAC' | 'FMP4'").describe(
  'Audio Only Hls Segment Type',
)

export type AudioOnlyHlsSegmentType = typeof AudioOnlyHlsSegmentTypeSchema.infer

export const AudioOnlyHlsSettingsSchema = type({
  'AudioGroupId?': type(StringSchema).and(
    type('unknown').describe('Specifies the group to which the audio Rendition belongs.'),
  ),
  'AudioOnlyImage?': type(InputLocationSchema).and(
    type('unknown').describe(
      'Optional. Specifies the .jpg or .png image to use as the cover art for an audio-only output. We recommend a low bit-size file because the image increases the output audio bandwidth.\n\nThe image is attached to the audio as an ID3 tag, frame type APIC, picture type 0x10, as per the "ID3 tag version 2.4.0 - Native Frames" standard.',
    ),
  ),
  'AudioTrackType?': type(AudioOnlyHlsTrackTypeSchema).and(
    type('unknown').describe(
      'Four types of audio-only tracks are supported:\n\nAudio-Only Variant Stream\nThe client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest.\n\nAlternate Audio, Auto Select, Default\nAlternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES\n\nAlternate Audio, Auto Select, Not Default\nAlternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES\n\nAlternate Audio, not Auto Select\nAlternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
    ),
  ),
  'SegmentType?': type(AudioOnlyHlsSegmentTypeSchema).and(
    type('unknown').describe('Specifies the segment type.'),
  ),
}).describe('Audio Only Hls Settings')

export type AudioOnlyHlsSettings = typeof AudioOnlyHlsSettingsSchema.infer

export const Fmp4NielsenId3BehaviorSchema = type("'NO_PASSTHROUGH' | 'PASSTHROUGH'").describe(
  'Fmp4 Nielsen Id3 Behavior',
)

export type Fmp4NielsenId3Behavior = typeof Fmp4NielsenId3BehaviorSchema.infer

export const Fmp4TimedMetadataBehaviorSchema = type("'NO_PASSTHROUGH' | 'PASSTHROUGH'").describe(
  'Fmp4 Timed Metadata Behavior',
)

export type Fmp4TimedMetadataBehavior = typeof Fmp4TimedMetadataBehaviorSchema.infer

export const Fmp4HlsSettingsSchema = type({
  'AudioRenditionSets?': type(StringSchema).and(
    type('unknown').describe(
      "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
    ),
  ),
  'NielsenId3Behavior?': type(Fmp4NielsenId3BehaviorSchema).and(
    type('unknown').describe(
      'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
    ),
  ),
  'TimedMetadataBehavior?': type(Fmp4TimedMetadataBehaviorSchema).and(
    type('unknown').describe(
      'When set to passthrough, timed metadata is passed through from input to output.',
    ),
  ),
}).describe('Fmp4 Hls Settings')

export type Fmp4HlsSettings = typeof Fmp4HlsSettingsSchema.infer

export const FrameCaptureHlsSettingsSchema = type({}).describe('Frame Capture Hls Settings')

export type FrameCaptureHlsSettings = typeof FrameCaptureHlsSettingsSchema.infer

export const M3u8NielsenId3BehaviorSchema = type("'NO_PASSTHROUGH' | 'PASSTHROUGH'").describe(
  'M3u8 Nielsen Id3 Behavior',
)

export type M3u8NielsenId3Behavior = typeof M3u8NielsenId3BehaviorSchema.infer

export const M3u8PcrControlSchema = type(
  "'CONFIGURED_PCR_PERIOD' | 'PCR_EVERY_PES_PACKET'",
).describe('M3u8 Pcr Control')

export type M3u8PcrControl = typeof M3u8PcrControlSchema.infer

export const M3u8Scte35BehaviorSchema = type("'NO_PASSTHROUGH' | 'PASSTHROUGH'").describe(
  'M3u8 Scte35 Behavior',
)

export type M3u8Scte35Behavior = typeof M3u8Scte35BehaviorSchema.infer

export const M3u8TimedMetadataBehaviorSchema = type("'NO_PASSTHROUGH' | 'PASSTHROUGH'").describe(
  'M3u8 Timed Metadata Behavior',
)

export type M3u8TimedMetadataBehavior = typeof M3u8TimedMetadataBehaviorSchema.infer

export const M3u8SettingsSchema = type({
  'AudioFramesPerPes?': type(IntegerMin0Schema).and(
    type('unknown').describe('The number of audio frames to insert for each PES packet.'),
  ),
  'AudioPids?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.',
    ),
  ),
  'EcmPid?': type(StringSchema).and(
    type('unknown').describe('This parameter is unused and deprecated.'),
  ),
  'NielsenId3Behavior?': type(M3u8NielsenId3BehaviorSchema).and(
    type('unknown').describe(
      'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
    ),
  ),
  'PatInterval?': type(IntegerMin0Max1000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream. A value of \\"0\\" writes out the PMT once per segment file.',
    ),
  ),
  'PcrControl?': type(M3u8PcrControlSchema).and(
    type('unknown').describe(
      'When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
    ),
  ),
  'PcrPeriod?': type(IntegerMin0Max500Schema).and(
    type('unknown').describe(
      'Maximum time in milliseconds between Program Clock References (PCRs) inserted into the transport stream.',
    ),
  ),
  'PcrPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID. Can be entered as a decimal or hexadecimal value.',
    ),
  ),
  'PmtInterval?': type(IntegerMin0Max1000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream. A value of \\"0\\" writes out the PMT once per segment file.',
    ),
  ),
  'PmtPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered as a decimal or hexadecimal value.',
    ),
  ),
  'ProgramNum?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe('The value of the program number field in the Program Map Table.'),
  ),
  'Scte35Behavior?': type(M3u8Scte35BehaviorSchema).and(
    type('unknown').describe(
      'If set to passthrough, passes any SCTE-35 signals from the input source to this output.',
    ),
  ),
  'Scte35Pid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a decimal or hexadecimal value.',
    ),
  ),
  'TimedMetadataBehavior?': type(M3u8TimedMetadataBehaviorSchema).and(
    type('unknown').describe(
      'When set to passthrough, timed metadata is passed through from input to output.',
    ),
  ),
  'TimedMetadataPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
    ),
  ),
  'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      'The value of the transport stream ID field in the Program Map Table.',
    ),
  ),
  'VideoPid?': type(StringSchema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered as a decimal or hexadecimal value.',
    ),
  ),
}).describe('Settings information for the .m3u8 container')

export type M3u8Settings = typeof M3u8SettingsSchema.infer

export const StandardHlsSettingsSchema = type({
  'AudioRenditionSets?': type(StringSchema).and(
    type('unknown').describe(
      "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
    ),
  ),
  M3u8Settings: type(M3u8SettingsSchema).and('unknown'),
}).describe('Standard Hls Settings')

export type StandardHlsSettings = typeof StandardHlsSettingsSchema.infer

export const HlsSettingsSchema = type({
  'AudioOnlyHlsSettings?': type(AudioOnlyHlsSettingsSchema).and('unknown'),
  'Fmp4HlsSettings?': type(Fmp4HlsSettingsSchema).and('unknown'),
  'FrameCaptureHlsSettings?': type(FrameCaptureHlsSettingsSchema).and('unknown'),
  'StandardHlsSettings?': type(StandardHlsSettingsSchema).and('unknown'),
}).describe('Hls Settings')

export type HlsSettings = typeof HlsSettingsSchema.infer

export const HlsOutputSettingsSchema = type({
  'H265PackagingType?': type(HlsH265PackagingTypeSchema).and(
    type('unknown').describe(
      'Only applicable when this output is referencing an H.265 video description.\nSpecifies whether MP4 segments should be packaged as HEV1 or HVC1.',
    ),
  ),
  HlsSettings: type(HlsSettingsSchema).and(
    type('unknown').describe(
      'Settings regarding the underlying stream. These settings are different for audio-only outputs.',
    ),
  ),
  'NameModifier?': type(StringMin1Schema).and(
    type('unknown').describe(
      'String concatenated to the end of the destination filename. Accepts \\"Format Identifiers\\":#formatIdentifierParameters.',
    ),
  ),
  'SegmentModifier?': type(StringSchema).and(
    type('unknown').describe('String concatenated to end of segment filenames.'),
  ),
}).describe('Hls Output Settings')

export type HlsOutputSettings = typeof HlsOutputSettingsSchema.infer

export const MediaPackageOutputSettingsSchema = type({}).describe('Media Package Output Settings')

export type MediaPackageOutputSettings = typeof MediaPackageOutputSettingsSchema.infer

export const MsSmoothH265PackagingTypeSchema = type("'HEV1' | 'HVC1'").describe(
  'Ms Smooth H265 Packaging Type',
)

export type MsSmoothH265PackagingType = typeof MsSmoothH265PackagingTypeSchema.infer

export const MsSmoothOutputSettingsSchema = type({
  'H265PackagingType?': type(MsSmoothH265PackagingTypeSchema).and(
    type('unknown').describe(
      'Only applicable when this output is referencing an H.265 video description.\nSpecifies whether MP4 segments should be packaged as HEV1 or HVC1.',
    ),
  ),
  'NameModifier?': type(StringSchema).and(
    type('unknown').describe(
      'String concatenated to the end of the destination filename.  Required for multiple outputs of the same type.',
    ),
  ),
}).describe('Ms Smooth Output Settings')

export type MsSmoothOutputSettings = typeof MsSmoothOutputSettingsSchema.infer

export const MultiplexOutputSettingsSchema = type({
  Destination: type(OutputLocationRefSchema).and(
    type('unknown').describe('Destination is a Multiplex.'),
  ),
}).describe('Multiplex Output Settings')

export type MultiplexOutputSettings = typeof MultiplexOutputSettingsSchema.infer

export const RtmpOutputCertificateModeSchema = type(
  "'SELF_SIGNED' | 'VERIFY_AUTHENTICITY'",
).describe('Rtmp Output Certificate Mode')

export type RtmpOutputCertificateMode = typeof RtmpOutputCertificateModeSchema.infer

export const RtmpOutputSettingsSchema = type({
  'CertificateMode?': type(RtmpOutputCertificateModeSchema).and(
    type('unknown').describe(
      'If set to verifyAuthenticity, verify the tls certificate chain to a trusted Certificate Authority (CA).  This will cause rtmps outputs with self-signed certificates to fail.',
    ),
  ),
  'ConnectionRetryInterval?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Number of seconds to wait before retrying a connection to the Flash Media server if the connection is lost.',
    ),
  ),
  Destination: type(OutputLocationRefSchema).and(
    type('unknown').describe(
      'The RTMP endpoint excluding the stream name (eg. rtmp://host/appname). For connection to Akamai, a username and password must be supplied. URI fields accept format identifiers.',
    ),
  ),
  'NumRetries?': type(IntegerMin0Schema).and(type('unknown').describe('Number of retry attempts.')),
}).describe('Rtmp Output Settings')

export type RtmpOutputSettings = typeof RtmpOutputSettingsSchema.infer

export const UdpContainerSettingsSchema = type({
  'M2tsSettings?': type(M2tsSettingsSchema).and('unknown'),
}).describe('Udp Container Settings')

export type UdpContainerSettings = typeof UdpContainerSettingsSchema.infer

export const IntegerMin4Max20Schema = type('number.integer >= 4 & number.integer <= 20').describe(
  'Placeholder documentation for __integerMin4Max20',
)

export type IntegerMin4Max20 = typeof IntegerMin4Max20Schema.infer

export const FecOutputIncludeFecSchema = type("'COLUMN' | 'COLUMN_AND_ROW'").describe(
  'Fec Output Include Fec',
)

export type FecOutputIncludeFec = typeof FecOutputIncludeFecSchema.infer

export const IntegerMin1Max20Schema = type('number.integer >= 1 & number.integer <= 20').describe(
  'Placeholder documentation for __integerMin1Max20',
)

export type IntegerMin1Max20 = typeof IntegerMin1Max20Schema.infer

export const FecOutputSettingsSchema = type({
  'ColumnDepth?': type(IntegerMin4Max20Schema).and(
    type('unknown').describe(
      'Parameter D from SMPTE 2022-1. The height of the FEC protection matrix.  The number of transport stream packets per column error correction packet. Must be between 4 and 20, inclusive.',
    ),
  ),
  'IncludeFec?': type(FecOutputIncludeFecSchema).and(
    type('unknown').describe('Enables column only or column and row based FEC'),
  ),
  'RowLength?': type(IntegerMin1Max20Schema).and(
    type('unknown').describe(
      'Parameter L from SMPTE 2022-1. The width of the FEC protection matrix.  Must be between 1 and 20, inclusive. If only Column FEC is used, then larger values increase robustness.  If Row FEC is used, then this is the number of transport stream packets per row error correction packet, and the value must be between 4 and 20, inclusive, if includeFec is columnAndRow. If includeFec is column, this value must be 1 to 20, inclusive.',
    ),
  ),
}).describe('Fec Output Settings')

export type FecOutputSettings = typeof FecOutputSettingsSchema.infer

export const UdpOutputSettingsSchema = type({
  'BufferMsec?': type(IntegerMin0Max10000Schema).and(
    type('unknown').describe(
      'UDP output buffering in milliseconds. Larger values increase latency through the transcoder but simultaneously assist the transcoder in maintaining a constant, low-jitter UDP/RTP output while accommodating clock recovery, input switching, input disruptions, picture reordering, etc.',
    ),
  ),
  ContainerSettings: type(UdpContainerSettingsSchema).and('unknown'),
  Destination: type(OutputLocationRefSchema).and(
    type('unknown').describe(
      'Destination address and port number for RTP or UDP packets. Can be unicast or multicast RTP or UDP (eg. rtp://239.10.10.10:5001 or udp://10.100.100.100:5002).',
    ),
  ),
  'FecOutputSettings?': type(FecOutputSettingsSchema).and(
    type('unknown').describe(
      'Settings for enabling and adjusting Forward Error Correction on UDP outputs.',
    ),
  ),
}).describe('Udp Output Settings')

export type UdpOutputSettings = typeof UdpOutputSettingsSchema.infer

export const OutputSettingsSchema = type({
  'ArchiveOutputSettings?': type(ArchiveOutputSettingsSchema).and('unknown'),
  'FrameCaptureOutputSettings?': type(FrameCaptureOutputSettingsSchema).and('unknown'),
  'HlsOutputSettings?': type(HlsOutputSettingsSchema).and('unknown'),
  'MediaPackageOutputSettings?': type(MediaPackageOutputSettingsSchema).and('unknown'),
  'MsSmoothOutputSettings?': type(MsSmoothOutputSettingsSchema).and('unknown'),
  'MultiplexOutputSettings?': type(MultiplexOutputSettingsSchema).and('unknown'),
  'RtmpOutputSettings?': type(RtmpOutputSettingsSchema).and('unknown'),
  'UdpOutputSettings?': type(UdpOutputSettingsSchema).and('unknown'),
}).describe('Output Settings')

export type OutputSettings = typeof OutputSettingsSchema.infer

export const OutputSchema = type({
  'AudioDescriptionNames?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The names of the AudioDescriptions used as audio sources for this output.',
    ),
  ),
  'CaptionDescriptionNames?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The names of the CaptionDescriptions used as caption sources for this output.',
    ),
  ),
  'OutputName?': type(StringMin1Max255Schema).and(
    type('unknown').describe('The name used to identify an output.'),
  ),
  OutputSettings: type(OutputSettingsSchema).and(
    type('unknown').describe('Output type-specific settings.'),
  ),
  'VideoDescriptionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the VideoDescription used as the source for this output.',
    ),
  ),
}).describe('Output settings. There can be multiple outputs within a group.')

export type Output = typeof OutputSchema.infer

export const ListOfOutputSchema = type(OutputSchema)
  .array()
  .describe('Placeholder documentation for __listOfOutput')

export type ListOfOutput = typeof ListOfOutputSchema.infer

export const OutputGroupSchema = type({
  'Name?': type(StringMax32Schema).and(
    type('unknown').describe('Custom output group name optionally defined by the user.'),
  ),
  OutputGroupSettings: type(OutputGroupSettingsSchema).and(
    type('unknown').describe('Settings associated with the output group.'),
  ),
  Outputs: type(ListOfOutputSchema).and('unknown'),
}).describe(
  'Output groups for this Live Event. Output groups contain information about where streams should be distributed.',
)

export type OutputGroup = typeof OutputGroupSchema.infer

export const ListOfOutputGroupSchema = type(OutputGroupSchema)
  .array()
  .describe('Placeholder documentation for __listOfOutputGroup')

export type ListOfOutputGroup = typeof ListOfOutputGroupSchema.infer

export const TimecodeConfigSourceSchema = type("'EMBEDDED' | 'SYSTEMCLOCK' | 'ZEROBASED'").describe(
  'Timecode Config Source',
)

export type TimecodeConfigSource = typeof TimecodeConfigSourceSchema.infer

export const IntegerMin1Max1000000Schema = type(
  'number.integer >= 1 & number.integer <= 1000000',
).describe('Placeholder documentation for __integerMin1Max1000000')

export type IntegerMin1Max1000000 = typeof IntegerMin1Max1000000Schema.infer

export const TimecodeConfigSchema = type({
  Source: type(TimecodeConfigSourceSchema).and(
    type('unknown').describe(
      'Identifies the source for the timecode that will be associated with the events outputs.\n-Embedded (embedded): Initialize the output timecode with timecode from the the source.  If no embedded timecode is detected in the source, the system falls back to using "Start at 0" (zerobased).\n-System Clock (systemclock): Use the UTC time.\n-Start at 0 (zerobased): The time of the first frame of the event will be 00:00:00:00.',
    ),
  ),
  'SyncThreshold?': type(IntegerMin1Max1000000Schema).and(
    type('unknown').describe(
      'Threshold in frames beyond which output timecode is resynchronized to the input timecode. Discrepancies below this threshold are permitted to avoid unnecessary discontinuities in the output timecode. No timecode sync when this is not specified.',
    ),
  ),
}).describe('Timecode Config')

export type TimecodeConfig = typeof TimecodeConfigSchema.infer

export const IntegerMin1Max3600000Schema = type(
  'number.integer >= 1 & number.integer <= 3600000',
).describe('Placeholder documentation for __integerMin1Max3600000')

export type IntegerMin1Max3600000 = typeof IntegerMin1Max3600000Schema.infer

export const FrameCaptureIntervalUnitSchema = type("'MILLISECONDS' | 'SECONDS'").describe(
  'Frame Capture Interval Unit',
)

export type FrameCaptureIntervalUnit = typeof FrameCaptureIntervalUnitSchema.infer

export const TimecodeBurninFontSizeSchema = type(
  "'EXTRA_SMALL_10' | 'LARGE_48' | 'MEDIUM_32' | 'SMALL_16'",
).describe('Timecode Burnin Font Size')

export type TimecodeBurninFontSize = typeof TimecodeBurninFontSizeSchema.infer

export const TimecodeBurninPositionSchema = type(
  "'BOTTOM_CENTER' | 'BOTTOM_LEFT' | 'BOTTOM_RIGHT' | 'MIDDLE_CENTER' | 'MIDDLE_LEFT' | 'MIDDLE_RIGHT' | 'TOP_CENTER' | 'TOP_LEFT' | 'TOP_RIGHT'",
).describe('Timecode Burnin Position')

export type TimecodeBurninPosition = typeof TimecodeBurninPositionSchema.infer

export const TimecodeBurninSettingsSchema = type({
  FontSize: type(TimecodeBurninFontSizeSchema).and(
    type('unknown').describe('Choose a timecode burn-in font size'),
  ),
  Position: type(TimecodeBurninPositionSchema).and(
    type('unknown').describe('Choose a timecode burn-in output position'),
  ),
  'Prefix?': type(StringMax255Schema).and(
    type('unknown').describe('Create a timecode burn-in prefix (optional)'),
  ),
}).describe('Timecode Burnin Settings')

export type TimecodeBurninSettings = typeof TimecodeBurninSettingsSchema.infer

export const FrameCaptureSettingsSchema = type({
  'CaptureInterval?': type(IntegerMin1Max3600000Schema).and(
    type('unknown').describe(
      'The frequency at which to capture frames for inclusion in the output. May be specified in either seconds or milliseconds, as specified by captureIntervalUnits.',
    ),
  ),
  'CaptureIntervalUnits?': type(FrameCaptureIntervalUnitSchema).and(
    type('unknown').describe('Unit for the frame capture interval.'),
  ),
  'TimecodeBurninSettings?': type(TimecodeBurninSettingsSchema).and(
    type('unknown').describe('Timecode burn-in settings'),
  ),
}).describe('Frame Capture Settings')

export type FrameCaptureSettings = typeof FrameCaptureSettingsSchema.infer

export const H264AdaptiveQuantizationSchema = type(
  "'AUTO' | 'HIGH' | 'HIGHER' | 'LOW' | 'MAX' | 'MEDIUM' | 'OFF'",
).describe('H264 Adaptive Quantization')

export type H264AdaptiveQuantization = typeof H264AdaptiveQuantizationSchema.infer

export const AfdSignalingSchema = type("'AUTO' | 'FIXED' | 'NONE'").describe('Afd Signaling')

export type AfdSignaling = typeof AfdSignalingSchema.infer

export const IntegerMin1000Schema = type('number.integer >= 1000').describe(
  'Placeholder documentation for __integerMin1000',
)

export type IntegerMin1000 = typeof IntegerMin1000Schema.infer

export const H264ColorMetadataSchema = type("'IGNORE' | 'INSERT'").describe('H264 Color Metadata')

export type H264ColorMetadata = typeof H264ColorMetadataSchema.infer

export const ColorSpacePassthroughSettingsSchema = type({}).describe(
  'Passthrough applies no color space conversion to the output',
)

export type ColorSpacePassthroughSettings = typeof ColorSpacePassthroughSettingsSchema.infer

export const Rec601SettingsSchema = type({}).describe('Rec601 Settings')

export type Rec601Settings = typeof Rec601SettingsSchema.infer

export const Rec709SettingsSchema = type({}).describe('Rec709 Settings')

export type Rec709Settings = typeof Rec709SettingsSchema.infer

export const H264ColorSpaceSettingsSchema = type({
  'ColorSpacePassthroughSettings?': type(ColorSpacePassthroughSettingsSchema).and('unknown'),
  'Rec601Settings?': type(Rec601SettingsSchema).and('unknown'),
  'Rec709Settings?': type(Rec709SettingsSchema).and('unknown'),
}).describe('H264 Color Space Settings')

export type H264ColorSpaceSettings = typeof H264ColorSpaceSettingsSchema.infer

export const H264EntropyEncodingSchema = type("'CABAC' | 'CAVLC'").describe('H264 Entropy Encoding')

export type H264EntropyEncoding = typeof H264EntropyEncodingSchema.infer

export const TemporalFilterPostFilterSharpeningSchema = type(
  "'AUTO' | 'DISABLED' | 'ENABLED'",
).describe('Temporal Filter Post Filter Sharpening')

export type TemporalFilterPostFilterSharpening =
  typeof TemporalFilterPostFilterSharpeningSchema.infer

export const TemporalFilterStrengthSchema = type
  .enumerated(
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
  )
  .describe('Temporal Filter Strength')

export type TemporalFilterStrength = typeof TemporalFilterStrengthSchema.infer

export const TemporalFilterSettingsSchema = type({
  'PostFilterSharpening?': type(TemporalFilterPostFilterSharpeningSchema).and(
    type('unknown').describe(
      'If you enable this filter, the results are the following:\n- If the source content is noisy (it contains excessive digital artifacts), the filter cleans up the source.\n- If the source content is already clean, the filter tends to decrease the bitrate, especially when the rate control mode is QVBR.',
    ),
  ),
  'Strength?': type(TemporalFilterStrengthSchema).and(
    type('unknown').describe(
      'Choose a filter strength. We recommend a strength of 1 or 2. A higher strength might take out good information, resulting in an image that is overly soft.',
    ),
  ),
}).describe('Temporal Filter Settings')

export type TemporalFilterSettings = typeof TemporalFilterSettingsSchema.infer

export const H264FilterSettingsSchema = type({
  'TemporalFilterSettings?': type(TemporalFilterSettingsSchema).and('unknown'),
}).describe('H264 Filter Settings')

export type H264FilterSettings = typeof H264FilterSettingsSchema.infer

export const FixedAfdSchema = type(
  "'AFD_0000' | 'AFD_0010' | 'AFD_0011' | 'AFD_0100' | 'AFD_1000' | 'AFD_1001' | 'AFD_1010' | 'AFD_1011' | 'AFD_1101' | 'AFD_1110' | 'AFD_1111'",
).describe('Fixed Afd')

export type FixedAfd = typeof FixedAfdSchema.infer

export const H264FlickerAqSchema = type("'DISABLED' | 'ENABLED'").describe('H264 Flicker Aq')

export type H264FlickerAq = typeof H264FlickerAqSchema.infer

export const H264ForceFieldPicturesSchema = type("'DISABLED' | 'ENABLED'").describe(
  'H264 Force Field Pictures',
)

export type H264ForceFieldPictures = typeof H264ForceFieldPicturesSchema.infer

export const H264FramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'H264 Framerate Control',
)

export type H264FramerateControl = typeof H264FramerateControlSchema.infer

export const H264GopBReferenceSchema =
  type("'DISABLED' | 'ENABLED'").describe('H264 Gop BReference')

export type H264GopBReference = typeof H264GopBReferenceSchema.infer

export const H264GopSizeUnitsSchema = type("'FRAMES' | 'SECONDS'").describe('H264 Gop Size Units')

export type H264GopSizeUnits = typeof H264GopSizeUnitsSchema.infer

export const H264LevelSchema = type
  .enumerated(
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
  )
  .describe('H264 Level')

export type H264Level = typeof H264LevelSchema.infer

export const H264LookAheadRateControlSchema = type("'HIGH' | 'LOW' | 'MEDIUM'").describe(
  'H264 Look Ahead Rate Control',
)

export type H264LookAheadRateControl = typeof H264LookAheadRateControlSchema.infer

export const IntegerMin0Max30Schema = type('number.integer >= 0 & number.integer <= 30').describe(
  'Placeholder documentation for __integerMin0Max30',
)

export type IntegerMin0Max30 = typeof IntegerMin0Max30Schema.infer

export const IntegerMin1Max6Schema = type('number.integer >= 1 & number.integer <= 6').describe(
  'Placeholder documentation for __integerMin1Max6',
)

export type IntegerMin1Max6 = typeof IntegerMin1Max6Schema.infer

export const H264ParControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'H264 Par Control',
)

export type H264ParControl = typeof H264ParControlSchema.infer

export const H264ProfileSchema = type(
  "'BASELINE' | 'HIGH' | 'HIGH_10BIT' | 'HIGH_422' | 'HIGH_422_10BIT' | 'MAIN'",
).describe('H264 Profile')

export type H264Profile = typeof H264ProfileSchema.infer

export const H264QualityLevelSchema = type("'ENHANCED_QUALITY' | 'STANDARD_QUALITY'").describe(
  'H264 Quality Level',
)

export type H264QualityLevel = typeof H264QualityLevelSchema.infer

export const IntegerMin1Max10Schema = type('number.integer >= 1 & number.integer <= 10').describe(
  'Placeholder documentation for __integerMin1Max10',
)

export type IntegerMin1Max10 = typeof IntegerMin1Max10Schema.infer

export const H264RateControlModeSchema = type("'CBR' | 'MULTIPLEX' | 'QVBR' | 'VBR'").describe(
  'H264 Rate Control Mode',
)

export type H264RateControlMode = typeof H264RateControlModeSchema.infer

export const H264ScanTypeSchema = type("'INTERLACED' | 'PROGRESSIVE'").describe('H264 Scan Type')

export type H264ScanType = typeof H264ScanTypeSchema.infer

export const H264SceneChangeDetectSchema = type("'DISABLED' | 'ENABLED'").describe(
  'H264 Scene Change Detect',
)

export type H264SceneChangeDetect = typeof H264SceneChangeDetectSchema.infer

export const IntegerMin1Max32Schema = type('number.integer >= 1 & number.integer <= 32').describe(
  'Placeholder documentation for __integerMin1Max32',
)

export type IntegerMin1Max32 = typeof IntegerMin1Max32Schema.infer

export const IntegerMin0Max128Schema = type('number.integer >= 0 & number.integer <= 128').describe(
  'Placeholder documentation for __integerMin0Max128',
)

export type IntegerMin0Max128 = typeof IntegerMin0Max128Schema.infer

export const H264SpatialAqSchema = type("'DISABLED' | 'ENABLED'").describe('H264 Spatial Aq')

export type H264SpatialAq = typeof H264SpatialAqSchema.infer

export const H264SubGopLengthSchema = type("'DYNAMIC' | 'FIXED'").describe('H264 Sub Gop Length')

export type H264SubGopLength = typeof H264SubGopLengthSchema.infer

export const H264SyntaxSchema = type("'DEFAULT' | 'RP2027'").describe('H264 Syntax')

export type H264Syntax = typeof H264SyntaxSchema.infer

export const H264TemporalAqSchema = type("'DISABLED' | 'ENABLED'").describe('H264 Temporal Aq')

export type H264TemporalAq = typeof H264TemporalAqSchema.infer

export const H264TimecodeInsertionBehaviorSchema = type("'DISABLED' | 'PIC_TIMING_SEI'").describe(
  'H264 Timecode Insertion Behavior',
)

export type H264TimecodeInsertionBehavior = typeof H264TimecodeInsertionBehaviorSchema.infer

export const H264SettingsSchema = type({
  'AdaptiveQuantization?': type(H264AdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'Enables or disables adaptive quantization, which is a technique MediaLive can apply to video on a frame-by-frame basis to produce more compression without losing quality. There are three types of adaptive quantization: flicker, spatial, and temporal. Set the field in one of these ways: Set to Auto. Recommended. For each type of AQ, MediaLive will determine if AQ is needed, and if so, the appropriate strength. Set a strength (a value other than Auto or Disable). This strength will apply to any of the AQ fields that you choose to enable. Set to Disabled to disable all types of adaptive quantization.',
    ),
  ),
  'AfdSignaling?': type(AfdSignalingSchema).and(
    type('unknown').describe(
      'Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.',
    ),
  ),
  'Bitrate?': type(IntegerMin1000Schema).and(
    type('unknown').describe(
      'Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.',
    ),
  ),
  'BufFillPct?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Percentage of the buffer that should initially be filled (HRD buffer model).',
    ),
  ),
  'BufSize?': type(IntegerMin0Schema).and(
    type('unknown').describe('Size of buffer (HRD buffer model) in bits.'),
  ),
  'ColorMetadata?': type(H264ColorMetadataSchema).and(
    type('unknown').describe('Includes colorspace metadata in the output.'),
  ),
  'ColorSpaceSettings?': type(H264ColorSpaceSettingsSchema).and(
    type('unknown').describe('Color Space settings'),
  ),
  'EntropyEncoding?': type(H264EntropyEncodingSchema).and(
    type('unknown').describe(
      'Entropy encoding mode.  Use cabac (must be in Main or High profile) or cavlc.',
    ),
  ),
  'FilterSettings?': type(H264FilterSettingsSchema).and(
    type('unknown').describe('Optional filters that you can apply to an encode.'),
  ),
  'FixedAfd?': type(FixedAfdSchema).and(
    type('unknown').describe(
      "Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.",
    ),
  ),
  'FlickerAq?': type(H264FlickerAqSchema).and(
    type('unknown').describe(
      "Flicker AQ makes adjustments within each frame to reduce flicker or 'pop' on I-frames. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if flicker AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply flicker AQ using the specified strength. Disabled: MediaLive won't apply flicker AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply flicker AQ.",
    ),
  ),
  'ForceFieldPictures?': type(H264ForceFieldPicturesSchema).and(
    type('unknown').describe(
      'This setting applies only when scan type is "interlaced." It controls whether coding is performed on a field basis or on a frame basis. (When the video is progressive, the coding is always performed on a frame basis.)\nenabled: Force MediaLive to code on a field basis, so that odd and even sets of fields are coded separately.\ndisabled: Code the two sets of fields separately (on a field basis) or together (on a frame basis using PAFF), depending on what is most appropriate for the content.',
    ),
  ),
  'FramerateControl?': type(H264FramerateControlSchema).and(
    type('unknown').describe(
      'This field indicates how the output video frame rate is specified.  If "specified" is selected then the output video frame rate is determined by framerateNumerator and framerateDenominator, else if "initializeFromSource" is selected then the output video frame rate will be set equal to the input video frame rate of the first input.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Schema).and(
    type('unknown').describe('Framerate denominator.'),
  ),
  'FramerateNumerator?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.',
    ),
  ),
  'GopBReference?': type(H264GopBReferenceSchema).and(
    type('unknown').describe('Documentation update needed'),
  ),
  'GopClosedCadence?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
    ),
  ),
  'GopNumBFrames?': type(IntegerMin0Max7Schema).and(
    type('unknown').describe('Number of B-frames between reference frames.'),
  ),
  'GopSize?': type(DoubleSchema).and(
    type('unknown').describe(
      'GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.\nIf gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.',
    ),
  ),
  'GopSizeUnits?': type(H264GopSizeUnitsSchema).and(
    type('unknown').describe(
      'Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run time.',
    ),
  ),
  'Level?': type(H264LevelSchema).and(type('unknown').describe('H.264 Level.')),
  'LookAheadRateControl?': type(H264LookAheadRateControlSchema).and(
    type('unknown').describe(
      'Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.',
    ),
  ),
  'MaxBitrate?': type(IntegerMin1000Schema).and(
    type('unknown').describe(
      'For QVBR: See the tooltip for Quality level\n\nFor VBR: Set the maximum bitrate in order to accommodate expected spikes in the complexity of the video.',
    ),
  ),
  'MinIInterval?': type(IntegerMin0Max30Schema).and(
    type('unknown').describe(
      'Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1',
    ),
  ),
  'NumRefFrames?': type(IntegerMin1Max6Schema).and(
    type('unknown').describe(
      'Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.',
    ),
  ),
  'ParControl?': type(H264ParControlSchema).and(
    type('unknown').describe(
      'This field indicates how the output pixel aspect ratio is specified.  If "specified" is selected then the output video pixel aspect ratio is determined by parNumerator and parDenominator, else if "initializeFromSource" is selected then the output pixsel aspect ratio will be set equal to the input video pixel aspect ratio of the first input.',
    ),
  ),
  'ParDenominator?': type(IntegerMin1Schema).and(
    type('unknown').describe('Pixel Aspect Ratio denominator.'),
  ),
  'ParNumerator?': type(IntegerMin1Schema).and(
    type('unknown').describe('Pixel Aspect Ratio numerator.'),
  ),
  'Profile?': type(H264ProfileSchema).and(type('unknown').describe('H.264 Profile.')),
  'QualityLevel?': type(H264QualityLevelSchema).and(
    type('unknown').describe(
      'Leave as STANDARD_QUALITY or choose a different value (which might result in additional costs to run the channel).\n- ENHANCED_QUALITY: Produces a slightly better video quality without an increase in the bitrate. Has an effect only when the Rate control mode is QVBR or CBR. If this channel is in a MediaLive multiplex, the value must be ENHANCED_QUALITY.\n- STANDARD_QUALITY: Valid for any Rate control mode.',
    ),
  ),
  'QvbrQualityLevel?': type(IntegerMin1Max10Schema).and(
    type('unknown').describe(
      'Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. You can set a target quality or you can let MediaLive determine the best quality. To set a target quality, enter values in the QVBR quality level field and the Max bitrate field. Enter values that suit your most important viewing devices. Recommended values are:\n- Primary screen: Quality level: 8 to 10. Max bitrate: 4M\n- PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M\n- Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M\nTo let MediaLive decide, leave the QVBR quality level field empty, and in Max bitrate enter the maximum rate you want in the video. For more information, see the section called "Video - rate control mode" in the MediaLive user guide',
    ),
  ),
  'RateControlMode?': type(H264RateControlModeSchema).and(
    type('unknown').describe(
      'Rate control mode.\n\nQVBR: Quality will match the specified quality level except when it is constrained by the\nmaximum bitrate.  Recommended if you or your viewers pay for bandwidth.\n\nVBR: Quality and bitrate vary, depending on the video complexity. Recommended instead of QVBR\nif you want to maintain a specific average bitrate over the duration of the channel.\n\nCBR: Quality varies, depending on the video complexity. Recommended only if you distribute\nyour assets to devices that cannot handle variable bitrates.\n\nMultiplex: This rate control mode is only supported (and is required) when the video is being\ndelivered to a MediaLive Multiplex in which case the rate control configuration is controlled\nby the properties within the Multiplex Program.',
    ),
  ),
  'ScanType?': type(H264ScanTypeSchema).and(
    type('unknown').describe(
      'Sets the scan type of the output to progressive or top-field-first interlaced.',
    ),
  ),
  'SceneChangeDetect?': type(H264SceneChangeDetectSchema).and(
    type('unknown').describe(
      'Scene change detection.\n\n- On: inserts I-frames when scene change is detected.\n- Off: does not force an I-frame when scene change is detected.',
    ),
  ),
  'Slices?': type(IntegerMin1Max32Schema).and(
    type('unknown').describe(
      'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.\nThis field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.',
    ),
  ),
  'Softness?': type(IntegerMin0Max128Schema).and(
    type('unknown').describe(
      'Softness. Selects quantizer matrix, larger values reduce high-frequency content in the encoded image.  If not set to zero, must be greater than 15.',
    ),
  ),
  'SpatialAq?': type(H264SpatialAqSchema).and(
    type('unknown').describe(
      "Spatial AQ makes adjustments within each frame based on spatial variation of content complexity. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if spatial AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply spatial AQ using the specified strength. Disabled: MediaLive won't apply spatial AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply spatial AQ.",
    ),
  ),
  'SubgopLength?': type(H264SubGopLengthSchema).and(
    type('unknown').describe(
      'If set to fixed, use gopNumBFrames B-frames per sub-GOP. If set to dynamic, optimize the number of B-frames used for each sub-GOP to improve visual quality.',
    ),
  ),
  'Syntax?': type(H264SyntaxSchema).and(
    type('unknown').describe('Produces a bitstream compliant with SMPTE RP-2027.'),
  ),
  'TemporalAq?': type(H264TemporalAqSchema).and(
    type('unknown').describe(
      "Temporal makes adjustments within each frame based on temporal variation of content complexity. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if temporal AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply temporal AQ using the specified strength. Disabled: MediaLive won't apply temporal AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply temporal AQ.",
    ),
  ),
  'TimecodeInsertion?': type(H264TimecodeInsertionBehaviorSchema).and(
    type('unknown').describe(
      "Determines how timecodes should be inserted into the video elementary stream.\n- 'disabled': Do not include timecodes\n- 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config",
    ),
  ),
  'TimecodeBurninSettings?': type(TimecodeBurninSettingsSchema).and(
    type('unknown').describe('Timecode burn-in settings'),
  ),
}).describe('H264 Settings')

export type H264Settings = typeof H264SettingsSchema.infer

export const H265AdaptiveQuantizationSchema = type(
  "'AUTO' | 'HIGH' | 'HIGHER' | 'LOW' | 'MAX' | 'MEDIUM' | 'OFF'",
).describe('H265 Adaptive Quantization')

export type H265AdaptiveQuantization = typeof H265AdaptiveQuantizationSchema.infer

export const H265AlternativeTransferFunctionSchema = type("'INSERT' | 'OMIT'").describe(
  'H265 Alternative Transfer Function',
)

export type H265AlternativeTransferFunction = typeof H265AlternativeTransferFunctionSchema.infer

export const IntegerMin100000Max40000000Schema = type(
  'number.integer >= 100000 & number.integer <= 40000000',
).describe('Placeholder documentation for __integerMin100000Max40000000')

export type IntegerMin100000Max40000000 = typeof IntegerMin100000Max40000000Schema.infer

export const IntegerMin100000Max80000000Schema = type(
  'number.integer >= 100000 & number.integer <= 80000000',
).describe('Placeholder documentation for __integerMin100000Max80000000')

export type IntegerMin100000Max80000000 = typeof IntegerMin100000Max80000000Schema.infer

export const H265ColorMetadataSchema = type("'IGNORE' | 'INSERT'").describe('H265 Color Metadata')

export type H265ColorMetadata = typeof H265ColorMetadataSchema.infer

export const DolbyVision81SettingsSchema = type({}).describe('Dolby Vision81 Settings')

export type DolbyVision81Settings = typeof DolbyVision81SettingsSchema.infer

export const IntegerMin0Max32768Schema = type(
  'number.integer >= 0 & number.integer <= 32768',
).describe('Placeholder documentation for __integerMin0Max32768')

export type IntegerMin0Max32768 = typeof IntegerMin0Max32768Schema.infer

export const Hdr10SettingsSchema = type({
  'MaxCll?': type(IntegerMin0Max32768Schema).and(
    type('unknown').describe(
      'Maximum Content Light Level\nAn integer metadata value defining the maximum light level, in nits,\nof any single pixel within an encoded HDR video stream or file.',
    ),
  ),
  'MaxFall?': type(IntegerMin0Max32768Schema).and(
    type('unknown').describe(
      'Maximum Frame Average Light Level\nAn integer metadata value defining the maximum average light level, in nits,\nfor any single frame within an encoded HDR video stream or file.',
    ),
  ),
}).describe('Hdr10 Settings')

export type Hdr10Settings = typeof Hdr10SettingsSchema.infer

export const H265ColorSpaceSettingsSchema = type({
  'ColorSpacePassthroughSettings?': type(ColorSpacePassthroughSettingsSchema).and('unknown'),
  'DolbyVision81Settings?': type(DolbyVision81SettingsSchema).and('unknown'),
  'Hdr10Settings?': type(Hdr10SettingsSchema).and('unknown'),
  'Rec601Settings?': type(Rec601SettingsSchema).and('unknown'),
  'Rec709Settings?': type(Rec709SettingsSchema).and('unknown'),
}).describe('H265 Color Space Settings')

export type H265ColorSpaceSettings = typeof H265ColorSpaceSettingsSchema.infer

export const H265FilterSettingsSchema = type({
  'TemporalFilterSettings?': type(TemporalFilterSettingsSchema).and('unknown'),
}).describe('H265 Filter Settings')

export type H265FilterSettings = typeof H265FilterSettingsSchema.infer

export const H265FlickerAqSchema = type("'DISABLED' | 'ENABLED'").describe('H265 Flicker Aq')

export type H265FlickerAq = typeof H265FlickerAqSchema.infer

export const IntegerMin1Max3003Schema = type(
  'number.integer >= 1 & number.integer <= 3003',
).describe('Placeholder documentation for __integerMin1Max3003')

export type IntegerMin1Max3003 = typeof IntegerMin1Max3003Schema.infer

export const H265GopSizeUnitsSchema = type("'FRAMES' | 'SECONDS'").describe('H265 Gop Size Units')

export type H265GopSizeUnits = typeof H265GopSizeUnitsSchema.infer

export const H265LevelSchema = type(
  "'H265_LEVEL_1' | 'H265_LEVEL_2' | 'H265_LEVEL_2_1' | 'H265_LEVEL_3' | 'H265_LEVEL_3_1' | 'H265_LEVEL_4' | 'H265_LEVEL_4_1' | 'H265_LEVEL_5' | 'H265_LEVEL_5_1' | 'H265_LEVEL_5_2' | 'H265_LEVEL_6' | 'H265_LEVEL_6_1' | 'H265_LEVEL_6_2' | 'H265_LEVEL_AUTO'",
).describe('H265 Level')

export type H265Level = typeof H265LevelSchema.infer

export const H265LookAheadRateControlSchema = type("'HIGH' | 'LOW' | 'MEDIUM'").describe(
  'H265 Look Ahead Rate Control',
)

export type H265LookAheadRateControl = typeof H265LookAheadRateControlSchema.infer

export const H265ProfileSchema = type("'MAIN' | 'MAIN_10BIT'").describe('H265 Profile')

export type H265Profile = typeof H265ProfileSchema.infer

export const H265RateControlModeSchema = type("'CBR' | 'MULTIPLEX' | 'QVBR'").describe(
  'H265 Rate Control Mode',
)

export type H265RateControlMode = typeof H265RateControlModeSchema.infer

export const H265ScanTypeSchema = type("'INTERLACED' | 'PROGRESSIVE'").describe('H265 Scan Type')

export type H265ScanType = typeof H265ScanTypeSchema.infer

export const H265SceneChangeDetectSchema = type("'DISABLED' | 'ENABLED'").describe(
  'H265 Scene Change Detect',
)

export type H265SceneChangeDetect = typeof H265SceneChangeDetectSchema.infer

export const H265TierSchema = type("'HIGH' | 'MAIN'").describe('H265 Tier')

export type H265Tier = typeof H265TierSchema.infer

export const H265TimecodeInsertionBehaviorSchema = type("'DISABLED' | 'PIC_TIMING_SEI'").describe(
  'H265 Timecode Insertion Behavior',
)

export type H265TimecodeInsertionBehavior = typeof H265TimecodeInsertionBehaviorSchema.infer

export const H265SettingsSchema = type({
  'AdaptiveQuantization?': type(H265AdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'Adaptive quantization. Allows intra-frame quantizers to vary to improve visual quality.',
    ),
  ),
  'AfdSignaling?': type(AfdSignalingSchema).and(
    type('unknown').describe(
      'Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.',
    ),
  ),
  'AlternativeTransferFunction?': type(H265AlternativeTransferFunctionSchema).and(
    type('unknown').describe(
      'Whether or not EML should insert an Alternative Transfer Function SEI message to support backwards compatibility with non-HDR decoders and displays.',
    ),
  ),
  'Bitrate?': type(IntegerMin100000Max40000000Schema).and(
    type('unknown').describe(
      'Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.',
    ),
  ),
  'BufSize?': type(IntegerMin100000Max80000000Schema).and(
    type('unknown').describe('Size of buffer (HRD buffer model) in bits.'),
  ),
  'ColorMetadata?': type(H265ColorMetadataSchema).and(
    type('unknown').describe('Includes colorspace metadata in the output.'),
  ),
  'ColorSpaceSettings?': type(H265ColorSpaceSettingsSchema).and(
    type('unknown').describe('Color Space settings'),
  ),
  'FilterSettings?': type(H265FilterSettingsSchema).and(
    type('unknown').describe('Optional filters that you can apply to an encode.'),
  ),
  'FixedAfd?': type(FixedAfdSchema).and(
    type('unknown').describe(
      "Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.",
    ),
  ),
  'FlickerAq?': type(H265FlickerAqSchema).and(
    type('unknown').describe(
      "If set to enabled, adjust quantization within each frame to reduce flicker or 'pop' on I-frames.",
    ),
  ),
  FramerateDenominator: type(IntegerMin1Max3003Schema).and(
    type('unknown').describe('Framerate denominator.'),
  ),
  FramerateNumerator: type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.',
    ),
  ),
  'GopClosedCadence?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
    ),
  ),
  'GopSize?': type(DoubleSchema).and(
    type('unknown').describe(
      'GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.\nIf gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.',
    ),
  ),
  'GopSizeUnits?': type(H265GopSizeUnitsSchema).and(
    type('unknown').describe(
      'Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run time.',
    ),
  ),
  'Level?': type(H265LevelSchema).and(type('unknown').describe('H.265 Level.')),
  'LookAheadRateControl?': type(H265LookAheadRateControlSchema).and(
    type('unknown').describe(
      'Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.',
    ),
  ),
  'MaxBitrate?': type(IntegerMin100000Max40000000Schema).and(
    type('unknown').describe('For QVBR: See the tooltip for Quality level'),
  ),
  'MinIInterval?': type(IntegerMin0Max30Schema).and(
    type('unknown').describe(
      'Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1',
    ),
  ),
  'ParDenominator?': type(IntegerMin1Schema).and(
    type('unknown').describe('Pixel Aspect Ratio denominator.'),
  ),
  'ParNumerator?': type(IntegerMin1Schema).and(
    type('unknown').describe('Pixel Aspect Ratio numerator.'),
  ),
  'Profile?': type(H265ProfileSchema).and(type('unknown').describe('H.265 Profile.')),
  'QvbrQualityLevel?': type(IntegerMin1Max10Schema).and(
    type('unknown').describe(
      'Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. Set values for the QVBR quality level field and Max bitrate field that suit your most important viewing devices. Recommended values are:\n- Primary screen: Quality level: 8 to 10. Max bitrate: 4M\n- PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M\n- Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M',
    ),
  ),
  'RateControlMode?': type(H265RateControlModeSchema).and(
    type('unknown').describe(
      'Rate control mode.\n\nQVBR: Quality will match the specified quality level except when it is constrained by the\nmaximum bitrate.  Recommended if you or your viewers pay for bandwidth.\n\nCBR: Quality varies, depending on the video complexity. Recommended only if you distribute\nyour assets to devices that cannot handle variable bitrates.\n\nMultiplex: This rate control mode is only supported (and is required) when the video is being\ndelivered to a MediaLive Multiplex in which case the rate control configuration is controlled\nby the properties within the Multiplex Program.',
    ),
  ),
  'ScanType?': type(H265ScanTypeSchema).and(
    type('unknown').describe(
      'Sets the scan type of the output to progressive or top-field-first interlaced.',
    ),
  ),
  'SceneChangeDetect?': type(H265SceneChangeDetectSchema).and(
    type('unknown').describe('Scene change detection.'),
  ),
  'Slices?': type(IntegerMin1Max16Schema).and(
    type('unknown').describe(
      'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.\nThis field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.',
    ),
  ),
  'Tier?': type(H265TierSchema).and(type('unknown').describe('H.265 Tier.')),
  'TimecodeInsertion?': type(H265TimecodeInsertionBehaviorSchema).and(
    type('unknown').describe(
      "Determines how timecodes should be inserted into the video elementary stream.\n- 'disabled': Do not include timecodes\n- 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config",
    ),
  ),
  'TimecodeBurninSettings?': type(TimecodeBurninSettingsSchema).and(
    type('unknown').describe('Timecode burn-in settings'),
  ),
}).describe('H265 Settings')

export type H265Settings = typeof H265SettingsSchema.infer

export const Mpeg2AdaptiveQuantizationSchema = type(
  "'AUTO' | 'HIGH' | 'LOW' | 'MEDIUM' | 'OFF'",
).describe('Mpeg2 Adaptive Quantization')

export type Mpeg2AdaptiveQuantization = typeof Mpeg2AdaptiveQuantizationSchema.infer

export const Mpeg2ColorMetadataSchema = type("'IGNORE' | 'INSERT'").describe('Mpeg2 Color Metadata')

export type Mpeg2ColorMetadata = typeof Mpeg2ColorMetadataSchema.infer

export const Mpeg2ColorSpaceSchema = type("'AUTO' | 'PASSTHROUGH'").describe('Mpeg2 Color Space')

export type Mpeg2ColorSpace = typeof Mpeg2ColorSpaceSchema.infer

export const Mpeg2DisplayRatioSchema = type("'DISPLAYRATIO16X9' | 'DISPLAYRATIO4X3'").describe(
  'Mpeg2 Display Ratio',
)

export type Mpeg2DisplayRatio = typeof Mpeg2DisplayRatioSchema.infer

export const Mpeg2FilterSettingsSchema = type({
  'TemporalFilterSettings?': type(TemporalFilterSettingsSchema).and('unknown'),
}).describe('Mpeg2 Filter Settings')

export type Mpeg2FilterSettings = typeof Mpeg2FilterSettingsSchema.infer

export const Mpeg2GopSizeUnitsSchema = type("'FRAMES' | 'SECONDS'").describe('Mpeg2 Gop Size Units')

export type Mpeg2GopSizeUnits = typeof Mpeg2GopSizeUnitsSchema.infer

export const Mpeg2ScanTypeSchema = type("'INTERLACED' | 'PROGRESSIVE'").describe('Mpeg2 Scan Type')

export type Mpeg2ScanType = typeof Mpeg2ScanTypeSchema.infer

export const Mpeg2SubGopLengthSchema = type("'DYNAMIC' | 'FIXED'").describe('Mpeg2 Sub Gop Length')

export type Mpeg2SubGopLength = typeof Mpeg2SubGopLengthSchema.infer

export const Mpeg2TimecodeInsertionBehaviorSchema = type("'DISABLED' | 'GOP_TIMECODE'").describe(
  'Mpeg2 Timecode Insertion Behavior',
)

export type Mpeg2TimecodeInsertionBehavior = typeof Mpeg2TimecodeInsertionBehaviorSchema.infer

export const Mpeg2SettingsSchema = type({
  'AdaptiveQuantization?': type(Mpeg2AdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'Choose Off to disable adaptive quantization. Or choose another value to enable the quantizer and set its strength. The strengths are: Auto, Off, Low, Medium, High. When you enable this field, MediaLive allows intra-frame quantizers to vary, which might improve visual quality.',
    ),
  ),
  'AfdSignaling?': type(AfdSignalingSchema).and(
    type('unknown').describe(
      'Indicates the AFD values that MediaLive will write into the video encode. If you do not know what AFD signaling is, or if your downstream system has not given you guidance, choose AUTO.\nAUTO: MediaLive will try to preserve the input AFD value (in cases where multiple AFD values are valid).\nFIXED: MediaLive will use the value you specify in fixedAFD.',
    ),
  ),
  'ColorMetadata?': type(Mpeg2ColorMetadataSchema).and(
    type('unknown').describe(
      'Specifies whether to include the color space metadata. The metadata describes the color space that applies to the video (the colorSpace field). We recommend that you insert the metadata.',
    ),
  ),
  'ColorSpace?': type(Mpeg2ColorSpaceSchema).and(
    type('unknown').describe(
      'Choose the type of color space conversion to apply to the output. For detailed information on setting up both the input and the output to obtain the desired color space in the output, see the section on \\"MediaLive Features - Video - color space\\" in the MediaLive User Guide.\nPASSTHROUGH: Keep the color space of the input content - do not convert it.\nAUTO:Convert all content that is SD to rec 601, and convert all content that is HD to rec 709.',
    ),
  ),
  'DisplayAspectRatio?': type(Mpeg2DisplayRatioSchema).and(
    type('unknown').describe('Sets the pixel aspect ratio for the encode.'),
  ),
  'FilterSettings?': type(Mpeg2FilterSettingsSchema).and(
    type('unknown').describe(
      'Optionally specify a noise reduction filter, which can improve quality of compressed content. If you do not choose a filter, no filter will be applied.\nTEMPORAL: This filter is useful for both source content that is noisy (when it has excessive digital artifacts) and source content that is clean.\nWhen the content is noisy, the filter cleans up the source content before the encoding phase, with these two effects: First, it improves the output video quality because the content has been cleaned up. Secondly, it decreases the bandwidth because MediaLive does not waste bits on encoding noise.\nWhen the content is reasonably clean, the filter tends to decrease the bitrate.',
    ),
  ),
  'FixedAfd?': type(FixedAfdSchema).and(
    type('unknown').describe(
      'Complete this field only when afdSignaling is set to FIXED. Enter the AFD value (4 bits) to write on all frames of the video encode.',
    ),
  ),
  FramerateDenominator: type(IntegerMin1Schema).and(
    type('unknown').describe(
      'description": "The framerate denominator. For example, 1001. The framerate is the numerator divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.',
    ),
  ),
  FramerateNumerator: type(IntegerMin1Schema).and(
    type('unknown').describe(
      'The framerate numerator. For example, 24000. The framerate is the numerator divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.',
    ),
  ),
  'GopClosedCadence?': type(IntegerMin0Schema).and(
    type('unknown').describe('MPEG2: default is open GOP.'),
  ),
  'GopNumBFrames?': type(IntegerMin0Max7Schema).and(
    type('unknown').describe(
      'Relates to the GOP structure. The number of B-frames between reference frames. If you do not know what a B-frame is, use the default.',
    ),
  ),
  'GopSize?': type(DoubleSchema).and(
    type('unknown').describe(
      'Relates to the GOP structure. The GOP size (keyframe interval) in the units specified in gopSizeUnits. If you do not know what GOP is, use the default.\nIf gopSizeUnits is frames, then the gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, the gopSize must be greater than 0, but does not need to be an integer.',
    ),
  ),
  'GopSizeUnits?': type(Mpeg2GopSizeUnitsSchema).and(
    type('unknown').describe(
      'Relates to the GOP structure. Specifies whether the gopSize is specified in frames or seconds. If you do not plan to change the default gopSize, leave the default. If you specify SECONDS, MediaLive will internally convert the gop size to a frame count.',
    ),
  ),
  'ScanType?': type(Mpeg2ScanTypeSchema).and(
    type('unknown').describe(
      'Set the scan type of the output to PROGRESSIVE or INTERLACED (top field first).',
    ),
  ),
  'SubgopLength?': type(Mpeg2SubGopLengthSchema).and(
    type('unknown').describe(
      'Relates to the GOP structure. If you do not know what GOP is, use the default.\nFIXED: Set the number of B-frames in each sub-GOP to the value in gopNumBFrames.\nDYNAMIC: Let MediaLive optimize the number of B-frames in each sub-GOP, to improve visual quality.',
    ),
  ),
  'TimecodeInsertion?': type(Mpeg2TimecodeInsertionBehaviorSchema).and(
    type('unknown').describe(
      'Determines how MediaLive inserts timecodes in the output video. For detailed information about setting up the input and the output for a timecode, see the section on \\"MediaLive Features - Timecode configuration\\" in the MediaLive User Guide.\nDISABLED: do not include timecodes.\nGOP_TIMECODE: Include timecode metadata in the GOP header.',
    ),
  ),
  'TimecodeBurninSettings?': type(TimecodeBurninSettingsSchema).and(
    type('unknown').describe('Timecode burn-in settings'),
  ),
}).describe('Mpeg2 Settings')

export type Mpeg2Settings = typeof Mpeg2SettingsSchema.infer

export const VideoCodecSettingsSchema = type({
  'FrameCaptureSettings?': type(FrameCaptureSettingsSchema).and('unknown'),
  'H264Settings?': type(H264SettingsSchema).and('unknown'),
  'H265Settings?': type(H265SettingsSchema).and('unknown'),
  'Mpeg2Settings?': type(Mpeg2SettingsSchema).and('unknown'),
}).describe('Video Codec Settings')

export type VideoCodecSettings = typeof VideoCodecSettingsSchema.infer

export const VideoDescriptionRespondToAfdSchema = type(
  "'NONE' | 'PASSTHROUGH' | 'RESPOND'",
).describe('Video Description Respond To Afd')

export type VideoDescriptionRespondToAfd = typeof VideoDescriptionRespondToAfdSchema.infer

export const VideoDescriptionScalingBehaviorSchema = type(
  "'DEFAULT' | 'STRETCH_TO_OUTPUT'",
).describe('Video Description Scaling Behavior')

export type VideoDescriptionScalingBehavior = typeof VideoDescriptionScalingBehaviorSchema.infer

export const VideoDescriptionSchema = type({
  'CodecSettings?': type(VideoCodecSettingsSchema).and(
    type('unknown').describe('Video codec settings.'),
  ),
  'Height?': type(IntegerSchema).and(
    type('unknown').describe(
      'Output video height, in pixels. Must be an even number. For most codecs, you can leave this field and width blank in order to use the height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec, height and width are required.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of this VideoDescription. Outputs will use this name to uniquely identify this Description.  Description names should be unique within this Live Event.',
    ),
  ),
  'RespondToAfd?': type(VideoDescriptionRespondToAfdSchema).and(
    type('unknown').describe(
      'Indicates how MediaLive will respond to the AFD values that might be in the input video. If you do not know what AFD signaling is, or if your downstream system has not given you guidance, choose PASSTHROUGH.\nRESPOND: MediaLive clips the input video using a formula that uses the AFD values (configured in afdSignaling ), the input display aspect ratio, and the output display aspect ratio. MediaLive also includes the AFD values in the output, unless the codec for this encode is FRAME_CAPTURE.\nPASSTHROUGH: MediaLive ignores the AFD values and does not clip the video. But MediaLive does include the values in the output.\nNONE: MediaLive does not clip the input video and does not include the AFD values in the output',
    ),
  ),
  'ScalingBehavior?': type(VideoDescriptionScalingBehaviorSchema).and(
    type('unknown').describe(
      'STRETCH_TO_OUTPUT configures the output position to stretch the video to the specified output resolution (height and width). This option will override any position value. DEFAULT may insert black boxes (pillar boxes or letter boxes) around the video to provide the specified output resolution.',
    ),
  ),
  'Sharpness?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Changes the strength of the anti-alias filter used for scaling. 0 is the softest setting, 100 is the sharpest. A setting of 50 is recommended for most content.',
    ),
  ),
  'Width?': type(IntegerSchema).and(
    type('unknown').describe(
      'Output video width, in pixels. Must be an even number. For most codecs, you can leave this field and height blank in order to use the height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec, height and width are required.',
    ),
  ),
}).describe('Video settings for this stream.')

export type VideoDescription = typeof VideoDescriptionSchema.infer

export const ListOfVideoDescriptionSchema = type(VideoDescriptionSchema)
  .array()
  .describe('Placeholder documentation for __listOfVideoDescription')

export type ListOfVideoDescription = typeof ListOfVideoDescriptionSchema.infer

export const EncoderSettingsSchema = type({
  AudioDescriptions: type(ListOfAudioDescriptionSchema).and('unknown'),
  'AvailBlanking?': type(AvailBlankingSchema).and(
    type('unknown').describe('Settings for ad avail blanking.'),
  ),
  'AvailConfiguration?': type(AvailConfigurationSchema).and(
    type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
  ),
  'BlackoutSlate?': type(BlackoutSlateSchema).and(
    type('unknown').describe('Settings for blackout slate.'),
  ),
  'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
    type('unknown').describe('Settings for caption decriptions'),
  ),
  'FeatureActivations?': type(FeatureActivationsSchema).and(
    type('unknown').describe('Feature Activations'),
  ),
  'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
    type('unknown').describe('Configuration settings that apply to the event as a whole.'),
  ),
  'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
    type('unknown').describe('Settings for motion graphics.'),
  ),
  'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
    type('unknown').describe('Nielsen configuration settings.'),
  ),
  OutputGroups: type(ListOfOutputGroupSchema).and('unknown'),
  TimecodeConfig: type(TimecodeConfigSchema).and(
    type('unknown').describe(
      'Contains settings used to acquire and adjust timecode information from inputs.',
    ),
  ),
  VideoDescriptions: type(ListOfVideoDescriptionSchema).and('unknown'),
}).describe('Encoder Settings')

export type EncoderSettings = typeof EncoderSettingsSchema.infer

export const AudioSilenceFailoverSettingsSchema = type({
  AudioSelectorName: type(StringSchema).and(
    type('unknown').describe(
      "The name of the audio selector in the input that MediaLive should monitor to detect silence. Select your most important rendition. If you didn't create an audio selector in this input, leave blank.",
    ),
  ),
  'AudioSilenceThresholdMsec?': type(IntegerMin1000Schema).and(
    type('unknown').describe(
      'The amount of time (in milliseconds) that the active input must be silent before automatic input failover occurs. Silence is defined as audio loss or audio quieter than -50 dBFS.',
    ),
  ),
}).describe('Placeholder documentation for AudioSilenceFailoverSettings')

export type AudioSilenceFailoverSettings = typeof AudioSilenceFailoverSettingsSchema.infer

export const IntegerMin100Schema = type('number.integer >= 100').describe(
  'Placeholder documentation for __integerMin100',
)

export type IntegerMin100 = typeof IntegerMin100Schema.infer

export const InputLossFailoverSettingsSchema = type({
  'InputLossThresholdMsec?': type(IntegerMin100Schema).and(
    type('unknown').describe(
      'The amount of time (in milliseconds) that no input is detected. After that time, an input failover will occur.',
    ),
  ),
}).describe(
  'MediaLive will perform a failover if content is not detected in this input for the specified period.',
)

export type InputLossFailoverSettings = typeof InputLossFailoverSettingsSchema.infer

export const DoubleMin0Max1Schema = type('number').describe(
  'Placeholder documentation for __doubleMin0Max1',
)

export type DoubleMin0Max1 = typeof DoubleMin0Max1Schema.infer

export const VideoBlackFailoverSettingsSchema = type({
  'BlackDetectThreshold?': type(DoubleMin0Max1Schema).and(
    type('unknown').describe(
      "A value used in calculating the threshold below which MediaLive considers a pixel to be 'black'. For the input to be considered black, every pixel in a frame must be below this threshold. The threshold is calculated as a percentage (expressed as a decimal) of white. Therefore .1 means 10% white (or 90% black). Note how the formula works for any color depth. For example, if you set this field to 0.1 in 10-bit color depth: (1023*0.1=102.3), which means a pixel value of 102 or less is 'black'. If you set this field to .1 in an 8-bit color depth: (255*0.1=25.5), which means a pixel value of 25 or less is 'black'. The range is 0.0 to 1.0, with any number of decimal places.",
    ),
  ),
  'VideoBlackThresholdMsec?': type(IntegerMin1000Schema).and(
    type('unknown').describe(
      'The amount of time (in milliseconds) that the active input must be black before automatic input failover occurs.',
    ),
  ),
}).describe('Placeholder documentation for VideoBlackFailoverSettings')

export type VideoBlackFailoverSettings = typeof VideoBlackFailoverSettingsSchema.infer

export const FailoverConditionSettingsSchema = type({
  'AudioSilenceSettings?': type(AudioSilenceFailoverSettingsSchema).and(
    type('unknown').describe(
      'MediaLive will perform a failover if the specified audio selector is silent for the specified period.',
    ),
  ),
  'InputLossSettings?': type(InputLossFailoverSettingsSchema).and(
    type('unknown').describe(
      'MediaLive will perform a failover if content is not detected in this input for the specified period.',
    ),
  ),
  'VideoBlackSettings?': type(VideoBlackFailoverSettingsSchema).and(
    type('unknown').describe(
      'MediaLive will perform a failover if content is considered black for the specified period.',
    ),
  ),
}).describe('Settings for one failover condition.')

export type FailoverConditionSettings = typeof FailoverConditionSettingsSchema.infer

export const FailoverConditionSchema = type({
  'FailoverConditionSettings?': type(FailoverConditionSettingsSchema).and(
    type('unknown').describe('Failover condition type-specific settings.'),
  ),
}).describe(
  'Failover Condition settings. There can be multiple failover conditions inside AutomaticInputFailoverSettings.',
)

export type FailoverCondition = typeof FailoverConditionSchema.infer

export const ListOfFailoverConditionSchema = type(FailoverConditionSchema)
  .array()
  .describe('Placeholder documentation for __listOfFailoverCondition')

export type ListOfFailoverCondition = typeof ListOfFailoverConditionSchema.infer

export const InputPreferenceSchema = type(
  "'EQUAL_INPUT_PREFERENCE' | 'PRIMARY_INPUT_PREFERRED'",
).describe(
  'Input preference when deciding which input to make active when a previously failed input has recovered.\nIf \\"EQUAL_INPUT_PREFERENCE\\", then the active input will stay active as long as it is healthy.\nIf \\"PRIMARY_INPUT_PREFERRED\\", then always switch back to the primary input when it is healthy.\n',
)

export type InputPreference = typeof InputPreferenceSchema.infer

export const AutomaticInputFailoverSettingsSchema = type({
  'ErrorClearTimeMsec?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'This clear time defines the requirement a recovered input must meet to be considered healthy. The input must have no failover conditions for this length of time. Enter a time in milliseconds. This value is particularly important if the input_preference for the failover pair is set to PRIMARY_INPUT_PREFERRED, because after this time, MediaLive will switch back to the primary input.',
    ),
  ),
  'FailoverConditions?': type(ListOfFailoverConditionSchema).and(
    type('unknown').describe(
      'A list of failover conditions. If any of these conditions occur, MediaLive will perform a failover to the other input.',
    ),
  ),
  'InputPreference?': type(InputPreferenceSchema).and(
    type('unknown').describe(
      'Input preference when deciding which input to make active when a previously failed input has recovered.',
    ),
  ),
  SecondaryInputId: type(StringSchema).and(
    type('unknown').describe(
      'The input ID of the secondary input in the automatic input failover pair.',
    ),
  ),
}).describe('The settings for Automatic Input Failover.')

export type AutomaticInputFailoverSettings = typeof AutomaticInputFailoverSettingsSchema.infer

export const AudioHlsRenditionSelectionSchema = type({
  GroupId: type(StringMin1Schema).and(
    type('unknown').describe(
      'Specifies the GROUP-ID in the #EXT-X-MEDIA tag of the target HLS audio rendition.',
    ),
  ),
  Name: type(StringMin1Schema).and(
    type('unknown').describe(
      'Specifies the NAME in the #EXT-X-MEDIA tag of the target HLS audio rendition.',
    ),
  ),
}).describe('Audio Hls Rendition Selection')

export type AudioHlsRenditionSelection = typeof AudioHlsRenditionSelectionSchema.infer

export const AudioLanguageSelectionPolicySchema = type("'LOOSE' | 'STRICT'").describe(
  'Audio Language Selection Policy',
)

export type AudioLanguageSelectionPolicy = typeof AudioLanguageSelectionPolicySchema.infer

export const AudioLanguageSelectionSchema = type({
  LanguageCode: type(StringSchema).and(
    type('unknown').describe(
      'Selects a specific three-letter language code from within an audio source.',
    ),
  ),
  'LanguageSelectionPolicy?': type(AudioLanguageSelectionPolicySchema).and(
    type('unknown').describe(
      'When set to "strict", the transport stream demux strictly identifies audio streams by their language descriptor. If a PMT update occurs such that an audio stream matching the initially selected language is no longer present then mute will be encoded until the language returns. If "loose", then on a PMT update the demux will choose another audio stream in the program with the same stream type if it can\'t find one with the same language.',
    ),
  ),
}).describe('Audio Language Selection')

export type AudioLanguageSelection = typeof AudioLanguageSelectionSchema.infer

export const IntegerMin0Max8191Schema = type(
  'number.integer >= 0 & number.integer <= 8191',
).describe('Placeholder documentation for __integerMin0Max8191')

export type IntegerMin0Max8191 = typeof IntegerMin0Max8191Schema.infer

export const AudioPidSelectionSchema = type({
  Pid: type(IntegerMin0Max8191Schema).and(
    type('unknown').describe('Selects a specific PID from within a source.'),
  ),
}).describe('Audio Pid Selection')

export type AudioPidSelection = typeof AudioPidSelectionSchema.infer

export const AudioTrackSchema = type({
  Track: type(IntegerMin1Schema).and(
    type('unknown').describe('1-based integer value that maps to a specific audio track'),
  ),
}).describe('Audio Track')

export type AudioTrack = typeof AudioTrackSchema.infer

export const ListOfAudioTrackSchema = type(AudioTrackSchema)
  .array()
  .describe('Placeholder documentation for __listOfAudioTrack')

export type ListOfAudioTrack = typeof ListOfAudioTrackSchema.infer

export const DolbyEProgramSelectionSchema = type(
  "'ALL_CHANNELS' | 'PROGRAM_1' | 'PROGRAM_2' | 'PROGRAM_3' | 'PROGRAM_4' | 'PROGRAM_5' | 'PROGRAM_6' | 'PROGRAM_7' | 'PROGRAM_8'",
).describe('Dolby EProgram Selection')

export type DolbyEProgramSelection = typeof DolbyEProgramSelectionSchema.infer

export const AudioDolbyEDecodeSchema = type({
  ProgramSelection: type(DolbyEProgramSelectionSchema).and(
    type('unknown').describe(
      'Applies only to Dolby E. Enter the program ID (according to the metadata in the audio) of the Dolby E program to extract from the specified track. One program extracted per audio selector. To select multiple programs, create multiple selectors with the same Track and different Program numbers. “All channels” means to ignore the program IDs and include all the channels in this selector; useful if metadata is known to be incorrect.',
    ),
  ),
}).describe('Audio Dolby EDecode')

export type AudioDolbyEDecode = typeof AudioDolbyEDecodeSchema.infer

export const AudioTrackSelectionSchema = type({
  Tracks: type(ListOfAudioTrackSchema).and(
    type('unknown').describe('Selects one or more unique audio tracks from within a source.'),
  ),
  'DolbyEDecode?': type(AudioDolbyEDecodeSchema).and(
    type('unknown').describe(
      'Configure decoding options for Dolby E streams - these should be Dolby E frames carried in PCM streams tagged with SMPTE-337',
    ),
  ),
}).describe('Audio Track Selection')

export type AudioTrackSelection = typeof AudioTrackSelectionSchema.infer

export const AudioSelectorSettingsSchema = type({
  'AudioHlsRenditionSelection?': type(AudioHlsRenditionSelectionSchema).and('unknown'),
  'AudioLanguageSelection?': type(AudioLanguageSelectionSchema).and('unknown'),
  'AudioPidSelection?': type(AudioPidSelectionSchema).and('unknown'),
  'AudioTrackSelection?': type(AudioTrackSelectionSchema).and('unknown'),
}).describe('Audio Selector Settings')

export type AudioSelectorSettings = typeof AudioSelectorSettingsSchema.infer

export const AudioSelectorSchema = type({
  Name: type(StringMin1Schema).and(
    type('unknown').describe(
      'The name of this AudioSelector. AudioDescriptions will use this name to uniquely identify this Selector.  Selector names should be unique per input.',
    ),
  ),
  'SelectorSettings?': type(AudioSelectorSettingsSchema).and(
    type('unknown').describe('The audio selector settings.'),
  ),
}).describe('Audio Selector')

export type AudioSelector = typeof AudioSelectorSchema.infer

export const ListOfAudioSelectorSchema = type(AudioSelectorSchema)
  .array()
  .describe('Placeholder documentation for __listOfAudioSelector')

export type ListOfAudioSelector = typeof ListOfAudioSelectorSchema.infer

export const AncillarySourceSettingsSchema = type({
  'SourceAncillaryChannelNumber?': type(IntegerMin1Max4Schema).and(
    type('unknown').describe(
      'Specifies the number (1 to 4) of the captions channel you want to extract from the ancillary captions. If you plan to convert the ancillary captions to another format, complete this field. If you plan to choose Embedded as the captions destination in the output (to pass through all the channels in the ancillary captions), leave this field blank because MediaLive ignores the field.',
    ),
  ),
}).describe('Ancillary Source Settings')

export type AncillarySourceSettings = typeof AncillarySourceSettingsSchema.infer

export const AribSourceSettingsSchema = type({}).describe('Arib Source Settings')

export type AribSourceSettings = typeof AribSourceSettingsSchema.infer

export const DvbSubOcrLanguageSchema = type(
  "'DEU' | 'ENG' | 'FRA' | 'NLD' | 'POR' | 'SPA'",
).describe('Dvb Sub Ocr Language')

export type DvbSubOcrLanguage = typeof DvbSubOcrLanguageSchema.infer

export const DvbSubSourceSettingsSchema = type({
  'OcrLanguage?': type(DvbSubOcrLanguageSchema).and(
    type('unknown').describe(
      'If you will configure a WebVTT caption description that references this caption selector, use this field to\nprovide the language to consider when translating the image-based source to text.',
    ),
  ),
  'Pid?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'When using DVB-Sub with Burn-In or SMPTE-TT, use this PID for the source content. Unused for DVB-Sub passthrough. All DVB-Sub content is passed through, regardless of selectors.',
    ),
  ),
}).describe('Dvb Sub Source Settings')

export type DvbSubSourceSettings = typeof DvbSubSourceSettingsSchema.infer

export const EmbeddedConvert608To708Schema = type("'DISABLED' | 'UPCONVERT'").describe(
  'Embedded Convert608 To708',
)

export type EmbeddedConvert608To708 = typeof EmbeddedConvert608To708Schema.infer

export const EmbeddedScte20DetectionSchema = type("'AUTO' | 'OFF'").describe(
  'Embedded Scte20 Detection',
)

export type EmbeddedScte20Detection = typeof EmbeddedScte20DetectionSchema.infer

export const IntegerMin1Max5Schema = type('number.integer >= 1 & number.integer <= 5').describe(
  'Placeholder documentation for __integerMin1Max5',
)

export type IntegerMin1Max5 = typeof IntegerMin1Max5Schema.infer

export const EmbeddedSourceSettingsSchema = type({
  'Convert608To708?': type(EmbeddedConvert608To708Schema).and(
    type('unknown').describe(
      'If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708 wrapper as well as translated into 708. 708 data present in the source content will be discarded.',
    ),
  ),
  'Scte20Detection?': type(EmbeddedScte20DetectionSchema).and(
    type('unknown').describe(
      'Set to "auto" to handle streams with intermittent and/or non-aligned SCTE-20 and Embedded captions.',
    ),
  ),
  'Source608ChannelNumber?': type(IntegerMin1Max4Schema).and(
    type('unknown').describe(
      'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
    ),
  ),
  'Source608TrackNumber?': type(IntegerMin1Max5Schema).and(
    type('unknown').describe('This field is unused and deprecated.'),
  ),
}).describe('Embedded Source Settings')

export type EmbeddedSourceSettings = typeof EmbeddedSourceSettingsSchema.infer

export const Scte20Convert608To708Schema = type("'DISABLED' | 'UPCONVERT'").describe(
  'Scte20 Convert608 To708',
)

export type Scte20Convert608To708 = typeof Scte20Convert608To708Schema.infer

export const Scte20SourceSettingsSchema = type({
  'Convert608To708?': type(Scte20Convert608To708Schema).and(
    type('unknown').describe(
      'If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708 wrapper as well as translated into 708. 708 data present in the source content will be discarded.',
    ),
  ),
  'Source608ChannelNumber?': type(IntegerMin1Max4Schema).and(
    type('unknown').describe(
      'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
    ),
  ),
}).describe('Scte20 Source Settings')

export type Scte20SourceSettings = typeof Scte20SourceSettingsSchema.infer

export const Scte27OcrLanguageSchema = type(
  "'DEU' | 'ENG' | 'FRA' | 'NLD' | 'POR' | 'SPA'",
).describe('Scte27 Ocr Language')

export type Scte27OcrLanguage = typeof Scte27OcrLanguageSchema.infer

export const Scte27SourceSettingsSchema = type({
  'OcrLanguage?': type(Scte27OcrLanguageSchema).and(
    type('unknown').describe(
      'If you will configure a WebVTT caption description that references this caption selector, use this field to\nprovide the language to consider when translating the image-based source to text.',
    ),
  ),
  'Pid?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'The pid field is used in conjunction with the caption selector languageCode field as follows:\n  - Specify PID and Language: Extracts captions from that PID; the language is "informational".\n  - Specify PID and omit Language: Extracts the specified PID.\n  - Omit PID and specify Language: Extracts the specified language, whichever PID that happens to be.\n  - Omit PID and omit Language: Valid only if source is DVB-Sub that is being passed through; all languages will be passed through.',
    ),
  ),
}).describe('Scte27 Source Settings')

export type Scte27SourceSettings = typeof Scte27SourceSettingsSchema.infer

export const DoubleMin0Max100Schema = type('number').describe(
  'Placeholder documentation for __doubleMin0Max100',
)

export type DoubleMin0Max100 = typeof DoubleMin0Max100Schema.infer

export const CaptionRectangleSchema = type({
  Height: type(DoubleMin0Max100Schema).and(
    type('unknown').describe(
      'See the description in leftOffset.\nFor height, specify the entire height of the rectangle as a percentage of the underlying frame height. For example, \\"80\\" means the rectangle height is 80% of the underlying frame height. The topOffset and rectangleHeight must add up to 100% or less.\nThis field corresponds to tts:extent - Y in the TTML standard.',
    ),
  ),
  LeftOffset: type(DoubleMin0Max100Schema).and(
    type('unknown').describe(
      'Applies only if you plan to convert these source captions to EBU-TT-D or TTML in an output. (Make sure to leave the default if you don\'t have either of these formats in the output.) You can define a display rectangle for the captions that is smaller than the underlying video frame. You define the rectangle by specifying the position of the left edge, top edge, bottom edge, and right edge of the rectangle, all within the underlying video frame. The units for the measurements are percentages.\nIf you specify a value for one of these fields, you must specify a value for all of them.\nFor leftOffset, specify the position of the left edge of the rectangle, as a percentage of the underlying frame width, and relative to the left edge of the frame. For example, \\"10\\" means the measurement is 10% of the underlying frame width. The rectangle left edge starts at that position from the left edge of the frame.\nThis field corresponds to tts:origin - X in the TTML standard.',
    ),
  ),
  TopOffset: type(DoubleMin0Max100Schema).and(
    type('unknown').describe(
      'See the description in leftOffset.\nFor topOffset, specify the position of the top edge of the rectangle, as a percentage of the underlying frame height, and relative to the top edge of the frame. For example, \\"10\\" means the measurement is 10% of the underlying frame height. The rectangle top edge starts at that position from the top edge of the frame.\nThis field corresponds to tts:origin - Y in the TTML standard.',
    ),
  ),
  Width: type(DoubleMin0Max100Schema).and(
    type('unknown').describe(
      'See the description in leftOffset.\nFor width, specify the entire width of the rectangle as a percentage of the underlying frame width. For example, \\"80\\" means the rectangle width is 80% of the underlying frame width. The leftOffset and rectangleWidth must add up to 100% or less.\nThis field corresponds to tts:extent - X in the TTML standard.',
    ),
  ),
}).describe('Caption Rectangle')

export type CaptionRectangle = typeof CaptionRectangleSchema.infer

export const TeletextSourceSettingsSchema = type({
  'OutputRectangle?': type(CaptionRectangleSchema).and(
    type('unknown').describe(
      'Optionally defines a region where TTML style captions will be displayed',
    ),
  ),
  'PageNumber?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the teletext page number within the data stream from which to extract captions. Range of 0x100 (256) to 0x8FF (2303). Unused for passthrough. Should be specified as a hexadecimal string with no "0x" prefix.',
    ),
  ),
}).describe('Teletext Source Settings')

export type TeletextSourceSettings = typeof TeletextSourceSettingsSchema.infer

export const CaptionSelectorSettingsSchema = type({
  'AncillarySourceSettings?': type(AncillarySourceSettingsSchema).and('unknown'),
  'AribSourceSettings?': type(AribSourceSettingsSchema).and('unknown'),
  'DvbSubSourceSettings?': type(DvbSubSourceSettingsSchema).and('unknown'),
  'EmbeddedSourceSettings?': type(EmbeddedSourceSettingsSchema).and('unknown'),
  'Scte20SourceSettings?': type(Scte20SourceSettingsSchema).and('unknown'),
  'Scte27SourceSettings?': type(Scte27SourceSettingsSchema).and('unknown'),
  'TeletextSourceSettings?': type(TeletextSourceSettingsSchema).and('unknown'),
}).describe('Caption Selector Settings')

export type CaptionSelectorSettings = typeof CaptionSelectorSettingsSchema.infer

export const CaptionSelectorSchema = type({
  'LanguageCode?': type(StringSchema).and(
    type('unknown').describe(
      'When specified this field indicates the three letter language code of the caption track to extract from the source.',
    ),
  ),
  Name: type(StringMin1Schema).and(
    type('unknown').describe(
      'Name identifier for a caption selector.  This name is used to associate this caption selector with one or more caption descriptions.  Names must be unique within an event.',
    ),
  ),
  'SelectorSettings?': type(CaptionSelectorSettingsSchema).and(
    type('unknown').describe('Caption selector settings.'),
  ),
}).describe('Caption Selector')

export type CaptionSelector = typeof CaptionSelectorSchema.infer

export const ListOfCaptionSelectorSchema = type(CaptionSelectorSchema)
  .array()
  .describe('Placeholder documentation for __listOfCaptionSelector')

export type ListOfCaptionSelector = typeof ListOfCaptionSelectorSchema.infer

export const InputDeblockFilterSchema =
  type("'DISABLED' | 'ENABLED'").describe('Input Deblock Filter')

export type InputDeblockFilter = typeof InputDeblockFilterSchema.infer

export const InputDenoiseFilterSchema =
  type("'DISABLED' | 'ENABLED'").describe('Input Denoise Filter')

export type InputDenoiseFilter = typeof InputDenoiseFilterSchema.infer

export const InputFilterSchema = type("'AUTO' | 'DISABLED' | 'FORCED'").describe('Input Filter')

export type InputFilter = typeof InputFilterSchema.infer

export const HlsScte35SourceTypeSchema =
  type("'MANIFEST' | 'SEGMENTS'").describe('Hls Scte35 Source Type')

export type HlsScte35SourceType = typeof HlsScte35SourceTypeSchema.infer

export const HlsInputSettingsSchema = type({
  'Bandwidth?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'When specified the HLS stream with the m3u8 BANDWIDTH that most closely matches this value will be chosen, otherwise the highest bandwidth stream in the m3u8 will be chosen.  The bitrate is specified in bits per second, as in an HLS manifest.',
    ),
  ),
  'BufferSegments?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'When specified, reading of the HLS input will begin this many buffer segments from the end (most recently written segment).  When not specified, the HLS input will begin with the first segment specified in the m3u8.',
    ),
  ),
  'Retries?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'The number of consecutive times that attempts to read a manifest or segment must fail before the input is considered unavailable.',
    ),
  ),
  'RetryInterval?': type(IntegerMin0Schema).and(
    type('unknown').describe(
      'The number of seconds between retries when an attempt to read a manifest or segment fails.',
    ),
  ),
  'Scte35Source?': type(HlsScte35SourceTypeSchema).and(
    type('unknown').describe(
      'Identifies the source for the SCTE-35 messages that MediaLive will ingest. Messages can be ingested from the content segments (in the stream) or from tags in the playlist (the HLS manifest). MediaLive ignores SCTE-35 information in the source that is not selected.',
    ),
  ),
}).describe('Hls Input Settings')

export type HlsInputSettings = typeof HlsInputSettingsSchema.infer

export const NetworkInputServerValidationSchema = type(
  "'CHECK_CRYPTOGRAPHY_AND_VALIDATE_NAME' | 'CHECK_CRYPTOGRAPHY_ONLY'",
).describe('Network Input Server Validation')

export type NetworkInputServerValidation = typeof NetworkInputServerValidationSchema.infer

export const NetworkInputSettingsSchema = type({
  'HlsInputSettings?': type(HlsInputSettingsSchema).and(
    type('unknown').describe('Specifies HLS input settings when the uri is for a HLS manifest.'),
  ),
  'ServerValidation?': type(NetworkInputServerValidationSchema).and(
    type('unknown').describe(
      "Check HTTPS server certificates. When set to checkCryptographyOnly, cryptography in the certificate will be checked, but not the server's name. Certain subdomains (notably S3 buckets that use dots in the bucket name) do not strictly match the corresponding certificate's wildcard pattern and would otherwise cause the event to error. This setting is ignored for protocols that do not use https.",
    ),
  ),
}).describe(
  'Network source to transcode. Must be accessible to the Elemental Live node that is running the live event through a network connection.',
)

export type NetworkInputSettings = typeof NetworkInputSettingsSchema.infer

export const IntegerMin32Max8191Schema = type(
  'number.integer >= 32 & number.integer <= 8191',
).describe('Placeholder documentation for __integerMin32Max8191')

export type IntegerMin32Max8191 = typeof IntegerMin32Max8191Schema.infer

export const Smpte2038DataPreferenceSchema = type("'IGNORE' | 'PREFER'").describe(
  'Smpte2038 Data Preference',
)

export type Smpte2038DataPreference = typeof Smpte2038DataPreferenceSchema.infer

export const InputSourceEndBehaviorSchema = type("'CONTINUE' | 'LOOP'").describe(
  'Input Source End Behavior',
)

export type InputSourceEndBehavior = typeof InputSourceEndBehaviorSchema.infer

export const VideoSelectorColorSpaceSchema = type(
  "'FOLLOW' | 'HDR10' | 'HLG_2020' | 'REC_601' | 'REC_709'",
).describe('Video Selector Color Space')

export type VideoSelectorColorSpace = typeof VideoSelectorColorSpaceSchema.infer

export const VideoSelectorColorSpaceSettingsSchema = type({
  'Hdr10Settings?': type(Hdr10SettingsSchema).and('unknown'),
}).describe('Video Selector Color Space Settings')

export type VideoSelectorColorSpaceSettings = typeof VideoSelectorColorSpaceSettingsSchema.infer

export const VideoSelectorColorSpaceUsageSchema = type("'FALLBACK' | 'FORCE'").describe(
  'Video Selector Color Space Usage',
)

export type VideoSelectorColorSpaceUsage = typeof VideoSelectorColorSpaceUsageSchema.infer

export const VideoSelectorPidSchema = type({
  'Pid?': type(IntegerMin0Max8191Schema).and(
    type('unknown').describe('Selects a specific PID from within a video source.'),
  ),
}).describe('Video Selector Pid')

export type VideoSelectorPid = typeof VideoSelectorPidSchema.infer

export const VideoSelectorProgramIdSchema = type({
  'ProgramId?': type(IntegerMin0Max65536Schema).and(
    type('unknown').describe(
      "Selects a specific program from within a multi-program transport stream. If the program doesn't exist, the first program within the transport stream will be selected by default.",
    ),
  ),
}).describe('Video Selector Program Id')

export type VideoSelectorProgramId = typeof VideoSelectorProgramIdSchema.infer

export const VideoSelectorSettingsSchema = type({
  'VideoSelectorPid?': type(VideoSelectorPidSchema).and('unknown'),
  'VideoSelectorProgramId?': type(VideoSelectorProgramIdSchema).and('unknown'),
}).describe('Video Selector Settings')

export type VideoSelectorSettings = typeof VideoSelectorSettingsSchema.infer

export const VideoSelectorSchema = type({
  'ColorSpace?': type(VideoSelectorColorSpaceSchema).and(
    type('unknown').describe(
      "Specifies the color space of an input. This setting works in tandem with colorSpaceUsage and a video description's colorSpaceSettingsChoice to determine if any conversion will be performed.",
    ),
  ),
  'ColorSpaceSettings?': type(VideoSelectorColorSpaceSettingsSchema).and(
    type('unknown').describe('Color space settings'),
  ),
  'ColorSpaceUsage?': type(VideoSelectorColorSpaceUsageSchema).and(
    type('unknown').describe(
      'Applies only if colorSpace is a value other than follow. This field controls how the value in the colorSpace field will be used. fallback means that when the input does include color space data, that data will be used, but when the input has no color space data, the value in colorSpace will be used. Choose fallback if your input is sometimes missing color space data, but when it does have color space data, that data is correct. force means to always use the value in colorSpace. Choose force if your input usually has no color space data or might have unreliable color space data.',
    ),
  ),
  'SelectorSettings?': type(VideoSelectorSettingsSchema).and(
    type('unknown').describe('The video selector settings.'),
  ),
}).describe(
  'Specifies a particular video stream within an input source. An input may have only a single video selector.',
)

export type VideoSelector = typeof VideoSelectorSchema.infer

export const InputSettingsSchema = type({
  'AudioSelectors?': type(ListOfAudioSelectorSchema).and(
    type('unknown').describe(
      'Used to select the audio stream to decode for inputs that have multiple available.',
    ),
  ),
  'CaptionSelectors?': type(ListOfCaptionSelectorSchema).and(
    type('unknown').describe(
      'Used to select the caption input to use for inputs that have multiple available.',
    ),
  ),
  'DeblockFilter?': type(InputDeblockFilterSchema).and(
    type('unknown').describe('Enable or disable the deblock filter when filtering.'),
  ),
  'DenoiseFilter?': type(InputDenoiseFilterSchema).and(
    type('unknown').describe('Enable or disable the denoise filter when filtering.'),
  ),
  'FilterStrength?': type(IntegerMin1Max5Schema).and(
    type('unknown').describe(
      'Adjusts the magnitude of filtering from 1 (minimal) to 5 (strongest).',
    ),
  ),
  'InputFilter?': type(InputFilterSchema).and(
    type('unknown').describe(
      'Turns on the filter for this input. MPEG-2 inputs have the deblocking filter enabled by default.\n1) auto - filtering will be applied depending on input type/quality\n2) disabled - no filtering will be applied to the input\n3) forced - filtering will be applied regardless of input type',
    ),
  ),
  'NetworkInputSettings?': type(NetworkInputSettingsSchema).and(
    type('unknown').describe('Input settings.'),
  ),
  'Scte35Pid?': type(IntegerMin32Max8191Schema).and(
    type('unknown').describe(
      'PID from which to read SCTE-35 messages. If left undefined, EML will select the first SCTE-35 PID found in the input.',
    ),
  ),
  'Smpte2038DataPreference?': type(Smpte2038DataPreferenceSchema).and(
    type('unknown').describe(
      'Specifies whether to extract applicable ancillary data from a SMPTE-2038 source in this input. Applicable data types are captions, timecode, AFD, and SCTE-104 messages.\n- PREFER: Extract from SMPTE-2038 if present in this input, otherwise extract from another source (if any).\n- IGNORE: Never extract any ancillary data from SMPTE-2038.',
    ),
  ),
  'SourceEndBehavior?': type(InputSourceEndBehaviorSchema).and(
    type('unknown').describe(
      'Loop input if it is a file. This allows a file input to be streamed indefinitely.',
    ),
  ),
  'VideoSelector?': type(VideoSelectorSchema).and(
    type('unknown').describe(
      'Informs which video elementary stream to decode for input types that have multiple available.',
    ),
  ),
}).describe('Live Event input parameters. There can be multiple inputs in a single Live Event.')

export type InputSettings = typeof InputSettingsSchema.infer

export const InputAttachmentSchema = type({
  'AutomaticInputFailoverSettings?': type(AutomaticInputFailoverSettingsSchema).and(
    type('unknown').describe(
      'User-specified settings for defining what the conditions are for declaring the input unhealthy and failing over to a different input.',
    ),
  ),
  'InputAttachmentName?': type(StringSchema).and(
    type('unknown').describe(
      'User-specified name for the attachment. This is required if the user wants to use this input in an input switch action.',
    ),
  ),
  'InputId?': type(StringSchema).and(type('unknown').describe('The ID of the input')),
  'InputSettings?': type(InputSettingsSchema).and(
    type('unknown').describe('Settings of an input (caption selector, etc.)'),
  ),
}).describe('Placeholder documentation for InputAttachment')

export type InputAttachment = typeof InputAttachmentSchema.infer

export const ListOfInputAttachmentSchema = type(InputAttachmentSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputAttachment')

export type ListOfInputAttachment = typeof ListOfInputAttachmentSchema.infer

export const InputCodecSchema = type("'MPEG2' | 'AVC' | 'HEVC'").describe(
  'codec in increasing order of complexity',
)

export type InputCodec = typeof InputCodecSchema.infer

export const InputMaximumBitrateSchema = type(
  "'MAX_10_MBPS' | 'MAX_20_MBPS' | 'MAX_50_MBPS'",
).describe(
  'Maximum input bitrate in megabits per second. Bitrates up to 50 Mbps are supported currently.',
)

export type InputMaximumBitrate = typeof InputMaximumBitrateSchema.infer

export const InputResolutionSchema = type("'SD' | 'HD' | 'UHD'").describe(
  'Input resolution based on lines of vertical resolution in the input; SD is less than 720 lines, HD is 720 to 1080 lines, UHD is greater than 1080 lines\n',
)

export type InputResolution = typeof InputResolutionSchema.infer

export const InputSpecificationSchema = type({
  'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
  'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
    type('unknown').describe('Maximum input bitrate, categorized coarsely'),
  ),
  'Resolution?': type(InputResolutionSchema).and(
    type('unknown').describe('Input resolution, categorized coarsely'),
  ),
}).describe('Placeholder documentation for InputSpecification')

export type InputSpecification = typeof InputSpecificationSchema.infer

export const LogLevelSchema = type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
  'The log level the user wants for their channel.',
)

export type LogLevel = typeof LogLevelSchema.infer

export const MaintenanceDaySchema = type(
  "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
).describe('The currently selected maintenance day.')

export type MaintenanceDay = typeof MaintenanceDaySchema.infer

export const MaintenanceStatusSchema = type({
  'MaintenanceDay?': type(MaintenanceDaySchema).and(
    type('unknown').describe('The currently selected maintenance day.'),
  ),
  'MaintenanceDeadline?': type(StringSchema).and(
    type('unknown').describe(
      'Maintenance is required by the displayed date and time. Date and time is in ISO.',
    ),
  ),
  'MaintenanceScheduledDate?': type(StringSchema).and(
    type('unknown').describe(
      'The currently scheduled maintenance date and time. Date and time is in ISO.',
    ),
  ),
  'MaintenanceStartTime?': type(StringSchema).and(
    type('unknown').describe('The currently selected maintenance start time. Time is in UTC.'),
  ),
}).describe('Placeholder documentation for MaintenanceStatus')

export type MaintenanceStatus = typeof MaintenanceStatusSchema.infer

export const PipelineDetailSchema = type({
  'ActiveInputAttachmentName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the active input attachment currently being ingested by this pipeline.',
    ),
  ),
  'ActiveInputSwitchActionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the input switch schedule action that occurred most recently and that resulted in the switch to the current input attachment for this pipeline.',
    ),
  ),
  'ActiveMotionGraphicsActionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the motion graphics activate action that occurred most recently and that resulted in the current graphics URI for this pipeline.',
    ),
  ),
  'ActiveMotionGraphicsUri?': type(StringSchema).and(
    type('unknown').describe(
      'The current URI being used for HTML5 motion graphics for this pipeline.',
    ),
  ),
  'PipelineId?': type(StringSchema).and(type('unknown').describe('Pipeline ID')),
}).describe('Runtime details of a pipeline when a channel is running.')

export type PipelineDetail = typeof PipelineDetailSchema.infer

export const ListOfPipelineDetailSchema = type(PipelineDetailSchema)
  .array()
  .describe('Placeholder documentation for __listOfPipelineDetail')

export type ListOfPipelineDetail = typeof ListOfPipelineDetailSchema.infer

export const ChannelStateSchema = type(
  "'CREATING' | 'CREATE_FAILED' | 'IDLE' | 'STARTING' | 'RUNNING' | 'RECOVERING' | 'STOPPING' | 'DELETING' | 'DELETED' | 'UPDATING' | 'UPDATE_FAILED'",
).describe('Placeholder documentation for ChannelState')

export type ChannelState = typeof ChannelStateSchema.infer

export const TagsSchema = type({ '[string]': StringSchema }).describe(
  'Placeholder documentation for Tags',
)

export type Tags = typeof TagsSchema.infer

export const VpcOutputSettingsDescriptionSchema = type({
  'AvailabilityZones?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The Availability Zones where the vpc subnets are located.\nThe first Availability Zone applies to the first subnet in the list of subnets.\nThe second Availability Zone applies to the second subnet.\n',
    ),
  ),
  'NetworkInterfaceIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "A list of Elastic Network Interfaces created by MediaLive in the customer's VPC\n",
    ),
  ),
  'SecurityGroupIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of up EC2 VPC security group IDs attached to the Output VPC network interfaces.\n',
    ),
  ),
  'SubnetIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
    ),
  ),
}).describe('The properties for a private VPC Output\n')

export type VpcOutputSettingsDescription = typeof VpcOutputSettingsDescriptionSchema.infer

export const ChannelSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the channel.')),
  'CdiInputSpecification?': type(CdiInputSpecificationSchema).and(
    type('unknown').describe('Specification of CDI inputs for this channel'),
  ),
  'ChannelClass?': type(ChannelClassSchema).and(
    type('unknown').describe(
      'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
    ),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and(
    type('unknown').describe(
      'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
    ),
  ),
  'EgressEndpoints?': type(ListOfChannelEgressEndpointSchema).and(
    type('unknown').describe('The endpoints where outgoing connections initiate from'),
  ),
  'EncoderSettings?': type(EncoderSettingsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the channel.')),
  'InputAttachments?': type(ListOfInputAttachmentSchema).and(
    type('unknown').describe('List of input attachments for channel.'),
  ),
  'InputSpecification?': type(InputSpecificationSchema).and(
    type('unknown').describe('Specification of network and file inputs for this channel'),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The log level being written to CloudWatch Logs.'),
  ),
  'Maintenance?': type(MaintenanceStatusSchema).and(
    type('unknown').describe('Maintenance settings for this channel.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the channel. (user-mutable)'),
  ),
  'PipelineDetails?': type(ListOfPipelineDetailSchema).and(
    type('unknown').describe('Runtime details for the pipelines of a running channel.'),
  ),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
    ),
  ),
  'State?': type(ChannelStateSchema).and('unknown'),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Vpc?': type(VpcOutputSettingsDescriptionSchema).and(
    type('unknown').describe('Settings for VPC output'),
  ),
}).describe('Placeholder documentation for Channel')

export type Channel = typeof ChannelSchema.infer

export const CreateChannelResponseSchema = type({
  'Channel?': type(ChannelSchema).and('unknown'),
}).describe('Placeholder documentation for CreateChannelResponse')

export type CreateChannelResponse = typeof CreateChannelResponseSchema.infer

export const StringPattern010920300Schema = type('string')
  .and(/^([0,1]?[0-9]|2[0-3]):00$/)
  .describe('Placeholder documentation for __stringPattern010920300')

export type StringPattern010920300 = typeof StringPattern010920300Schema.infer

export const InputDestinationVpcSchema = type({
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The availability zone of the Input destination.\n'),
  ),
  'NetworkInterfaceId?': type(StringSchema).and(
    type('unknown').describe('The network interface ID of the Input destination in the VPC.\n'),
  ),
}).describe('The properties for a VPC type input destination.')

export type InputDestinationVpc = typeof InputDestinationVpcSchema.infer

export const InputDestinationSchema = type({
  'Ip?': type(StringSchema).and(
    type('unknown').describe(
      'The system-generated static IP address of endpoint.\nIt remains fixed for the lifetime of the input.\n',
    ),
  ),
  'Port?': type(StringSchema).and(type('unknown').describe('The port number for the input.')),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      'This represents the endpoint that the customer stream will be\npushed to.\n',
    ),
  ),
  'Vpc?': type(InputDestinationVpcSchema).and('unknown'),
}).describe('The settings for a PUSH type input.')

export type InputDestination = typeof InputDestinationSchema.infer

export const ListOfInputDestinationSchema = type(InputDestinationSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputDestination')

export type ListOfInputDestination = typeof ListOfInputDestinationSchema.infer

export const InputClassSchema = type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
  'A standard input has two sources and a single pipeline input only has one.',
)

export type InputClass = typeof InputClassSchema.infer

export const InputDeviceSettingsSchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe('The unique ID for the device.')),
}).describe('Settings for an input device.')

export type InputDeviceSettings = typeof InputDeviceSettingsSchema.infer

export const ListOfInputDeviceSettingsSchema = type(InputDeviceSettingsSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputDeviceSettings')

export type ListOfInputDeviceSettings = typeof ListOfInputDeviceSettingsSchema.infer

export const InputSourceTypeSchema = type("'STATIC' | 'DYNAMIC'").describe(
  'There are two types of input sources, static and dynamic. If an input source is dynamic you can\nchange the source url of the input dynamically using an input switch action. Currently, two input types\nsupport a dynamic url at this time, MP4_FILE and TS_FILE. By default all input sources are static.\n',
)

export type InputSourceType = typeof InputSourceTypeSchema.infer

export const MediaConnectFlowSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The unique ARN of the MediaConnect Flow being used as a source.'),
  ),
}).describe('The settings for a MediaConnect Flow.')

export type MediaConnectFlow = typeof MediaConnectFlowSchema.infer

export const ListOfMediaConnectFlowSchema = type(MediaConnectFlowSchema)
  .array()
  .describe('Placeholder documentation for __listOfMediaConnectFlow')

export type ListOfMediaConnectFlow = typeof ListOfMediaConnectFlowSchema.infer

export const InputSourceSchema = type({
  'PasswordParam?': type(StringSchema).and(
    type('unknown').describe('The key used to extract the password from EC2 Parameter store.'),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "This represents the customer's source URL where stream is\npulled from.\n",
    ),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe('The username for the input source.'),
  ),
}).describe('The settings for a PULL type input.')

export type InputSource = typeof InputSourceSchema.infer

export const ListOfInputSourceSchema = type(InputSourceSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputSource')

export type ListOfInputSource = typeof ListOfInputSourceSchema.infer

export const InputStateSchema = type(
  "'CREATING' | 'DETACHED' | 'ATTACHED' | 'DELETING' | 'DELETED'",
).describe('Placeholder documentation for InputState')

export type InputState = typeof InputStateSchema.infer

export const InputTypeSchema = type(
  "'UDP_PUSH' | 'RTP_PUSH' | 'RTMP_PUSH' | 'RTMP_PULL' | 'URL_PULL' | 'MP4_FILE' | 'MEDIACONNECT' | 'INPUT_DEVICE' | 'AWS_CDI' | 'TS_FILE'",
).describe('The different types of inputs that AWS Elemental MediaLive supports.')

export type InputType = typeof InputTypeSchema.infer

export const InputSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Unique ARN of the input (generated, immutable).'),
  ),
  'AttachedChannels?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).',
    ),
  ),
  'Destinations?': type(ListOfInputDestinationSchema).and(
    type('unknown').describe('A list of the destinations of the input (PUSH-type).'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The generated ID of the input (unique for user account, immutable).'),
  ),
  'InputClass?': type(InputClassSchema).and(
    type('unknown').describe(
      'STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first source fails.\nSINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also  SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.\n',
    ),
  ),
  'InputDevices?': type(ListOfInputDeviceSettingsSchema).and(
    type('unknown').describe('Settings for the input devices.'),
  ),
  'InputPartnerIds?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of IDs for all Inputs which are partners of this one.'),
  ),
  'InputSourceType?': type(InputSourceTypeSchema).and(
    type('unknown').describe(
      "Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes\nduring input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.\n",
    ),
  ),
  'MediaConnectFlows?': type(ListOfMediaConnectFlowSchema).and(
    type('unknown').describe('A list of MediaConnect Flows for this input.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The user-assigned name (This is a mutable value).'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
    ),
  ),
  'SecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of IDs for all the Input Security Groups attached to the input.',
    ),
  ),
  'Sources?': type(ListOfInputSourceSchema).and(
    type('unknown').describe('A list of the sources of the input (PULL-type).'),
  ),
  'State?': type(InputStateSchema).and('unknown'),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Type?': type(InputTypeSchema).and('unknown'),
}).describe('Placeholder documentation for Input')

export type Input = typeof InputSchema.infer

export const CreateInputResponseSchema = type({
  'Input?': type(InputSchema).and('unknown'),
}).describe('Placeholder documentation for CreateInputResponse')

export type CreateInputResponse = typeof CreateInputResponseSchema.infer

export const InputDestinationRequestSchema = type({
  'StreamName?': type(StringSchema).and(
    type('unknown').describe(
      'A unique name for the location the RTMP stream is being pushed\nto.\n',
    ),
  ),
}).describe('Endpoint settings for a PUSH type input.')

export type InputDestinationRequest = typeof InputDestinationRequestSchema.infer

export const MediaConnectFlowRequestSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the MediaConnect Flow that you want to use as a source.'),
  ),
}).describe('The settings for a MediaConnect Flow.')

export type MediaConnectFlowRequest = typeof MediaConnectFlowRequestSchema.infer

export const InputSourceRequestSchema = type({
  'PasswordParam?': type(StringSchema).and(
    type('unknown').describe('The key used to extract the password from EC2 Parameter store.'),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      "This represents the customer's source URL where stream is\npulled from.\n",
    ),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe('The username for the input source.'),
  ),
}).describe('Settings for for a PULL type input.')

export type InputSourceRequest = typeof InputSourceRequestSchema.infer

export const InputSecurityGroupStateSchema = type(
  "'IDLE' | 'IN_USE' | 'UPDATING' | 'DELETED'",
).describe('Placeholder documentation for InputSecurityGroupState')

export type InputSecurityGroupState = typeof InputSecurityGroupStateSchema.infer

export const InputWhitelistRuleSchema = type({
  'Cidr?': type(StringSchema).and(type('unknown').describe("The IPv4 CIDR that's whitelisted.")),
}).describe('Whitelist rule')

export type InputWhitelistRule = typeof InputWhitelistRuleSchema.infer

export const ListOfInputWhitelistRuleSchema = type(InputWhitelistRuleSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputWhitelistRule')

export type ListOfInputWhitelistRule = typeof ListOfInputWhitelistRuleSchema.infer

export const InputSecurityGroupSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('Unique ARN of Input Security Group')),
  'Id?': type(StringSchema).and(type('unknown').describe('The Id of the Input Security Group')),
  'Inputs?': type(ListOfStringSchema).and(
    type('unknown').describe('The list of inputs currently using this Input Security Group.'),
  ),
  'State?': type(InputSecurityGroupStateSchema).and(
    type('unknown').describe('The current state of the Input Security Group.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'WhitelistRules?': type(ListOfInputWhitelistRuleSchema).and(
    type('unknown').describe('Whitelist rules and their sync status'),
  ),
}).describe('An Input Security Group')

export type InputSecurityGroup = typeof InputSecurityGroupSchema.infer

export const CreateInputSecurityGroupResponseSchema = type({
  'SecurityGroup?': type(InputSecurityGroupSchema).and('unknown'),
}).describe('Placeholder documentation for CreateInputSecurityGroupResponse')

export type CreateInputSecurityGroupResponse = typeof CreateInputSecurityGroupResponseSchema.infer

export const InputWhitelistRuleCidrSchema = type({
  'Cidr?': type(StringSchema).and(type('unknown').describe('The IPv4 CIDR to whitelist.')),
}).describe('An IPv4 CIDR to whitelist.')

export type InputWhitelistRuleCidr = typeof InputWhitelistRuleCidrSchema.infer

export const MultiplexMediaConnectOutputDestinationSettingsSchema = type({
  'EntitlementArn?': type(StringMin1Schema).and(
    type('unknown').describe('The MediaConnect entitlement ARN available as a Flow source.'),
  ),
}).describe('Multiplex MediaConnect output destination settings.')

export type MultiplexMediaConnectOutputDestinationSettings =
  typeof MultiplexMediaConnectOutputDestinationSettingsSchema.infer

export const MultiplexOutputDestinationSchema = type({
  'MediaConnectSettings?': type(MultiplexMediaConnectOutputDestinationSettingsSchema).and(
    type('unknown').describe('Multiplex MediaConnect output destination settings.'),
  ),
}).describe('Multiplex output destination settings')

export type MultiplexOutputDestination = typeof MultiplexOutputDestinationSchema.infer

export const ListOfMultiplexOutputDestinationSchema = type(MultiplexOutputDestinationSchema)
  .array()
  .describe('Placeholder documentation for __listOfMultiplexOutputDestination')

export type ListOfMultiplexOutputDestination = typeof ListOfMultiplexOutputDestinationSchema.infer

export const IntegerMin800Max3000Schema = type(
  'number.integer >= 800 & number.integer <= 3000',
).describe('Placeholder documentation for __integerMin800Max3000')

export type IntegerMin800Max3000 = typeof IntegerMin800Max3000Schema.infer

export const IntegerMin1000000Max100000000Schema = type(
  'number.integer >= 1000000 & number.integer <= 100000000',
).describe('Placeholder documentation for __integerMin1000000Max100000000')

export type IntegerMin1000000Max100000000 = typeof IntegerMin1000000Max100000000Schema.infer

export const IntegerMin0Max100000000Schema = type(
  'number.integer >= 0 & number.integer <= 100000000',
).describe('Placeholder documentation for __integerMin0Max100000000')

export type IntegerMin0Max100000000 = typeof IntegerMin0Max100000000Schema.infer

export const MultiplexSettingsSchema = type({
  'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
    type('unknown').describe('Maximum video buffer delay in milliseconds.'),
  ),
  TransportStreamBitrate: type(IntegerMin1000000Max100000000Schema).and(
    type('unknown').describe('Transport stream bit rate.'),
  ),
  TransportStreamId: type(IntegerMin0Max65535Schema).and(
    type('unknown').describe('Transport stream ID.'),
  ),
  'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
    type('unknown').describe('Transport stream reserved bit rate.'),
  ),
}).describe('Contains configuration for a Multiplex event')

export type MultiplexSettings = typeof MultiplexSettingsSchema.infer

export const MultiplexStateSchema = type(
  "'CREATING' | 'CREATE_FAILED' | 'IDLE' | 'STARTING' | 'RUNNING' | 'RECOVERING' | 'STOPPING' | 'DELETING' | 'DELETED'",
).describe('The current state of the multiplex.')

export type MultiplexState = typeof MultiplexStateSchema.infer

export const MultiplexSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the multiplex.')),
  'AvailabilityZones?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of availability zones for the multiplex.'),
  ),
  'Destinations?': type(ListOfMultiplexOutputDestinationSchema).and(
    type('unknown').describe('A list of the multiplex output destinations.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the multiplex.')),
  'MultiplexSettings?': type(MultiplexSettingsSchema).and(
    type('unknown').describe('Configuration for a multiplex event.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the multiplex.')),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'ProgramCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of programs in the multiplex.'),
  ),
  'State?': type(MultiplexStateSchema).and(
    type('unknown').describe('The current state of the multiplex.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('The multiplex object.')

export type Multiplex = typeof MultiplexSchema.infer

export const CreateMultiplexResponseSchema = type({
  'Multiplex?': type(MultiplexSchema).and(type('unknown').describe('The newly created multiplex.')),
}).describe('Placeholder documentation for CreateMultiplexResponse')

export type CreateMultiplexResponse = typeof CreateMultiplexResponseSchema.infer

export const PreferredChannelPipelineSchema = type(
  "'CURRENTLY_ACTIVE' | 'PIPELINE_0' | 'PIPELINE_1'",
).describe(
  'Indicates which pipeline is preferred by the multiplex for program ingest.\nIf set to \\"PIPELINE_0\\" or \\"PIPELINE_1\\" and an unhealthy ingest causes the multiplex to switch to the non-preferred pipeline,\nit will switch back once that ingest is healthy again. If set to \\"CURRENTLY_ACTIVE\\",\nit will not switch back to the other pipeline based on it recovering to a healthy state,\nit will only switch if the active pipeline becomes unhealthy.\n',
)

export type PreferredChannelPipeline = typeof PreferredChannelPipelineSchema.infer

export const MultiplexProgramServiceDescriptorSchema = type({
  ProviderName: type(StringMax256Schema).and(type('unknown').describe('Name of the provider.')),
  ServiceName: type(StringMax256Schema).and(type('unknown').describe('Name of the service.')),
}).describe('Transport stream service descriptor configuration for the Multiplex program.')

export type MultiplexProgramServiceDescriptor = typeof MultiplexProgramServiceDescriptorSchema.infer

export const IntegerMin100000Max100000000Schema = type(
  'number.integer >= 100000 & number.integer <= 100000000',
).describe('Placeholder documentation for __integerMin100000Max100000000')

export type IntegerMin100000Max100000000 = typeof IntegerMin100000Max100000000Schema.infer

export const IntegerMinNegative5Max5Schema = type(
  'number.integer >= -5 & number.integer <= 5',
).describe('Placeholder documentation for __integerMinNegative5Max5')

export type IntegerMinNegative5Max5 = typeof IntegerMinNegative5Max5Schema.infer

export const MultiplexStatmuxVideoSettingsSchema = type({
  'MaximumBitrate?': type(IntegerMin100000Max100000000Schema).and(
    type('unknown').describe('Maximum statmux bitrate.'),
  ),
  'MinimumBitrate?': type(IntegerMin100000Max100000000Schema).and(
    type('unknown').describe('Minimum statmux bitrate.'),
  ),
  'Priority?': type(IntegerMinNegative5Max5Schema).and(
    type('unknown').describe(
      'The purpose of the priority is to use a combination of the\\nmultiplex rate control algorithm and the QVBR capability of the\\nencoder to prioritize the video quality of some channels in a\\nmultiplex over others.  Channels that have a higher priority will\\nget higher video quality at the expense of the video quality of\\nother channels in the multiplex with lower priority.',
    ),
  ),
}).describe('Statmux rate control settings')

export type MultiplexStatmuxVideoSettings = typeof MultiplexStatmuxVideoSettingsSchema.infer

export const MultiplexVideoSettingsSchema = type({
  'ConstantBitrate?': type(IntegerMin100000Max100000000Schema).and(
    type('unknown').describe(
      'The constant bitrate configuration for the video encode.\nWhen this field is defined, StatmuxSettings must be undefined.',
    ),
  ),
  'StatmuxSettings?': type(MultiplexStatmuxVideoSettingsSchema).and(
    type('unknown').describe(
      'Statmux rate control settings.\nWhen this field is defined, ConstantBitrate must be undefined.',
    ),
  ),
}).describe('The video configuration for each program in a multiplex.')

export type MultiplexVideoSettings = typeof MultiplexVideoSettingsSchema.infer

export const MultiplexProgramSettingsSchema = type({
  'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
    type('unknown').describe(
      'Indicates which pipeline is preferred by the multiplex for program ingest.',
    ),
  ),
  ProgramNumber: type(IntegerMin0Max65535Schema).and(
    type('unknown').describe('Unique program number.'),
  ),
  'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
    type('unknown').describe(
      'Transport stream service descriptor configuration for the Multiplex program.',
    ),
  ),
  'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
    type('unknown').describe('Program video settings configuration.'),
  ),
}).describe('Multiplex Program settings configuration.')

export type MultiplexProgramSettings = typeof MultiplexProgramSettingsSchema.infer

export const ListOfIntegerSchema = type(IntegerSchema)
  .array()
  .describe('Placeholder documentation for __listOf__integer')

export type ListOfInteger = typeof ListOfIntegerSchema.infer

export const MultiplexProgramPacketIdentifiersMapSchema = type({
  'AudioPids?': type(ListOfIntegerSchema).and('unknown'),
  'DvbSubPids?': type(ListOfIntegerSchema).and('unknown'),
  'DvbTeletextPid?': type(IntegerSchema).and('unknown'),
  'EtvPlatformPid?': type(IntegerSchema).and('unknown'),
  'EtvSignalPid?': type(IntegerSchema).and('unknown'),
  'KlvDataPids?': type(ListOfIntegerSchema).and('unknown'),
  'PcrPid?': type(IntegerSchema).and('unknown'),
  'PmtPid?': type(IntegerSchema).and('unknown'),
  'PrivateMetadataPid?': type(IntegerSchema).and('unknown'),
  'Scte27Pids?': type(ListOfIntegerSchema).and('unknown'),
  'Scte35Pid?': type(IntegerSchema).and('unknown'),
  'TimedMetadataPid?': type(IntegerSchema).and('unknown'),
  'VideoPid?': type(IntegerSchema).and('unknown'),
}).describe('Packet identifiers map for a given Multiplex program.')

export type MultiplexProgramPacketIdentifiersMap =
  typeof MultiplexProgramPacketIdentifiersMapSchema.infer

export const MultiplexProgramPipelineDetailSchema = type({
  'ActiveChannelPipeline?': type(StringSchema).and(
    type('unknown').describe(
      'Identifies the channel pipeline that is currently active for the pipeline (identified by PipelineId) in the multiplex.',
    ),
  ),
  'PipelineId?': type(StringSchema).and(
    type('unknown').describe('Identifies a specific pipeline in the multiplex.'),
  ),
}).describe('The current source for one of the pipelines in the multiplex.')

export type MultiplexProgramPipelineDetail = typeof MultiplexProgramPipelineDetailSchema.infer

export const ListOfMultiplexProgramPipelineDetailSchema = type(MultiplexProgramPipelineDetailSchema)
  .array()
  .describe('Placeholder documentation for __listOfMultiplexProgramPipelineDetail')

export type ListOfMultiplexProgramPipelineDetail =
  typeof ListOfMultiplexProgramPipelineDetailSchema.infer

export const MultiplexProgramSchema = type({
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The MediaLive channel associated with the program.'),
  ),
  'MultiplexProgramSettings?': type(MultiplexProgramSettingsSchema).and(
    type('unknown').describe('The settings for this multiplex program.'),
  ),
  'PacketIdentifiersMap?': type(MultiplexProgramPacketIdentifiersMapSchema).and(
    type('unknown').describe('The packet identifier map for this multiplex program.'),
  ),
  'PipelineDetails?': type(ListOfMultiplexProgramPipelineDetailSchema).and(
    type('unknown').describe(
      'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
    ),
  ),
  'ProgramName?': type(StringSchema).and(
    type('unknown').describe('The name of the multiplex program.'),
  ),
}).describe('The multiplex program object.')

export type MultiplexProgram = typeof MultiplexProgramSchema.infer

export const CreateMultiplexProgramResponseSchema = type({
  'MultiplexProgram?': type(MultiplexProgramSchema).and(
    type('unknown').describe('The newly created multiplex program.'),
  ),
}).describe('Placeholder documentation for CreateMultiplexProgramResponse')

export type CreateMultiplexProgramResponse = typeof CreateMultiplexProgramResponseSchema.infer

export const CreatePartnerInputResponseSchema = type({
  'Input?': type(InputSchema).and('unknown'),
}).describe('Placeholder documentation for CreatePartnerInputResponse')

export type CreatePartnerInputResponse = typeof CreatePartnerInputResponseSchema.infer

export const DeleteChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the channel.')),
  'CdiInputSpecification?': type(CdiInputSpecificationSchema).and(
    type('unknown').describe('Specification of CDI inputs for this channel'),
  ),
  'ChannelClass?': type(ChannelClassSchema).and(
    type('unknown').describe(
      'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
    ),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and(
    type('unknown').describe(
      'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
    ),
  ),
  'EgressEndpoints?': type(ListOfChannelEgressEndpointSchema).and(
    type('unknown').describe('The endpoints where outgoing connections initiate from'),
  ),
  'EncoderSettings?': type(EncoderSettingsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the channel.')),
  'InputAttachments?': type(ListOfInputAttachmentSchema).and(
    type('unknown').describe('List of input attachments for channel.'),
  ),
  'InputSpecification?': type(InputSpecificationSchema).and(
    type('unknown').describe('Specification of network and file inputs for this channel'),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The log level being written to CloudWatch Logs.'),
  ),
  'Maintenance?': type(MaintenanceStatusSchema).and(
    type('unknown').describe('Maintenance settings for this channel.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the channel. (user-mutable)'),
  ),
  'PipelineDetails?': type(ListOfPipelineDetailSchema).and(
    type('unknown').describe('Runtime details for the pipelines of a running channel.'),
  ),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
    ),
  ),
  'State?': type(ChannelStateSchema).and('unknown'),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Vpc?': type(VpcOutputSettingsDescriptionSchema).and(
    type('unknown').describe('Settings for VPC output'),
  ),
}).describe('Placeholder documentation for DeleteChannelResponse')

export type DeleteChannelResponse = typeof DeleteChannelResponseSchema.infer

export const DeleteInputResponseSchema = type({}).describe(
  'Placeholder documentation for DeleteInputResponse',
)

export type DeleteInputResponse = typeof DeleteInputResponseSchema.infer

export const DeleteInputSecurityGroupResponseSchema = type({}).describe(
  'Placeholder documentation for DeleteInputSecurityGroupResponse',
)

export type DeleteInputSecurityGroupResponse = typeof DeleteInputSecurityGroupResponseSchema.infer

export const DeleteMultiplexResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the multiplex.')),
  'AvailabilityZones?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of availability zones for the multiplex.'),
  ),
  'Destinations?': type(ListOfMultiplexOutputDestinationSchema).and(
    type('unknown').describe('A list of the multiplex output destinations.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the multiplex.')),
  'MultiplexSettings?': type(MultiplexSettingsSchema).and(
    type('unknown').describe('Configuration for a multiplex event.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the multiplex.')),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'ProgramCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of programs in the multiplex.'),
  ),
  'State?': type(MultiplexStateSchema).and(
    type('unknown').describe('The current state of the multiplex.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('Placeholder documentation for DeleteMultiplexResponse')

export type DeleteMultiplexResponse = typeof DeleteMultiplexResponseSchema.infer

export const DeleteMultiplexProgramResponseSchema = type({
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The MediaLive channel associated with the program.'),
  ),
  'MultiplexProgramSettings?': type(MultiplexProgramSettingsSchema).and(
    type('unknown').describe('The settings for this multiplex program.'),
  ),
  'PacketIdentifiersMap?': type(MultiplexProgramPacketIdentifiersMapSchema).and(
    type('unknown').describe('The packet identifier map for this multiplex program.'),
  ),
  'PipelineDetails?': type(ListOfMultiplexProgramPipelineDetailSchema).and(
    type('unknown').describe(
      'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
    ),
  ),
  'ProgramName?': type(StringSchema).and(
    type('unknown').describe('The name of the multiplex program.'),
  ),
}).describe('Placeholder documentation for DeleteMultiplexProgramResponse')

export type DeleteMultiplexProgramResponse = typeof DeleteMultiplexProgramResponseSchema.infer

export const OfferingDurationUnitsSchema = type("'MONTHS'").describe(
  "Units for duration, e.g. 'MONTHS'",
)

export type OfferingDurationUnits = typeof OfferingDurationUnitsSchema.infer

export const OfferingTypeSchema = type("'NO_UPFRONT'").describe("Offering type, e.g. 'NO_UPFRONT'")

export type OfferingType = typeof OfferingTypeSchema.infer

export const ReservationAutomaticRenewalSchema = type(
  "'DISABLED' | 'ENABLED' | 'UNAVAILABLE'",
).describe('Automatic Renewal Status for Reservation')

export type ReservationAutomaticRenewal = typeof ReservationAutomaticRenewalSchema.infer

export const RenewalSettingsSchema = type({
  'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
    type('unknown').describe('Automatic renewal status for the reservation'),
  ),
  'RenewalCount?': type(IntegerMin1Schema).and(
    type('unknown').describe('Count for the reservation renewal'),
  ),
}).describe('The Renewal settings for Reservations')

export type RenewalSettings = typeof RenewalSettingsSchema.infer

export const ReservationCodecSchema = type("'MPEG2' | 'AVC' | 'HEVC' | 'AUDIO' | 'LINK'").describe(
  "Codec, 'MPEG2', 'AVC', 'HEVC', or 'AUDIO'",
)

export type ReservationCodec = typeof ReservationCodecSchema.infer

export const ReservationMaximumBitrateSchema = type(
  "'MAX_10_MBPS' | 'MAX_20_MBPS' | 'MAX_50_MBPS'",
).describe('Maximum bitrate in megabits per second')

export type ReservationMaximumBitrate = typeof ReservationMaximumBitrateSchema.infer

export const ReservationMaximumFramerateSchema = type("'MAX_30_FPS' | 'MAX_60_FPS'").describe(
  'Maximum framerate in frames per second (Outputs only)',
)

export type ReservationMaximumFramerate = typeof ReservationMaximumFramerateSchema.infer

export const ReservationResolutionSchema = type("'SD' | 'HD' | 'FHD' | 'UHD'").describe(
  'Resolution based on lines of vertical resolution; SD is less than 720 lines, HD is 720 to 1080 lines, FHD is 1080 lines, UHD is greater than 1080 lines\n',
)

export type ReservationResolution = typeof ReservationResolutionSchema.infer

export const ReservationResourceTypeSchema = type(
  "'INPUT' | 'OUTPUT' | 'MULTIPLEX' | 'CHANNEL'",
).describe("Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'")

export type ReservationResourceType = typeof ReservationResourceTypeSchema.infer

export const ReservationSpecialFeatureSchema = type(
  "'ADVANCED_AUDIO' | 'AUDIO_NORMALIZATION' | 'MGHD' | 'MGUHD'",
).describe("Special features, 'ADVANCED_AUDIO' 'AUDIO_NORMALIZATION' 'MGHD' or 'MGUHD'")

export type ReservationSpecialFeature = typeof ReservationSpecialFeatureSchema.infer

export const ReservationVideoQualitySchema = type("'STANDARD' | 'ENHANCED' | 'PREMIUM'").describe(
  "Video quality, e.g. 'STANDARD' (Outputs only)",
)

export type ReservationVideoQuality = typeof ReservationVideoQualitySchema.infer

export const ReservationResourceSpecificationSchema = type({
  'ChannelClass?': type(ChannelClassSchema).and(
    type('unknown').describe("Channel class, e.g. 'STANDARD'"),
  ),
  'Codec?': type(ReservationCodecSchema).and(type('unknown').describe("Codec, e.g. 'AVC'")),
  'MaximumBitrate?': type(ReservationMaximumBitrateSchema).and(
    type('unknown').describe("Maximum bitrate, e.g. 'MAX_20_MBPS'"),
  ),
  'MaximumFramerate?': type(ReservationMaximumFramerateSchema).and(
    type('unknown').describe("Maximum framerate, e.g. 'MAX_30_FPS' (Outputs only)"),
  ),
  'Resolution?': type(ReservationResolutionSchema).and(
    type('unknown').describe("Resolution, e.g. 'HD'"),
  ),
  'ResourceType?': type(ReservationResourceTypeSchema).and(
    type('unknown').describe("Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'"),
  ),
  'SpecialFeature?': type(ReservationSpecialFeatureSchema).and(
    type('unknown').describe("Special feature, e.g. 'AUDIO_NORMALIZATION' (Channels only)"),
  ),
  'VideoQuality?': type(ReservationVideoQualitySchema).and(
    type('unknown').describe("Video quality, e.g. 'STANDARD' (Outputs only)"),
  ),
}).describe('Resource configuration (codec, resolution, bitrate, ...)')

export type ReservationResourceSpecification = typeof ReservationResourceSpecificationSchema.infer

export const ReservationStateSchema = type(
  "'ACTIVE' | 'EXPIRED' | 'CANCELED' | 'DELETED'",
).describe('Current reservation state')

export type ReservationState = typeof ReservationStateSchema.infer

export const DeleteReservationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
    ),
  ),
  'Count?': type(IntegerSchema).and(type('unknown').describe('Number of reserved resources')),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe(
      "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
    ),
  ),
  'Duration?': type(IntegerSchema).and(type('unknown').describe("Lease duration, e.g. '12'")),
  'DurationUnits?': type(OfferingDurationUnitsSchema).and(
    type('unknown').describe("Units for duration, e.g. 'MONTHS'"),
  ),
  'End?': type(StringSchema).and(
    type('unknown').describe(
      "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
    ),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe(
      "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('User specified reservation name')),
  'OfferingDescription?': type(StringSchema).and(
    type('unknown').describe(
      "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
    ),
  ),
  'OfferingId?': type(StringSchema).and(
    type('unknown').describe("Unique offering ID, e.g. '87654321'"),
  ),
  'OfferingType?': type(OfferingTypeSchema).and(
    type('unknown').describe("Offering type, e.g. 'NO_UPFRONT'"),
  ),
  'Region?': type(StringSchema).and(type('unknown').describe("AWS region, e.g. 'us-west-2'")),
  'RenewalSettings?': type(RenewalSettingsSchema).and(
    type('unknown').describe('Renewal settings for the reservation'),
  ),
  'ReservationId?': type(StringSchema).and(
    type('unknown').describe("Unique reservation ID, e.g. '1234567'"),
  ),
  'ResourceSpecification?': type(ReservationResourceSpecificationSchema).and(
    type('unknown').describe('Resource configuration details'),
  ),
  'Start?': type(StringSchema).and(
    type('unknown').describe(
      "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
    ),
  ),
  'State?': type(ReservationStateSchema).and(
    type('unknown').describe("Current state of reservation, e.g. 'ACTIVE'"),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs')),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe("Recurring usage charge for each reserved resource, e.g. '157.0'"),
  ),
}).describe('Placeholder documentation for DeleteReservationResponse')

export type DeleteReservationResponse = typeof DeleteReservationResponseSchema.infer

export const DeleteScheduleResponseSchema = type({}).describe(
  'Placeholder documentation for DeleteScheduleResponse',
)

export type DeleteScheduleResponse = typeof DeleteScheduleResponseSchema.infer

export const DescribeChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the channel.')),
  'CdiInputSpecification?': type(CdiInputSpecificationSchema).and(
    type('unknown').describe('Specification of CDI inputs for this channel'),
  ),
  'ChannelClass?': type(ChannelClassSchema).and(
    type('unknown').describe(
      'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
    ),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and(
    type('unknown').describe(
      'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
    ),
  ),
  'EgressEndpoints?': type(ListOfChannelEgressEndpointSchema).and(
    type('unknown').describe('The endpoints where outgoing connections initiate from'),
  ),
  'EncoderSettings?': type(EncoderSettingsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the channel.')),
  'InputAttachments?': type(ListOfInputAttachmentSchema).and(
    type('unknown').describe('List of input attachments for channel.'),
  ),
  'InputSpecification?': type(InputSpecificationSchema).and(
    type('unknown').describe('Specification of network and file inputs for this channel'),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The log level being written to CloudWatch Logs.'),
  ),
  'Maintenance?': type(MaintenanceStatusSchema).and(
    type('unknown').describe('Maintenance settings for this channel.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the channel. (user-mutable)'),
  ),
  'PipelineDetails?': type(ListOfPipelineDetailSchema).and(
    type('unknown').describe('Runtime details for the pipelines of a running channel.'),
  ),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
    ),
  ),
  'State?': type(ChannelStateSchema).and('unknown'),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Vpc?': type(VpcOutputSettingsDescriptionSchema).and(
    type('unknown').describe('Settings for VPC output'),
  ),
}).describe('Placeholder documentation for DescribeChannelResponse')

export type DescribeChannelResponse = typeof DescribeChannelResponseSchema.infer

export const DescribeInputResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Unique ARN of the input (generated, immutable).'),
  ),
  'AttachedChannels?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).',
    ),
  ),
  'Destinations?': type(ListOfInputDestinationSchema).and(
    type('unknown').describe('A list of the destinations of the input (PUSH-type).'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The generated ID of the input (unique for user account, immutable).'),
  ),
  'InputClass?': type(InputClassSchema).and(
    type('unknown').describe(
      'STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first source fails.\nSINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also  SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.\n',
    ),
  ),
  'InputDevices?': type(ListOfInputDeviceSettingsSchema).and(
    type('unknown').describe('Settings for the input devices.'),
  ),
  'InputPartnerIds?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of IDs for all Inputs which are partners of this one.'),
  ),
  'InputSourceType?': type(InputSourceTypeSchema).and(
    type('unknown').describe(
      "Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes\nduring input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.\n",
    ),
  ),
  'MediaConnectFlows?': type(ListOfMediaConnectFlowSchema).and(
    type('unknown').describe('A list of MediaConnect Flows for this input.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The user-assigned name (This is a mutable value).'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
    ),
  ),
  'SecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of IDs for all the Input Security Groups attached to the input.',
    ),
  ),
  'Sources?': type(ListOfInputSourceSchema).and(
    type('unknown').describe('A list of the sources of the input (PULL-type).'),
  ),
  'State?': type(InputStateSchema).and('unknown'),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Type?': type(InputTypeSchema).and('unknown'),
}).describe('Placeholder documentation for DescribeInputResponse')

export type DescribeInputResponse = typeof DescribeInputResponseSchema.infer

export const InputDeviceConnectionStateSchema = type("'DISCONNECTED' | 'CONNECTED'").describe(
  'The state of the connection between the input device and AWS.',
)

export type InputDeviceConnectionState = typeof InputDeviceConnectionStateSchema.infer

export const DeviceSettingsSyncStateSchema = type("'SYNCED' | 'SYNCING'").describe(
  'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
)

export type DeviceSettingsSyncState = typeof DeviceSettingsSyncStateSchema.infer

export const DeviceUpdateStatusSchema = type(
  "'UP_TO_DATE' | 'NOT_UP_TO_DATE' | 'UPDATING'",
).describe('The status of software on the input device.')

export type DeviceUpdateStatus = typeof DeviceUpdateStatusSchema.infer

export const InputDeviceActiveInputSchema = type("'HDMI' | 'SDI'").describe(
  'The source at the input device that is currently active.',
)

export type InputDeviceActiveInput = typeof InputDeviceActiveInputSchema.infer

export const InputDeviceConfiguredInputSchema = type("'AUTO' | 'HDMI' | 'SDI'").describe(
  'The source to activate (use) from the input device.',
)

export type InputDeviceConfiguredInput = typeof InputDeviceConfiguredInputSchema.infer

export const InputDeviceStateSchema = type("'IDLE' | 'STREAMING'").describe(
  'The state of the input device.',
)

export type InputDeviceState = typeof InputDeviceStateSchema.infer

export const InputDeviceScanTypeSchema = type("'INTERLACED' | 'PROGRESSIVE'").describe(
  'The scan type of the video source.',
)

export type InputDeviceScanType = typeof InputDeviceScanTypeSchema.infer

export const InputDeviceHdSettingsSchema = type({
  'ActiveInput?': type(InputDeviceActiveInputSchema).and(
    type('unknown').describe(
      'If you specified Auto as the configured input, specifies which of the sources is currently active (SDI or HDMI).',
    ),
  ),
  'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
    type('unknown').describe(
      'The source at the input device that is currently active. You can specify this source.',
    ),
  ),
  'DeviceState?': type(InputDeviceStateSchema).and(
    type('unknown').describe('The state of the input device.'),
  ),
  'Framerate?': type(DoubleSchema).and(
    type('unknown').describe('The frame rate of the video source.'),
  ),
  'Height?': type(IntegerSchema).and(
    type('unknown').describe('The height of the video source, in pixels.'),
  ),
  'MaxBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The current maximum bitrate for ingesting this source, in bits per second. You can specify this maximum.',
    ),
  ),
  'ScanType?': type(InputDeviceScanTypeSchema).and(
    type('unknown').describe('The scan type of the video source.'),
  ),
  'Width?': type(IntegerSchema).and(
    type('unknown').describe('The width of the video source, in pixels.'),
  ),
  'LatencyMs?': type(IntegerSchema).and(
    type('unknown').describe(
      "The Link device's buffer size (latency) in milliseconds (ms). You can specify this value.",
    ),
  ),
}).describe(
  'Settings that describe the active source from the input device, and the video characteristics of that source.',
)

export type InputDeviceHdSettings = typeof InputDeviceHdSettingsSchema.infer

export const InputDeviceIpSchemeSchema = type("'STATIC' | 'DHCP'").describe(
  'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
)

export type InputDeviceIpScheme = typeof InputDeviceIpSchemeSchema.infer

export const InputDeviceNetworkSettingsSchema = type({
  'DnsAddresses?': type(ListOfStringSchema).and(
    type('unknown').describe('The DNS addresses of the input device.'),
  ),
  'Gateway?': type(StringSchema).and(type('unknown').describe('The network gateway IP address.')),
  'IpAddress?': type(StringSchema).and(
    type('unknown').describe('The IP address of the input device.'),
  ),
  'IpScheme?': type(InputDeviceIpSchemeSchema).and(
    type('unknown').describe(
      'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
    ),
  ),
  'SubnetMask?': type(StringSchema).and(
    type('unknown').describe('The subnet mask of the input device.'),
  ),
}).describe('The network settings for the input device.')

export type InputDeviceNetworkSettings = typeof InputDeviceNetworkSettingsSchema.infer

export const InputDeviceTypeSchema = type("'HD' | 'UHD'").describe(
  'The type of the input device. For an AWS Elemental Link device that outputs resolutions up to 1080, choose "HD".',
)

export type InputDeviceType = typeof InputDeviceTypeSchema.infer

export const InputDeviceUhdSettingsSchema = type({
  'ActiveInput?': type(InputDeviceActiveInputSchema).and(
    type('unknown').describe(
      'If you specified Auto as the configured input, specifies which of the sources is currently active (SDI or HDMI).',
    ),
  ),
  'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
    type('unknown').describe(
      'The source at the input device that is currently active. You can specify this source.',
    ),
  ),
  'DeviceState?': type(InputDeviceStateSchema).and(
    type('unknown').describe('The state of the input device.'),
  ),
  'Framerate?': type(DoubleSchema).and(
    type('unknown').describe('The frame rate of the video source.'),
  ),
  'Height?': type(IntegerSchema).and(
    type('unknown').describe('The height of the video source, in pixels.'),
  ),
  'MaxBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The current maximum bitrate for ingesting this source, in bits per second. You can specify this maximum.',
    ),
  ),
  'ScanType?': type(InputDeviceScanTypeSchema).and(
    type('unknown').describe('The scan type of the video source.'),
  ),
  'Width?': type(IntegerSchema).and(
    type('unknown').describe('The width of the video source, in pixels.'),
  ),
  'LatencyMs?': type(IntegerSchema).and(
    type('unknown').describe(
      "The Link device's buffer size (latency) in milliseconds (ms). You can specify this value.",
    ),
  ),
}).describe(
  'Settings that describe the active source from the input device, and the video characteristics of that source.',
)

export type InputDeviceUhdSettings = typeof InputDeviceUhdSettingsSchema.infer

export const DescribeInputDeviceResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique ARN of the input device.')),
  'ConnectionState?': type(InputDeviceConnectionStateSchema).and(
    type('unknown').describe('The state of the connection between the input device and AWS.'),
  ),
  'DeviceSettingsSyncState?': type(DeviceSettingsSyncStateSchema).and(
    type('unknown').describe(
      'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
    ),
  ),
  'DeviceUpdateStatus?': type(DeviceUpdateStatusSchema).and(
    type('unknown').describe('The status of software on the input device.'),
  ),
  'HdDeviceSettings?': type(InputDeviceHdSettingsSchema).and(
    type('unknown').describe('Settings that describe an input device that is type HD.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique ID of the input device.')),
  'MacAddress?': type(StringSchema).and(
    type('unknown').describe('The network MAC address of the input device.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('A name that you specify for the input device.'),
  ),
  'NetworkSettings?': type(InputDeviceNetworkSettingsSchema).and(
    type('unknown').describe('The network settings for the input device.'),
  ),
  'SerialNumber?': type(StringSchema).and(
    type('unknown').describe('The unique serial number of the input device.'),
  ),
  'Type?': type(InputDeviceTypeSchema).and(
    type('unknown').describe('The type of the input device.'),
  ),
  'UhdDeviceSettings?': type(InputDeviceUhdSettingsSchema).and(
    type('unknown').describe('Settings that describe an input device that is type UHD.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('Placeholder documentation for DescribeInputDeviceResponse')

export type DescribeInputDeviceResponse = typeof DescribeInputDeviceResponseSchema.infer

export const InputDeviceThumbnailSchema = type('string').describe(
  'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
)

export type InputDeviceThumbnail = typeof InputDeviceThumbnailSchema.infer

export const DescribeInputDeviceThumbnailResponseSchema = type({
  'Body?': type(InputDeviceThumbnailSchema).and(
    type('unknown').describe(
      'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
    ),
  ),
}).describe('Placeholder documentation for DescribeInputDeviceThumbnailResponse')

export type DescribeInputDeviceThumbnailResponse =
  typeof DescribeInputDeviceThumbnailResponseSchema.infer

export const DescribeInputSecurityGroupResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('Unique ARN of Input Security Group')),
  'Id?': type(StringSchema).and(type('unknown').describe('The Id of the Input Security Group')),
  'Inputs?': type(ListOfStringSchema).and(
    type('unknown').describe('The list of inputs currently using this Input Security Group.'),
  ),
  'State?': type(InputSecurityGroupStateSchema).and(
    type('unknown').describe('The current state of the Input Security Group.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'WhitelistRules?': type(ListOfInputWhitelistRuleSchema).and(
    type('unknown').describe('Whitelist rules and their sync status'),
  ),
}).describe('Placeholder documentation for DescribeInputSecurityGroupResponse')

export type DescribeInputSecurityGroupResponse =
  typeof DescribeInputSecurityGroupResponseSchema.infer

export const DescribeMultiplexResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the multiplex.')),
  'AvailabilityZones?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of availability zones for the multiplex.'),
  ),
  'Destinations?': type(ListOfMultiplexOutputDestinationSchema).and(
    type('unknown').describe('A list of the multiplex output destinations.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the multiplex.')),
  'MultiplexSettings?': type(MultiplexSettingsSchema).and(
    type('unknown').describe('Configuration for a multiplex event.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the multiplex.')),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'ProgramCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of programs in the multiplex.'),
  ),
  'State?': type(MultiplexStateSchema).and(
    type('unknown').describe('The current state of the multiplex.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('Placeholder documentation for DescribeMultiplexResponse')

export type DescribeMultiplexResponse = typeof DescribeMultiplexResponseSchema.infer

export const DescribeMultiplexProgramResponseSchema = type({
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The MediaLive channel associated with the program.'),
  ),
  'MultiplexProgramSettings?': type(MultiplexProgramSettingsSchema).and(
    type('unknown').describe('The settings for this multiplex program.'),
  ),
  'PacketIdentifiersMap?': type(MultiplexProgramPacketIdentifiersMapSchema).and(
    type('unknown').describe('The packet identifier map for this multiplex program.'),
  ),
  'PipelineDetails?': type(ListOfMultiplexProgramPipelineDetailSchema).and(
    type('unknown').describe(
      'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
    ),
  ),
  'ProgramName?': type(StringSchema).and(
    type('unknown').describe('The name of the multiplex program.'),
  ),
}).describe('Placeholder documentation for DescribeMultiplexProgramResponse')

export type DescribeMultiplexProgramResponse = typeof DescribeMultiplexProgramResponseSchema.infer

export const DescribeOfferingResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      "Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'",
    ),
  ),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe(
      "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
    ),
  ),
  'Duration?': type(IntegerSchema).and(type('unknown').describe("Lease duration, e.g. '12'")),
  'DurationUnits?': type(OfferingDurationUnitsSchema).and(
    type('unknown').describe("Units for duration, e.g. 'MONTHS'"),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe(
      "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
    ),
  ),
  'OfferingDescription?': type(StringSchema).and(
    type('unknown').describe(
      "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
    ),
  ),
  'OfferingId?': type(StringSchema).and(
    type('unknown').describe("Unique offering ID, e.g. '87654321'"),
  ),
  'OfferingType?': type(OfferingTypeSchema).and(
    type('unknown').describe("Offering type, e.g. 'NO_UPFRONT'"),
  ),
  'Region?': type(StringSchema).and(type('unknown').describe("AWS region, e.g. 'us-west-2'")),
  'ResourceSpecification?': type(ReservationResourceSpecificationSchema).and(
    type('unknown').describe('Resource configuration details'),
  ),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe("Recurring usage charge for each reserved resource, e.g. '157.0'"),
  ),
}).describe('Placeholder documentation for DescribeOfferingResponse')

export type DescribeOfferingResponse = typeof DescribeOfferingResponseSchema.infer

export const DescribeReservationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
    ),
  ),
  'Count?': type(IntegerSchema).and(type('unknown').describe('Number of reserved resources')),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe(
      "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
    ),
  ),
  'Duration?': type(IntegerSchema).and(type('unknown').describe("Lease duration, e.g. '12'")),
  'DurationUnits?': type(OfferingDurationUnitsSchema).and(
    type('unknown').describe("Units for duration, e.g. 'MONTHS'"),
  ),
  'End?': type(StringSchema).and(
    type('unknown').describe(
      "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
    ),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe(
      "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('User specified reservation name')),
  'OfferingDescription?': type(StringSchema).and(
    type('unknown').describe(
      "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
    ),
  ),
  'OfferingId?': type(StringSchema).and(
    type('unknown').describe("Unique offering ID, e.g. '87654321'"),
  ),
  'OfferingType?': type(OfferingTypeSchema).and(
    type('unknown').describe("Offering type, e.g. 'NO_UPFRONT'"),
  ),
  'Region?': type(StringSchema).and(type('unknown').describe("AWS region, e.g. 'us-west-2'")),
  'RenewalSettings?': type(RenewalSettingsSchema).and(
    type('unknown').describe('Renewal settings for the reservation'),
  ),
  'ReservationId?': type(StringSchema).and(
    type('unknown').describe("Unique reservation ID, e.g. '1234567'"),
  ),
  'ResourceSpecification?': type(ReservationResourceSpecificationSchema).and(
    type('unknown').describe('Resource configuration details'),
  ),
  'Start?': type(StringSchema).and(
    type('unknown').describe(
      "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
    ),
  ),
  'State?': type(ReservationStateSchema).and(
    type('unknown').describe("Current state of reservation, e.g. 'ACTIVE'"),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs')),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe("Recurring usage charge for each reserved resource, e.g. '157.0'"),
  ),
}).describe('Placeholder documentation for DescribeReservationResponse')

export type DescribeReservationResponse = typeof DescribeReservationResponseSchema.infer

export const DescribeScheduleResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The next token; for use in pagination.'),
  ),
  'ScheduleActions?': type(ListOfScheduleActionSchema).and(
    type('unknown').describe('The list of actions in the schedule.'),
  ),
}).describe('Placeholder documentation for DescribeScheduleResponse')

export type DescribeScheduleResponse = typeof DescribeScheduleResponseSchema.infer

export const ChannelSummarySchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the channel.')),
  'CdiInputSpecification?': type(CdiInputSpecificationSchema).and(
    type('unknown').describe('Specification of CDI inputs for this channel'),
  ),
  'ChannelClass?': type(ChannelClassSchema).and(
    type('unknown').describe(
      'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
    ),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and(
    type('unknown').describe(
      'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
    ),
  ),
  'EgressEndpoints?': type(ListOfChannelEgressEndpointSchema).and(
    type('unknown').describe('The endpoints where outgoing connections initiate from'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the channel.')),
  'InputAttachments?': type(ListOfInputAttachmentSchema).and(
    type('unknown').describe('List of input attachments for channel.'),
  ),
  'InputSpecification?': type(InputSpecificationSchema).and(
    type('unknown').describe('Specification of network and file inputs for this channel'),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The log level being written to CloudWatch Logs.'),
  ),
  'Maintenance?': type(MaintenanceStatusSchema).and(
    type('unknown').describe('Maintenance settings for this channel.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the channel. (user-mutable)'),
  ),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
    ),
  ),
  'State?': type(ChannelStateSchema).and('unknown'),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Vpc?': type(VpcOutputSettingsDescriptionSchema).and(
    type('unknown').describe('Settings for any VPC outputs.'),
  ),
}).describe('Placeholder documentation for ChannelSummary')

export type ChannelSummary = typeof ChannelSummarySchema.infer

export const ListOfChannelSummarySchema = type(ChannelSummarySchema)
  .array()
  .describe('Placeholder documentation for __listOfChannelSummary')

export type ListOfChannelSummary = typeof ListOfChannelSummarySchema.infer

export const ListChannelsResponseSchema = type({
  'Channels?': type(ListOfChannelSummarySchema).and('unknown'),
  'NextToken?': type(StringSchema).and('unknown'),
}).describe('Placeholder documentation for ListChannelsResponse')

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const InputDeviceTransferTypeSchema = type("'OUTGOING' | 'INCOMING'").describe(
  'The type of device transfer. INCOMING for an input device that is being transferred to you, OUTGOING for an input device that you are transferring to another AWS account.',
)

export type InputDeviceTransferType = typeof InputDeviceTransferTypeSchema.infer

export const TransferringInputDeviceSummarySchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe('The unique ID of the input device.')),
  'Message?': type(StringSchema).and(
    type('unknown').describe('The optional message that the sender has attached to the transfer.'),
  ),
  'TargetCustomerId?': type(StringSchema).and(
    type('unknown').describe('The AWS account ID for the recipient of the input device transfer.'),
  ),
  'TransferType?': type(InputDeviceTransferTypeSchema).and(
    type('unknown').describe('The type (direction) of the input device transfer.'),
  ),
}).describe('Details about the input device that is being transferred.')

export type TransferringInputDeviceSummary = typeof TransferringInputDeviceSummarySchema.infer

export const ListOfTransferringInputDeviceSummarySchema = type(TransferringInputDeviceSummarySchema)
  .array()
  .describe('Placeholder documentation for __listOfTransferringInputDeviceSummary')

export type ListOfTransferringInputDeviceSummary =
  typeof ListOfTransferringInputDeviceSummarySchema.infer

export const ListInputDeviceTransfersResponseSchema = type({
  'InputDeviceTransfers?': type(ListOfTransferringInputDeviceSummarySchema).and(
    type('unknown').describe(
      'The list of devices that you are transferring or are being transferred to you.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A token to get additional list results.'),
  ),
}).describe('Placeholder documentation for ListInputDeviceTransfersResponse')

export type ListInputDeviceTransfersResponse = typeof ListInputDeviceTransfersResponseSchema.infer

export const InputDeviceSummarySchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique ARN of the input device.')),
  'ConnectionState?': type(InputDeviceConnectionStateSchema).and(
    type('unknown').describe('The state of the connection between the input device and AWS.'),
  ),
  'DeviceSettingsSyncState?': type(DeviceSettingsSyncStateSchema).and(
    type('unknown').describe(
      'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
    ),
  ),
  'DeviceUpdateStatus?': type(DeviceUpdateStatusSchema).and(
    type('unknown').describe('The status of software on the input device.'),
  ),
  'HdDeviceSettings?': type(InputDeviceHdSettingsSchema).and(
    type('unknown').describe('Settings that describe an input device that is type HD.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique ID of the input device.')),
  'MacAddress?': type(StringSchema).and(
    type('unknown').describe('The network MAC address of the input device.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('A name that you specify for the input device.'),
  ),
  'NetworkSettings?': type(InputDeviceNetworkSettingsSchema).and(
    type('unknown').describe('Network settings for the input device.'),
  ),
  'SerialNumber?': type(StringSchema).and(
    type('unknown').describe('The unique serial number of the input device.'),
  ),
  'Type?': type(InputDeviceTypeSchema).and(
    type('unknown').describe('The type of the input device.'),
  ),
  'UhdDeviceSettings?': type(InputDeviceUhdSettingsSchema).and(
    type('unknown').describe('Settings that describe an input device that is type UHD.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('Details of the input device.')

export type InputDeviceSummary = typeof InputDeviceSummarySchema.infer

export const ListOfInputDeviceSummarySchema = type(InputDeviceSummarySchema)
  .array()
  .describe('Placeholder documentation for __listOfInputDeviceSummary')

export type ListOfInputDeviceSummary = typeof ListOfInputDeviceSummarySchema.infer

export const ListInputDevicesResponseSchema = type({
  'InputDevices?': type(ListOfInputDeviceSummarySchema).and(
    type('unknown').describe('The list of input devices.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A token to get additional list results.'),
  ),
}).describe('Placeholder documentation for ListInputDevicesResponse')

export type ListInputDevicesResponse = typeof ListInputDevicesResponseSchema.infer

export const ListOfInputSecurityGroupSchema = type(InputSecurityGroupSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputSecurityGroup')

export type ListOfInputSecurityGroup = typeof ListOfInputSecurityGroupSchema.infer

export const ListInputSecurityGroupsResponseSchema = type({
  'InputSecurityGroups?': type(ListOfInputSecurityGroupSchema).and(
    type('unknown').describe('List of input security groups'),
  ),
  'NextToken?': type(StringSchema).and('unknown'),
}).describe('Placeholder documentation for ListInputSecurityGroupsResponse')

export type ListInputSecurityGroupsResponse = typeof ListInputSecurityGroupsResponseSchema.infer

export const ListOfInputSchema = type(InputSchema)
  .array()
  .describe('Placeholder documentation for __listOfInput')

export type ListOfInput = typeof ListOfInputSchema.infer

export const ListInputsResponseSchema = type({
  'Inputs?': type(ListOfInputSchema).and('unknown'),
  'NextToken?': type(StringSchema).and('unknown'),
}).describe('Placeholder documentation for ListInputsResponse')

export type ListInputsResponse = typeof ListInputsResponseSchema.infer

export const MultiplexProgramSummarySchema = type({
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The MediaLive Channel associated with the program.'),
  ),
  'ProgramName?': type(StringSchema).and(
    type('unknown').describe('The name of the multiplex program.'),
  ),
}).describe('Placeholder documentation for MultiplexProgramSummary')

export type MultiplexProgramSummary = typeof MultiplexProgramSummarySchema.infer

export const ListOfMultiplexProgramSummarySchema = type(MultiplexProgramSummarySchema)
  .array()
  .describe('Placeholder documentation for __listOfMultiplexProgramSummary')

export type ListOfMultiplexProgramSummary = typeof ListOfMultiplexProgramSummarySchema.infer

export const ListMultiplexProgramsResponseSchema = type({
  'MultiplexPrograms?': type(ListOfMultiplexProgramSummarySchema).and(
    type('unknown').describe('List of multiplex programs.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next ListMultiplexProgram request.'),
  ),
}).describe('Placeholder documentation for ListMultiplexProgramsResponse')

export type ListMultiplexProgramsResponse = typeof ListMultiplexProgramsResponseSchema.infer

export const MultiplexSettingsSummarySchema = type({
  'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
    type('unknown').describe('Transport stream bit rate.'),
  ),
}).describe('Contains summary configuration for a Multiplex event.')

export type MultiplexSettingsSummary = typeof MultiplexSettingsSummarySchema.infer

export const MultiplexSummarySchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the multiplex.')),
  'AvailabilityZones?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of availability zones for the multiplex.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the multiplex.')),
  'MultiplexSettings?': type(MultiplexSettingsSummarySchema).and(
    type('unknown').describe('Configuration for a multiplex event.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the multiplex.')),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'ProgramCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of programs in the multiplex.'),
  ),
  'State?': type(MultiplexStateSchema).and(
    type('unknown').describe('The current state of the multiplex.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('Placeholder documentation for MultiplexSummary')

export type MultiplexSummary = typeof MultiplexSummarySchema.infer

export const ListOfMultiplexSummarySchema = type(MultiplexSummarySchema)
  .array()
  .describe('Placeholder documentation for __listOfMultiplexSummary')

export type ListOfMultiplexSummary = typeof ListOfMultiplexSummarySchema.infer

export const ListMultiplexesResponseSchema = type({
  'Multiplexes?': type(ListOfMultiplexSummarySchema).and(
    type('unknown').describe('List of multiplexes.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next ListMultiplexes request.'),
  ),
}).describe('Placeholder documentation for ListMultiplexesResponse')

export type ListMultiplexesResponse = typeof ListMultiplexesResponseSchema.infer

export const OfferingSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      "Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'",
    ),
  ),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe(
      "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
    ),
  ),
  'Duration?': type(IntegerSchema).and(type('unknown').describe("Lease duration, e.g. '12'")),
  'DurationUnits?': type(OfferingDurationUnitsSchema).and(
    type('unknown').describe("Units for duration, e.g. 'MONTHS'"),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe(
      "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
    ),
  ),
  'OfferingDescription?': type(StringSchema).and(
    type('unknown').describe(
      "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
    ),
  ),
  'OfferingId?': type(StringSchema).and(
    type('unknown').describe("Unique offering ID, e.g. '87654321'"),
  ),
  'OfferingType?': type(OfferingTypeSchema).and(
    type('unknown').describe("Offering type, e.g. 'NO_UPFRONT'"),
  ),
  'Region?': type(StringSchema).and(type('unknown').describe("AWS region, e.g. 'us-west-2'")),
  'ResourceSpecification?': type(ReservationResourceSpecificationSchema).and(
    type('unknown').describe('Resource configuration details'),
  ),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe("Recurring usage charge for each reserved resource, e.g. '157.0'"),
  ),
}).describe('Reserved resources available for purchase')

export type Offering = typeof OfferingSchema.infer

export const ListOfOfferingSchema = type(OfferingSchema)
  .array()
  .describe('Placeholder documentation for __listOfOffering')

export type ListOfOffering = typeof ListOfOfferingSchema.infer

export const ListOfferingsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token to retrieve the next page of results'),
  ),
  'Offerings?': type(ListOfOfferingSchema).and(type('unknown').describe('List of offerings')),
}).describe('Placeholder documentation for ListOfferingsResponse')

export type ListOfferingsResponse = typeof ListOfferingsResponseSchema.infer

export const ReservationSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
    ),
  ),
  'Count?': type(IntegerSchema).and(type('unknown').describe('Number of reserved resources')),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe(
      "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
    ),
  ),
  'Duration?': type(IntegerSchema).and(type('unknown').describe("Lease duration, e.g. '12'")),
  'DurationUnits?': type(OfferingDurationUnitsSchema).and(
    type('unknown').describe("Units for duration, e.g. 'MONTHS'"),
  ),
  'End?': type(StringSchema).and(
    type('unknown').describe(
      "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
    ),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe(
      "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('User specified reservation name')),
  'OfferingDescription?': type(StringSchema).and(
    type('unknown').describe(
      "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
    ),
  ),
  'OfferingId?': type(StringSchema).and(
    type('unknown').describe("Unique offering ID, e.g. '87654321'"),
  ),
  'OfferingType?': type(OfferingTypeSchema).and(
    type('unknown').describe("Offering type, e.g. 'NO_UPFRONT'"),
  ),
  'Region?': type(StringSchema).and(type('unknown').describe("AWS region, e.g. 'us-west-2'")),
  'RenewalSettings?': type(RenewalSettingsSchema).and(
    type('unknown').describe('Renewal settings for the reservation'),
  ),
  'ReservationId?': type(StringSchema).and(
    type('unknown').describe("Unique reservation ID, e.g. '1234567'"),
  ),
  'ResourceSpecification?': type(ReservationResourceSpecificationSchema).and(
    type('unknown').describe('Resource configuration details'),
  ),
  'Start?': type(StringSchema).and(
    type('unknown').describe(
      "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
    ),
  ),
  'State?': type(ReservationStateSchema).and(
    type('unknown').describe("Current state of reservation, e.g. 'ACTIVE'"),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs')),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe("Recurring usage charge for each reserved resource, e.g. '157.0'"),
  ),
}).describe('Reserved resources available to use')

export type Reservation = typeof ReservationSchema.infer

export const ListOfReservationSchema = type(ReservationSchema)
  .array()
  .describe('Placeholder documentation for __listOfReservation')

export type ListOfReservation = typeof ListOfReservationSchema.infer

export const ListReservationsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token to retrieve the next page of results'),
  ),
  'Reservations?': type(ListOfReservationSchema).and(
    type('unknown').describe('List of reservations'),
  ),
}).describe('Placeholder documentation for ListReservationsResponse')

export type ListReservationsResponse = typeof ListReservationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and('unknown'),
}).describe('Placeholder documentation for ListTagsForResourceResponse')

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PurchaseOfferingResponseSchema = type({
  'Reservation?': type(ReservationSchema).and('unknown'),
}).describe('Placeholder documentation for PurchaseOfferingResponse')

export type PurchaseOfferingResponse = typeof PurchaseOfferingResponseSchema.infer

export const RebootInputDeviceResponseSchema = type({}).describe(
  'Placeholder documentation for RebootInputDeviceResponse',
)

export type RebootInputDeviceResponse = typeof RebootInputDeviceResponseSchema.infer

export const RejectInputDeviceTransferResponseSchema = type({}).describe(
  'Placeholder documentation for RejectInputDeviceTransferResponse',
)

export type RejectInputDeviceTransferResponse = typeof RejectInputDeviceTransferResponseSchema.infer

export const StartChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the channel.')),
  'CdiInputSpecification?': type(CdiInputSpecificationSchema).and(
    type('unknown').describe('Specification of CDI inputs for this channel'),
  ),
  'ChannelClass?': type(ChannelClassSchema).and(
    type('unknown').describe(
      'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
    ),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and(
    type('unknown').describe(
      'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
    ),
  ),
  'EgressEndpoints?': type(ListOfChannelEgressEndpointSchema).and(
    type('unknown').describe('The endpoints where outgoing connections initiate from'),
  ),
  'EncoderSettings?': type(EncoderSettingsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the channel.')),
  'InputAttachments?': type(ListOfInputAttachmentSchema).and(
    type('unknown').describe('List of input attachments for channel.'),
  ),
  'InputSpecification?': type(InputSpecificationSchema).and(
    type('unknown').describe('Specification of network and file inputs for this channel'),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The log level being written to CloudWatch Logs.'),
  ),
  'Maintenance?': type(MaintenanceStatusSchema).and(
    type('unknown').describe('Maintenance settings for this channel.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the channel. (user-mutable)'),
  ),
  'PipelineDetails?': type(ListOfPipelineDetailSchema).and(
    type('unknown').describe('Runtime details for the pipelines of a running channel.'),
  ),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
    ),
  ),
  'State?': type(ChannelStateSchema).and('unknown'),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Vpc?': type(VpcOutputSettingsDescriptionSchema).and(
    type('unknown').describe('Settings for VPC output'),
  ),
}).describe('Placeholder documentation for StartChannelResponse')

export type StartChannelResponse = typeof StartChannelResponseSchema.infer

export const StartInputDeviceMaintenanceWindowResponseSchema = type({}).describe(
  'Placeholder documentation for StartInputDeviceMaintenanceWindowResponse',
)

export type StartInputDeviceMaintenanceWindowResponse =
  typeof StartInputDeviceMaintenanceWindowResponseSchema.infer

export const StartMultiplexResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the multiplex.')),
  'AvailabilityZones?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of availability zones for the multiplex.'),
  ),
  'Destinations?': type(ListOfMultiplexOutputDestinationSchema).and(
    type('unknown').describe('A list of the multiplex output destinations.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the multiplex.')),
  'MultiplexSettings?': type(MultiplexSettingsSchema).and(
    type('unknown').describe('Configuration for a multiplex event.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the multiplex.')),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'ProgramCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of programs in the multiplex.'),
  ),
  'State?': type(MultiplexStateSchema).and(
    type('unknown').describe('The current state of the multiplex.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('Placeholder documentation for StartMultiplexResponse')

export type StartMultiplexResponse = typeof StartMultiplexResponseSchema.infer

export const StopChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the channel.')),
  'CdiInputSpecification?': type(CdiInputSpecificationSchema).and(
    type('unknown').describe('Specification of CDI inputs for this channel'),
  ),
  'ChannelClass?': type(ChannelClassSchema).and(
    type('unknown').describe(
      'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
    ),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and(
    type('unknown').describe(
      'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
    ),
  ),
  'EgressEndpoints?': type(ListOfChannelEgressEndpointSchema).and(
    type('unknown').describe('The endpoints where outgoing connections initiate from'),
  ),
  'EncoderSettings?': type(EncoderSettingsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the channel.')),
  'InputAttachments?': type(ListOfInputAttachmentSchema).and(
    type('unknown').describe('List of input attachments for channel.'),
  ),
  'InputSpecification?': type(InputSpecificationSchema).and(
    type('unknown').describe('Specification of network and file inputs for this channel'),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The log level being written to CloudWatch Logs.'),
  ),
  'Maintenance?': type(MaintenanceStatusSchema).and(
    type('unknown').describe('Maintenance settings for this channel.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the channel. (user-mutable)'),
  ),
  'PipelineDetails?': type(ListOfPipelineDetailSchema).and(
    type('unknown').describe('Runtime details for the pipelines of a running channel.'),
  ),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
    ),
  ),
  'State?': type(ChannelStateSchema).and('unknown'),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Vpc?': type(VpcOutputSettingsDescriptionSchema).and(
    type('unknown').describe('Settings for VPC output'),
  ),
}).describe('Placeholder documentation for StopChannelResponse')

export type StopChannelResponse = typeof StopChannelResponseSchema.infer

export const StopMultiplexResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique arn of the multiplex.')),
  'AvailabilityZones?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of availability zones for the multiplex.'),
  ),
  'Destinations?': type(ListOfMultiplexOutputDestinationSchema).and(
    type('unknown').describe('A list of the multiplex output destinations.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique id of the multiplex.')),
  'MultiplexSettings?': type(MultiplexSettingsSchema).and(
    type('unknown').describe('Configuration for a multiplex event.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the multiplex.')),
  'PipelinesRunningCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of currently healthy pipelines.'),
  ),
  'ProgramCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of programs in the multiplex.'),
  ),
  'State?': type(MultiplexStateSchema).and(
    type('unknown').describe('The current state of the multiplex.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('Placeholder documentation for StopMultiplexResponse')

export type StopMultiplexResponse = typeof StopMultiplexResponseSchema.infer

export const TransferInputDeviceResponseSchema = type({}).describe(
  'Placeholder documentation for TransferInputDeviceResponse',
)

export type TransferInputDeviceResponse = typeof TransferInputDeviceResponseSchema.infer

export const UpdateChannelResponseSchema = type({
  'Channel?': type(ChannelSchema).and('unknown'),
}).describe('Placeholder documentation for UpdateChannelResponse')

export type UpdateChannelResponse = typeof UpdateChannelResponseSchema.infer

export const UpdateChannelClassResponseSchema = type({
  'Channel?': type(ChannelSchema).and('unknown'),
}).describe('Placeholder documentation for UpdateChannelClassResponse')

export type UpdateChannelClassResponse = typeof UpdateChannelClassResponseSchema.infer

export const UpdateInputResponseSchema = type({
  'Input?': type(InputSchema).and('unknown'),
}).describe('Placeholder documentation for UpdateInputResponse')

export type UpdateInputResponse = typeof UpdateInputResponseSchema.infer

export const InputDeviceRequestSchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe('The unique ID for the device.')),
}).describe('Settings for an input device.')

export type InputDeviceRequest = typeof InputDeviceRequestSchema.infer

export const UpdateInputDeviceResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The unique ARN of the input device.')),
  'ConnectionState?': type(InputDeviceConnectionStateSchema).and(
    type('unknown').describe('The state of the connection between the input device and AWS.'),
  ),
  'DeviceSettingsSyncState?': type(DeviceSettingsSyncStateSchema).and(
    type('unknown').describe(
      'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
    ),
  ),
  'DeviceUpdateStatus?': type(DeviceUpdateStatusSchema).and(
    type('unknown').describe('The status of software on the input device.'),
  ),
  'HdDeviceSettings?': type(InputDeviceHdSettingsSchema).and(
    type('unknown').describe('Settings that describe an input device that is type HD.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique ID of the input device.')),
  'MacAddress?': type(StringSchema).and(
    type('unknown').describe('The network MAC address of the input device.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('A name that you specify for the input device.'),
  ),
  'NetworkSettings?': type(InputDeviceNetworkSettingsSchema).and(
    type('unknown').describe('The network settings for the input device.'),
  ),
  'SerialNumber?': type(StringSchema).and(
    type('unknown').describe('The unique serial number of the input device.'),
  ),
  'Type?': type(InputDeviceTypeSchema).and(
    type('unknown').describe('The type of the input device.'),
  ),
  'UhdDeviceSettings?': type(InputDeviceUhdSettingsSchema).and(
    type('unknown').describe('Settings that describe an input device that is type UHD.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('Placeholder documentation for UpdateInputDeviceResponse')

export type UpdateInputDeviceResponse = typeof UpdateInputDeviceResponseSchema.infer

export const UpdateInputSecurityGroupResponseSchema = type({
  'SecurityGroup?': type(InputSecurityGroupSchema).and('unknown'),
}).describe('Placeholder documentation for UpdateInputSecurityGroupResponse')

export type UpdateInputSecurityGroupResponse = typeof UpdateInputSecurityGroupResponseSchema.infer

export const UpdateMultiplexResponseSchema = type({
  'Multiplex?': type(MultiplexSchema).and(type('unknown').describe('The updated multiplex.')),
}).describe('Placeholder documentation for UpdateMultiplexResponse')

export type UpdateMultiplexResponse = typeof UpdateMultiplexResponseSchema.infer

export const UpdateMultiplexProgramResponseSchema = type({
  'MultiplexProgram?': type(MultiplexProgramSchema).and(
    type('unknown').describe('The updated multiplex program.'),
  ),
}).describe('Placeholder documentation for UpdateMultiplexProgramResponse')

export type UpdateMultiplexProgramResponse = typeof UpdateMultiplexProgramResponseSchema.infer

export const UpdateReservationResponseSchema = type({
  'Reservation?': type(ReservationSchema).and('unknown'),
}).describe('Placeholder documentation for UpdateReservationResponse')

export type UpdateReservationResponse = typeof UpdateReservationResponseSchema.infer

export const AcceptInputDeviceTransferRequestSchema = type({}).describe(
  'Placeholder documentation for AcceptInputDeviceTransferRequest',
)

export type AcceptInputDeviceTransferRequest = typeof AcceptInputDeviceTransferRequestSchema.infer

export const BatchDeleteRequestSchema = type({
  'ChannelIds?': type(ListOfStringSchema).and(type('unknown').describe('List of channel IDs')),
  'InputIds?': type(ListOfStringSchema).and(type('unknown').describe('List of input IDs')),
  'InputSecurityGroupIds?': type(ListOfStringSchema).and(
    type('unknown').describe('List of input security group IDs'),
  ),
  'MultiplexIds?': type(ListOfStringSchema).and(type('unknown').describe('List of multiplex IDs')),
}).describe('A request to delete resources')

export type BatchDeleteRequest = typeof BatchDeleteRequestSchema.infer

export const BatchScheduleActionCreateRequestSchema = type({
  ScheduleActions: type(ListOfScheduleActionSchema).and(
    type('unknown').describe('A list of schedule actions to create.'),
  ),
}).describe(
  'A list of schedule actions to create (in a request) or that have been created (in a response).',
)

export type BatchScheduleActionCreateRequest = typeof BatchScheduleActionCreateRequestSchema.infer

export const BatchScheduleActionDeleteRequestSchema = type({
  ActionNames: type(ListOfStringSchema).and(
    type('unknown').describe('A list of schedule actions to delete.'),
  ),
}).describe('A list of schedule actions to delete.')

export type BatchScheduleActionDeleteRequest = typeof BatchScheduleActionDeleteRequestSchema.infer

export const BatchStartRequestSchema = type({
  'ChannelIds?': type(ListOfStringSchema).and(type('unknown').describe('List of channel IDs')),
  'MultiplexIds?': type(ListOfStringSchema).and(type('unknown').describe('List of multiplex IDs')),
}).describe('A request to start resources')

export type BatchStartRequest = typeof BatchStartRequestSchema.infer

export const BatchStopRequestSchema = type({
  'ChannelIds?': type(ListOfStringSchema).and(type('unknown').describe('List of channel IDs')),
  'MultiplexIds?': type(ListOfStringSchema).and(type('unknown').describe('List of multiplex IDs')),
}).describe('A request to stop resources')

export type BatchStopRequest = typeof BatchStopRequestSchema.infer

export const BatchUpdateScheduleRequestSchema = type({
  'Creates?': type(BatchScheduleActionCreateRequestSchema).and(
    type('unknown').describe('Schedule actions to create in the schedule.'),
  ),
  'Deletes?': type(BatchScheduleActionDeleteRequestSchema).and(
    type('unknown').describe('Schedule actions to delete from the schedule.'),
  ),
}).describe('List of actions to create and list of actions to delete.')

export type BatchUpdateScheduleRequest = typeof BatchUpdateScheduleRequestSchema.infer

export const CancelInputDeviceTransferRequestSchema = type({}).describe(
  'Placeholder documentation for CancelInputDeviceTransferRequest',
)

export type CancelInputDeviceTransferRequest = typeof CancelInputDeviceTransferRequestSchema.infer

export const ClaimDeviceRequestSchema = type({
  'Id?': type(StringSchema).and(
    type('unknown').describe('The id of the device you want to claim.'),
  ),
}).describe(
  'A request to claim an AWS Elemental device that you have purchased from a third-party vendor.',
)

export type ClaimDeviceRequest = typeof ClaimDeviceRequestSchema.infer

export const MaintenanceCreateSettingsSchema = type({
  'MaintenanceDay?': type(MaintenanceDaySchema).and(
    type('unknown').describe(
      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
    ),
  ),
  'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
    type('unknown').describe(
      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
    ),
  ),
}).describe('Placeholder documentation for MaintenanceCreateSettings')

export type MaintenanceCreateSettings = typeof MaintenanceCreateSettingsSchema.infer

export const VpcOutputSettingsSchema = type({
  'PublicAddressAllocationIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
    ),
  ),
  'SecurityGroupIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
    ),
  ),
  SubnetIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
    ),
  ),
}).describe(
  'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
)

export type VpcOutputSettings = typeof VpcOutputSettingsSchema.infer

export const CreateChannelRequestSchema = type({
  'CdiInputSpecification?': type(CdiInputSpecificationSchema).and(
    type('unknown').describe('Specification of CDI inputs for this channel'),
  ),
  'ChannelClass?': type(ChannelClassSchema).and(
    type('unknown').describe(
      'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
    ),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and('unknown'),
  'EncoderSettings?': type(EncoderSettingsSchema).and('unknown'),
  'InputAttachments?': type(ListOfInputAttachmentSchema).and(
    type('unknown').describe('List of input attachments for channel.'),
  ),
  'InputSpecification?': type(InputSpecificationSchema).and(
    type('unknown').describe('Specification of network and file inputs for this channel'),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The log level to write to CloudWatch Logs.'),
  ),
  'Maintenance?': type(MaintenanceCreateSettingsSchema).and(
    type('unknown').describe('Maintenance settings for this channel.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('Name of channel.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique request ID to be specified. This is needed to prevent retries from\ncreating multiple resources.\n',
    ),
  ),
  'Reserved?': type(StringSchema).and(
    type('unknown').describe("Deprecated field that's only usable by whitelisted customers."),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'An optional Amazon Resource Name (ARN) of the role to assume when running the Channel.',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Vpc?': type(VpcOutputSettingsSchema).and(
    type('unknown').describe('Settings for the VPC outputs'),
  ),
}).describe('A request to create a channel')

export type CreateChannelRequest = typeof CreateChannelRequestSchema.infer

export const ListOfInputDestinationRequestSchema = type(InputDestinationRequestSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputDestinationRequest')

export type ListOfInputDestinationRequest = typeof ListOfInputDestinationRequestSchema.infer

export const ListOfMediaConnectFlowRequestSchema = type(MediaConnectFlowRequestSchema)
  .array()
  .describe('Placeholder documentation for __listOfMediaConnectFlowRequest')

export type ListOfMediaConnectFlowRequest = typeof ListOfMediaConnectFlowRequestSchema.infer

export const ListOfInputSourceRequestSchema = type(InputSourceRequestSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputSourceRequest')

export type ListOfInputSourceRequest = typeof ListOfInputSourceRequestSchema.infer

export const InputVpcRequestSchema = type({
  'SecurityGroupIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
    ),
  ),
  SubnetIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
    ),
  ),
}).describe(
  'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
)

export type InputVpcRequest = typeof InputVpcRequestSchema.infer

export const CreateInputRequestSchema = type({
  'Destinations?': type(ListOfInputDestinationRequestSchema).and(
    type('unknown').describe('Destination settings for PUSH type inputs.'),
  ),
  'InputDevices?': type(ListOfInputDeviceSettingsSchema).and(
    type('unknown').describe('Settings for the devices.'),
  ),
  'InputSecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of security groups referenced by IDs to attach to the input.'),
  ),
  'MediaConnectFlows?': type(ListOfMediaConnectFlowRequestSchema).and(
    type('unknown').describe(
      'A list of the MediaConnect Flows that you want to use in this input. You can specify as few as one\nFlow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a\nseparate Availability Zone as this ensures your EML input is redundant to AZ issues.\n',
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the input.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique identifier of the request to ensure the request is handled\nexactly once in case of retries.\n',
    ),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
    ),
  ),
  'Sources?': type(ListOfInputSourceRequestSchema).and(
    type('unknown').describe(
      'The source URLs for a PULL-type input. Every PULL type input needs\nexactly two source URLs for redundancy.\nOnly specify sources for PULL type Inputs. Leave Destinations empty.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'Type?': type(InputTypeSchema).and('unknown'),
  'Vpc?': type(InputVpcRequestSchema).and('unknown'),
}).describe('The name of the input')

export type CreateInputRequest = typeof CreateInputRequestSchema.infer

export const ListOfInputWhitelistRuleCidrSchema = type(InputWhitelistRuleCidrSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr')

export type ListOfInputWhitelistRuleCidr = typeof ListOfInputWhitelistRuleCidrSchema.infer

export const CreateInputSecurityGroupRequestSchema = type({
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'WhitelistRules?': type(ListOfInputWhitelistRuleCidrSchema).and(
    type('unknown').describe('List of IPv4 CIDR addresses to whitelist'),
  ),
}).describe('The IPv4 CIDRs to whitelist for this Input Security Group')

export type CreateInputSecurityGroupRequest = typeof CreateInputSecurityGroupRequestSchema.infer

export const CreateMultiplexProgramRequestSchema = type({
  MultiplexProgramSettings: type(MultiplexProgramSettingsSchema).and(
    type('unknown').describe('The settings for this multiplex program.'),
  ),
  ProgramName: type(StringSchema).and(type('unknown').describe('Name of multiplex program.')),
  RequestId: type(StringSchema).and(
    type('unknown').describe(
      'Unique request ID. This prevents retries from creating multiple\nresources.\n',
    ),
  ),
}).describe('A request to create a program in a multiplex.')

export type CreateMultiplexProgramRequest = typeof CreateMultiplexProgramRequestSchema.infer

export const CreateMultiplexRequestSchema = type({
  AvailabilityZones: type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of availability zones for the multiplex. You must specify exactly two.',
    ),
  ),
  MultiplexSettings: type(MultiplexSettingsSchema).and(
    type('unknown').describe('Configuration for a multiplex event.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe('Name of multiplex.')),
  RequestId: type(StringSchema).and(
    type('unknown').describe(
      'Unique request ID. This prevents retries from creating multiple\nresources.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('A request to create a multiplex.')

export type CreateMultiplexRequest = typeof CreateMultiplexRequestSchema.infer

export const CreatePartnerInputRequestSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique identifier of the request to ensure the request is handled\nexactly once in case of retries.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
}).describe('A request to create a partner input')

export type CreatePartnerInputRequest = typeof CreatePartnerInputRequestSchema.infer

export const CreateTagsRequestSchema = type({ 'Tags?': type(TagsSchema).and('unknown') }).describe(
  'Placeholder documentation for CreateTagsRequest',
)

export type CreateTagsRequest = typeof CreateTagsRequestSchema.infer

export const DeleteChannelRequestSchema = type({}).describe(
  'Placeholder documentation for DeleteChannelRequest',
)

export type DeleteChannelRequest = typeof DeleteChannelRequestSchema.infer

export const DeleteInputRequestSchema = type({}).describe(
  'Placeholder documentation for DeleteInputRequest',
)

export type DeleteInputRequest = typeof DeleteInputRequestSchema.infer

export const DeleteInputSecurityGroupRequestSchema = type({}).describe(
  'Placeholder documentation for DeleteInputSecurityGroupRequest',
)

export type DeleteInputSecurityGroupRequest = typeof DeleteInputSecurityGroupRequestSchema.infer

export const DeleteMultiplexProgramRequestSchema = type({}).describe(
  'Placeholder documentation for DeleteMultiplexProgramRequest',
)

export type DeleteMultiplexProgramRequest = typeof DeleteMultiplexProgramRequestSchema.infer

export const DeleteMultiplexRequestSchema = type({}).describe(
  'Placeholder documentation for DeleteMultiplexRequest',
)

export type DeleteMultiplexRequest = typeof DeleteMultiplexRequestSchema.infer

export const DeleteReservationRequestSchema = type({}).describe(
  'Placeholder documentation for DeleteReservationRequest',
)

export type DeleteReservationRequest = typeof DeleteReservationRequestSchema.infer

export const DeleteScheduleRequestSchema = type({}).describe(
  'Placeholder documentation for DeleteScheduleRequest',
)

export type DeleteScheduleRequest = typeof DeleteScheduleRequestSchema.infer

export const DeleteTagsRequestSchema = type({}).describe(
  'Placeholder documentation for DeleteTagsRequest',
)

export type DeleteTagsRequest = typeof DeleteTagsRequestSchema.infer

export const DescribeChannelRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeChannelRequest',
)

export type DescribeChannelRequest = typeof DescribeChannelRequestSchema.infer

export const DescribeInputDeviceRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeInputDeviceRequest',
)

export type DescribeInputDeviceRequest = typeof DescribeInputDeviceRequestSchema.infer

export const AcceptHeaderSchema = type("'image/jpeg'").describe(
  'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
)

export type AcceptHeader = typeof AcceptHeaderSchema.infer

export const DescribeInputDeviceThumbnailRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeInputDeviceThumbnailRequest',
)

export type DescribeInputDeviceThumbnailRequest =
  typeof DescribeInputDeviceThumbnailRequestSchema.infer

export const ContentTypeSchema = type("'image/jpeg'").describe(
  'Specifies the media type of the thumbnail.',
)

export type ContentType = typeof ContentTypeSchema.infer

export const LongSchema = type('number.integer').describe('Placeholder documentation for __long')

export type Long = typeof LongSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Placeholder documentation for __timestamp')

export type Timestamp = typeof TimestampSchema.infer

export const DescribeInputRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeInputRequest',
)

export type DescribeInputRequest = typeof DescribeInputRequestSchema.infer

export const DescribeInputSecurityGroupRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeInputSecurityGroupRequest',
)

export type DescribeInputSecurityGroupRequest = typeof DescribeInputSecurityGroupRequestSchema.infer

export const DescribeMultiplexProgramRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeMultiplexProgramRequest',
)

export type DescribeMultiplexProgramRequest = typeof DescribeMultiplexProgramRequestSchema.infer

export const DescribeMultiplexRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeMultiplexRequest',
)

export type DescribeMultiplexRequest = typeof DescribeMultiplexRequestSchema.infer

export const DescribeOfferingRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeOfferingRequest',
)

export type DescribeOfferingRequest = typeof DescribeOfferingRequestSchema.infer

export const DescribeReservationRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeReservationRequest',
)

export type DescribeReservationRequest = typeof DescribeReservationRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000').describe(
  'Placeholder documentation for MaxResults',
)

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeScheduleRequestSchema = type({}).describe(
  'Placeholder documentation for DescribeScheduleRequest',
)

export type DescribeScheduleRequest = typeof DescribeScheduleRequestSchema.infer

export const InputDeviceConfigurableSettingsSchema = type({
  'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
    type('unknown').describe(
      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
    ),
  ),
  'MaxBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
    ),
  ),
  'LatencyMs?': type(IntegerSchema).and(
    type('unknown').describe("The Link device's buffer size (latency) in milliseconds (ms)."),
  ),
}).describe('Configurable settings for the input device.')

export type InputDeviceConfigurableSettings = typeof InputDeviceConfigurableSettingsSchema.infer

export const ListChannelsRequestSchema = type({}).describe(
  'Placeholder documentation for ListChannelsRequest',
)

export type ListChannelsRequest = typeof ListChannelsRequestSchema.infer

export const ListInputDeviceTransfersRequestSchema = type({}).describe(
  'Placeholder documentation for ListInputDeviceTransfersRequest',
)

export type ListInputDeviceTransfersRequest = typeof ListInputDeviceTransfersRequestSchema.infer

export const ListInputDevicesRequestSchema = type({}).describe(
  'Placeholder documentation for ListInputDevicesRequest',
)

export type ListInputDevicesRequest = typeof ListInputDevicesRequestSchema.infer

export const ListInputSecurityGroupsRequestSchema = type({}).describe(
  'Placeholder documentation for ListInputSecurityGroupsRequest',
)

export type ListInputSecurityGroupsRequest = typeof ListInputSecurityGroupsRequestSchema.infer

export const ListInputsRequestSchema = type({}).describe(
  'Placeholder documentation for ListInputsRequest',
)

export type ListInputsRequest = typeof ListInputsRequestSchema.infer

export const ListMultiplexProgramsRequestSchema = type({}).describe(
  'Placeholder documentation for ListMultiplexProgramsRequest',
)

export type ListMultiplexProgramsRequest = typeof ListMultiplexProgramsRequestSchema.infer

export const ListMultiplexesRequestSchema = type({}).describe(
  'Placeholder documentation for ListMultiplexesRequest',
)

export type ListMultiplexesRequest = typeof ListMultiplexesRequestSchema.infer

export const ListOfferingsRequestSchema = type({}).describe(
  'Placeholder documentation for ListOfferingsRequest',
)

export type ListOfferingsRequest = typeof ListOfferingsRequestSchema.infer

export const ListReservationsRequestSchema = type({}).describe(
  'Placeholder documentation for ListReservationsRequest',
)

export type ListReservationsRequest = typeof ListReservationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).describe(
  'Placeholder documentation for ListTagsForResourceRequest',
)

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const MaintenanceUpdateSettingsSchema = type({
  'MaintenanceDay?': type(MaintenanceDaySchema).and(
    type('unknown').describe(
      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
    ),
  ),
  'MaintenanceScheduledDate?': type(StringSchema).and(
    type('unknown').describe(
      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
    ),
  ),
  'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
    type('unknown').describe(
      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
    ),
  ),
}).describe('Placeholder documentation for MaintenanceUpdateSettings')

export type MaintenanceUpdateSettings = typeof MaintenanceUpdateSettingsSchema.infer

export const PurchaseOfferingRequestSchema = type({
  Count: type(IntegerMin1Schema).and(type('unknown').describe('Number of resources')),
  'Name?': type(StringSchema).and(type('unknown').describe('Name for the new reservation')),
  'RenewalSettings?': type(RenewalSettingsSchema).and(
    type('unknown').describe('Renewal settings for the reservation'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe(
      'Unique request ID to be specified. This is needed to prevent retries from creating multiple resources.',
    ),
  ),
  'Start?': type(StringSchema).and(
    type('unknown').describe(
      'Requested reservation start time (UTC) in ISO-8601 format. The specified time must be between the first day of the current month and one year from now. If no value is given, the default is now.',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs')),
}).describe('Placeholder documentation for PurchaseOfferingRequest')

export type PurchaseOfferingRequest = typeof PurchaseOfferingRequestSchema.infer

export const RebootInputDeviceForceSchema = type("'NO' | 'YES'").describe(
  'Whether or not to force reboot the input device.',
)

export type RebootInputDeviceForce = typeof RebootInputDeviceForceSchema.infer

export const RebootInputDeviceRequestSchema = type({
  'Force?': type(RebootInputDeviceForceSchema).and(
    type('unknown').describe(
      'Force a reboot of an input device. If the device is streaming, it will stop streaming and begin rebooting within a few seconds of sending the command. If the device was streaming prior to the reboot, the device will resume streaming when the reboot completes.',
    ),
  ),
}).describe('A request to reboot an AWS Elemental device.')

export type RebootInputDeviceRequest = typeof RebootInputDeviceRequestSchema.infer

export const RejectInputDeviceTransferRequestSchema = type({}).describe(
  'Placeholder documentation for RejectInputDeviceTransferRequest',
)

export type RejectInputDeviceTransferRequest = typeof RejectInputDeviceTransferRequestSchema.infer

export const StartChannelRequestSchema = type({}).describe(
  'Placeholder documentation for StartChannelRequest',
)

export type StartChannelRequest = typeof StartChannelRequestSchema.infer

export const StartInputDeviceMaintenanceWindowRequestSchema = type({}).describe(
  'Placeholder documentation for StartInputDeviceMaintenanceWindowRequest',
)

export type StartInputDeviceMaintenanceWindowRequest =
  typeof StartInputDeviceMaintenanceWindowRequestSchema.infer

export const StartMultiplexRequestSchema = type({}).describe(
  'Placeholder documentation for StartMultiplexRequest',
)

export type StartMultiplexRequest = typeof StartMultiplexRequestSchema.infer

export const StopChannelRequestSchema = type({}).describe(
  'Placeholder documentation for StopChannelRequest',
)

export type StopChannelRequest = typeof StopChannelRequestSchema.infer

export const StopMultiplexRequestSchema = type({}).describe(
  'Placeholder documentation for StopMultiplexRequest',
)

export type StopMultiplexRequest = typeof StopMultiplexRequestSchema.infer

export const TransferInputDeviceRequestSchema = type({
  'TargetCustomerId?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS account ID (12 digits) for the recipient of the device transfer.',
    ),
  ),
  'TargetRegion?': type(StringSchema).and(
    type('unknown').describe('The target AWS region to transfer the device.'),
  ),
  'TransferMessage?': type(StringSchema).and(
    type('unknown').describe('An optional message for the recipient. Maximum 280 characters.'),
  ),
}).describe('A request to transfer an input device.')

export type TransferInputDeviceRequest = typeof TransferInputDeviceRequestSchema.infer

export const UpdateChannelClassRequestSchema = type({
  ChannelClass: type(ChannelClassSchema).and(
    type('unknown').describe('The channel class that you wish to update this channel to use.'),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and(
    type('unknown').describe('A list of output destinations for this channel.'),
  ),
}).describe('Channel class that the channel should be updated to.')

export type UpdateChannelClassRequest = typeof UpdateChannelClassRequestSchema.infer

export const UpdateChannelRequestSchema = type({
  'CdiInputSpecification?': type(CdiInputSpecificationSchema).and(
    type('unknown').describe('Specification of CDI inputs for this channel'),
  ),
  'Destinations?': type(ListOfOutputDestinationSchema).and(
    type('unknown').describe('A list of output destinations for this channel.'),
  ),
  'EncoderSettings?': type(EncoderSettingsSchema).and(
    type('unknown').describe('The encoder settings for this channel.'),
  ),
  'InputAttachments?': type(ListOfInputAttachmentSchema).and('unknown'),
  'InputSpecification?': type(InputSpecificationSchema).and(
    type('unknown').describe('Specification of network and file inputs for this channel'),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The log level to write to CloudWatch Logs.'),
  ),
  'Maintenance?': type(MaintenanceUpdateSettingsSchema).and(
    type('unknown').describe('Maintenance settings for this channel.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the channel.')),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'An optional Amazon Resource Name (ARN) of the role to assume when running the Channel. If you do not specify this on an update call but the role was previously set that role will be removed.',
    ),
  ),
}).describe('A request to update a channel.')

export type UpdateChannelRequest = typeof UpdateChannelRequestSchema.infer

export const UpdateInputDeviceRequestSchema = type({
  'HdDeviceSettings?': type(InputDeviceConfigurableSettingsSchema).and(
    type('unknown').describe('The settings that you want to apply to the HD input device.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name that you assigned to this input device (not the unique ID).',
    ),
  ),
  'UhdDeviceSettings?': type(InputDeviceConfigurableSettingsSchema).and(
    type('unknown').describe('The settings that you want to apply to the UHD input device.'),
  ),
}).describe('A request to update an input device.')

export type UpdateInputDeviceRequest = typeof UpdateInputDeviceRequestSchema.infer

export const ListOfInputDeviceRequestSchema = type(InputDeviceRequestSchema)
  .array()
  .describe('Placeholder documentation for __listOfInputDeviceRequest')

export type ListOfInputDeviceRequest = typeof ListOfInputDeviceRequestSchema.infer

export const UpdateInputRequestSchema = type({
  'Destinations?': type(ListOfInputDestinationRequestSchema).and(
    type('unknown').describe('Destination settings for PUSH type inputs.'),
  ),
  'InputDevices?': type(ListOfInputDeviceRequestSchema).and(
    type('unknown').describe('Settings for the devices.'),
  ),
  'InputSecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of security groups referenced by IDs to attach to the input.'),
  ),
  'MediaConnectFlows?': type(ListOfMediaConnectFlowRequestSchema).and(
    type('unknown').describe(
      'A list of the MediaConnect Flow ARNs that you want to use as the source of the input. You can specify as few as one\nFlow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a\nseparate Availability Zone as this ensures your EML input is redundant to AZ issues.\n',
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the input.')),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
    ),
  ),
  'Sources?': type(ListOfInputSourceRequestSchema).and(
    type('unknown').describe(
      'The source URLs for a PULL-type input. Every PULL type input needs\nexactly two source URLs for redundancy.\nOnly specify sources for PULL type Inputs. Leave Destinations empty.\n',
    ),
  ),
}).describe('A request to update an input.')

export type UpdateInputRequest = typeof UpdateInputRequestSchema.infer

export const UpdateInputSecurityGroupRequestSchema = type({
  'Tags?': type(TagsSchema).and(type('unknown').describe('A collection of key-value pairs.')),
  'WhitelistRules?': type(ListOfInputWhitelistRuleCidrSchema).and(
    type('unknown').describe('List of IPv4 CIDR addresses to whitelist'),
  ),
}).describe(
  'The request to update some combination of the Input Security Group name and the IPv4 CIDRs the Input Security Group should allow.',
)

export type UpdateInputSecurityGroupRequest = typeof UpdateInputSecurityGroupRequestSchema.infer

export const UpdateMultiplexProgramRequestSchema = type({
  'MultiplexProgramSettings?': type(MultiplexProgramSettingsSchema).and(
    type('unknown').describe('The new settings for a multiplex program.'),
  ),
}).describe('A request to update a program in a multiplex.')

export type UpdateMultiplexProgramRequest = typeof UpdateMultiplexProgramRequestSchema.infer

export const UpdateMultiplexRequestSchema = type({
  'MultiplexSettings?': type(MultiplexSettingsSchema).and(
    type('unknown').describe('The new settings for a multiplex.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the multiplex.')),
}).describe('A request to update a multiplex.')

export type UpdateMultiplexRequest = typeof UpdateMultiplexRequestSchema.infer

export const UpdateReservationRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the reservation')),
  'RenewalSettings?': type(RenewalSettingsSchema).and(
    type('unknown').describe('Renewal settings for the reservation'),
  ),
}).describe('Request to update a reservation')

export type UpdateReservationRequest = typeof UpdateReservationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postProdInputDevicesInputDeviceIdAcceptHandler = defineHandler({
  param: {
    '~standard': type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': AcceptInputDeviceTransferResponseSchema['~standard'] },
})

export const postProdBatchDeleteHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'channelIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'inputIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'inputSecurityGroupIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'multiplexIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
    })['~standard'],
  },
  response: { '~standard': BatchDeleteResponseSchema['~standard'] },
})

export const postProdBatchStartHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'channelIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'multiplexIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
    })['~standard'],
  },
  response: { '~standard': BatchStartResponseSchema['~standard'] },
})

export const postProdBatchStopHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'channelIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'multiplexIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
    })['~standard'],
  },
  response: { '~standard': BatchStopResponseSchema['~standard'] },
})

export const getProdChannelsChannelIdScheduleHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeScheduleResponseSchema['~standard'] },
})

export const putProdChannelsChannelIdScheduleHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'creates?': type({
        'ScheduleActions?': type(ListOfScheduleActionSchema).and(
          type('unknown').describe('A list of schedule actions to create.'),
        ),
      }).describe(
        'A list of schedule actions to create (in a request) or that have been created (in a response).',
      ),
      'deletes?': type({
        'ActionNames?': type(ListOfStringSchema).and(
          type('unknown').describe('A list of schedule actions to delete.'),
        ),
      }).describe('A list of schedule actions to delete.'),
    })['~standard'],
  },
  response: { '~standard': BatchUpdateScheduleResponseSchema['~standard'] },
})

export const deleteProdChannelsChannelIdScheduleHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteScheduleResponseSchema['~standard'] },
})

export const postProdInputDevicesInputDeviceIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CancelInputDeviceTransferResponseSchema['~standard'] },
})

export const postProdClaimDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'id?': type('string').describe('Placeholder documentation for __string') })[
      '~standard'
    ],
  },
  response: { '~standard': ClaimDeviceResponseSchema['~standard'] },
})

export const getProdChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListChannelsResponseSchema['~standard'] },
})

export const postProdChannelsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'cdiInputSpecification?': type({
        'Resolution?': type(CdiInputResolutionSchema).and(
          type('unknown').describe('Maximum CDI input resolution'),
        ),
      }).describe('Placeholder documentation for CdiInputSpecification'),
      'channelClass?': type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
        'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
      ),
      'destinations?': type(OutputDestinationSchema)
        .array()
        .describe('Placeholder documentation for __listOfOutputDestination'),
      'encoderSettings?': type({
        'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and('unknown'),
        'AvailBlanking?': type(AvailBlankingSchema).and(
          type('unknown').describe('Settings for ad avail blanking.'),
        ),
        'AvailConfiguration?': type(AvailConfigurationSchema).and(
          type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
        ),
        'BlackoutSlate?': type(BlackoutSlateSchema).and(
          type('unknown').describe('Settings for blackout slate.'),
        ),
        'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
          type('unknown').describe('Settings for caption decriptions'),
        ),
        'FeatureActivations?': type(FeatureActivationsSchema).and(
          type('unknown').describe('Feature Activations'),
        ),
        'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
          type('unknown').describe('Configuration settings that apply to the event as a whole.'),
        ),
        'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
          type('unknown').describe('Settings for motion graphics.'),
        ),
        'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
          type('unknown').describe('Nielsen configuration settings.'),
        ),
        'OutputGroups?': type(ListOfOutputGroupSchema).and('unknown'),
        'TimecodeConfig?': type(TimecodeConfigSchema).and(
          type('unknown').describe(
            'Contains settings used to acquire and adjust timecode information from inputs.',
          ),
        ),
        'VideoDescriptions?': type(ListOfVideoDescriptionSchema).and('unknown'),
      }).describe('Encoder Settings'),
      'inputAttachments?': type(InputAttachmentSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputAttachment'),
      'inputSpecification?': type({
        'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
        'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
          type('unknown').describe('Maximum input bitrate, categorized coarsely'),
        ),
        'Resolution?': type(InputResolutionSchema).and(
          type('unknown').describe('Input resolution, categorized coarsely'),
        ),
      }).describe('Placeholder documentation for InputSpecification'),
      'logLevel?': type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
        'The log level the user wants for their channel.',
      ),
      'maintenance?': type({
        'MaintenanceDay?': type(MaintenanceDaySchema).and(
          type('unknown').describe(
            'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
          ),
        ),
        'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
          type('unknown').describe(
            'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
          ),
        ),
      }).describe('Placeholder documentation for MaintenanceCreateSettings'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'requestId?': type('string').describe('Placeholder documentation for __string'),
      'reserved?': type('string').describe('Placeholder documentation for __string'),
      'roleArn?': type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      'vpc?': type({
        'PublicAddressAllocationIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
          ),
        ),
        'SecurityGroupIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
          ),
        ),
        'SubnetIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
          ),
        ),
      }).describe(
        'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateChannelResponseSchema['~standard'] },
})

export const getProdInputsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInputsResponseSchema['~standard'] },
})

export const postProdInputsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'destinations?': type(InputDestinationRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputDestinationRequest'),
      'inputDevices?': type(InputDeviceSettingsSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputDeviceSettings'),
      'inputSecurityGroups?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'mediaConnectFlows?': type(MediaConnectFlowRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfMediaConnectFlowRequest'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'requestId?': type('string').describe('Placeholder documentation for __string'),
      'roleArn?': type('string').describe('Placeholder documentation for __string'),
      'sources?': type(InputSourceRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputSourceRequest'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      'type?': type(
        "'UDP_PUSH' | 'RTP_PUSH' | 'RTMP_PUSH' | 'RTMP_PULL' | 'URL_PULL' | 'MP4_FILE' | 'MEDIACONNECT' | 'INPUT_DEVICE' | 'AWS_CDI' | 'TS_FILE'",
      ).describe('The different types of inputs that AWS Elemental MediaLive supports.'),
      'vpc?': type({
        'SecurityGroupIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
          ),
        ),
        'SubnetIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
          ),
        ),
      }).describe(
        'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateInputResponseSchema['~standard'] },
})

export const getProdInputSecurityGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInputSecurityGroupsResponseSchema['~standard'] },
})

export const postProdInputSecurityGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      'whitelistRules?': type(InputWhitelistRuleCidrSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
    })['~standard'],
  },
  response: { '~standard': CreateInputSecurityGroupResponseSchema['~standard'] },
})

export const getProdMultiplexesHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMultiplexesResponseSchema['~standard'] },
})

export const postProdMultiplexesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      availabilityZones: type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      multiplexSettings: type({
        'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
          type('unknown').describe('Maximum video buffer delay in milliseconds.'),
        ),
        'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
          type('unknown').describe('Transport stream bit rate.'),
        ),
        'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
          type('unknown').describe('Transport stream ID.'),
        ),
        'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
          type('unknown').describe('Transport stream reserved bit rate.'),
        ),
      }).describe('Contains configuration for a Multiplex event'),
      name: type('string').describe('Placeholder documentation for __string'),
      requestId: type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
    })['~standard'],
  },
  response: { '~standard': CreateMultiplexResponseSchema['~standard'] },
})

export const getProdMultiplexesMultiplexIdProgramsHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMultiplexProgramsResponseSchema['~standard'] },
})

export const postProdMultiplexesMultiplexIdProgramsHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      multiplexProgramSettings: type({
        'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
          type('unknown').describe(
            'Indicates which pipeline is preferred by the multiplex for program ingest.',
          ),
        ),
        'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
          type('unknown').describe('Unique program number.'),
        ),
        'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
          type('unknown').describe(
            'Transport stream service descriptor configuration for the Multiplex program.',
          ),
        ),
        'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
          type('unknown').describe('Program video settings configuration.'),
        ),
      }).describe('Multiplex Program settings configuration.'),
      programName: type('string').describe('Placeholder documentation for __string'),
      requestId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  response: { '~standard': CreateMultiplexProgramResponseSchema['~standard'] },
})

export const postProdInputsInputIdPartnersHandler = defineHandler({
  param: {
    '~standard': type({
      inputId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'requestId?': type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
    })['~standard'],
  },
  response: { '~standard': CreatePartnerInputResponseSchema['~standard'] },
})

export const getProdTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      'resource-arn': type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postProdTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      'resource-arn': type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
    })['~standard'],
  },
})

export const getProdChannelsChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeChannelResponseSchema['~standard'] },
})

export const putProdChannelsChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'cdiInputSpecification?': type({
        'Resolution?': type(CdiInputResolutionSchema).and(
          type('unknown').describe('Maximum CDI input resolution'),
        ),
      }).describe('Placeholder documentation for CdiInputSpecification'),
      'destinations?': type(OutputDestinationSchema)
        .array()
        .describe('Placeholder documentation for __listOfOutputDestination'),
      'encoderSettings?': type({
        'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and('unknown'),
        'AvailBlanking?': type(AvailBlankingSchema).and(
          type('unknown').describe('Settings for ad avail blanking.'),
        ),
        'AvailConfiguration?': type(AvailConfigurationSchema).and(
          type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
        ),
        'BlackoutSlate?': type(BlackoutSlateSchema).and(
          type('unknown').describe('Settings for blackout slate.'),
        ),
        'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
          type('unknown').describe('Settings for caption decriptions'),
        ),
        'FeatureActivations?': type(FeatureActivationsSchema).and(
          type('unknown').describe('Feature Activations'),
        ),
        'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
          type('unknown').describe('Configuration settings that apply to the event as a whole.'),
        ),
        'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
          type('unknown').describe('Settings for motion graphics.'),
        ),
        'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
          type('unknown').describe('Nielsen configuration settings.'),
        ),
        'OutputGroups?': type(ListOfOutputGroupSchema).and('unknown'),
        'TimecodeConfig?': type(TimecodeConfigSchema).and(
          type('unknown').describe(
            'Contains settings used to acquire and adjust timecode information from inputs.',
          ),
        ),
        'VideoDescriptions?': type(ListOfVideoDescriptionSchema).and('unknown'),
      }).describe('Encoder Settings'),
      'inputAttachments?': type(InputAttachmentSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputAttachment'),
      'inputSpecification?': type({
        'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
        'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
          type('unknown').describe('Maximum input bitrate, categorized coarsely'),
        ),
        'Resolution?': type(InputResolutionSchema).and(
          type('unknown').describe('Input resolution, categorized coarsely'),
        ),
      }).describe('Placeholder documentation for InputSpecification'),
      'logLevel?': type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
        'The log level the user wants for their channel.',
      ),
      'maintenance?': type({
        'MaintenanceDay?': type(MaintenanceDaySchema).and(
          type('unknown').describe(
            'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
          ),
        ),
        'MaintenanceScheduledDate?': type(StringSchema).and(
          type('unknown').describe(
            'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
          ),
        ),
        'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
          type('unknown').describe(
            'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
          ),
        ),
      }).describe('Placeholder documentation for MaintenanceUpdateSettings'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'roleArn?': type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  response: { '~standard': UpdateChannelResponseSchema['~standard'] },
})

export const deleteProdChannelsChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteChannelResponseSchema['~standard'] },
})

export const getProdInputsInputIdHandler = defineHandler({
  param: {
    '~standard': type({
      inputId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeInputResponseSchema['~standard'] },
})

export const putProdInputsInputIdHandler = defineHandler({
  param: {
    '~standard': type({
      inputId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'destinations?': type(InputDestinationRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputDestinationRequest'),
      'inputDevices?': type(InputDeviceRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputDeviceRequest'),
      'inputSecurityGroups?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'mediaConnectFlows?': type(MediaConnectFlowRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfMediaConnectFlowRequest'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'roleArn?': type('string').describe('Placeholder documentation for __string'),
      'sources?': type(InputSourceRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputSourceRequest'),
    })['~standard'],
  },
  response: { '~standard': UpdateInputResponseSchema['~standard'] },
})

export const deleteProdInputsInputIdHandler = defineHandler({
  param: {
    '~standard': type({
      inputId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteInputResponseSchema['~standard'] },
})

export const getProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeInputSecurityGroupResponseSchema['~standard'] },
})

export const putProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      'whitelistRules?': type(InputWhitelistRuleCidrSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
    })['~standard'],
  },
  response: { '~standard': UpdateInputSecurityGroupResponseSchema['~standard'] },
})

export const deleteProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteInputSecurityGroupResponseSchema['~standard'] },
})

export const getProdMultiplexesMultiplexIdHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeMultiplexResponseSchema['~standard'] },
})

export const putProdMultiplexesMultiplexIdHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'multiplexSettings?': type({
        'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
          type('unknown').describe('Maximum video buffer delay in milliseconds.'),
        ),
        'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
          type('unknown').describe('Transport stream bit rate.'),
        ),
        'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
          type('unknown').describe('Transport stream ID.'),
        ),
        'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
          type('unknown').describe('Transport stream reserved bit rate.'),
        ),
      }).describe('Contains configuration for a Multiplex event'),
      'name?': type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  response: { '~standard': UpdateMultiplexResponseSchema['~standard'] },
})

export const deleteProdMultiplexesMultiplexIdHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteMultiplexResponseSchema['~standard'] },
})

export const getProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      programName: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeMultiplexProgramResponseSchema['~standard'] },
})

export const putProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      programName: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'multiplexProgramSettings?': type({
        'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
          type('unknown').describe(
            'Indicates which pipeline is preferred by the multiplex for program ingest.',
          ),
        ),
        'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
          type('unknown').describe('Unique program number.'),
        ),
        'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
          type('unknown').describe(
            'Transport stream service descriptor configuration for the Multiplex program.',
          ),
        ),
        'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
          type('unknown').describe('Program video settings configuration.'),
        ),
      }).describe('Multiplex Program settings configuration.'),
    })['~standard'],
  },
  response: { '~standard': UpdateMultiplexProgramResponseSchema['~standard'] },
})

export const deleteProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      programName: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteMultiplexProgramResponseSchema['~standard'] },
})

export const getProdReservationsReservationIdHandler = defineHandler({
  param: {
    '~standard': type({
      reservationId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeReservationResponseSchema['~standard'] },
})

export const putProdReservationsReservationIdHandler = defineHandler({
  param: {
    '~standard': type({
      reservationId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('Placeholder documentation for __string'),
      'renewalSettings?': type({
        'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
          type('unknown').describe('Automatic renewal status for the reservation'),
        ),
        'RenewalCount?': type(IntegerMin1Schema).and(
          type('unknown').describe('Count for the reservation renewal'),
        ),
      }).describe('The Renewal settings for Reservations'),
    })['~standard'],
  },
  response: { '~standard': UpdateReservationResponseSchema['~standard'] },
})

export const deleteProdReservationsReservationIdHandler = defineHandler({
  param: {
    '~standard': type({
      reservationId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteReservationResponseSchema['~standard'] },
})

export const deleteProdTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      'resource-arn': type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        )
        .describe('Placeholder documentation for __listOf__string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getProdInputDevicesInputDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeInputDeviceResponseSchema['~standard'] },
})

export const putProdInputDevicesInputDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'hdDeviceSettings?': type({
        'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
          type('unknown').describe(
            "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
          ),
        ),
        'MaxBitrate?': type(IntegerSchema).and(
          type('unknown').describe(
            'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
          ),
        ),
        'LatencyMs?': type(IntegerSchema).and(
          type('unknown').describe("The Link device's buffer size (latency) in milliseconds (ms)."),
        ),
      }).describe('Configurable settings for the input device.'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'uhdDeviceSettings?': type({
        'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
          type('unknown').describe(
            "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
          ),
        ),
        'MaxBitrate?': type(IntegerSchema).and(
          type('unknown').describe(
            'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
          ),
        ),
        'LatencyMs?': type(IntegerSchema).and(
          type('unknown').describe("The Link device's buffer size (latency) in milliseconds (ms)."),
        ),
      }).describe('Configurable settings for the input device.'),
    })['~standard'],
  },
  response: { '~standard': UpdateInputDeviceResponseSchema['~standard'] },
})

export const getProdInputDevicesInputDeviceIdThumbnailDataAcceptHandler = defineHandler({
  param: {
    '~standard': type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      accept: type("'image/jpeg'").describe(
        'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeInputDeviceThumbnailResponseSchema['~standard'] },
})

export const getProdOfferingsOfferingIdHandler = defineHandler({
  param: {
    '~standard': type({
      offeringId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeOfferingResponseSchema['~standard'] },
})

export const getProdInputDeviceTransfersTransferTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      transferType: type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInputDeviceTransfersResponseSchema['~standard'] },
})

export const getProdInputDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInputDevicesResponseSchema['~standard'] },
})

export const getProdOfferingsHandler = defineHandler({
  query: {
    '~standard': type({
      'channelClass?': type('string').describe('Placeholder documentation for __string'),
      'channelConfiguration?': type('string').describe('Placeholder documentation for __string'),
      'codec?': type('string').describe('Placeholder documentation for __string'),
      'duration?': type('string').describe('Placeholder documentation for __string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'maximumBitrate?': type('string').describe('Placeholder documentation for __string'),
      'maximumFramerate?': type('string').describe('Placeholder documentation for __string'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'resolution?': type('string').describe('Placeholder documentation for __string'),
      'resourceType?': type('string').describe('Placeholder documentation for __string'),
      'specialFeature?': type('string').describe('Placeholder documentation for __string'),
      'videoQuality?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOfferingsResponseSchema['~standard'] },
})

export const getProdReservationsHandler = defineHandler({
  query: {
    '~standard': type({
      'channelClass?': type('string').describe('Placeholder documentation for __string'),
      'codec?': type('string').describe('Placeholder documentation for __string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'maximumBitrate?': type('string').describe('Placeholder documentation for __string'),
      'maximumFramerate?': type('string').describe('Placeholder documentation for __string'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'resolution?': type('string').describe('Placeholder documentation for __string'),
      'resourceType?': type('string').describe('Placeholder documentation for __string'),
      'specialFeature?': type('string').describe('Placeholder documentation for __string'),
      'videoQuality?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReservationsResponseSchema['~standard'] },
})

export const postProdOfferingsOfferingIdPurchaseHandler = defineHandler({
  param: {
    '~standard': type({
      offeringId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      count: type('number.integer >= 1').describe('Placeholder documentation for __integerMin1'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'renewalSettings?': type({
        'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
          type('unknown').describe('Automatic renewal status for the reservation'),
        ),
        'RenewalCount?': type(IntegerMin1Schema).and(
          type('unknown').describe('Count for the reservation renewal'),
        ),
      }).describe('The Renewal settings for Reservations'),
      'requestId?': type('string').describe('Placeholder documentation for __string'),
      'start?': type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
    })['~standard'],
  },
  response: { '~standard': PurchaseOfferingResponseSchema['~standard'] },
})

export const postProdInputDevicesInputDeviceIdRebootHandler = defineHandler({
  param: {
    '~standard': type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'force?': type("'NO' | 'YES'").describe('Whether or not to force reboot the input device.'),
    })['~standard'],
  },
  response: { '~standard': RebootInputDeviceResponseSchema['~standard'] },
})

export const postProdInputDevicesInputDeviceIdRejectHandler = defineHandler({
  param: {
    '~standard': type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': RejectInputDeviceTransferResponseSchema['~standard'] },
})

export const postProdChannelsChannelIdStartHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StartChannelResponseSchema['~standard'] },
})

export const postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowHandler =
  defineHandler({
    param: {
      '~standard': type({
        inputDeviceId: type('string').describe('Placeholder documentation for __string'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': StartInputDeviceMaintenanceWindowResponseSchema['~standard'] },
  })

export const postProdMultiplexesMultiplexIdStartHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StartMultiplexResponseSchema['~standard'] },
})

export const postProdChannelsChannelIdStopHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StopChannelResponseSchema['~standard'] },
})

export const postProdMultiplexesMultiplexIdStopHandler = defineHandler({
  param: {
    '~standard': type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StopMultiplexResponseSchema['~standard'] },
})

export const postProdInputDevicesInputDeviceIdTransferHandler = defineHandler({
  param: {
    '~standard': type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'targetCustomerId?': type('string').describe('Placeholder documentation for __string'),
      'targetRegion?': type('string').describe('Placeholder documentation for __string'),
      'transferMessage?': type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  response: { '~standard': TransferInputDeviceResponseSchema['~standard'] },
})

export const putProdChannelsChannelIdChannelClassHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').describe('Placeholder documentation for __string'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channelClass: type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
        'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
      ),
      'destinations?': type(OutputDestinationSchema)
        .array()
        .describe('Placeholder documentation for __listOfOutputDestination'),
    })['~standard'],
  },
  response: { '~standard': UpdateChannelClassResponseSchema['~standard'] },
})
