import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptInputDeviceTransferResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for AcceptInputDeviceTransferResponse' })

export type AcceptInputDeviceTransferResponse = z.infer<
  typeof AcceptInputDeviceTransferResponseSchema
>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const UnprocessableEntityExceptionSchema = z.any()

export type UnprocessableEntityException = z.infer<typeof UnprocessableEntityExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const BadGatewayExceptionSchema = z.any()

export type BadGatewayException = z.infer<typeof BadGatewayExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const GatewayTimeoutExceptionSchema = z.any()

export type GatewayTimeoutException = z.infer<typeof GatewayTimeoutExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const StringSchema = z
  .string()
  .meta({ description: 'Placeholder documentation for __string' })

export type String = z.infer<typeof StringSchema>

export const BatchFailedResultModelSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'ARN of the resource' }))
      .exactOptional(),
    Code: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Error code for the failed operation' }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'ID of the resource' }))
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Error message for the failed operation' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details from a failed operation' })

export type BatchFailedResultModel = z.infer<typeof BatchFailedResultModelSchema>

export const ListOfBatchFailedResultModelSchema = z
  .array(BatchFailedResultModelSchema)
  .meta({ description: 'Placeholder documentation for __listOfBatchFailedResultModel' })

export type ListOfBatchFailedResultModel = z.infer<typeof ListOfBatchFailedResultModelSchema>

export const BatchSuccessfulResultModelSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'ARN of the resource' }))
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'ID of the resource' }))
      .exactOptional(),
    State: z
      .intersection(StringSchema, z.any().meta({ description: 'Current state of the resource' }))
      .exactOptional(),
  })
  .meta({ description: 'Details from a successful operation' })

export type BatchSuccessfulResultModel = z.infer<typeof BatchSuccessfulResultModelSchema>

export const ListOfBatchSuccessfulResultModelSchema = z
  .array(BatchSuccessfulResultModelSchema)
  .meta({ description: 'Placeholder documentation for __listOfBatchSuccessfulResultModel' })

export type ListOfBatchSuccessfulResultModel = z.infer<
  typeof ListOfBatchSuccessfulResultModelSchema
>

export const BatchDeleteResponseSchema = z
  .object({
    Failed: z
      .intersection(
        ListOfBatchFailedResultModelSchema,
        z.any().meta({ description: 'List of failed operations' }),
      )
      .exactOptional(),
    Successful: z
      .intersection(
        ListOfBatchSuccessfulResultModelSchema,
        z.any().meta({ description: 'List of successful operations' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for BatchDeleteResponse' })

export type BatchDeleteResponse = z.infer<typeof BatchDeleteResponseSchema>

export const BatchStartResponseSchema = z
  .object({
    Failed: z
      .intersection(
        ListOfBatchFailedResultModelSchema,
        z.any().meta({ description: 'List of failed operations' }),
      )
      .exactOptional(),
    Successful: z
      .intersection(
        ListOfBatchSuccessfulResultModelSchema,
        z.any().meta({ description: 'List of successful operations' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for BatchStartResponse' })

export type BatchStartResponse = z.infer<typeof BatchStartResponseSchema>

export const BatchStopResponseSchema = z
  .object({
    Failed: z
      .intersection(
        ListOfBatchFailedResultModelSchema,
        z.any().meta({ description: 'List of failed operations' }),
      )
      .exactOptional(),
    Successful: z
      .intersection(
        ListOfBatchSuccessfulResultModelSchema,
        z.any().meta({ description: 'List of successful operations' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for BatchStopResponse' })

export type BatchStopResponse = z.infer<typeof BatchStopResponseSchema>

export const HlsId3SegmentTaggingScheduleActionSettingsSchema = z
  .object({
    Tag: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'ID3 tag to insert into each segment. Supports special keyword identifiers to substitute in segment-related values.\\nSupported keyword identifiers: https://docs.aws.amazon.com/medialive/latest/ug/variable-data-identifiers.html',
          }),
      )
      .exactOptional(),
    Id3: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Base64 string formatted according to the ID3 specification: http://id3.org/id3v2.4.0-structure',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Settings for the action to insert a user-defined ID3 tag in each HLS segment',
  })

export type HlsId3SegmentTaggingScheduleActionSettings = z.infer<
  typeof HlsId3SegmentTaggingScheduleActionSettingsSchema
>

export const HlsTimedMetadataScheduleActionSettingsSchema = z
  .object({
    Id3: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Base64 string formatted according to the ID3 specification: http://id3.org/id3v2.4.0-structure',
        }),
    ),
  })
  .meta({ description: 'Settings for the action to emit HLS metadata' })

export type HlsTimedMetadataScheduleActionSettings = z.infer<
  typeof HlsTimedMetadataScheduleActionSettingsSchema
>

export const InputTimecodeSourceSchema = z
  .enum(['ZEROBASED', 'EMBEDDED'])
  .meta({ description: 'Documentation update needed' })

export type InputTimecodeSource = z.infer<typeof InputTimecodeSourceSchema>

export const StartTimecodeSchema = z
  .object({
    Timecode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timecode for the frame where you want to start the clip. Optional; if not specified, the clip starts at first frame in the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings to identify the start of the clip.' })

export type StartTimecode = z.infer<typeof StartTimecodeSchema>

export const LastFrameClippingBehaviorSchema = z
  .enum(['EXCLUDE_LAST_FRAME', 'INCLUDE_LAST_FRAME'])
  .meta({
    description:
      'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
  })

export type LastFrameClippingBehavior = z.infer<typeof LastFrameClippingBehaviorSchema>

export const StopTimecodeSchema = z
  .object({
    LastFrameClippingBehavior: z
      .intersection(
        LastFrameClippingBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
          }),
      )
      .exactOptional(),
    Timecode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timecode for the frame where you want to stop the clip. Optional; if not specified, the clip continues to the end of the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings to identify the end of the clip.' })

export type StopTimecode = z.infer<typeof StopTimecodeSchema>

export const InputClippingSettingsSchema = z
  .object({
    InputTimecodeSource: z.intersection(
      InputTimecodeSourceSchema,
      z.any().meta({ description: 'The source of the timecodes in the source being clipped.' }),
    ),
    StartTimecode: z
      .intersection(
        StartTimecodeSchema,
        z.any().meta({ description: 'Settings to identify the start of the clip.' }),
      )
      .exactOptional(),
    StopTimecode: z
      .intersection(
        StopTimecodeSchema,
        z.any().meta({ description: 'Settings to identify the end of the clip.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
  })

export type InputClippingSettings = z.infer<typeof InputClippingSettingsSchema>

export const ListOfStringSchema = z
  .array(StringSchema)
  .meta({ description: 'Placeholder documentation for __listOf__string' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const InputPrepareScheduleActionSettingsSchema = z
  .object({
    InputAttachmentNameReference: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the input attachment that should be prepared by this action. If no name is provided, the action will stop the most recent prepare (if any) when activated.',
          }),
      )
      .exactOptional(),
    InputClippingSettings: z
      .intersection(
        InputClippingSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
          }),
      )
      .exactOptional(),
    UrlPath: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The value for the variable portion of the URL for the dynamic input, for this instance of the input. Each time you use the same dynamic input in an input switch action, you can provide a different value, in order to connect the input to a different content source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Action to prepare an input for a future immediate input switch.' })

export type InputPrepareScheduleActionSettings = z.infer<
  typeof InputPrepareScheduleActionSettingsSchema
>

export const InputSwitchScheduleActionSettingsSchema = z
  .object({
    InputAttachmentNameReference: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the input attachment (not the name of the input!) to switch to. The name is specified in the channel configuration.',
        }),
    ),
    InputClippingSettings: z
      .intersection(
        InputClippingSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
          }),
      )
      .exactOptional(),
    UrlPath: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The value for the variable portion of the URL for the dynamic input, for this instance of the input. Each time you use the same dynamic input in an input switch action, you can provide a different value, in order to connect the input to a different content source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for the "switch input" action: to switch from ingesting one input to ingesting another input.',
  })

export type InputSwitchScheduleActionSettings = z.infer<
  typeof InputSwitchScheduleActionSettingsSchema
>

export const LongMin0Max86400000Schema = z
  .int()
  .min(0)
  .max(86400000)
  .meta({ description: 'Placeholder documentation for __longMin0Max86400000' })

export type LongMin0Max86400000 = z.infer<typeof LongMin0Max86400000Schema>

export const MotionGraphicsActivateScheduleActionSettingsSchema = z
  .object({
    Duration: z
      .intersection(
        LongMin0Max86400000Schema,
        z
          .any()
          .meta({
            description:
              'Duration (in milliseconds) that motion graphics should render on to the video stream. Leaving out this property or setting to 0 will result in rendering continuing until a deactivate action is processed.',
          }),
      )
      .exactOptional(),
    PasswordParam: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Key used to extract the password from EC2 Parameter store' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'URI of the HTML5 content to be rendered into the live stream.' }),
      )
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Documentation update needed' }))
      .exactOptional(),
  })
  .meta({
    description: 'Settings to specify the rendering of motion graphics into the video stream.',
  })

export type MotionGraphicsActivateScheduleActionSettings = z.infer<
  typeof MotionGraphicsActivateScheduleActionSettingsSchema
>

export const MotionGraphicsDeactivateScheduleActionSettingsSchema = z
  .object({})
  .meta({
    description:
      'Settings to specify the ending of rendering motion graphics into the video stream.',
  })

export type MotionGraphicsDeactivateScheduleActionSettings = z.infer<
  typeof MotionGraphicsDeactivateScheduleActionSettingsSchema
>

export const PipelineIdSchema = z
  .enum(['PIPELINE_0', 'PIPELINE_1'])
  .meta({ description: 'Pipeline ID' })

export type PipelineId = z.infer<typeof PipelineIdSchema>

export const PipelinePauseStateSettingsSchema = z
  .object({
    PipelineId: z.intersection(
      PipelineIdSchema,
      z.any().meta({ description: 'Pipeline ID to pause ("PIPELINE_0" or "PIPELINE_1").' }),
    ),
  })
  .meta({ description: 'Settings for pausing a pipeline.' })

export type PipelinePauseStateSettings = z.infer<typeof PipelinePauseStateSettingsSchema>

export const ListOfPipelinePauseStateSettingsSchema = z
  .array(PipelinePauseStateSettingsSchema)
  .meta({ description: 'Placeholder documentation for __listOfPipelinePauseStateSettings' })

export type ListOfPipelinePauseStateSettings = z.infer<
  typeof ListOfPipelinePauseStateSettingsSchema
>

export const PauseStateScheduleActionSettingsSchema = z
  .object({
    Pipelines: z.intersection(ListOfPipelinePauseStateSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Settings for the action to set pause state of a channel.' })

export type PauseStateScheduleActionSettings = z.infer<
  typeof PauseStateScheduleActionSettingsSchema
>

export const Scte35InputModeSchema = z
  .enum(['FIXED', 'FOLLOW_ACTIVE'])
  .meta({ description: 'Whether the SCTE-35 input should be the active input or a fixed input.' })

export type Scte35InputMode = z.infer<typeof Scte35InputModeSchema>

export const Scte35InputScheduleActionSettingsSchema = z
  .object({
    InputAttachmentNameReference: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'In fixed mode, enter the name of the input attachment that you want to use as a SCTE-35 input. (Don\'t enter the ID of the input.)"',
          }),
      )
      .exactOptional(),
    Mode: z.intersection(
      Scte35InputModeSchema,
      z
        .any()
        .meta({
          description: 'Whether the SCTE-35 input should be the active input or a fixed input.',
        }),
    ),
  })
  .meta({ description: 'Scte35Input Schedule Action Settings' })

export type Scte35InputScheduleActionSettings = z.infer<
  typeof Scte35InputScheduleActionSettingsSchema
>

export const LongMin0Max4294967295Schema = z
  .int()
  .min(0)
  .max(4294967295)
  .meta({ description: 'Placeholder documentation for __longMin0Max4294967295' })

export type LongMin0Max4294967295 = z.infer<typeof LongMin0Max4294967295Schema>

export const Scte35ReturnToNetworkScheduleActionSettingsSchema = z
  .object({
    SpliceEventId: z.intersection(
      LongMin0Max4294967295Schema,
      z
        .any()
        .meta({
          description: 'The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35.',
        }),
    ),
  })
  .meta({ description: 'Settings for a SCTE-35 return_to_network message.' })

export type Scte35ReturnToNetworkScheduleActionSettings = z.infer<
  typeof Scte35ReturnToNetworkScheduleActionSettingsSchema
>

export const LongMin0Max8589934591Schema = z
  .int()
  .min(0)
  .max(8589934591)
  .meta({ description: 'Placeholder documentation for __longMin0Max8589934591' })

export type LongMin0Max8589934591 = z.infer<typeof LongMin0Max8589934591Schema>

export const Scte35SpliceInsertScheduleActionSettingsSchema = z
  .object({
    Duration: z
      .intersection(
        LongMin0Max8589934591Schema,
        z
          .any()
          .meta({
            description:
              'Optional, the duration for the splice_insert, in 90 KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. If you enter a duration, there is an expectation that the downstream system can read the duration and cue in at that time. If you do not enter a duration, the splice_insert will continue indefinitely and there is an expectation that you will enter a return_to_network to end the splice_insert at the appropriate time.',
          }),
      )
      .exactOptional(),
    SpliceEventId: z.intersection(
      LongMin0Max4294967295Schema,
      z
        .any()
        .meta({
          description: 'The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35.',
        }),
    ),
  })
  .meta({ description: 'Settings for a SCTE-35 splice_insert message.' })

export type Scte35SpliceInsertScheduleActionSettings = z.infer<
  typeof Scte35SpliceInsertScheduleActionSettingsSchema
>

export const Scte35ArchiveAllowedFlagSchema = z
  .enum(['ARCHIVE_NOT_ALLOWED', 'ARCHIVE_ALLOWED'])
  .meta({
    description:
      'Corresponds to the archive_allowed parameter. A value of ARCHIVE_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  })

export type Scte35ArchiveAllowedFlag = z.infer<typeof Scte35ArchiveAllowedFlagSchema>

export const Scte35DeviceRestrictionsSchema = z
  .enum(['NONE', 'RESTRICT_GROUP0', 'RESTRICT_GROUP1', 'RESTRICT_GROUP2'])
  .meta({
    description:
      'Corresponds to the device_restrictions parameter in a segmentation_descriptor. If you include one of the "restriction" flags then you must include all four of them.',
  })

export type Scte35DeviceRestrictions = z.infer<typeof Scte35DeviceRestrictionsSchema>

export const Scte35NoRegionalBlackoutFlagSchema = z
  .enum(['REGIONAL_BLACKOUT', 'NO_REGIONAL_BLACKOUT'])
  .meta({
    description:
      'Corresponds to the no_regional_blackout_flag parameter. A value of REGIONAL_BLACKOUT corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  })

export type Scte35NoRegionalBlackoutFlag = z.infer<typeof Scte35NoRegionalBlackoutFlagSchema>

export const Scte35WebDeliveryAllowedFlagSchema = z
  .enum(['WEB_DELIVERY_NOT_ALLOWED', 'WEB_DELIVERY_ALLOWED'])
  .meta({
    description:
      'Corresponds to the web_delivery_allowed_flag parameter. A value of WEB_DELIVERY_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  })

export type Scte35WebDeliveryAllowedFlag = z.infer<typeof Scte35WebDeliveryAllowedFlagSchema>

export const Scte35DeliveryRestrictionsSchema = z
  .object({
    ArchiveAllowedFlag: z.intersection(
      Scte35ArchiveAllowedFlagSchema,
      z.any().meta({ description: 'Corresponds to SCTE-35 archive_allowed_flag.' }),
    ),
    DeviceRestrictions: z.intersection(
      Scte35DeviceRestrictionsSchema,
      z.any().meta({ description: 'Corresponds to SCTE-35 device_restrictions parameter.' }),
    ),
    NoRegionalBlackoutFlag: z.intersection(
      Scte35NoRegionalBlackoutFlagSchema,
      z.any().meta({ description: 'Corresponds to SCTE-35 no_regional_blackout_flag parameter.' }),
    ),
    WebDeliveryAllowedFlag: z.intersection(
      Scte35WebDeliveryAllowedFlagSchema,
      z.any().meta({ description: 'Corresponds to SCTE-35 web_delivery_allowed_flag parameter.' }),
    ),
  })
  .meta({
    description:
      'Corresponds to SCTE-35 delivery_not_restricted_flag parameter. To declare delivery restrictions, include this element and its four "restriction" flags. To declare that there are no restrictions, omit this element.',
  })

export type Scte35DeliveryRestrictions = z.infer<typeof Scte35DeliveryRestrictionsSchema>

export const IntegerMin0Max255Schema = z
  .int()
  .min(0)
  .max(255)
  .meta({ description: 'Placeholder documentation for __integerMin0Max255' })

export type IntegerMin0Max255 = z.infer<typeof IntegerMin0Max255Schema>

export const Scte35SegmentationCancelIndicatorSchema = z
  .enum(['SEGMENTATION_EVENT_NOT_CANCELED', 'SEGMENTATION_EVENT_CANCELED'])
  .meta({
    description:
      'Corresponds to SCTE-35 segmentation_event_cancel_indicator. SEGMENTATION_EVENT_NOT_CANCELED corresponds to 0 in the SCTE-35 specification and indicates that this is an insertion request. SEGMENTATION_EVENT_CANCELED corresponds to 1 in the SCTE-35 specification and indicates that this is a cancelation request, in which case complete this field and the existing event ID to cancel.',
  })

export type Scte35SegmentationCancelIndicator = z.infer<
  typeof Scte35SegmentationCancelIndicatorSchema
>

export const LongMin0Max1099511627775Schema = z
  .int()
  .min(0)
  .max(1099511627775)
  .meta({ description: 'Placeholder documentation for __longMin0Max1099511627775' })

export type LongMin0Max1099511627775 = z.infer<typeof LongMin0Max1099511627775Schema>

export const Scte35SegmentationDescriptorSchema = z
  .object({
    DeliveryRestrictions: z
      .intersection(
        Scte35DeliveryRestrictionsSchema,
        z.any().meta({ description: 'Holds the four SCTE-35 delivery restriction parameters.' }),
      )
      .exactOptional(),
    SegmentNum: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Corresponds to SCTE-35 segment_num. A value that is valid for the specified segmentation_type_id.',
          }),
      )
      .exactOptional(),
    SegmentationCancelIndicator: z.intersection(
      Scte35SegmentationCancelIndicatorSchema,
      z.any().meta({ description: 'Corresponds to SCTE-35 segmentation_event_cancel_indicator.' }),
    ),
    SegmentationDuration: z
      .intersection(
        LongMin0Max1099511627775Schema,
        z
          .any()
          .meta({
            description:
              'Corresponds to SCTE-35 segmentation_duration. Optional. The duration for the time_signal, in 90 KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. Enter time in 90 KHz clock ticks. If you do not enter a duration, the time_signal will continue until you insert a cancellation message.',
          }),
      )
      .exactOptional(),
    SegmentationEventId: z.intersection(
      LongMin0Max4294967295Schema,
      z.any().meta({ description: 'Corresponds to SCTE-35 segmentation_event_id. ' }),
    ),
    SegmentationTypeId: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Corresponds to SCTE-35 segmentation_type_id. One of the segmentation_type_id values listed in the SCTE-35 specification. On the console, enter the ID in decimal (for example, "52"). In the CLI, API, or an SDK, enter the ID in hex (for example, "0x34") or decimal (for example, "52").',
          }),
      )
      .exactOptional(),
    SegmentationUpid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Corresponds to SCTE-35 segmentation_upid. Enter a string containing the hexadecimal representation of the characters that make up the SCTE-35 segmentation_upid value. Must contain an even number of hex characters. Do not include spaces between each hex pair. For example, the ASCII "ADS Information" becomes hex "41445320496e666f726d6174696f6e.',
          }),
      )
      .exactOptional(),
    SegmentationUpidType: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Corresponds to SCTE-35 segmentation_upid_type. On the console, enter one of the types listed in the SCTE-35 specification, converted to a decimal. For example, "0x0C" hex from the specification is "12" in decimal. In the CLI, API, or an SDK, enter one of the types listed in the SCTE-35 specification, in either hex (for example, "0x0C" ) or in decimal (for example, "12").',
          }),
      )
      .exactOptional(),
    SegmentsExpected: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Corresponds to SCTE-35 segments_expected. A value that is valid for the specified segmentation_type_id.',
          }),
      )
      .exactOptional(),
    SubSegmentNum: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Corresponds to SCTE-35 sub_segment_num. A value that is valid for the specified segmentation_type_id.',
          }),
      )
      .exactOptional(),
    SubSegmentsExpected: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Corresponds to SCTE-35 sub_segments_expected. A value that is valid for the specified segmentation_type_id.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Corresponds to SCTE-35 segmentation_descriptor.' })

export type Scte35SegmentationDescriptor = z.infer<typeof Scte35SegmentationDescriptorSchema>

export const Scte35DescriptorSettingsSchema = z
  .object({
    SegmentationDescriptorScte35DescriptorSettings: z.intersection(
      Scte35SegmentationDescriptorSchema,
      z.any().meta({ description: 'SCTE-35 Segmentation Descriptor.' }),
    ),
  })
  .meta({ description: 'SCTE-35 Descriptor settings.' })

export type Scte35DescriptorSettings = z.infer<typeof Scte35DescriptorSettingsSchema>

export const Scte35DescriptorSchema = z
  .object({
    Scte35DescriptorSettings: z.intersection(
      Scte35DescriptorSettingsSchema,
      z.any().meta({ description: 'SCTE-35 Descriptor Settings.' }),
    ),
  })
  .meta({ description: 'Holds one set of SCTE-35 Descriptor Settings.' })

export type Scte35Descriptor = z.infer<typeof Scte35DescriptorSchema>

export const ListOfScte35DescriptorSchema = z
  .array(Scte35DescriptorSchema)
  .meta({ description: 'Placeholder documentation for __listOfScte35Descriptor' })

export type ListOfScte35Descriptor = z.infer<typeof ListOfScte35DescriptorSchema>

export const Scte35TimeSignalScheduleActionSettingsSchema = z
  .object({
    Scte35Descriptors: z.intersection(
      ListOfScte35DescriptorSchema,
      z
        .any()
        .meta({
          description: 'The list of SCTE-35 descriptors accompanying the SCTE-35 time_signal.',
        }),
    ),
  })
  .meta({ description: 'Settings for a SCTE-35 time_signal.' })

export type Scte35TimeSignalScheduleActionSettings = z.infer<
  typeof Scte35TimeSignalScheduleActionSettingsSchema
>

export const IntegerMin0Schema = z
  .int()
  .min(0)
  .meta({ description: 'Placeholder documentation for __integerMin0' })

export type IntegerMin0 = z.infer<typeof IntegerMin0Schema>

export const IntegerMin1Schema = z
  .int()
  .min(1)
  .meta({ description: 'Placeholder documentation for __integerMin1' })

export type IntegerMin1 = z.infer<typeof IntegerMin1Schema>

export const StringMax2048Schema = z
  .string()
  .max(2048)
  .meta({ description: 'Placeholder documentation for __stringMax2048' })

export type StringMax2048 = z.infer<typeof StringMax2048Schema>

export const InputLocationSchema = z
  .object({
    PasswordParam: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'key used to extract the password from EC2 Parameter store' }),
      )
      .exactOptional(),
    Uri: z.intersection(
      StringMax2048Schema,
      z
        .any()
        .meta({
          description:
            'Uniform Resource Identifier - This should be a path to a file accessible to the Live system (eg. a http:// URI) depending on the output type. For example, a RTMP destination should have a uri simliar to: "rtmp://fmsserver/live".',
        }),
    ),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Documentation update needed' }))
      .exactOptional(),
  })
  .meta({ description: 'Input Location' })

export type InputLocation = z.infer<typeof InputLocationSchema>

export const IntegerMin0Max7Schema = z
  .int()
  .min(0)
  .max(7)
  .meta({ description: 'Placeholder documentation for __integerMin0Max7' })

export type IntegerMin0Max7 = z.infer<typeof IntegerMin0Max7Schema>

export const IntegerMin0Max100Schema = z
  .int()
  .min(0)
  .max(100)
  .meta({ description: 'Placeholder documentation for __integerMin0Max100' })

export type IntegerMin0Max100 = z.infer<typeof IntegerMin0Max100Schema>

export const StaticImageActivateScheduleActionSettingsSchema = z
  .object({
    Duration: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'The duration in milliseconds for the image to remain on the video. If omitted or set to 0 the duration is unlimited and the image will remain until it is explicitly deactivated.',
          }),
      )
      .exactOptional(),
    FadeIn: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'The time in milliseconds for the image to fade in. The fade-in starts at the start time of the overlay. Default is 0 (no fade-in).',
          }),
      )
      .exactOptional(),
    FadeOut: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Applies only if a duration is specified. The time in milliseconds for the image to fade out. The fade-out starts when the duration time is hit, so it effectively extends the duration. Default is 0 (no fade-out).',
          }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'The height of the image when inserted into the video, in pixels. The overlay will be scaled up or down to the specified height. Leave blank to use the native height of the overlay.',
          }),
      )
      .exactOptional(),
    Image: z.intersection(
      InputLocationSchema,
      z
        .any()
        .meta({
          description:
            'The location and filename of the image file to overlay on the video. The file must be a 32-bit BMP, PNG, or TGA file, and must not be larger (in pixels) than the input video.',
        }),
    ),
    ImageX: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Placement of the left edge of the overlay relative to the left edge of the video frame, in pixels. 0 (the default) is the left edge of the frame. If the placement causes the overlay to extend beyond the right edge of the underlying video, then the overlay is cropped on the right.',
          }),
      )
      .exactOptional(),
    ImageY: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Placement of the top edge of the overlay relative to the top edge of the video frame, in pixels. 0 (the default) is the top edge of the frame. If the placement causes the overlay to extend beyond the bottom edge of the underlying video, then the overlay is cropped on the bottom.',
          }),
      )
      .exactOptional(),
    Layer: z
      .intersection(
        IntegerMin0Max7Schema,
        z
          .any()
          .meta({
            description:
              'The number of the layer, 0 to 7. There are 8 layers that can be overlaid on the video, each layer with a different image. The layers are in Z order, which means that overlays with higher values of layer are inserted on top of overlays with lower values of layer. Default is 0.',
          }),
      )
      .exactOptional(),
    Opacity: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Opacity of image where 0 is transparent and 100 is fully opaque. Default is 100.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'The width of the image when inserted into the video, in pixels. The overlay will be scaled up or down to the specified width. Leave blank to use the native width of the overlay.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for the action to activate a static image.' })

export type StaticImageActivateScheduleActionSettings = z.infer<
  typeof StaticImageActivateScheduleActionSettingsSchema
>

export const StaticImageDeactivateScheduleActionSettingsSchema = z
  .object({
    FadeOut: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'The time in milliseconds for the image to fade out. Default is 0 (no fade-out).',
          }),
      )
      .exactOptional(),
    Layer: z
      .intersection(
        IntegerMin0Max7Schema,
        z
          .any()
          .meta({ description: 'The image overlay layer to deactivate, 0 to 7. Default is 0.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for the action to deactivate the image in a specific layer.' })

export type StaticImageDeactivateScheduleActionSettings = z.infer<
  typeof StaticImageDeactivateScheduleActionSettingsSchema
>

export const ScheduleActionSettingsSchema = z
  .object({
    HlsId3SegmentTaggingSettings: z
      .intersection(
        HlsId3SegmentTaggingScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to insert HLS ID3 segment tagging' }),
      )
      .exactOptional(),
    HlsTimedMetadataSettings: z
      .intersection(
        HlsTimedMetadataScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to insert HLS metadata' }),
      )
      .exactOptional(),
    InputPrepareSettings: z
      .intersection(
        InputPrepareScheduleActionSettingsSchema,
        z
          .any()
          .meta({ description: 'Action to prepare an input for a future immediate input switch' }),
      )
      .exactOptional(),
    InputSwitchSettings: z
      .intersection(
        InputSwitchScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to switch the input' }),
      )
      .exactOptional(),
    MotionGraphicsImageActivateSettings: z
      .intersection(
        MotionGraphicsActivateScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to activate a motion graphics image overlay' }),
      )
      .exactOptional(),
    MotionGraphicsImageDeactivateSettings: z
      .intersection(
        MotionGraphicsDeactivateScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to deactivate a motion graphics image overlay' }),
      )
      .exactOptional(),
    PauseStateSettings: z
      .intersection(
        PauseStateScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to pause or unpause one or both channel pipelines' }),
      )
      .exactOptional(),
    Scte35InputSettings: z
      .intersection(
        Scte35InputScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to specify scte35 input' }),
      )
      .exactOptional(),
    Scte35ReturnToNetworkSettings: z
      .intersection(
        Scte35ReturnToNetworkScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to insert SCTE-35 return_to_network message' }),
      )
      .exactOptional(),
    Scte35SpliceInsertSettings: z
      .intersection(
        Scte35SpliceInsertScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to insert SCTE-35 splice_insert message' }),
      )
      .exactOptional(),
    Scte35TimeSignalSettings: z
      .intersection(
        Scte35TimeSignalScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to insert SCTE-35 time_signal message' }),
      )
      .exactOptional(),
    StaticImageActivateSettings: z
      .intersection(
        StaticImageActivateScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to activate a static image overlay' }),
      )
      .exactOptional(),
    StaticImageDeactivateSettings: z
      .intersection(
        StaticImageDeactivateScheduleActionSettingsSchema,
        z.any().meta({ description: 'Action to deactivate a static image overlay' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Holds the settings for a single schedule action.' })

export type ScheduleActionSettings = z.infer<typeof ScheduleActionSettingsSchema>

export const FixedModeScheduleActionStartSettingsSchema = z
  .object({
    Time: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Start time for the action to start in the channel. (Not the time for the action to be added to the schedule: actions are always added to the schedule immediately.) UTC format: yyyy-mm-ddThh:mm:ss.nnnZ. All the letters are digits (for example, mm might be 01) except for the two constants "T" for time and "Z" for "UTC format".',
        }),
    ),
  })
  .meta({ description: 'Start time for the action.' })

export type FixedModeScheduleActionStartSettings = z.infer<
  typeof FixedModeScheduleActionStartSettingsSchema
>

export const FollowPointSchema = z
  .enum(['END', 'START'])
  .meta({ description: 'Follow reference point.' })

export type FollowPoint = z.infer<typeof FollowPointSchema>

export const FollowModeScheduleActionStartSettingsSchema = z
  .object({
    FollowPoint: z.intersection(
      FollowPointSchema,
      z
        .any()
        .meta({
          description:
            'Identifies whether this action starts relative to the start or relative to the end of the reference action.',
        }),
    ),
    ReferenceActionName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The action name of another action that this one refers to.' }),
    ),
  })
  .meta({ description: 'Settings to specify if an action follows another.' })

export type FollowModeScheduleActionStartSettings = z.infer<
  typeof FollowModeScheduleActionStartSettingsSchema
>

export const ImmediateModeScheduleActionStartSettingsSchema = z
  .object({})
  .meta({ description: 'Settings to configure an action so that it occurs as soon as possible.' })

export type ImmediateModeScheduleActionStartSettings = z.infer<
  typeof ImmediateModeScheduleActionStartSettingsSchema
>

export const ScheduleActionStartSettingsSchema = z
  .object({
    FixedModeScheduleActionStartSettings: z
      .intersection(
        FixedModeScheduleActionStartSettingsSchema,
        z.any().meta({ description: 'Option for specifying the start time for an action.' }),
      )
      .exactOptional(),
    FollowModeScheduleActionStartSettings: z
      .intersection(
        FollowModeScheduleActionStartSettingsSchema,
        z
          .any()
          .meta({ description: 'Option for specifying an action as relative to another action.' }),
      )
      .exactOptional(),
    ImmediateModeScheduleActionStartSettings: z
      .intersection(
        ImmediateModeScheduleActionStartSettingsSchema,
        z
          .any()
          .meta({
            description: 'Option for specifying an action that should be applied immediately.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings to specify when an action should occur. Only one of the options must be selected.',
  })

export type ScheduleActionStartSettings = z.infer<typeof ScheduleActionStartSettingsSchema>

export const ScheduleActionSchema = z
  .object({
    ActionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the action, must be unique within the schedule. This name provides the main reference to an action once it is added to the schedule. A name is unique if it is no longer in the schedule. The schedule is automatically cleaned up to remove actions with a start time of more than 1 hour ago (approximately) so at that point a name can be reused.',
        }),
    ),
    ScheduleActionSettings: z.intersection(
      ScheduleActionSettingsSchema,
      z.any().meta({ description: 'Settings for this schedule action.' }),
    ),
    ScheduleActionStartSettings: z.intersection(
      ScheduleActionStartSettingsSchema,
      z.any().meta({ description: 'The time for the action to start in the channel.' }),
    ),
  })
  .meta({ description: 'Contains information on a single schedule action.' })

export type ScheduleAction = z.infer<typeof ScheduleActionSchema>

export const ListOfScheduleActionSchema = z
  .array(ScheduleActionSchema)
  .meta({ description: 'Placeholder documentation for __listOfScheduleAction' })

export type ListOfScheduleAction = z.infer<typeof ListOfScheduleActionSchema>

export const BatchScheduleActionCreateResultSchema = z
  .object({
    ScheduleActions: z.intersection(
      ListOfScheduleActionSchema,
      z.any().meta({ description: 'List of actions that have been created in the schedule.' }),
    ),
  })
  .meta({ description: 'List of actions that have been created in the schedule.' })

export type BatchScheduleActionCreateResult = z.infer<typeof BatchScheduleActionCreateResultSchema>

export const BatchScheduleActionDeleteResultSchema = z
  .object({
    ScheduleActions: z.intersection(
      ListOfScheduleActionSchema,
      z.any().meta({ description: 'List of actions that have been deleted from the schedule.' }),
    ),
  })
  .meta({ description: 'List of actions that have been deleted from the schedule.' })

export type BatchScheduleActionDeleteResult = z.infer<typeof BatchScheduleActionDeleteResultSchema>

export const BatchUpdateScheduleResponseSchema = z
  .object({
    Creates: z
      .intersection(
        BatchScheduleActionCreateResultSchema,
        z.any().meta({ description: 'Schedule actions created in the schedule.' }),
      )
      .exactOptional(),
    Deletes: z
      .intersection(
        BatchScheduleActionDeleteResultSchema,
        z.any().meta({ description: 'Schedule actions deleted from the schedule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for BatchUpdateScheduleResponse' })

export type BatchUpdateScheduleResponse = z.infer<typeof BatchUpdateScheduleResponseSchema>

export const CancelInputDeviceTransferResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for CancelInputDeviceTransferResponse' })

export type CancelInputDeviceTransferResponse = z.infer<
  typeof CancelInputDeviceTransferResponseSchema
>

export const ClaimDeviceResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ClaimDeviceResponse' })

export type ClaimDeviceResponse = z.infer<typeof ClaimDeviceResponseSchema>

export const CdiInputResolutionSchema = z
  .enum(['SD', 'HD', 'FHD', 'UHD'])
  .meta({
    description:
      'Maximum CDI input resolution; SD is 480i and 576i up to 30 frames-per-second (fps), HD is 720p up to 60 fps / 1080i up to 30 fps, FHD is 1080p up to 60 fps, UHD is 2160p up to 60 fps\n',
  })

export type CdiInputResolution = z.infer<typeof CdiInputResolutionSchema>

export const CdiInputSpecificationSchema = z
  .object({
    Resolution: z
      .intersection(
        CdiInputResolutionSchema,
        z.any().meta({ description: 'Maximum CDI input resolution' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for CdiInputSpecification' })

export type CdiInputSpecification = z.infer<typeof CdiInputSpecificationSchema>

export const ChannelClassSchema = z
  .enum(['STANDARD', 'SINGLE_PIPELINE'])
  .meta({
    description:
      'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
  })

export type ChannelClass = z.infer<typeof ChannelClassSchema>

export const StringMin1Schema = z
  .string()
  .min(1)
  .meta({ description: 'Placeholder documentation for __stringMin1' })

export type StringMin1 = z.infer<typeof StringMin1Schema>

export const MediaPackageOutputDestinationSettingsSchema = z
  .object({
    ChannelId: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'ID of the channel in MediaPackage that is the destination for this output group. You do not need to specify the individual inputs in MediaPackage; MediaLive will handle the connection of the two MediaLive pipelines to the two MediaPackage inputs. The MediaPackage channel and MediaLive channel must be in the same region.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'MediaPackage Output Destination Settings' })

export type MediaPackageOutputDestinationSettings = z.infer<
  typeof MediaPackageOutputDestinationSettingsSchema
>

export const ListOfMediaPackageOutputDestinationSettingsSchema = z
  .array(MediaPackageOutputDestinationSettingsSchema)
  .meta({
    description: 'Placeholder documentation for __listOfMediaPackageOutputDestinationSettings',
  })

export type ListOfMediaPackageOutputDestinationSettings = z.infer<
  typeof ListOfMediaPackageOutputDestinationSettingsSchema
>

export const MultiplexProgramChannelDestinationSettingsSchema = z
  .object({
    MultiplexId: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'The ID of the Multiplex that the encoder is providing output to. You do not need to specify the individual inputs to the Multiplex; MediaLive will handle the connection of the two MediaLive pipelines to the two Multiplex instances.\nThe Multiplex must be in the same region as the Channel.',
          }),
      )
      .exactOptional(),
    ProgramName: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'The program name of the Multiplex program that the encoder is providing output to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Multiplex Program Input Destination Settings for outputting a Channel to a Multiplex',
  })

export type MultiplexProgramChannelDestinationSettings = z.infer<
  typeof MultiplexProgramChannelDestinationSettingsSchema
>

export const OutputDestinationSettingsSchema = z
  .object({
    PasswordParam: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'key used to extract the password from EC2 Parameter store' }),
      )
      .exactOptional(),
    StreamName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Stream name for RTMP destinations (URLs of type rtmp://)' }),
      )
      .exactOptional(),
    Url: z
      .intersection(StringSchema, z.any().meta({ description: 'A URL specifying a destination' }))
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'username for destination' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for OutputDestinationSettings' })

export type OutputDestinationSettings = z.infer<typeof OutputDestinationSettingsSchema>

export const ListOfOutputDestinationSettingsSchema = z
  .array(OutputDestinationSettingsSchema)
  .meta({ description: 'Placeholder documentation for __listOfOutputDestinationSettings' })

export type ListOfOutputDestinationSettings = z.infer<typeof ListOfOutputDestinationSettingsSchema>

export const OutputDestinationSchema = z
  .object({
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'User-specified id. This is used in an output group or an output.',
          }),
      )
      .exactOptional(),
    MediaPackageSettings: z
      .intersection(
        ListOfMediaPackageOutputDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Destination settings for a MediaPackage output; one destination for both encoders.',
          }),
      )
      .exactOptional(),
    MultiplexSettings: z
      .intersection(
        MultiplexProgramChannelDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Destination settings for a Multiplex output; one destination for both encoders.',
          }),
      )
      .exactOptional(),
    Settings: z
      .intersection(
        ListOfOutputDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Destination settings for a standard output; one destination for each redundant encoder.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for OutputDestination' })

export type OutputDestination = z.infer<typeof OutputDestinationSchema>

export const ListOfOutputDestinationSchema = z
  .array(OutputDestinationSchema)
  .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })

export type ListOfOutputDestination = z.infer<typeof ListOfOutputDestinationSchema>

export const ChannelEgressEndpointSchema = z
  .object({
    SourceIp: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Public IP of where a channel's output comes from" }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ChannelEgressEndpoint' })

export type ChannelEgressEndpoint = z.infer<typeof ChannelEgressEndpointSchema>

export const ListOfChannelEgressEndpointSchema = z
  .array(ChannelEgressEndpointSchema)
  .meta({ description: 'Placeholder documentation for __listOfChannelEgressEndpoint' })

export type ListOfChannelEgressEndpoint = z.infer<typeof ListOfChannelEgressEndpointSchema>

export const AudioNormalizationAlgorithmSchema = z
  .enum(['ITU_1770_1', 'ITU_1770_2'])
  .meta({ description: 'Audio Normalization Algorithm' })

export type AudioNormalizationAlgorithm = z.infer<typeof AudioNormalizationAlgorithmSchema>

export const AudioNormalizationAlgorithmControlSchema = z
  .literal('CORRECT_AUDIO')
  .meta({ description: 'Audio Normalization Algorithm Control' })

export type AudioNormalizationAlgorithmControl = z.infer<
  typeof AudioNormalizationAlgorithmControlSchema
>

export const DoubleMinNegative59Max0Schema = z
  .number()
  .meta({ description: 'Placeholder documentation for __doubleMinNegative59Max0' })

export type DoubleMinNegative59Max0 = z.infer<typeof DoubleMinNegative59Max0Schema>

export const AudioNormalizationSettingsSchema = z
  .object({
    Algorithm: z
      .intersection(
        AudioNormalizationAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Audio normalization algorithm to use. itu17701 conforms to the CALM Act specification, itu17702 conforms to the EBU R-128 specification.',
          }),
      )
      .exactOptional(),
    AlgorithmControl: z
      .intersection(
        AudioNormalizationAlgorithmControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to correctAudio the output audio is corrected using the chosen algorithm. If set to measureOnly, the audio will be measured but not adjusted.',
          }),
      )
      .exactOptional(),
    TargetLkfs: z
      .intersection(
        DoubleMinNegative59Max0Schema,
        z
          .any()
          .meta({
            description:
              'Target LKFS(loudness) to adjust volume to. If no value is entered, a default value will be used according to the chosen algorithm.  The CALM Act (1770-1) recommends a target of -24 LKFS. The EBU R-128 specification (1770-2) recommends a target of -23 LKFS.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Audio Normalization Settings' })

export type AudioNormalizationSettings = z.infer<typeof AudioNormalizationSettingsSchema>

export const AudioTypeSchema = z
  .enum(['CLEAN_EFFECTS', 'HEARING_IMPAIRED', 'UNDEFINED', 'VISUAL_IMPAIRED_COMMENTARY'])
  .meta({ description: 'Audio Type' })

export type AudioType = z.infer<typeof AudioTypeSchema>

export const AudioDescriptionAudioTypeControlSchema = z
  .enum(['FOLLOW_INPUT', 'USE_CONFIGURED'])
  .meta({ description: 'Audio Description Audio Type Control' })

export type AudioDescriptionAudioTypeControl = z.infer<
  typeof AudioDescriptionAudioTypeControlSchema
>

export const StringMin2Max2Schema = z
  .string()
  .length(2)
  .meta({ description: 'Placeholder documentation for __stringMin2Max2' })

export type StringMin2Max2 = z.infer<typeof StringMin2Max2Schema>

export const NielsenWatermarksCbetStepasideSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Nielsen Watermarks Cbet Stepaside' })

export type NielsenWatermarksCbetStepaside = z.infer<typeof NielsenWatermarksCbetStepasideSchema>

export const StringMin1Max7Schema = z
  .string()
  .min(1)
  .max(7)
  .meta({ description: 'Placeholder documentation for __stringMin1Max7' })

export type StringMin1Max7 = z.infer<typeof StringMin1Max7Schema>

export const NielsenCBETSchema = z
  .object({
    CbetCheckDigitString: z.intersection(
      StringMin2Max2Schema,
      z.any().meta({ description: 'Enter the CBET check digits to use in the watermark.' }),
    ),
    CbetStepaside: z.intersection(
      NielsenWatermarksCbetStepasideSchema,
      z
        .any()
        .meta({
          description:
            'Determines the method of CBET insertion mode when prior encoding is detected on the same layer.',
        }),
    ),
    Csid: z.intersection(
      StringMin1Max7Schema,
      z.any().meta({ description: 'Enter the CBET Source ID (CSID) to use in the watermark' }),
    ),
  })
  .meta({ description: 'Nielsen CBET' })

export type NielsenCBET = z.infer<typeof NielsenCBETSchema>

export const NielsenWatermarksDistributionTypesSchema = z
  .enum(['FINAL_DISTRIBUTOR', 'PROGRAM_CONTENT'])
  .meta({ description: 'Nielsen Watermarks Distribution Types' })

export type NielsenWatermarksDistributionTypes = z.infer<
  typeof NielsenWatermarksDistributionTypesSchema
>

export const DoubleMin1Max65535Schema = z
  .number()
  .meta({ description: 'Placeholder documentation for __doubleMin1Max65535' })

export type DoubleMin1Max65535 = z.infer<typeof DoubleMin1Max65535Schema>

export const NielsenWatermarkTimezonesSchema = z
  .enum([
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
  ])
  .meta({ description: 'Nielsen Watermark Timezones' })

export type NielsenWatermarkTimezones = z.infer<typeof NielsenWatermarkTimezonesSchema>

export const NielsenNaesIiNwSchema = z
  .object({
    CheckDigitString: z.intersection(
      StringMin2Max2Schema,
      z.any().meta({ description: 'Enter the check digit string for the watermark' }),
    ),
    Sid: z.intersection(
      DoubleMin1Max65535Schema,
      z
        .any()
        .meta({ description: 'Enter the Nielsen Source ID (SID) to include in the watermark' }),
    ),
    Timezone: z
      .intersection(
        NielsenWatermarkTimezonesSchema,
        z
          .any()
          .meta({
            description:
              'Choose the timezone for the time stamps in the watermark. If not provided,\nthe timestamps will be in Coordinated Universal Time (UTC)',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Nielsen Naes Ii Nw' })

export type NielsenNaesIiNw = z.infer<typeof NielsenNaesIiNwSchema>

export const NielsenWatermarksSettingsSchema = z
  .object({
    NielsenCbetSettings: z
      .intersection(
        NielsenCBETSchema,
        z
          .any()
          .meta({
            description:
              'Complete these fields only if you want to insert watermarks of type Nielsen CBET',
          }),
      )
      .exactOptional(),
    NielsenDistributionType: z
      .intersection(
        NielsenWatermarksDistributionTypesSchema,
        z
          .any()
          .meta({
            description:
              'Choose the distribution types that you want to assign to the watermarks:\n- PROGRAM_CONTENT\n- FINAL_DISTRIBUTOR',
          }),
      )
      .exactOptional(),
    NielsenNaesIiNwSettings: z
      .intersection(
        NielsenNaesIiNwSchema,
        z
          .any()
          .meta({
            description:
              'Complete these fields only if you want to insert watermarks of type Nielsen NAES II (N2) and Nielsen NAES VI (NW).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Nielsen Watermarks Settings' })

export type NielsenWatermarksSettings = z.infer<typeof NielsenWatermarksSettingsSchema>

export const AudioWatermarkSettingsSchema = z
  .object({
    NielsenWatermarksSettings: z
      .intersection(
        NielsenWatermarksSettingsSchema,
        z
          .any()
          .meta({ description: 'Settings to configure Nielsen Watermarks in the audio encode' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Audio Watermark Settings' })

export type AudioWatermarkSettings = z.infer<typeof AudioWatermarkSettingsSchema>

export const DoubleSchema = z
  .number()
  .meta({ description: 'Placeholder documentation for __double' })

export type Double = z.infer<typeof DoubleSchema>

export const AacCodingModeSchema = z
  .enum([
    'AD_RECEIVER_MIX',
    'CODING_MODE_1_0',
    'CODING_MODE_1_1',
    'CODING_MODE_2_0',
    'CODING_MODE_5_1',
  ])
  .meta({ description: 'Aac Coding Mode' })

export type AacCodingMode = z.infer<typeof AacCodingModeSchema>

export const AacInputTypeSchema = z
  .enum(['BROADCASTER_MIXED_AD', 'NORMAL'])
  .meta({ description: 'Aac Input Type' })

export type AacInputType = z.infer<typeof AacInputTypeSchema>

export const AacProfileSchema = z.enum(['HEV1', 'HEV2', 'LC']).meta({ description: 'Aac Profile' })

export type AacProfile = z.infer<typeof AacProfileSchema>

export const AacRateControlModeSchema = z
  .enum(['CBR', 'VBR'])
  .meta({ description: 'Aac Rate Control Mode' })

export type AacRateControlMode = z.infer<typeof AacRateControlModeSchema>

export const AacRawFormatSchema = z
  .enum(['LATM_LOAS', 'NONE'])
  .meta({ description: 'Aac Raw Format' })

export type AacRawFormat = z.infer<typeof AacRawFormatSchema>

export const AacSpecSchema = z.enum(['MPEG2', 'MPEG4']).meta({ description: 'Aac Spec' })

export type AacSpec = z.infer<typeof AacSpecSchema>

export const AacVbrQualitySchema = z
  .enum(['HIGH', 'LOW', 'MEDIUM_HIGH', 'MEDIUM_LOW'])
  .meta({ description: 'Aac Vbr Quality' })

export type AacVbrQuality = z.infer<typeof AacVbrQualitySchema>

export const AacSettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Average bitrate in bits/second. Valid values depend on rate control mode and profile.',
          }),
      )
      .exactOptional(),
    CodingMode: z
      .intersection(
        AacCodingModeSchema,
        z
          .any()
          .meta({
            description:
              'Mono, Stereo, or 5.1 channel layout. Valid values depend on rate control mode and profile. The adReceiverMix setting receives a stereo description plus control track and emits a mono AAC encode of the description track, with control data emitted in the PES header as per ETSI TS 101 154 Annex E.',
          }),
      )
      .exactOptional(),
    InputType: z
      .intersection(
        AacInputTypeSchema,
        z
          .any()
          .meta({
            description:
              'Set to "broadcasterMixedAd" when input contains pre-mixed main audio + AD (narration) as a stereo pair.  The Audio Type field (audioType) will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. The values in audioTypeControl and audioType (in AudioDescription) are ignored when set to broadcasterMixedAd.\n\nLeave set to "normal" when input does not contain pre-mixed audio + AD.',
          }),
      )
      .exactOptional(),
    Profile: z
      .intersection(AacProfileSchema, z.any().meta({ description: 'AAC Profile.' }))
      .exactOptional(),
    RateControlMode: z
      .intersection(AacRateControlModeSchema, z.any().meta({ description: 'Rate Control Mode.' }))
      .exactOptional(),
    RawFormat: z
      .intersection(
        AacRawFormatSchema,
        z.any().meta({ description: 'Sets LATM / LOAS AAC output for raw containers.' }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'Sample rate in Hz. Valid values depend on rate control mode and profile.',
          }),
      )
      .exactOptional(),
    Spec: z
      .intersection(
        AacSpecSchema,
        z
          .any()
          .meta({
            description:
              'Use MPEG-2 AAC audio instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
          }),
      )
      .exactOptional(),
    VbrQuality: z
      .intersection(
        AacVbrQualitySchema,
        z.any().meta({ description: 'VBR Quality Level - Only used if rateControlMode is VBR.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Aac Settings' })

export type AacSettings = z.infer<typeof AacSettingsSchema>

export const Ac3BitstreamModeSchema = z
  .enum([
    'COMMENTARY',
    'COMPLETE_MAIN',
    'DIALOGUE',
    'EMERGENCY',
    'HEARING_IMPAIRED',
    'MUSIC_AND_EFFECTS',
    'VISUALLY_IMPAIRED',
    'VOICE_OVER',
  ])
  .meta({ description: 'Ac3 Bitstream Mode' })

export type Ac3BitstreamMode = z.infer<typeof Ac3BitstreamModeSchema>

export const Ac3CodingModeSchema = z
  .enum(['CODING_MODE_1_0', 'CODING_MODE_1_1', 'CODING_MODE_2_0', 'CODING_MODE_3_2_LFE'])
  .meta({ description: 'Ac3 Coding Mode' })

export type Ac3CodingMode = z.infer<typeof Ac3CodingModeSchema>

export const IntegerMin1Max31Schema = z
  .int()
  .min(1)
  .max(31)
  .meta({ description: 'Placeholder documentation for __integerMin1Max31' })

export type IntegerMin1Max31 = z.infer<typeof IntegerMin1Max31Schema>

export const Ac3DrcProfileSchema = z
  .enum(['FILM_STANDARD', 'NONE'])
  .meta({ description: 'Ac3 Drc Profile' })

export type Ac3DrcProfile = z.infer<typeof Ac3DrcProfileSchema>

export const Ac3LfeFilterSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Ac3 Lfe Filter' })

export type Ac3LfeFilter = z.infer<typeof Ac3LfeFilterSchema>

export const Ac3MetadataControlSchema = z
  .enum(['FOLLOW_INPUT', 'USE_CONFIGURED'])
  .meta({ description: 'Ac3 Metadata Control' })

export type Ac3MetadataControl = z.infer<typeof Ac3MetadataControlSchema>

export const Ac3SettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Average bitrate in bits/second. Valid bitrates depend on the coding mode.',
          }),
      )
      .exactOptional(),
    BitstreamMode: z
      .intersection(
        Ac3BitstreamModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the bitstream mode (bsmod) for the emitted AC-3 stream. See ATSC A/52-2012 for background on these values.',
          }),
      )
      .exactOptional(),
    CodingMode: z
      .intersection(
        Ac3CodingModeSchema,
        z.any().meta({ description: 'Dolby Digital coding mode. Determines number of channels.' }),
      )
      .exactOptional(),
    Dialnorm: z
      .intersection(
        IntegerMin1Max31Schema,
        z
          .any()
          .meta({
            description:
              'Sets the dialnorm for the output. If excluded and input audio is Dolby Digital, dialnorm will be passed through.',
          }),
      )
      .exactOptional(),
    DrcProfile: z
      .intersection(
        Ac3DrcProfileSchema,
        z
          .any()
          .meta({
            description:
              'If set to filmStandard, adds dynamic range compression signaling to the output bitstream as defined in the Dolby Digital specification.',
          }),
      )
      .exactOptional(),
    LfeFilter: z
      .intersection(
        Ac3LfeFilterSchema,
        z
          .any()
          .meta({
            description:
              'When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid in codingMode32Lfe mode.',
          }),
      )
      .exactOptional(),
    MetadataControl: z
      .intersection(
        Ac3MetadataControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to "followInput", encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ac3 Settings' })

export type Ac3Settings = z.infer<typeof Ac3SettingsSchema>

export const Eac3AtmosCodingModeSchema = z
  .enum(['CODING_MODE_5_1_4', 'CODING_MODE_7_1_4', 'CODING_MODE_9_1_6'])
  .meta({ description: 'Eac3 Atmos Coding Mode' })

export type Eac3AtmosCodingMode = z.infer<typeof Eac3AtmosCodingModeSchema>

export const Eac3AtmosDrcLineSchema = z
  .enum(['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH'])
  .meta({ description: 'Eac3 Atmos Drc Line' })

export type Eac3AtmosDrcLine = z.infer<typeof Eac3AtmosDrcLineSchema>

export const Eac3AtmosDrcRfSchema = z
  .enum(['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH'])
  .meta({ description: 'Eac3 Atmos Drc Rf' })

export type Eac3AtmosDrcRf = z.infer<typeof Eac3AtmosDrcRfSchema>

export const Eac3AtmosSettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Average bitrate in bits/second. Valid bitrates depend on the coding mode.\n//  * @affectsRightSizing true',
          }),
      )
      .exactOptional(),
    CodingMode: z
      .intersection(
        Eac3AtmosCodingModeSchema,
        z
          .any()
          .meta({
            description:
              'Dolby Digital Plus with Dolby Atmos coding mode. Determines number of channels.',
          }),
      )
      .exactOptional(),
    Dialnorm: z
      .intersection(
        IntegerMin1Max31Schema,
        z.any().meta({ description: 'Sets the dialnorm for the output. Default 23.' }),
      )
      .exactOptional(),
    DrcLine: z
      .intersection(
        Eac3AtmosDrcLineSchema,
        z.any().meta({ description: 'Sets the Dolby dynamic range compression profile.' }),
      )
      .exactOptional(),
    DrcRf: z
      .intersection(
        Eac3AtmosDrcRfSchema,
        z
          .any()
          .meta({
            description:
              'Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal peaks do not exceed specified levels.',
          }),
      )
      .exactOptional(),
    HeightTrim: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Height dimensional trim. Sets the maximum amount to attenuate the height channels when the downstream player isn??t configured to handle Dolby Digital Plus with Dolby Atmos and must remix the channels.',
          }),
      )
      .exactOptional(),
    SurroundTrim: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "Surround dimensional trim. Sets the maximum amount to attenuate the surround channels when the downstream player isn't configured to handle Dolby Digital Plus with Dolby Atmos and must remix the channels.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Eac3 Atmos Settings' })

export type Eac3AtmosSettings = z.infer<typeof Eac3AtmosSettingsSchema>

export const Eac3AttenuationControlSchema = z
  .enum(['ATTENUATE_3_DB', 'NONE'])
  .meta({ description: 'Eac3 Attenuation Control' })

export type Eac3AttenuationControl = z.infer<typeof Eac3AttenuationControlSchema>

export const Eac3BitstreamModeSchema = z
  .enum(['COMMENTARY', 'COMPLETE_MAIN', 'EMERGENCY', 'HEARING_IMPAIRED', 'VISUALLY_IMPAIRED'])
  .meta({ description: 'Eac3 Bitstream Mode' })

export type Eac3BitstreamMode = z.infer<typeof Eac3BitstreamModeSchema>

export const Eac3CodingModeSchema = z
  .enum(['CODING_MODE_1_0', 'CODING_MODE_2_0', 'CODING_MODE_3_2'])
  .meta({ description: 'Eac3 Coding Mode' })

export type Eac3CodingMode = z.infer<typeof Eac3CodingModeSchema>

export const Eac3DcFilterSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Eac3 Dc Filter' })

export type Eac3DcFilter = z.infer<typeof Eac3DcFilterSchema>

export const Eac3DrcLineSchema = z
  .enum(['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH'])
  .meta({ description: 'Eac3 Drc Line' })

export type Eac3DrcLine = z.infer<typeof Eac3DrcLineSchema>

export const Eac3DrcRfSchema = z
  .enum(['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH'])
  .meta({ description: 'Eac3 Drc Rf' })

export type Eac3DrcRf = z.infer<typeof Eac3DrcRfSchema>

export const Eac3LfeControlSchema = z
  .enum(['LFE', 'NO_LFE'])
  .meta({ description: 'Eac3 Lfe Control' })

export type Eac3LfeControl = z.infer<typeof Eac3LfeControlSchema>

export const Eac3LfeFilterSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Eac3 Lfe Filter' })

export type Eac3LfeFilter = z.infer<typeof Eac3LfeFilterSchema>

export const Eac3MetadataControlSchema = z
  .enum(['FOLLOW_INPUT', 'USE_CONFIGURED'])
  .meta({ description: 'Eac3 Metadata Control' })

export type Eac3MetadataControl = z.infer<typeof Eac3MetadataControlSchema>

export const Eac3PassthroughControlSchema = z
  .enum(['NO_PASSTHROUGH', 'WHEN_POSSIBLE'])
  .meta({ description: 'Eac3 Passthrough Control' })

export type Eac3PassthroughControl = z.infer<typeof Eac3PassthroughControlSchema>

export const Eac3PhaseControlSchema = z
  .enum(['NO_SHIFT', 'SHIFT_90_DEGREES'])
  .meta({ description: 'Eac3 Phase Control' })

export type Eac3PhaseControl = z.infer<typeof Eac3PhaseControlSchema>

export const Eac3StereoDownmixSchema = z
  .enum(['DPL2', 'LO_RO', 'LT_RT', 'NOT_INDICATED'])
  .meta({ description: 'Eac3 Stereo Downmix' })

export type Eac3StereoDownmix = z.infer<typeof Eac3StereoDownmixSchema>

export const Eac3SurroundExModeSchema = z
  .enum(['DISABLED', 'ENABLED', 'NOT_INDICATED'])
  .meta({ description: 'Eac3 Surround Ex Mode' })

export type Eac3SurroundExMode = z.infer<typeof Eac3SurroundExModeSchema>

export const Eac3SurroundModeSchema = z
  .enum(['DISABLED', 'ENABLED', 'NOT_INDICATED'])
  .meta({ description: 'Eac3 Surround Mode' })

export type Eac3SurroundMode = z.infer<typeof Eac3SurroundModeSchema>

export const Eac3SettingsSchema = z
  .object({
    AttenuationControl: z
      .intersection(
        Eac3AttenuationControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to attenuate3Db, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Average bitrate in bits/second. Valid bitrates depend on the coding mode.',
          }),
      )
      .exactOptional(),
    BitstreamMode: z
      .intersection(
        Eac3BitstreamModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the bitstream mode (bsmod) for the emitted E-AC-3 stream. See ATSC A/52-2012 (Annex E) for background on these values.',
          }),
      )
      .exactOptional(),
    CodingMode: z
      .intersection(
        Eac3CodingModeSchema,
        z
          .any()
          .meta({ description: 'Dolby Digital Plus coding mode. Determines number of channels.' }),
      )
      .exactOptional(),
    DcFilter: z
      .intersection(
        Eac3DcFilterSchema,
        z
          .any()
          .meta({
            description:
              'When set to enabled, activates a DC highpass filter for all input channels.',
          }),
      )
      .exactOptional(),
    Dialnorm: z
      .intersection(
        IntegerMin1Max31Schema,
        z
          .any()
          .meta({
            description:
              'Sets the dialnorm for the output. If blank and input audio is Dolby Digital Plus, dialnorm will be passed through.',
          }),
      )
      .exactOptional(),
    DrcLine: z
      .intersection(
        Eac3DrcLineSchema,
        z.any().meta({ description: 'Sets the Dolby dynamic range compression profile.' }),
      )
      .exactOptional(),
    DrcRf: z
      .intersection(
        Eac3DrcRfSchema,
        z
          .any()
          .meta({
            description:
              'Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal peaks do not exceed specified levels.',
          }),
      )
      .exactOptional(),
    LfeControl: z
      .intersection(
        Eac3LfeControlSchema,
        z
          .any()
          .meta({ description: 'When encoding 3/2 audio, setting to lfe enables the LFE channel' }),
      )
      .exactOptional(),
    LfeFilter: z
      .intersection(
        Eac3LfeFilterSchema,
        z
          .any()
          .meta({
            description:
              'When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with codingMode32 coding mode.',
          }),
      )
      .exactOptional(),
    LoRoCenterMixLevel: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'Left only/Right only center mix level. Only used for 3/2 coding mode.',
          }),
      )
      .exactOptional(),
    LoRoSurroundMixLevel: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'Left only/Right only surround mix level. Only used for 3/2 coding mode.',
          }),
      )
      .exactOptional(),
    LtRtCenterMixLevel: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'Left total/Right total center mix level. Only used for 3/2 coding mode.',
          }),
      )
      .exactOptional(),
    LtRtSurroundMixLevel: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Left total/Right total surround mix level. Only used for 3/2 coding mode.',
          }),
      )
      .exactOptional(),
    MetadataControl: z
      .intersection(
        Eac3MetadataControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to followInput, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
          }),
      )
      .exactOptional(),
    PassthroughControl: z
      .intersection(
        Eac3PassthroughControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to whenPossible, input DD+ audio will be passed through if it is present on the input. This detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
          }),
      )
      .exactOptional(),
    PhaseControl: z
      .intersection(
        Eac3PhaseControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to shift90Degrees, applies a 90-degree phase shift to the surround channels. Only used for 3/2 coding mode.',
          }),
      )
      .exactOptional(),
    StereoDownmix: z
      .intersection(
        Eac3StereoDownmixSchema,
        z.any().meta({ description: 'Stereo downmix preference. Only used for 3/2 coding mode.' }),
      )
      .exactOptional(),
    SurroundExMode: z
      .intersection(
        Eac3SurroundExModeSchema,
        z
          .any()
          .meta({
            description:
              'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
          }),
      )
      .exactOptional(),
    SurroundMode: z
      .intersection(
        Eac3SurroundModeSchema,
        z
          .any()
          .meta({
            description:
              'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Eac3 Settings' })

export type Eac3Settings = z.infer<typeof Eac3SettingsSchema>

export const Mp2CodingModeSchema = z
  .enum(['CODING_MODE_1_0', 'CODING_MODE_2_0'])
  .meta({ description: 'Mp2 Coding Mode' })

export type Mp2CodingMode = z.infer<typeof Mp2CodingModeSchema>

export const Mp2SettingsSchema = z
  .object({
    Bitrate: z
      .intersection(DoubleSchema, z.any().meta({ description: 'Average bitrate in bits/second.' }))
      .exactOptional(),
    CodingMode: z
      .intersection(
        Mp2CodingModeSchema,
        z
          .any()
          .meta({
            description:
              'The MPEG2 Audio coding mode.  Valid values are codingMode10 (for mono) or codingMode20 (for stereo).',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(DoubleSchema, z.any().meta({ description: 'Sample rate in Hz.' }))
      .exactOptional(),
  })
  .meta({ description: 'Mp2 Settings' })

export type Mp2Settings = z.infer<typeof Mp2SettingsSchema>

export const PassThroughSettingsSchema = z.object({}).meta({ description: 'Pass Through Settings' })

export type PassThroughSettings = z.infer<typeof PassThroughSettingsSchema>

export const WavCodingModeSchema = z
  .enum(['CODING_MODE_1_0', 'CODING_MODE_2_0', 'CODING_MODE_4_0', 'CODING_MODE_8_0'])
  .meta({ description: 'Wav Coding Mode' })

export type WavCodingMode = z.infer<typeof WavCodingModeSchema>

export const WavSettingsSchema = z
  .object({
    BitDepth: z
      .intersection(DoubleSchema, z.any().meta({ description: 'Bits per sample.' }))
      .exactOptional(),
    CodingMode: z
      .intersection(
        WavCodingModeSchema,
        z
          .any()
          .meta({
            description:
              'The audio coding mode for the WAV audio. The mode determines the number of channels in the audio.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(DoubleSchema, z.any().meta({ description: 'Sample rate in Hz.' }))
      .exactOptional(),
  })
  .meta({ description: 'Wav Settings' })

export type WavSettings = z.infer<typeof WavSettingsSchema>

export const AudioCodecSettingsSchema = z
  .object({
    AacSettings: z.intersection(AacSettingsSchema, z.any()).exactOptional(),
    Ac3Settings: z.intersection(Ac3SettingsSchema, z.any()).exactOptional(),
    Eac3AtmosSettings: z.intersection(Eac3AtmosSettingsSchema, z.any()).exactOptional(),
    Eac3Settings: z.intersection(Eac3SettingsSchema, z.any()).exactOptional(),
    Mp2Settings: z.intersection(Mp2SettingsSchema, z.any()).exactOptional(),
    PassThroughSettings: z.intersection(PassThroughSettingsSchema, z.any()).exactOptional(),
    WavSettings: z.intersection(WavSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Audio Codec Settings' })

export type AudioCodecSettings = z.infer<typeof AudioCodecSettingsSchema>

export const StringMin1Max35Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Placeholder documentation for __stringMin1Max35' })

export type StringMin1Max35 = z.infer<typeof StringMin1Max35Schema>

export const AudioDescriptionLanguageCodeControlSchema = z
  .enum(['FOLLOW_INPUT', 'USE_CONFIGURED'])
  .meta({ description: 'Audio Description Language Code Control' })

export type AudioDescriptionLanguageCodeControl = z.infer<
  typeof AudioDescriptionLanguageCodeControlSchema
>

export const StringMax255Schema = z
  .string()
  .max(255)
  .meta({ description: 'Placeholder documentation for __stringMax255' })

export type StringMax255 = z.infer<typeof StringMax255Schema>

export const IntegerMinNegative60Max6Schema = z
  .int()
  .min(-60)
  .max(6)
  .meta({ description: 'Placeholder documentation for __integerMinNegative60Max6' })

export type IntegerMinNegative60Max6 = z.infer<typeof IntegerMinNegative60Max6Schema>

export const IntegerMin0Max15Schema = z
  .int()
  .min(0)
  .max(15)
  .meta({ description: 'Placeholder documentation for __integerMin0Max15' })

export type IntegerMin0Max15 = z.infer<typeof IntegerMin0Max15Schema>

export const InputChannelLevelSchema = z
  .object({
    Gain: z.intersection(
      IntegerMinNegative60Max6Schema,
      z
        .any()
        .meta({
          description:
            'Remixing value. Units are in dB and acceptable values are within the range from -60 (mute) and 6 dB.',
        }),
    ),
    InputChannel: z.intersection(
      IntegerMin0Max15Schema,
      z.any().meta({ description: 'The index of the input channel used as a source.' }),
    ),
  })
  .meta({ description: 'Input Channel Level' })

export type InputChannelLevel = z.infer<typeof InputChannelLevelSchema>

export const ListOfInputChannelLevelSchema = z
  .array(InputChannelLevelSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputChannelLevel' })

export type ListOfInputChannelLevel = z.infer<typeof ListOfInputChannelLevelSchema>

export const AudioChannelMappingSchema = z
  .object({
    InputChannelLevels: z.intersection(
      ListOfInputChannelLevelSchema,
      z
        .any()
        .meta({
          description:
            'Indices and gain values for each input channel that should be remixed into this output channel.',
        }),
    ),
    OutputChannel: z.intersection(
      IntegerMin0Max7Schema,
      z.any().meta({ description: 'The index of the output channel being produced.' }),
    ),
  })
  .meta({ description: 'Audio Channel Mapping' })

export type AudioChannelMapping = z.infer<typeof AudioChannelMappingSchema>

export const ListOfAudioChannelMappingSchema = z
  .array(AudioChannelMappingSchema)
  .meta({ description: 'Placeholder documentation for __listOfAudioChannelMapping' })

export type ListOfAudioChannelMapping = z.infer<typeof ListOfAudioChannelMappingSchema>

export const IntegerMin1Max16Schema = z
  .int()
  .min(1)
  .max(16)
  .meta({ description: 'Placeholder documentation for __integerMin1Max16' })

export type IntegerMin1Max16 = z.infer<typeof IntegerMin1Max16Schema>

export const IntegerMin1Max8Schema = z
  .int()
  .min(1)
  .max(8)
  .meta({ description: 'Placeholder documentation for __integerMin1Max8' })

export type IntegerMin1Max8 = z.infer<typeof IntegerMin1Max8Schema>

export const RemixSettingsSchema = z
  .object({
    ChannelMappings: z.intersection(
      ListOfAudioChannelMappingSchema,
      z
        .any()
        .meta({
          description:
            'Mapping of input channels to output channels, with appropriate gain adjustments.',
        }),
    ),
    ChannelsIn: z
      .intersection(
        IntegerMin1Max16Schema,
        z.any().meta({ description: 'Number of input channels to be used.' }),
      )
      .exactOptional(),
    ChannelsOut: z
      .intersection(
        IntegerMin1Max8Schema,
        z
          .any()
          .meta({
            description: 'Number of output channels to be produced.\nValid values: 1, 2, 4, 6, 8',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Remix Settings' })

export type RemixSettings = z.infer<typeof RemixSettingsSchema>

export const AudioDescriptionSchema = z
  .object({
    AudioNormalizationSettings: z
      .intersection(
        AudioNormalizationSettingsSchema,
        z.any().meta({ description: 'Advanced audio normalization settings.' }),
      )
      .exactOptional(),
    AudioSelectorName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the AudioSelector used as the source for this AudioDescription.',
        }),
    ),
    AudioType: z
      .intersection(
        AudioTypeSchema,
        z
          .any()
          .meta({
            description:
              'Applies only if audioTypeControl is useConfigured. The values for audioType are defined in ISO-IEC 13818-1.',
          }),
      )
      .exactOptional(),
    AudioTypeControl: z
      .intersection(
        AudioDescriptionAudioTypeControlSchema,
        z
          .any()
          .meta({
            description:
              'Determines how audio type is determined.\n  followInput: If the input contains an ISO 639 audioType, then that value is passed through to the output. If the input contains no ISO 639 audioType, the value in Audio Type is included in the output.\n  useConfigured: The value in Audio Type is included in the output.\nNote that this field and audioType are both ignored if inputType is broadcasterMixedAd.',
          }),
      )
      .exactOptional(),
    AudioWatermarkingSettings: z
      .intersection(
        AudioWatermarkSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings to configure one or more solutions that insert audio watermarks in the audio encode',
          }),
      )
      .exactOptional(),
    CodecSettings: z
      .intersection(
        AudioCodecSettingsSchema,
        z.any().meta({ description: 'Audio codec settings.' }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        StringMin1Max35Schema,
        z
          .any()
          .meta({
            description:
              'RFC 5646 language code representing the language of the audio output track. Only used if languageControlMode is useConfigured, or there is no ISO 639 language code specified in the input.',
          }),
      )
      .exactOptional(),
    LanguageCodeControl: z
      .intersection(
        AudioDescriptionLanguageCodeControlSchema,
        z
          .any()
          .meta({
            description:
              'Choosing followInput will cause the ISO 639 language code of the output to follow the ISO 639 language code of the input. The languageCode will be used when useConfigured is set, or when followInput is selected but there is no ISO 639 language code specified by the input.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringMax255Schema,
      z
        .any()
        .meta({
          description:
            'The name of this AudioDescription. Outputs will use this name to uniquely identify this AudioDescription.  Description names should be unique within this Live Event.',
        }),
    ),
    RemixSettings: z
      .intersection(
        RemixSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings that control how input audio channels are remixed into the output audio channels.',
          }),
      )
      .exactOptional(),
    StreamName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Used for MS Smooth and Apple HLS outputs. Indicates the name displayed by the player (eg. English, or Director Commentary).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Audio Description' })

export type AudioDescription = z.infer<typeof AudioDescriptionSchema>

export const ListOfAudioDescriptionSchema = z
  .array(AudioDescriptionSchema)
  .meta({ description: 'Placeholder documentation for __listOfAudioDescription' })

export type ListOfAudioDescription = z.infer<typeof ListOfAudioDescriptionSchema>

export const AvailBlankingStateSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Avail Blanking State' })

export type AvailBlankingState = z.infer<typeof AvailBlankingStateSchema>

export const AvailBlankingSchema = z
  .object({
    AvailBlankingImage: z
      .intersection(
        InputLocationSchema,
        z
          .any()
          .meta({
            description:
              'Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        AvailBlankingStateSchema,
        z
          .any()
          .meta({
            description:
              'When set to enabled, causes video, audio and captions to be blanked when insertion metadata is added.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Avail Blanking' })

export type AvailBlanking = z.infer<typeof AvailBlankingSchema>

export const StringMax256Schema = z
  .string()
  .max(256)
  .meta({ description: 'Placeholder documentation for __stringMax256' })

export type StringMax256 = z.infer<typeof StringMax256Schema>

export const IntegerMinNegative1000Max1000Schema = z
  .int()
  .min(-1000)
  .max(1000)
  .meta({ description: 'Placeholder documentation for __integerMinNegative1000Max1000' })

export type IntegerMinNegative1000Max1000 = z.infer<typeof IntegerMinNegative1000Max1000Schema>

export const EsamSchema = z
  .object({
    AcquisitionPointId: z.intersection(
      StringMax256Schema,
      z
        .any()
        .meta({
          description:
            'Sent as acquisitionPointIdentity to identify the MediaLive channel to the POIS.',
        }),
    ),
    AdAvailOffset: z
      .intersection(
        IntegerMinNegative1000Max1000Schema,
        z
          .any()
          .meta({
            description:
              'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
          }),
      )
      .exactOptional(),
    PasswordParam: z
      .intersection(StringSchema, z.any().meta({ description: 'Documentation update needed' }))
      .exactOptional(),
    PoisEndpoint: z.intersection(
      StringMax2048Schema,
      z
        .any()
        .meta({
          description:
            'The URL of the signal conditioner endpoint on the Placement Opportunity Information System (POIS). MediaLive sends SignalProcessingEvents here when SCTE-35 messages are read.',
        }),
    ),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Documentation update needed' }))
      .exactOptional(),
    ZoneIdentity: z
      .intersection(
        StringMax256Schema,
        z
          .any()
          .meta({
            description:
              'Optional data sent as zoneIdentity to identify the MediaLive channel to the POIS.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Esam' })

export type Esam = z.infer<typeof EsamSchema>

export const Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema = z
  .enum(['FOLLOW', 'IGNORE'])
  .meta({ description: 'Scte35 Splice Insert No Regional Blackout Behavior' })

export type Scte35SpliceInsertNoRegionalBlackoutBehavior = z.infer<
  typeof Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema
>

export const Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema = z
  .enum(['FOLLOW', 'IGNORE'])
  .meta({ description: 'Scte35 Splice Insert Web Delivery Allowed Behavior' })

export type Scte35SpliceInsertWebDeliveryAllowedBehavior = z.infer<
  typeof Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema
>

export const Scte35SpliceInsertSchema = z
  .object({
    AdAvailOffset: z
      .intersection(
        IntegerMinNegative1000Max1000Schema,
        z
          .any()
          .meta({
            description:
              'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
          }),
      )
      .exactOptional(),
    NoRegionalBlackoutFlag: z
      .intersection(
        Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
          }),
      )
      .exactOptional(),
    WebDeliveryAllowedFlag: z
      .intersection(
        Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Typical configuration that applies breaks on splice inserts in addition to time signal placement opportunities, breaks, and advertisements.',
  })

export type Scte35SpliceInsert = z.infer<typeof Scte35SpliceInsertSchema>

export const Scte35AposNoRegionalBlackoutBehaviorSchema = z
  .enum(['FOLLOW', 'IGNORE'])
  .meta({ description: 'Scte35 Apos No Regional Blackout Behavior' })

export type Scte35AposNoRegionalBlackoutBehavior = z.infer<
  typeof Scte35AposNoRegionalBlackoutBehaviorSchema
>

export const Scte35AposWebDeliveryAllowedBehaviorSchema = z
  .enum(['FOLLOW', 'IGNORE'])
  .meta({ description: 'Scte35 Apos Web Delivery Allowed Behavior' })

export type Scte35AposWebDeliveryAllowedBehavior = z.infer<
  typeof Scte35AposWebDeliveryAllowedBehaviorSchema
>

export const Scte35TimeSignalAposSchema = z
  .object({
    AdAvailOffset: z
      .intersection(
        IntegerMinNegative1000Max1000Schema,
        z
          .any()
          .meta({
            description:
              'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
          }),
      )
      .exactOptional(),
    NoRegionalBlackoutFlag: z
      .intersection(
        Scte35AposNoRegionalBlackoutBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
          }),
      )
      .exactOptional(),
    WebDeliveryAllowedFlag: z
      .intersection(
        Scte35AposWebDeliveryAllowedBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Atypical configuration that applies segment breaks only on SCTE-35 time signal placement opportunities and breaks.',
  })

export type Scte35TimeSignalApos = z.infer<typeof Scte35TimeSignalAposSchema>

export const AvailSettingsSchema = z
  .object({
    Esam: z.intersection(EsamSchema, z.any()).exactOptional(),
    Scte35SpliceInsert: z.intersection(Scte35SpliceInsertSchema, z.any()).exactOptional(),
    Scte35TimeSignalApos: z.intersection(Scte35TimeSignalAposSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Avail Settings' })

export type AvailSettings = z.infer<typeof AvailSettingsSchema>

export const AvailConfigurationSchema = z
  .object({
    AvailSettings: z
      .intersection(
        AvailSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Controls how SCTE-35 messages create cues. Splice Insert mode treats all segmentation signals traditionally. With Time Signal APOS mode only Time Signal Placement Opportunity and Break messages create segment breaks. With ESAM mode, signals are forwarded to an ESAM server for possible update.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Avail Configuration' })

export type AvailConfiguration = z.infer<typeof AvailConfigurationSchema>

export const BlackoutSlateNetworkEndBlackoutSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Blackout Slate Network End Blackout' })

export type BlackoutSlateNetworkEndBlackout = z.infer<typeof BlackoutSlateNetworkEndBlackoutSchema>

export const StringMin34Max34Schema = z
  .string()
  .length(34)
  .meta({ description: 'Placeholder documentation for __stringMin34Max34' })

export type StringMin34Max34 = z.infer<typeof StringMin34Max34Schema>

export const BlackoutSlateStateSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Blackout Slate State' })

export type BlackoutSlateState = z.infer<typeof BlackoutSlateStateSchema>

export const BlackoutSlateSchema = z
  .object({
    BlackoutSlateImage: z
      .intersection(
        InputLocationSchema,
        z
          .any()
          .meta({
            description:
              'Blackout slate image to be used. Leave empty for solid black. Only bmp and png images are supported.',
          }),
      )
      .exactOptional(),
    NetworkEndBlackout: z
      .intersection(
        BlackoutSlateNetworkEndBlackoutSchema,
        z
          .any()
          .meta({
            description:
              'Setting to enabled causes the encoder to blackout the video, audio, and captions, and raise the "Network Blackout Image" slate when an SCTE104/35 Network End Segmentation Descriptor is encountered. The blackout will be lifted when the Network Start Segmentation Descriptor is encountered. The Network End and Network Start descriptors must contain a network ID that matches the value entered in "Network ID".',
          }),
      )
      .exactOptional(),
    NetworkEndBlackoutImage: z
      .intersection(
        InputLocationSchema,
        z
          .any()
          .meta({
            description:
              'Path to local file to use as Network End Blackout image. Image will be scaled to fill the entire output raster.',
          }),
      )
      .exactOptional(),
    NetworkId: z
      .intersection(
        StringMin34Max34Schema,
        z
          .any()
          .meta({
            description:
              'Provides Network ID that matches EIDR ID format (e.g., "10.XXXX/XXXX-XXXX-XXXX-XXXX-XXXX-C").',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        BlackoutSlateStateSchema,
        z
          .any()
          .meta({
            description:
              'When set to enabled, causes video, audio and captions to be blanked when indicated by program metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Blackout Slate' })

export type BlackoutSlate = z.infer<typeof BlackoutSlateSchema>

export const AccessibilityTypeSchema = z
  .enum(['DOES_NOT_IMPLEMENT_ACCESSIBILITY_FEATURES', 'IMPLEMENTS_ACCESSIBILITY_FEATURES'])
  .meta({ description: 'Accessibility Type' })

export type AccessibilityType = z.infer<typeof AccessibilityTypeSchema>

export const AribDestinationSettingsSchema = z
  .object({})
  .meta({ description: 'Arib Destination Settings' })

export type AribDestinationSettings = z.infer<typeof AribDestinationSettingsSchema>

export const BurnInAlignmentSchema = z
  .enum(['CENTERED', 'LEFT', 'SMART'])
  .meta({ description: 'Burn In Alignment' })

export type BurnInAlignment = z.infer<typeof BurnInAlignmentSchema>

export const BurnInBackgroundColorSchema = z
  .enum(['BLACK', 'NONE', 'WHITE'])
  .meta({ description: 'Burn In Background Color' })

export type BurnInBackgroundColor = z.infer<typeof BurnInBackgroundColorSchema>

export const BurnInFontColorSchema = z
  .enum(['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW'])
  .meta({ description: 'Burn In Font Color' })

export type BurnInFontColor = z.infer<typeof BurnInFontColorSchema>

export const IntegerMin96Max600Schema = z
  .int()
  .min(96)
  .max(600)
  .meta({ description: 'Placeholder documentation for __integerMin96Max600' })

export type IntegerMin96Max600 = z.infer<typeof IntegerMin96Max600Schema>

export const BurnInOutlineColorSchema = z
  .enum(['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW'])
  .meta({ description: 'Burn In Outline Color' })

export type BurnInOutlineColor = z.infer<typeof BurnInOutlineColorSchema>

export const IntegerMin0Max10Schema = z
  .int()
  .min(0)
  .max(10)
  .meta({ description: 'Placeholder documentation for __integerMin0Max10' })

export type IntegerMin0Max10 = z.infer<typeof IntegerMin0Max10Schema>

export const BurnInShadowColorSchema = z
  .enum(['BLACK', 'NONE', 'WHITE'])
  .meta({ description: 'Burn In Shadow Color' })

export type BurnInShadowColor = z.infer<typeof BurnInShadowColorSchema>

export const IntegerSchema = z
  .int()
  .meta({ description: 'Placeholder documentation for __integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const BurnInTeletextGridControlSchema = z
  .enum(['FIXED', 'SCALED'])
  .meta({ description: 'Burn In Teletext Grid Control' })

export type BurnInTeletextGridControl = z.infer<typeof BurnInTeletextGridControlSchema>

export const BurnInDestinationSettingsSchema = z
  .object({
    Alignment: z
      .intersection(
        BurnInAlignmentSchema,
        z
          .any()
          .meta({
            description:
              'If no explicit xPosition or yPosition is provided, setting alignment to centered will place the captions at the bottom center of the output. Similarly, setting a left alignment will align captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify pre-recorded subtitles.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    BackgroundColor: z
      .intersection(
        BurnInBackgroundColorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the color of the rectangle behind the captions.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    BackgroundOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving this parameter out is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    Font: z
      .intersection(
        InputLocationSchema,
        z
          .any()
          .meta({
            description:
              "External font file used for caption burn-in. File extension must be 'ttf' or 'tte'.  Although the user can select output fonts for many different types of input captions,  embedded, STL and teletext sources use a strict grid system. Using external fonts with these caption sources could cause unexpected display of proportional fonts.  All burn-in and DVB-Sub font settings must match.",
          }),
      )
      .exactOptional(),
    FontColor: z
      .intersection(
        BurnInFontColorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the color of the burned-in captions.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    FontOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    FontResolution: z
      .intersection(
        IntegerMin96Max600Schema,
        z
          .any()
          .meta({
            description:
              'Font resolution in DPI (dots per inch); default is 96 dpi.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    FontSize: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "When set to 'auto' fontSize will scale depending on the size of the output.  Giving a positive integer will specify the exact font size in points.  All burn-in and DVB-Sub font settings must match.",
          }),
      )
      .exactOptional(),
    OutlineColor: z
      .intersection(
        BurnInOutlineColorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies font outline color. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    OutlineSize: z
      .intersection(
        IntegerMin0Max10Schema,
        z
          .any()
          .meta({
            description:
              'Specifies font outline size in pixels. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    ShadowColor: z
      .intersection(
        BurnInShadowColorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the color of the shadow cast by the captions.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    ShadowOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter out is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    ShadowXOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    ShadowYOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    TeletextGridControl: z
      .intersection(
        BurnInTeletextGridControlSchema,
        z
          .any()
          .meta({
            description:
              'Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only applicable for Teletext inputs and DVB-Sub/Burn-in outputs.',
          }),
      )
      .exactOptional(),
    XPosition: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the horizontal position of the caption relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit xPosition is provided, the horizontal caption position will be determined by the alignment parameter.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    YPosition: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the vertical position of the caption relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit yPosition is provided, the caption will be positioned towards the bottom of the output.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Burn In Destination Settings' })

export type BurnInDestinationSettings = z.infer<typeof BurnInDestinationSettingsSchema>

export const DvbSubDestinationAlignmentSchema = z
  .enum(['CENTERED', 'LEFT', 'SMART'])
  .meta({ description: 'Dvb Sub Destination Alignment' })

export type DvbSubDestinationAlignment = z.infer<typeof DvbSubDestinationAlignmentSchema>

export const DvbSubDestinationBackgroundColorSchema = z
  .enum(['BLACK', 'NONE', 'WHITE'])
  .meta({ description: 'Dvb Sub Destination Background Color' })

export type DvbSubDestinationBackgroundColor = z.infer<
  typeof DvbSubDestinationBackgroundColorSchema
>

export const DvbSubDestinationFontColorSchema = z
  .enum(['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW'])
  .meta({ description: 'Dvb Sub Destination Font Color' })

export type DvbSubDestinationFontColor = z.infer<typeof DvbSubDestinationFontColorSchema>

export const DvbSubDestinationOutlineColorSchema = z
  .enum(['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW'])
  .meta({ description: 'Dvb Sub Destination Outline Color' })

export type DvbSubDestinationOutlineColor = z.infer<typeof DvbSubDestinationOutlineColorSchema>

export const DvbSubDestinationShadowColorSchema = z
  .enum(['BLACK', 'NONE', 'WHITE'])
  .meta({ description: 'Dvb Sub Destination Shadow Color' })

export type DvbSubDestinationShadowColor = z.infer<typeof DvbSubDestinationShadowColorSchema>

export const DvbSubDestinationTeletextGridControlSchema = z
  .enum(['FIXED', 'SCALED'])
  .meta({ description: 'Dvb Sub Destination Teletext Grid Control' })

export type DvbSubDestinationTeletextGridControl = z.infer<
  typeof DvbSubDestinationTeletextGridControlSchema
>

export const DvbSubDestinationSettingsSchema = z
  .object({
    Alignment: z
      .intersection(
        DvbSubDestinationAlignmentSchema,
        z
          .any()
          .meta({
            description:
              'If no explicit xPosition or yPosition is provided, setting alignment to centered will place the captions at the bottom center of the output. Similarly, setting a left alignment will align captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify pre-recorded subtitles.  This option is not valid for source captions that are STL or 608/embedded.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    BackgroundColor: z
      .intersection(
        DvbSubDestinationBackgroundColorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the color of the rectangle behind the captions.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    BackgroundOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving this parameter blank is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    Font: z
      .intersection(
        InputLocationSchema,
        z
          .any()
          .meta({
            description:
              "External font file used for caption burn-in. File extension must be 'ttf' or 'tte'.  Although the user can select output fonts for many different types of input captions, embedded, STL and teletext sources use a strict grid system. Using external fonts with these caption sources could cause unexpected display of proportional fonts.  All burn-in and DVB-Sub font settings must match.",
          }),
      )
      .exactOptional(),
    FontColor: z
      .intersection(
        DvbSubDestinationFontColorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the color of the burned-in captions.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    FontOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    FontResolution: z
      .intersection(
        IntegerMin96Max600Schema,
        z
          .any()
          .meta({
            description:
              'Font resolution in DPI (dots per inch); default is 96 dpi.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    FontSize: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'When set to auto fontSize will scale depending on the size of the output.  Giving a positive integer will specify the exact font size in points.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    OutlineColor: z
      .intersection(
        DvbSubDestinationOutlineColorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies font outline color. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    OutlineSize: z
      .intersection(
        IntegerMin0Max10Schema,
        z
          .any()
          .meta({
            description:
              'Specifies font outline size in pixels. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    ShadowColor: z
      .intersection(
        DvbSubDestinationShadowColorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the color of the shadow cast by the captions.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    ShadowOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter blank is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    ShadowXOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    ShadowYOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    TeletextGridControl: z
      .intersection(
        DvbSubDestinationTeletextGridControlSchema,
        z
          .any()
          .meta({
            description:
              'Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only applicable for Teletext inputs and DVB-Sub/Burn-in outputs.',
          }),
      )
      .exactOptional(),
    XPosition: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the horizontal position of the caption relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit xPosition is provided, the horizontal caption position will be determined by the alignment parameter.  This option is not valid for source captions that are STL, 608/embedded or teletext. These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    YPosition: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the vertical position of the caption relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit yPosition is provided, the caption will be positioned towards the bottom of the output.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dvb Sub Destination Settings' })

export type DvbSubDestinationSettings = z.infer<typeof DvbSubDestinationSettingsSchema>

export const StringMax1000Schema = z
  .string()
  .max(1000)
  .meta({ description: 'Placeholder documentation for __stringMax1000' })

export type StringMax1000 = z.infer<typeof StringMax1000Schema>

export const EbuTtDFillLineGapControlSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Ebu Tt DFill Line Gap Control' })

export type EbuTtDFillLineGapControl = z.infer<typeof EbuTtDFillLineGapControlSchema>

export const EbuTtDDestinationStyleControlSchema = z
  .enum(['EXCLUDE', 'INCLUDE'])
  .meta({ description: 'Ebu Tt DDestination Style Control' })

export type EbuTtDDestinationStyleControl = z.infer<typeof EbuTtDDestinationStyleControlSchema>

export const EbuTtDDestinationSettingsSchema = z
  .object({
    CopyrightHolder: z
      .intersection(
        StringMax1000Schema,
        z
          .any()
          .meta({
            description:
              'Complete this field if you want to include the name of the copyright holder in the copyright tag in the captions metadata.',
          }),
      )
      .exactOptional(),
    FillLineGap: z
      .intersection(
        EbuTtDFillLineGapControlSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to handle the gap between the lines (in multi-line captions).\n\n- enabled: Fill with the captions background color (as specified in the input captions).\n- disabled: Leave the gap unfilled.',
          }),
      )
      .exactOptional(),
    FontFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the font family to include in the font data attached to the EBU-TT captions. Valid only if styleControl is set to include. If you leave this field empty, the font family is set to "monospaced". (If styleControl is set to exclude, the font family is always set to "monospaced".)\n\nYou specify only the font family. All other style information (color, bold, position and so on) is copied from the input captions. The size is always set to 100% to allow the downstream player to choose the size.\n\n- Enter a list of font families, as a comma-separated list of font names, in order of preference. The name can be a font family (such as “Arial”), or a generic font family (such as “serif”), or “default” (to let the downstream player choose the font).\n- Leave blank to set the family to “monospace”.',
          }),
      )
      .exactOptional(),
    StyleControl: z
      .intersection(
        EbuTtDDestinationStyleControlSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the style information (font color, font position, and so on) to include in the font data that is attached to the EBU-TT captions.\n\n- include: Take the style information (font color, font position, and so on) from the source captions and include that information in the font data attached to the EBU-TT captions. This option is valid only if the source captions are Embedded or Teletext.\n- exclude: In the font data attached to the EBU-TT captions, set the font family to "monospaced". Do not include any other style information.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ebu Tt DDestination Settings' })

export type EbuTtDDestinationSettings = z.infer<typeof EbuTtDDestinationSettingsSchema>

export const EmbeddedDestinationSettingsSchema = z
  .object({})
  .meta({ description: 'Embedded Destination Settings' })

export type EmbeddedDestinationSettings = z.infer<typeof EmbeddedDestinationSettingsSchema>

export const EmbeddedPlusScte20DestinationSettingsSchema = z
  .object({})
  .meta({ description: 'Embedded Plus Scte20 Destination Settings' })

export type EmbeddedPlusScte20DestinationSettings = z.infer<
  typeof EmbeddedPlusScte20DestinationSettingsSchema
>

export const RtmpCaptionInfoDestinationSettingsSchema = z
  .object({})
  .meta({ description: 'Rtmp Caption Info Destination Settings' })

export type RtmpCaptionInfoDestinationSettings = z.infer<
  typeof RtmpCaptionInfoDestinationSettingsSchema
>

export const Scte20PlusEmbeddedDestinationSettingsSchema = z
  .object({})
  .meta({ description: 'Scte20 Plus Embedded Destination Settings' })

export type Scte20PlusEmbeddedDestinationSettings = z.infer<
  typeof Scte20PlusEmbeddedDestinationSettingsSchema
>

export const Scte27DestinationSettingsSchema = z
  .object({})
  .meta({ description: 'Scte27 Destination Settings' })

export type Scte27DestinationSettings = z.infer<typeof Scte27DestinationSettingsSchema>

export const SmpteTtDestinationSettingsSchema = z
  .object({})
  .meta({ description: 'Smpte Tt Destination Settings' })

export type SmpteTtDestinationSettings = z.infer<typeof SmpteTtDestinationSettingsSchema>

export const TeletextDestinationSettingsSchema = z
  .object({})
  .meta({ description: 'Teletext Destination Settings' })

export type TeletextDestinationSettings = z.infer<typeof TeletextDestinationSettingsSchema>

export const TtmlDestinationStyleControlSchema = z
  .enum(['PASSTHROUGH', 'USE_CONFIGURED'])
  .meta({ description: 'Ttml Destination Style Control' })

export type TtmlDestinationStyleControl = z.infer<typeof TtmlDestinationStyleControlSchema>

export const TtmlDestinationSettingsSchema = z
  .object({
    StyleControl: z
      .intersection(
        TtmlDestinationStyleControlSchema,
        z
          .any()
          .meta({
            description:
              'This field is not currently supported and will not affect the output styling. Leave the default value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ttml Destination Settings' })

export type TtmlDestinationSettings = z.infer<typeof TtmlDestinationSettingsSchema>

export const WebvttDestinationStyleControlSchema = z
  .enum(['NO_STYLE_DATA', 'PASSTHROUGH'])
  .meta({ description: 'Webvtt Destination Style Control' })

export type WebvttDestinationStyleControl = z.infer<typeof WebvttDestinationStyleControlSchema>

export const WebvttDestinationSettingsSchema = z
  .object({
    StyleControl: z
      .intersection(
        WebvttDestinationStyleControlSchema,
        z
          .any()
          .meta({
            description:
              "Controls whether the color and position of the source captions is passed through to the WebVTT output captions.  PASSTHROUGH - Valid only if the source captions are EMBEDDED or TELETEXT.  NO_STYLE_DATA - Don't pass through the style. The output captions will not contain any font styling information.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Webvtt Destination Settings' })

export type WebvttDestinationSettings = z.infer<typeof WebvttDestinationSettingsSchema>

export const CaptionDestinationSettingsSchema = z
  .object({
    AribDestinationSettings: z.intersection(AribDestinationSettingsSchema, z.any()).exactOptional(),
    BurnInDestinationSettings: z
      .intersection(BurnInDestinationSettingsSchema, z.any())
      .exactOptional(),
    DvbSubDestinationSettings: z
      .intersection(DvbSubDestinationSettingsSchema, z.any())
      .exactOptional(),
    EbuTtDDestinationSettings: z
      .intersection(EbuTtDDestinationSettingsSchema, z.any())
      .exactOptional(),
    EmbeddedDestinationSettings: z
      .intersection(EmbeddedDestinationSettingsSchema, z.any())
      .exactOptional(),
    EmbeddedPlusScte20DestinationSettings: z
      .intersection(EmbeddedPlusScte20DestinationSettingsSchema, z.any())
      .exactOptional(),
    RtmpCaptionInfoDestinationSettings: z
      .intersection(RtmpCaptionInfoDestinationSettingsSchema, z.any())
      .exactOptional(),
    Scte20PlusEmbeddedDestinationSettings: z
      .intersection(Scte20PlusEmbeddedDestinationSettingsSchema, z.any())
      .exactOptional(),
    Scte27DestinationSettings: z
      .intersection(Scte27DestinationSettingsSchema, z.any())
      .exactOptional(),
    SmpteTtDestinationSettings: z
      .intersection(SmpteTtDestinationSettingsSchema, z.any())
      .exactOptional(),
    TeletextDestinationSettings: z
      .intersection(TeletextDestinationSettingsSchema, z.any())
      .exactOptional(),
    TtmlDestinationSettings: z.intersection(TtmlDestinationSettingsSchema, z.any()).exactOptional(),
    WebvttDestinationSettings: z
      .intersection(WebvttDestinationSettingsSchema, z.any())
      .exactOptional(),
  })
  .meta({ description: 'Caption Destination Settings' })

export type CaptionDestinationSettings = z.infer<typeof CaptionDestinationSettingsSchema>

export const CaptionDescriptionSchema = z
  .object({
    Accessibility: z
      .intersection(
        AccessibilityTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the caption track implements accessibility features such as written descriptions of spoken dialog, music, and sounds.',
          }),
      )
      .exactOptional(),
    CaptionSelectorName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies which input caption selector to use as a caption source when generating output captions. This field should match a captionSelector name.',
        }),
    ),
    DestinationSettings: z
      .intersection(
        CaptionDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Additional settings for captions destination that depend on the destination type.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'ISO 639-2 three-digit code: http://www.loc.gov/standards/iso639-2/',
          }),
      )
      .exactOptional(),
    LanguageDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Human readable information to indicate captions available for players (eg. English, or Spanish).',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Name of the caption description.  Used to associate a caption description with an output.  Names must be unique within an event.',
        }),
    ),
  })
  .meta({ description: 'Caption Description' })

export type CaptionDescription = z.infer<typeof CaptionDescriptionSchema>

export const ListOfCaptionDescriptionSchema = z
  .array(CaptionDescriptionSchema)
  .meta({ description: 'Placeholder documentation for __listOfCaptionDescription' })

export type ListOfCaptionDescription = z.infer<typeof ListOfCaptionDescriptionSchema>

export const FeatureActivationsInputPrepareScheduleActionsSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Feature Activations Input Prepare Schedule Actions' })

export type FeatureActivationsInputPrepareScheduleActions = z.infer<
  typeof FeatureActivationsInputPrepareScheduleActionsSchema
>

export const FeatureActivationsSchema = z
  .object({
    InputPrepareScheduleActions: z
      .intersection(
        FeatureActivationsInputPrepareScheduleActionsSchema,
        z
          .any()
          .meta({
            description:
              'Enables the Input Prepare feature. You can create Input Prepare actions in the schedule only if this feature is enabled.\nIf you disable the feature on an existing schedule, make sure that you first delete all input prepare actions from the schedule.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Feature Activations' })

export type FeatureActivations = z.infer<typeof FeatureActivationsSchema>

export const IntegerMinNegative60Max60Schema = z
  .int()
  .min(-60)
  .max(60)
  .meta({ description: 'Placeholder documentation for __integerMinNegative60Max60' })

export type IntegerMinNegative60Max60 = z.infer<typeof IntegerMinNegative60Max60Schema>

export const GlobalConfigurationInputEndActionSchema = z
  .enum(['NONE', 'SWITCH_AND_LOOP_INPUTS'])
  .meta({ description: 'Global Configuration Input End Action' })

export type GlobalConfigurationInputEndAction = z.infer<
  typeof GlobalConfigurationInputEndActionSchema
>

export const IntegerMin0Max1000000Schema = z
  .int()
  .min(0)
  .max(1000000)
  .meta({ description: 'Placeholder documentation for __integerMin0Max1000000' })

export type IntegerMin0Max1000000 = z.infer<typeof IntegerMin0Max1000000Schema>

export const StringMin6Max6Schema = z
  .string()
  .length(6)
  .meta({ description: 'Placeholder documentation for __stringMin6Max6' })

export type StringMin6Max6 = z.infer<typeof StringMin6Max6Schema>

export const InputLossImageTypeSchema = z
  .enum(['COLOR', 'SLATE'])
  .meta({ description: 'Input Loss Image Type' })

export type InputLossImageType = z.infer<typeof InputLossImageTypeSchema>

export const InputLossBehaviorSchema = z
  .object({
    BlackFrameMsec: z
      .intersection(
        IntegerMin0Max1000000Schema,
        z.any().meta({ description: 'Documentation update needed' }),
      )
      .exactOptional(),
    InputLossImageColor: z
      .intersection(
        StringMin6Max6Schema,
        z
          .any()
          .meta({
            description:
              'When input loss image type is "color" this field specifies the color to use. Value: 6 hex characters representing the values of RGB.',
          }),
      )
      .exactOptional(),
    InputLossImageSlate: z
      .intersection(
        InputLocationSchema,
        z
          .any()
          .meta({
            description:
              'When input loss image type is "slate" these fields specify the parameters for accessing the slate.',
          }),
      )
      .exactOptional(),
    InputLossImageType: z
      .intersection(
        InputLossImageTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to substitute a solid color or a slate into the output after input loss exceeds blackFrameMsec.',
          }),
      )
      .exactOptional(),
    RepeatFrameMsec: z
      .intersection(
        IntegerMin0Max1000000Schema,
        z.any().meta({ description: 'Documentation update needed' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input Loss Behavior' })

export type InputLossBehavior = z.infer<typeof InputLossBehaviorSchema>

export const GlobalConfigurationOutputLockingModeSchema = z
  .enum(['EPOCH_LOCKING', 'PIPELINE_LOCKING'])
  .meta({ description: 'Global Configuration Output Locking Mode' })

export type GlobalConfigurationOutputLockingMode = z.infer<
  typeof GlobalConfigurationOutputLockingModeSchema
>

export const GlobalConfigurationOutputTimingSourceSchema = z
  .enum(['INPUT_CLOCK', 'SYSTEM_CLOCK'])
  .meta({ description: 'Global Configuration Output Timing Source' })

export type GlobalConfigurationOutputTimingSource = z.infer<
  typeof GlobalConfigurationOutputTimingSourceSchema
>

export const GlobalConfigurationLowFramerateInputsSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Global Configuration Low Framerate Inputs' })

export type GlobalConfigurationLowFramerateInputs = z.infer<
  typeof GlobalConfigurationLowFramerateInputsSchema
>

export const GlobalConfigurationSchema = z
  .object({
    InitialAudioGain: z
      .intersection(
        IntegerMinNegative60Max60Schema,
        z.any().meta({ description: 'Value to set the initial audio gain for the Live Event.' }),
      )
      .exactOptional(),
    InputEndAction: z
      .intersection(
        GlobalConfigurationInputEndActionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the action to take when the current input completes (e.g. end-of-file). When switchAndLoopInputs is configured the encoder will restart at the beginning of the first input.  When "none" is configured the encoder will transcode either black, a solid color, or a user specified slate images per the "Input Loss Behavior" configuration until the next input switch occurs (which is controlled through the Channel Schedule API).',
          }),
      )
      .exactOptional(),
    InputLossBehavior: z
      .intersection(
        InputLossBehaviorSchema,
        z.any().meta({ description: 'Settings for system actions when input is lost.' }),
      )
      .exactOptional(),
    OutputLockingMode: z
      .intersection(
        GlobalConfigurationOutputLockingModeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates how MediaLive pipelines are synchronized.\n\nPIPELINE_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the other.\nEPOCH_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the Unix epoch.',
          }),
      )
      .exactOptional(),
    OutputTimingSource: z
      .intersection(
        GlobalConfigurationOutputTimingSourceSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the rate of frames emitted by the Live encoder should be paced by its system clock (which optionally may be locked to another source via NTP) or should be locked to the clock of the source that is providing the input stream.',
          }),
      )
      .exactOptional(),
    SupportLowFramerateInputs: z
      .intersection(
        GlobalConfigurationLowFramerateInputsSchema,
        z
          .any()
          .meta({
            description:
              'Adjusts video input buffer for streams with very low video framerates. This is commonly set to enabled for music channels with less than one video frame per second.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Global Configuration' })

export type GlobalConfiguration = z.infer<typeof GlobalConfigurationSchema>

export const MotionGraphicsInsertionSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Motion Graphics Insertion' })

export type MotionGraphicsInsertion = z.infer<typeof MotionGraphicsInsertionSchema>

export const HtmlMotionGraphicsSettingsSchema = z
  .object({})
  .meta({ description: 'Html Motion Graphics Settings' })

export type HtmlMotionGraphicsSettings = z.infer<typeof HtmlMotionGraphicsSettingsSchema>

export const MotionGraphicsSettingsSchema = z
  .object({
    HtmlMotionGraphicsSettings: z
      .intersection(HtmlMotionGraphicsSettingsSchema, z.any())
      .exactOptional(),
  })
  .meta({ description: 'Motion Graphics Settings' })

export type MotionGraphicsSettings = z.infer<typeof MotionGraphicsSettingsSchema>

export const MotionGraphicsConfigurationSchema = z
  .object({
    MotionGraphicsInsertion: z.intersection(MotionGraphicsInsertionSchema, z.any()).exactOptional(),
    MotionGraphicsSettings: z.intersection(
      MotionGraphicsSettingsSchema,
      z.any().meta({ description: 'Motion Graphics Settings' }),
    ),
  })
  .meta({ description: 'Motion Graphics Configuration' })

export type MotionGraphicsConfiguration = z.infer<typeof MotionGraphicsConfigurationSchema>

export const NielsenPcmToId3TaggingStateSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'State of Nielsen PCM to ID3 tagging' })

export type NielsenPcmToId3TaggingState = z.infer<typeof NielsenPcmToId3TaggingStateSchema>

export const NielsenConfigurationSchema = z
  .object({
    DistributorId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Enter the Distributor ID assigned to your organization by Nielsen.',
          }),
      )
      .exactOptional(),
    NielsenPcmToId3Tagging: z
      .intersection(
        NielsenPcmToId3TaggingStateSchema,
        z.any().meta({ description: 'Enables Nielsen PCM to ID3 tagging' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Nielsen Configuration' })

export type NielsenConfiguration = z.infer<typeof NielsenConfigurationSchema>

export const StringMax32Schema = z
  .string()
  .max(32)
  .meta({ description: 'Placeholder documentation for __stringMax32' })

export type StringMax32 = z.infer<typeof StringMax32Schema>

export const S3CannedAclSchema = z
  .enum(['AUTHENTICATED_READ', 'BUCKET_OWNER_FULL_CONTROL', 'BUCKET_OWNER_READ', 'PUBLIC_READ'])
  .meta({ description: 'S3 Canned Acl' })

export type S3CannedAcl = z.infer<typeof S3CannedAclSchema>

export const ArchiveS3SettingsSchema = z
  .object({
    CannedAcl: z
      .intersection(
        S3CannedAclSchema,
        z
          .any()
          .meta({
            description: 'Specify the canned ACL to apply to each S3 request. Defaults to none.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Archive S3 Settings' })

export type ArchiveS3Settings = z.infer<typeof ArchiveS3SettingsSchema>

export const ArchiveCdnSettingsSchema = z
  .object({ ArchiveS3Settings: z.intersection(ArchiveS3SettingsSchema, z.any()).exactOptional() })
  .meta({ description: 'Archive Cdn Settings' })

export type ArchiveCdnSettings = z.infer<typeof ArchiveCdnSettingsSchema>

export const OutputLocationRefSchema = z
  .object({ DestinationRefId: z.intersection(StringSchema, z.any()).exactOptional() })
  .meta({ description: 'Reference to an OutputDestination ID defined in the channel' })

export type OutputLocationRef = z.infer<typeof OutputLocationRefSchema>

export const ArchiveGroupSettingsSchema = z
  .object({
    ArchiveCdnSettings: z
      .intersection(
        ArchiveCdnSettingsSchema,
        z.any().meta({ description: 'Parameters that control interactions with the CDN.' }),
      )
      .exactOptional(),
    Destination: z.intersection(
      OutputLocationRefSchema,
      z
        .any()
        .meta({
          description: 'A directory and base filename where archive files should be written.',
        }),
    ),
    RolloverInterval: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Number of seconds to write to archive file before closing and starting a new one.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Archive Group Settings' })

export type ArchiveGroupSettings = z.infer<typeof ArchiveGroupSettingsSchema>

export const FrameCaptureS3SettingsSchema = z
  .object({
    CannedAcl: z
      .intersection(
        S3CannedAclSchema,
        z
          .any()
          .meta({
            description: 'Specify the canned ACL to apply to each S3 request. Defaults to none.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Frame Capture S3 Settings' })

export type FrameCaptureS3Settings = z.infer<typeof FrameCaptureS3SettingsSchema>

export const FrameCaptureCdnSettingsSchema = z
  .object({
    FrameCaptureS3Settings: z.intersection(FrameCaptureS3SettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Frame Capture Cdn Settings' })

export type FrameCaptureCdnSettings = z.infer<typeof FrameCaptureCdnSettingsSchema>

export const FrameCaptureGroupSettingsSchema = z
  .object({
    Destination: z.intersection(
      OutputLocationRefSchema,
      z
        .any()
        .meta({
          description:
            'The destination for the frame capture files. Either the URI for an Amazon S3 bucket and object, plus a file name prefix (for example, s3ssl://sportsDelivery/highlights/20180820/curling-) or the URI for a MediaStore container, plus a file name prefix (for example, mediastoressl://sportsDelivery/20180820/curling-). The final file names consist of the prefix from the destination field (for example, "curling-") + name modifier + the counter (5 digits, starting from 00001) + extension (which is always .jpg).  For example, curling-low.00001.jpg',
        }),
    ),
    FrameCaptureCdnSettings: z
      .intersection(
        FrameCaptureCdnSettingsSchema,
        z.any().meta({ description: 'Parameters that control interactions with the CDN.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Frame Capture Group Settings' })

export type FrameCaptureGroupSettings = z.infer<typeof FrameCaptureGroupSettingsSchema>

export const HlsAdMarkersSchema = z
  .enum(['ADOBE', 'ELEMENTAL', 'ELEMENTAL_SCTE35'])
  .meta({ description: 'Hls Ad Markers' })

export type HlsAdMarkers = z.infer<typeof HlsAdMarkersSchema>

export const ListOfHlsAdMarkersSchema = z
  .array(HlsAdMarkersSchema)
  .meta({ description: 'Placeholder documentation for __listOfHlsAdMarkers' })

export type ListOfHlsAdMarkers = z.infer<typeof ListOfHlsAdMarkersSchema>

export const IntegerMin1Max4Schema = z
  .int()
  .min(1)
  .max(4)
  .meta({ description: 'Placeholder documentation for __integerMin1Max4' })

export type IntegerMin1Max4 = z.infer<typeof IntegerMin1Max4Schema>

export const StringMin3Max3Schema = z
  .string()
  .length(3)
  .meta({ description: 'Placeholder documentation for __stringMin3Max3' })

export type StringMin3Max3 = z.infer<typeof StringMin3Max3Schema>

export const CaptionLanguageMappingSchema = z
  .object({
    CaptionChannel: z.intersection(
      IntegerMin1Max4Schema,
      z
        .any()
        .meta({
          description:
            'The closed caption channel being described by this CaptionLanguageMapping.  Each channel mapping must have a unique channel number (maximum of 4)',
        }),
    ),
    LanguageCode: z.intersection(
      StringMin3Max3Schema,
      z
        .any()
        .meta({
          description:
            'Three character ISO 639-2 language code (see http://www.loc.gov/standards/iso639-2)',
        }),
    ),
    LanguageDescription: z.intersection(
      StringMin1Schema,
      z.any().meta({ description: 'Textual description of language' }),
    ),
  })
  .meta({
    description:
      'Maps a caption channel to an ISO 693-2 language code (http://www.loc.gov/standards/iso639-2), with an optional description.',
  })

export type CaptionLanguageMapping = z.infer<typeof CaptionLanguageMappingSchema>

export const ListOfCaptionLanguageMappingSchema = z
  .array(CaptionLanguageMappingSchema)
  .meta({ description: 'Placeholder documentation for __listOfCaptionLanguageMapping' })

export type ListOfCaptionLanguageMapping = z.infer<typeof ListOfCaptionLanguageMappingSchema>

export const HlsCaptionLanguageSettingSchema = z
  .enum(['INSERT', 'NONE', 'OMIT'])
  .meta({ description: 'Hls Caption Language Setting' })

export type HlsCaptionLanguageSetting = z.infer<typeof HlsCaptionLanguageSettingSchema>

export const HlsClientCacheSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Hls Client Cache' })

export type HlsClientCache = z.infer<typeof HlsClientCacheSchema>

export const HlsCodecSpecificationSchema = z
  .enum(['RFC_4281', 'RFC_6381'])
  .meta({ description: 'Hls Codec Specification' })

export type HlsCodecSpecification = z.infer<typeof HlsCodecSpecificationSchema>

export const StringMin32Max32Schema = z
  .string()
  .length(32)
  .meta({ description: 'Placeholder documentation for __stringMin32Max32' })

export type StringMin32Max32 = z.infer<typeof StringMin32Max32Schema>

export const HlsDirectoryStructureSchema = z
  .enum(['SINGLE_DIRECTORY', 'SUBDIRECTORY_PER_STREAM'])
  .meta({ description: 'Hls Directory Structure' })

export type HlsDirectoryStructure = z.infer<typeof HlsDirectoryStructureSchema>

export const HlsDiscontinuityTagsSchema = z
  .enum(['INSERT', 'NEVER_INSERT'])
  .meta({ description: 'Hls Discontinuity Tags' })

export type HlsDiscontinuityTags = z.infer<typeof HlsDiscontinuityTagsSchema>

export const HlsEncryptionTypeSchema = z
  .enum(['AES128', 'SAMPLE_AES'])
  .meta({ description: 'Hls Encryption Type' })

export type HlsEncryptionType = z.infer<typeof HlsEncryptionTypeSchema>

export const IntegerMin0Max600Schema = z
  .int()
  .min(0)
  .max(600)
  .meta({ description: 'Placeholder documentation for __integerMin0Max600' })

export type IntegerMin0Max600 = z.infer<typeof IntegerMin0Max600Schema>

export const HlsAkamaiHttpTransferModeSchema = z
  .enum(['CHUNKED', 'NON_CHUNKED'])
  .meta({ description: 'Hls Akamai Http Transfer Mode' })

export type HlsAkamaiHttpTransferMode = z.infer<typeof HlsAkamaiHttpTransferModeSchema>

export const HlsAkamaiSettingsSchema = z
  .object({
    ConnectionRetryInterval: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
          }),
      )
      .exactOptional(),
    FilecacheDuration: z
      .intersection(
        IntegerMin0Max600Schema,
        z.any().meta({ description: 'Size in seconds of file cache for streaming outputs.' }),
      )
      .exactOptional(),
    HttpTransferMode: z
      .intersection(
        HlsAkamaiHttpTransferModeSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether or not to use chunked transfer encoding to Akamai. User should contact Akamai to enable this feature.',
          }),
      )
      .exactOptional(),
    NumRetries: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
          }),
      )
      .exactOptional(),
    RestartDelay: z
      .intersection(
        IntegerMin0Max15Schema,
        z
          .any()
          .meta({
            description:
              'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          }),
      )
      .exactOptional(),
    Salt: z
      .intersection(StringSchema, z.any().meta({ description: 'Salt for authenticated Akamai.' }))
      .exactOptional(),
    Token: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Token parameter for authenticated akamai. If not specified, _gda_ is used.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hls Akamai Settings' })

export type HlsAkamaiSettings = z.infer<typeof HlsAkamaiSettingsSchema>

export const HlsBasicPutSettingsSchema = z
  .object({
    ConnectionRetryInterval: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
          }),
      )
      .exactOptional(),
    FilecacheDuration: z
      .intersection(
        IntegerMin0Max600Schema,
        z.any().meta({ description: 'Size in seconds of file cache for streaming outputs.' }),
      )
      .exactOptional(),
    NumRetries: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
          }),
      )
      .exactOptional(),
    RestartDelay: z
      .intersection(
        IntegerMin0Max15Schema,
        z
          .any()
          .meta({
            description:
              'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hls Basic Put Settings' })

export type HlsBasicPutSettings = z.infer<typeof HlsBasicPutSettingsSchema>

export const HlsMediaStoreStorageClassSchema = z
  .literal('TEMPORAL')
  .meta({ description: 'Hls Media Store Storage Class' })

export type HlsMediaStoreStorageClass = z.infer<typeof HlsMediaStoreStorageClassSchema>

export const HlsMediaStoreSettingsSchema = z
  .object({
    ConnectionRetryInterval: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
          }),
      )
      .exactOptional(),
    FilecacheDuration: z
      .intersection(
        IntegerMin0Max600Schema,
        z.any().meta({ description: 'Size in seconds of file cache for streaming outputs.' }),
      )
      .exactOptional(),
    MediaStoreStorageClass: z
      .intersection(
        HlsMediaStoreStorageClassSchema,
        z
          .any()
          .meta({
            description:
              'When set to temporal, output files are stored in non-persistent memory for faster reading and writing.',
          }),
      )
      .exactOptional(),
    NumRetries: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
          }),
      )
      .exactOptional(),
    RestartDelay: z
      .intersection(
        IntegerMin0Max15Schema,
        z
          .any()
          .meta({
            description:
              'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hls Media Store Settings' })

export type HlsMediaStoreSettings = z.infer<typeof HlsMediaStoreSettingsSchema>

export const HlsS3SettingsSchema = z
  .object({
    CannedAcl: z
      .intersection(
        S3CannedAclSchema,
        z
          .any()
          .meta({
            description: 'Specify the canned ACL to apply to each S3 request. Defaults to none.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hls S3 Settings' })

export type HlsS3Settings = z.infer<typeof HlsS3SettingsSchema>

export const HlsWebdavHttpTransferModeSchema = z
  .enum(['CHUNKED', 'NON_CHUNKED'])
  .meta({ description: 'Hls Webdav Http Transfer Mode' })

export type HlsWebdavHttpTransferMode = z.infer<typeof HlsWebdavHttpTransferModeSchema>

export const HlsWebdavSettingsSchema = z
  .object({
    ConnectionRetryInterval: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
          }),
      )
      .exactOptional(),
    FilecacheDuration: z
      .intersection(
        IntegerMin0Max600Schema,
        z.any().meta({ description: 'Size in seconds of file cache for streaming outputs.' }),
      )
      .exactOptional(),
    HttpTransferMode: z
      .intersection(
        HlsWebdavHttpTransferModeSchema,
        z
          .any()
          .meta({
            description: 'Specify whether or not to use chunked transfer encoding to WebDAV.',
          }),
      )
      .exactOptional(),
    NumRetries: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
          }),
      )
      .exactOptional(),
    RestartDelay: z
      .intersection(
        IntegerMin0Max15Schema,
        z
          .any()
          .meta({
            description:
              'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hls Webdav Settings' })

export type HlsWebdavSettings = z.infer<typeof HlsWebdavSettingsSchema>

export const HlsCdnSettingsSchema = z
  .object({
    HlsAkamaiSettings: z.intersection(HlsAkamaiSettingsSchema, z.any()).exactOptional(),
    HlsBasicPutSettings: z.intersection(HlsBasicPutSettingsSchema, z.any()).exactOptional(),
    HlsMediaStoreSettings: z.intersection(HlsMediaStoreSettingsSchema, z.any()).exactOptional(),
    HlsS3Settings: z.intersection(HlsS3SettingsSchema, z.any()).exactOptional(),
    HlsWebdavSettings: z.intersection(HlsWebdavSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Hls Cdn Settings' })

export type HlsCdnSettings = z.infer<typeof HlsCdnSettingsSchema>

export const HlsId3SegmentTaggingStateSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'State of HLS ID3 Segment Tagging' })

export type HlsId3SegmentTaggingState = z.infer<typeof HlsId3SegmentTaggingStateSchema>

export const IFrameOnlyPlaylistTypeSchema = z
  .enum(['DISABLED', 'STANDARD'])
  .meta({
    description:
      'When set to "standard", an I-Frame only playlist will be written out for each video output in the output group. This I-Frame only playlist will contain byte range offsets pointing to the I-frame(s) in each segment.',
  })

export type IFrameOnlyPlaylistType = z.infer<typeof IFrameOnlyPlaylistTypeSchema>

export const HlsIncompleteSegmentBehaviorSchema = z
  .enum(['AUTO', 'SUPPRESS'])
  .meta({ description: 'Hls Incomplete Segment Behavior' })

export type HlsIncompleteSegmentBehavior = z.infer<typeof HlsIncompleteSegmentBehaviorSchema>

export const IntegerMin3Schema = z
  .int()
  .min(3)
  .meta({ description: 'Placeholder documentation for __integerMin3' })

export type IntegerMin3 = z.infer<typeof IntegerMin3Schema>

export const InputLossActionForHlsOutSchema = z
  .enum(['EMIT_OUTPUT', 'PAUSE_OUTPUT'])
  .meta({ description: 'Input Loss Action For Hls Out' })

export type InputLossActionForHlsOut = z.infer<typeof InputLossActionForHlsOutSchema>

export const HlsIvInManifestSchema = z
  .enum(['EXCLUDE', 'INCLUDE'])
  .meta({ description: 'Hls Iv In Manifest' })

export type HlsIvInManifest = z.infer<typeof HlsIvInManifestSchema>

export const HlsIvSourceSchema = z
  .enum(['EXPLICIT', 'FOLLOWS_SEGMENT_NUMBER'])
  .meta({ description: 'Hls Iv Source' })

export type HlsIvSource = z.infer<typeof HlsIvSourceSchema>

export const StaticKeySettingsSchema = z
  .object({
    KeyProviderServer: z
      .intersection(
        InputLocationSchema,
        z.any().meta({ description: 'The URL of the license server used for protecting content.' }),
      )
      .exactOptional(),
    StaticKeyValue: z.intersection(
      StringMin32Max32Schema,
      z.any().meta({ description: 'Static key value as a 32 character hexadecimal string.' }),
    ),
  })
  .meta({ description: 'Static Key Settings' })

export type StaticKeySettings = z.infer<typeof StaticKeySettingsSchema>

export const KeyProviderSettingsSchema = z
  .object({ StaticKeySettings: z.intersection(StaticKeySettingsSchema, z.any()).exactOptional() })
  .meta({ description: 'Key Provider Settings' })

export type KeyProviderSettings = z.infer<typeof KeyProviderSettingsSchema>

export const HlsManifestCompressionSchema = z
  .enum(['GZIP', 'NONE'])
  .meta({ description: 'Hls Manifest Compression' })

export type HlsManifestCompression = z.infer<typeof HlsManifestCompressionSchema>

export const HlsManifestDurationFormatSchema = z
  .enum(['FLOATING_POINT', 'INTEGER'])
  .meta({ description: 'Hls Manifest Duration Format' })

export type HlsManifestDurationFormat = z.infer<typeof HlsManifestDurationFormatSchema>

export const HlsModeSchema = z.enum(['LIVE', 'VOD']).meta({ description: 'Hls Mode' })

export type HlsMode = z.infer<typeof HlsModeSchema>

export const HlsOutputSelectionSchema = z
  .enum(['MANIFESTS_AND_SEGMENTS', 'SEGMENTS_ONLY', 'VARIANT_MANIFESTS_AND_SEGMENTS'])
  .meta({ description: 'Hls Output Selection' })

export type HlsOutputSelection = z.infer<typeof HlsOutputSelectionSchema>

export const HlsProgramDateTimeSchema = z
  .enum(['EXCLUDE', 'INCLUDE'])
  .meta({ description: 'Hls Program Date Time' })

export type HlsProgramDateTime = z.infer<typeof HlsProgramDateTimeSchema>

export const HlsProgramDateTimeClockSchema = z
  .enum(['INITIALIZE_FROM_OUTPUT_TIMECODE', 'SYSTEM_CLOCK'])
  .meta({ description: 'Hls Program Date Time Clock' })

export type HlsProgramDateTimeClock = z.infer<typeof HlsProgramDateTimeClockSchema>

export const IntegerMin0Max3600Schema = z
  .int()
  .min(0)
  .max(3600)
  .meta({ description: 'Placeholder documentation for __integerMin0Max3600' })

export type IntegerMin0Max3600 = z.infer<typeof IntegerMin0Max3600Schema>

export const HlsRedundantManifestSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Hls Redundant Manifest' })

export type HlsRedundantManifest = z.infer<typeof HlsRedundantManifestSchema>

export const HlsSegmentationModeSchema = z
  .enum(['USE_INPUT_SEGMENTATION', 'USE_SEGMENT_DURATION'])
  .meta({ description: 'Hls Segmentation Mode' })

export type HlsSegmentationMode = z.infer<typeof HlsSegmentationModeSchema>

export const HlsStreamInfResolutionSchema = z
  .enum(['EXCLUDE', 'INCLUDE'])
  .meta({ description: 'Hls Stream Inf Resolution' })

export type HlsStreamInfResolution = z.infer<typeof HlsStreamInfResolutionSchema>

export const HlsTimedMetadataId3FrameSchema = z
  .enum(['NONE', 'PRIV', 'TDRL'])
  .meta({ description: 'Hls Timed Metadata Id3 Frame' })

export type HlsTimedMetadataId3Frame = z.infer<typeof HlsTimedMetadataId3FrameSchema>

export const HlsTsFileModeSchema = z
  .enum(['SEGMENTED_FILES', 'SINGLE_FILE'])
  .meta({ description: 'Hls Ts File Mode' })

export type HlsTsFileMode = z.infer<typeof HlsTsFileModeSchema>

export const HlsGroupSettingsSchema = z
  .object({
    AdMarkers: z
      .intersection(
        ListOfHlsAdMarkersSchema,
        z
          .any()
          .meta({
            description:
              'Choose one or more ad marker types to pass SCTE35 signals through to this group of Apple HLS outputs.',
          }),
      )
      .exactOptional(),
    BaseUrlContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
          }),
      )
      .exactOptional(),
    BaseUrlContent1: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional. One value per output group.\n\nThis field is required only if you are completing Base URL content A, and the downstream system has notified you that the media files for pipeline 1 of all outputs are in a location different from the media files for pipeline 0.',
          }),
      )
      .exactOptional(),
    BaseUrlManifest: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
          }),
      )
      .exactOptional(),
    BaseUrlManifest1: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional. One value per output group.\n\nComplete this field only if you are completing Base URL manifest A, and the downstream system has notified you that the child manifest files for pipeline 1 of all outputs are in a location different from the child manifest files for pipeline 0.',
          }),
      )
      .exactOptional(),
    CaptionLanguageMappings: z
      .intersection(
        ListOfCaptionLanguageMappingSchema,
        z
          .any()
          .meta({
            description:
              'Mapping of up to 4 caption channels to caption languages.  Is only meaningful if captionLanguageSetting is set to "insert".',
          }),
      )
      .exactOptional(),
    CaptionLanguageSetting: z
      .intersection(
        HlsCaptionLanguageSettingSchema,
        z
          .any()
          .meta({
            description:
              'Applies only to 608 Embedded output captions.\ninsert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions.\nnone: Include CLOSED-CAPTIONS=NONE line in the manifest.\nomit: Omit any CLOSED-CAPTIONS line from the manifest.',
          }),
      )
      .exactOptional(),
    ClientCache: z
      .intersection(
        HlsClientCacheSchema,
        z
          .any()
          .meta({
            description:
              'When set to "disabled", sets the #EXT-X-ALLOW-CACHE:no tag in the manifest, which prevents clients from saving media segments for later replay.',
          }),
      )
      .exactOptional(),
    CodecSpecification: z
      .intersection(
        HlsCodecSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
          }),
      )
      .exactOptional(),
    ConstantIv: z
      .intersection(
        StringMin32Max32Schema,
        z
          .any()
          .meta({
            description:
              'For use with encryptionType. This is a 128-bit, 16-byte hex value represented by a 32-character text string. If ivSource is set to "explicit" then this parameter is required and is used as the IV for encryption.',
          }),
      )
      .exactOptional(),
    Destination: z.intersection(
      OutputLocationRefSchema,
      z
        .any()
        .meta({
          description:
            'A directory or HTTP destination for the HLS segments, manifest files, and encryption keys (if enabled).',
        }),
    ),
    DirectoryStructure: z
      .intersection(
        HlsDirectoryStructureSchema,
        z.any().meta({ description: 'Place segments in subdirectories.' }),
      )
      .exactOptional(),
    DiscontinuityTags: z
      .intersection(
        HlsDiscontinuityTagsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to insert EXT-X-DISCONTINUITY tags in the HLS child manifests for this output group.\nTypically, choose Insert because these tags are required in the manifest (according to the HLS specification) and serve an important purpose.\nChoose Never Insert only if the downstream system is doing real-time failover (without using the MediaLive automatic failover feature) and only if that downstream system has advised you to exclude the tags.',
          }),
      )
      .exactOptional(),
    EncryptionType: z
      .intersection(
        HlsEncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Encrypts the segments with the given encryption scheme.  Exclude this parameter if no encryption is desired.',
          }),
      )
      .exactOptional(),
    HlsCdnSettings: z
      .intersection(
        HlsCdnSettingsSchema,
        z.any().meta({ description: 'Parameters that control interactions with the CDN.' }),
      )
      .exactOptional(),
    HlsId3SegmentTagging: z
      .intersection(
        HlsId3SegmentTaggingStateSchema,
        z.any().meta({ description: 'State of HLS ID3 Segment Tagging' }),
      )
      .exactOptional(),
    IFrameOnlyPlaylists: z
      .intersection(
        IFrameOnlyPlaylistTypeSchema,
        z
          .any()
          .meta({
            description:
              'DISABLED: Do not create an I-frame-only manifest, but do create the master and media manifests (according to the Output Selection field).\n\nSTANDARD: Create an I-frame-only manifest for each output that contains video, as well as the other manifests (according to the Output Selection field). The I-frame manifest contains a #EXT-X-I-FRAMES-ONLY tag to indicate it is I-frame only, and one or more #EXT-X-BYTERANGE entries identifying the I-frame position. For example, #EXT-X-BYTERANGE:160364@1461888"',
          }),
      )
      .exactOptional(),
    IncompleteSegmentBehavior: z
      .intersection(
        HlsIncompleteSegmentBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to include the final (incomplete) segment in the media output when the pipeline stops producing output because of a channel stop, a channel pause or a loss of input to the pipeline.\nAuto means that MediaLive decides whether to include the final segment, depending on the channel class and the types of output groups.\nSuppress means to never include the incomplete segment. We recommend you choose Auto and let MediaLive control the behavior.',
          }),
      )
      .exactOptional(),
    IndexNSegments: z
      .intersection(
        IntegerMin3Schema,
        z
          .any()
          .meta({
            description:
              'Applies only if Mode field is LIVE.\n\nSpecifies the maximum number of segments in the media manifest file. After this maximum, older segments are removed from the media manifest. This number must be smaller than the number in the Keep Segments field.',
          }),
      )
      .exactOptional(),
    InputLossAction: z
      .intersection(
        InputLossActionForHlsOutSchema,
        z
          .any()
          .meta({ description: 'Parameter that control output group behavior on input loss.' }),
      )
      .exactOptional(),
    IvInManifest: z
      .intersection(
        HlsIvInManifestSchema,
        z
          .any()
          .meta({
            description:
              'For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in conjunction with the key for encrypting blocks. If set to "include", IV is listed in the manifest, otherwise the IV is not in the manifest.',
          }),
      )
      .exactOptional(),
    IvSource: z
      .intersection(
        HlsIvSourceSchema,
        z
          .any()
          .meta({
            description:
              'For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in conjunction with the key for encrypting blocks. If this setting is "followsSegmentNumber", it will cause the IV to change every segment (to match the segment number). If this is set to "explicit", you must enter a constantIv value.',
          }),
      )
      .exactOptional(),
    KeepSegments: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Applies only if Mode field is LIVE.\n\nSpecifies the number of media segments to retain in the destination directory. This number should be bigger than indexNSegments (Num segments). We recommend (value = (2 x indexNsegments) + 1).\n\nIf this "keep segments" number is too low, the following might happen: the player is still reading a media manifest file that lists this segment, but that segment has been removed from the destination directory (as directed by indexNSegments). This situation would result in a 404 HTTP error on the player.',
          }),
      )
      .exactOptional(),
    KeyFormat: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value specifies how the key is represented in the resource identified by the URI.  If parameter is absent, an implicit value of "identity" is used.  A reverse DNS string can also be given.',
          }),
      )
      .exactOptional(),
    KeyFormatVersions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Either a single positive integer version value or a slash delimited list of version values (1/2/3).',
          }),
      )
      .exactOptional(),
    KeyProviderSettings: z
      .intersection(
        KeyProviderSettingsSchema,
        z.any().meta({ description: 'The key provider settings.' }),
      )
      .exactOptional(),
    ManifestCompression: z
      .intersection(
        HlsManifestCompressionSchema,
        z.any().meta({ description: 'When set to gzip, compresses HLS playlist.' }),
      )
      .exactOptional(),
    ManifestDurationFormat: z
      .intersection(
        HlsManifestDurationFormatSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the output manifest should use floating point or integer values for segment duration.',
          }),
      )
      .exactOptional(),
    MinSegmentLength: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Minimum length of MPEG-2 Transport Stream segments in seconds. When set, minimum segment length is enforced by looking ahead and back within the specified range for a nearby avail and extending the segment size if needed.',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        HlsModeSchema,
        z
          .any()
          .meta({
            description:
              'If "vod", all segments are indexed and kept permanently in the destination and manifest. If "live", only the number segments specified in keepSegments and indexNSegments are kept; newer segments replace older segments, which may prevent players from rewinding all the way to the beginning of the event.\n\nVOD mode uses HLS EXT-X-PLAYLIST-TYPE of EVENT while the channel is running, converting it to a "VOD" type manifest on completion of the stream.',
          }),
      )
      .exactOptional(),
    OutputSelection: z
      .intersection(
        HlsOutputSelectionSchema,
        z
          .any()
          .meta({
            description:
              'MANIFESTS_AND_SEGMENTS: Generates manifests (master manifest, if applicable, and media manifests) for this output group.\n\nVARIANT_MANIFESTS_AND_SEGMENTS: Generates media manifests for this output group, but not a master manifest.\n\nSEGMENTS_ONLY: Does not generate any manifests for this output group.',
          }),
      )
      .exactOptional(),
    ProgramDateTime: z
      .intersection(
        HlsProgramDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated using the program date time clock.',
          }),
      )
      .exactOptional(),
    ProgramDateTimeClock: z
      .intersection(
        HlsProgramDateTimeClockSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the algorithm used to drive the HLS EXT-X-PROGRAM-DATE-TIME clock. Options include:\n\nINITIALIZE_FROM_OUTPUT_TIMECODE: The PDT clock is initialized as a function of the first output timecode, then incremented by the EXTINF duration of each encoded segment.\n\nSYSTEM_CLOCK: The PDT clock is initialized as a function of the UTC wall clock, then incremented by the EXTINF duration of each encoded segment. If the PDT clock diverges from the wall clock by more than 500ms, it is resynchronized to the wall clock.',
          }),
      )
      .exactOptional(),
    ProgramDateTimePeriod: z
      .intersection(
        IntegerMin0Max3600Schema,
        z
          .any()
          .meta({
            description: 'Period of insertion of EXT-X-PROGRAM-DATE-TIME entry, in seconds.',
          }),
      )
      .exactOptional(),
    RedundantManifest: z
      .intersection(
        HlsRedundantManifestSchema,
        z
          .any()
          .meta({
            description:
              'ENABLED: The master manifest (.m3u8 file) for each pipeline includes information about both pipelines: first its own media files, then the media files of the other pipeline. This feature allows playout device that support stale manifest detection to switch from one manifest to the other, when the current manifest seems to be stale. There are still two destinations and two master manifests, but both master manifests reference the media files from both pipelines.\n\nDISABLED: The master manifest (.m3u8 file) for each pipeline includes information about its own pipeline only.\n\nFor an HLS output group with MediaPackage as the destination, the DISABLED behavior is always followed. MediaPackage regenerates the manifests it serves to players so a redundant manifest from MediaLive is irrelevant.',
          }),
      )
      .exactOptional(),
    SegmentLength: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Length of MPEG-2 Transport Stream segments to create in seconds. Note that segments will end on the next keyframe after this duration, so actual segment length may be longer.',
          }),
      )
      .exactOptional(),
    SegmentationMode: z
      .intersection(
        HlsSegmentationModeSchema,
        z
          .any()
          .meta({
            description:
              'useInputSegmentation has been deprecated. The configured segment size is always used.',
          }),
      )
      .exactOptional(),
    SegmentsPerSubdirectory: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Number of segments to write to a subdirectory before starting a new one. directoryStructure must be subdirectoryPerStream for this setting to have an effect.',
          }),
      )
      .exactOptional(),
    StreamInfResolution: z
      .intersection(
        HlsStreamInfResolutionSchema,
        z
          .any()
          .meta({
            description:
              'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
          }),
      )
      .exactOptional(),
    TimedMetadataId3Frame: z
      .intersection(
        HlsTimedMetadataId3FrameSchema,
        z.any().meta({ description: 'Indicates ID3 frame that has the timecode.' }),
      )
      .exactOptional(),
    TimedMetadataId3Period: z
      .intersection(
        IntegerMin0Schema,
        z.any().meta({ description: 'Timed Metadata interval in seconds.' }),
      )
      .exactOptional(),
    TimestampDeltaMilliseconds: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description: 'Provides an extra millisecond delta offset to fine tune the timestamps.',
          }),
      )
      .exactOptional(),
    TsFileMode: z
      .intersection(
        HlsTsFileModeSchema,
        z
          .any()
          .meta({
            description:
              'SEGMENTED_FILES: Emit the program as segments - multiple .ts media files.\n\nSINGLE_FILE: Applies only if Mode field is VOD. Emit the program as a single .ts media file. The media manifest includes #EXT-X-BYTERANGE tags to index segments for playback. A typical use for this value is when sending the output to AWS Elemental MediaConvert, which can accept only a single media file. Playback while the channel is running is not guaranteed due to HTTP server caching.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hls Group Settings' })

export type HlsGroupSettings = z.infer<typeof HlsGroupSettingsSchema>

export const MediaPackageGroupSettingsSchema = z
  .object({
    Destination: z.intersection(
      OutputLocationRefSchema,
      z.any().meta({ description: 'MediaPackage channel destination.' }),
    ),
  })
  .meta({ description: 'Media Package Group Settings' })

export type MediaPackageGroupSettings = z.infer<typeof MediaPackageGroupSettingsSchema>

export const SmoothGroupAudioOnlyTimecodeControlSchema = z
  .enum(['PASSTHROUGH', 'USE_CONFIGURED_CLOCK'])
  .meta({ description: 'Smooth Group Audio Only Timecode Control' })

export type SmoothGroupAudioOnlyTimecodeControl = z.infer<
  typeof SmoothGroupAudioOnlyTimecodeControlSchema
>

export const SmoothGroupCertificateModeSchema = z
  .enum(['SELF_SIGNED', 'VERIFY_AUTHENTICITY'])
  .meta({ description: 'Smooth Group Certificate Mode' })

export type SmoothGroupCertificateMode = z.infer<typeof SmoothGroupCertificateModeSchema>

export const SmoothGroupEventIdModeSchema = z
  .enum(['NO_EVENT_ID', 'USE_CONFIGURED', 'USE_TIMESTAMP'])
  .meta({ description: 'Smooth Group Event Id Mode' })

export type SmoothGroupEventIdMode = z.infer<typeof SmoothGroupEventIdModeSchema>

export const SmoothGroupEventStopBehaviorSchema = z
  .enum(['NONE', 'SEND_EOS'])
  .meta({ description: 'Smooth Group Event Stop Behavior' })

export type SmoothGroupEventStopBehavior = z.infer<typeof SmoothGroupEventStopBehaviorSchema>

export const InputLossActionForMsSmoothOutSchema = z
  .enum(['EMIT_OUTPUT', 'PAUSE_OUTPUT'])
  .meta({ description: 'Input Loss Action For Ms Smooth Out' })

export type InputLossActionForMsSmoothOut = z.infer<typeof InputLossActionForMsSmoothOutSchema>

export const SmoothGroupSegmentationModeSchema = z
  .enum(['USE_INPUT_SEGMENTATION', 'USE_SEGMENT_DURATION'])
  .meta({ description: 'Smooth Group Segmentation Mode' })

export type SmoothGroupSegmentationMode = z.infer<typeof SmoothGroupSegmentationModeSchema>

export const IntegerMin0Max10000Schema = z
  .int()
  .min(0)
  .max(10000)
  .meta({ description: 'Placeholder documentation for __integerMin0Max10000' })

export type IntegerMin0Max10000 = z.infer<typeof IntegerMin0Max10000Schema>

export const SmoothGroupSparseTrackTypeSchema = z
  .enum(['NONE', 'SCTE_35', 'SCTE_35_WITHOUT_SEGMENTATION'])
  .meta({ description: 'Smooth Group Sparse Track Type' })

export type SmoothGroupSparseTrackType = z.infer<typeof SmoothGroupSparseTrackTypeSchema>

export const SmoothGroupStreamManifestBehaviorSchema = z
  .enum(['DO_NOT_SEND', 'SEND'])
  .meta({ description: 'Smooth Group Stream Manifest Behavior' })

export type SmoothGroupStreamManifestBehavior = z.infer<
  typeof SmoothGroupStreamManifestBehaviorSchema
>

export const SmoothGroupTimestampOffsetModeSchema = z
  .enum(['USE_CONFIGURED_OFFSET', 'USE_EVENT_START_DATE'])
  .meta({ description: 'Smooth Group Timestamp Offset Mode' })

export type SmoothGroupTimestampOffsetMode = z.infer<typeof SmoothGroupTimestampOffsetModeSchema>

export const MsSmoothGroupSettingsSchema = z
  .object({
    AcquisitionPointId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID to include in each message in the sparse track. Ignored if sparseTrackType is NONE.',
          }),
      )
      .exactOptional(),
    AudioOnlyTimecodeControl: z
      .intersection(
        SmoothGroupAudioOnlyTimecodeControlSchema,
        z
          .any()
          .meta({
            description:
              'If set to passthrough for an audio-only MS Smooth output, the fragment absolute time will be set to the current timecode. This option does not write timecodes to the audio elementary stream.',
          }),
      )
      .exactOptional(),
    CertificateMode: z
      .intersection(
        SmoothGroupCertificateModeSchema,
        z
          .any()
          .meta({
            description:
              'If set to verifyAuthenticity, verify the https certificate chain to a trusted Certificate Authority (CA).  This will cause https outputs to self-signed certificates to fail.',
          }),
      )
      .exactOptional(),
    ConnectionRetryInterval: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of seconds to wait before retrying connection to the IIS server if the connection is lost. Content will be cached during this time and the cache will be be delivered to the IIS server once the connection is re-established.',
          }),
      )
      .exactOptional(),
    Destination: z.intersection(
      OutputLocationRefSchema,
      z
        .any()
        .meta({
          description:
            'Smooth Streaming publish point on an IIS server. Elemental Live acts as a "Push" encoder to IIS.',
        }),
    ),
    EventId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'MS Smooth event ID to be sent to the IIS server.\n\nShould only be specified if eventIdMode is set to useConfigured.',
          }),
      )
      .exactOptional(),
    EventIdMode: z
      .intersection(
        SmoothGroupEventIdModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether or not to send an event ID to the IIS server. If no event ID is sent and the same Live Event is used without changing the publishing point, clients might see cached video from the previous run.\n\nOptions:\n- "useConfigured" - use the value provided in eventId\n- "useTimestamp" - generate and send an event ID based on the current timestamp\n- "noEventId" - do not send an event ID to the IIS server.',
          }),
      )
      .exactOptional(),
    EventStopBehavior: z
      .intersection(
        SmoothGroupEventStopBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to sendEos, send EOS signal to IIS server when stopping the event',
          }),
      )
      .exactOptional(),
    FilecacheDuration: z
      .intersection(
        IntegerMin0Schema,
        z.any().meta({ description: 'Size in seconds of file cache for streaming outputs.' }),
      )
      .exactOptional(),
    FragmentLength: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Length of mp4 fragments to generate (in seconds). Fragment length must be compatible with GOP size and framerate.',
          }),
      )
      .exactOptional(),
    InputLossAction: z
      .intersection(
        InputLossActionForMsSmoothOutSchema,
        z
          .any()
          .meta({ description: 'Parameter that control output group behavior on input loss.' }),
      )
      .exactOptional(),
    NumRetries: z
      .intersection(IntegerMin0Schema, z.any().meta({ description: 'Number of retry attempts.' }))
      .exactOptional(),
    RestartDelay: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Number of seconds before initiating a restart due to output failure, due to exhausting the numRetries on one segment, or exceeding filecacheDuration.',
          }),
      )
      .exactOptional(),
    SegmentationMode: z
      .intersection(
        SmoothGroupSegmentationModeSchema,
        z
          .any()
          .meta({
            description:
              'useInputSegmentation has been deprecated. The configured segment size is always used.',
          }),
      )
      .exactOptional(),
    SendDelayMs: z
      .intersection(
        IntegerMin0Max10000Schema,
        z
          .any()
          .meta({
            description: 'Number of milliseconds to delay the output from the second pipeline.',
          }),
      )
      .exactOptional(),
    SparseTrackType: z
      .intersection(
        SmoothGroupSparseTrackTypeSchema,
        z
          .any()
          .meta({
            description:
              "Identifies the type of data to place in the sparse track:\n- SCTE35: Insert SCTE-35 messages from the source content. With each message, insert an IDR frame to start a new segment.\n- SCTE35_WITHOUT_SEGMENTATION: Insert SCTE-35 messages from the source content. With each message, insert an IDR frame but don't start a new segment.\n- NONE: Don't generate a sparse track for any outputs in this output group.",
          }),
      )
      .exactOptional(),
    StreamManifestBehavior: z
      .intersection(
        SmoothGroupStreamManifestBehaviorSchema,
        z
          .any()
          .meta({
            description:
              "When set to send, send stream manifest so publishing point doesn't start until all streams start.",
          }),
      )
      .exactOptional(),
    TimestampOffset: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Timestamp offset for the event.  Only used if timestampOffsetMode is set to useConfiguredOffset.',
          }),
      )
      .exactOptional(),
    TimestampOffsetMode: z
      .intersection(
        SmoothGroupTimestampOffsetModeSchema,
        z
          .any()
          .meta({
            description:
              'Type of timestamp date offset to use.\n- useEventStartDate: Use the date the event was started as the offset\n- useConfiguredOffset: Use an explicitly configured date as the offset',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ms Smooth Group Settings' })

export type MsSmoothGroupSettings = z.infer<typeof MsSmoothGroupSettingsSchema>

export const MultiplexGroupSettingsSchema = z
  .object({})
  .meta({ description: 'Multiplex Group Settings' })

export type MultiplexGroupSettings = z.infer<typeof MultiplexGroupSettingsSchema>

export const RtmpAdMarkersSchema = z
  .literal('ON_CUE_POINT_SCTE35')
  .meta({ description: 'Rtmp Ad Markers' })

export type RtmpAdMarkers = z.infer<typeof RtmpAdMarkersSchema>

export const ListOfRtmpAdMarkersSchema = z
  .array(RtmpAdMarkersSchema)
  .meta({ description: 'Placeholder documentation for __listOfRtmpAdMarkers' })

export type ListOfRtmpAdMarkers = z.infer<typeof ListOfRtmpAdMarkersSchema>

export const AuthenticationSchemeSchema = z
  .enum(['AKAMAI', 'COMMON'])
  .meta({ description: 'Authentication Scheme' })

export type AuthenticationScheme = z.infer<typeof AuthenticationSchemeSchema>

export const RtmpCacheFullBehaviorSchema = z
  .enum(['DISCONNECT_IMMEDIATELY', 'WAIT_FOR_SERVER'])
  .meta({ description: 'Rtmp Cache Full Behavior' })

export type RtmpCacheFullBehavior = z.infer<typeof RtmpCacheFullBehaviorSchema>

export const IntegerMin30Schema = z
  .int()
  .min(30)
  .meta({ description: 'Placeholder documentation for __integerMin30' })

export type IntegerMin30 = z.infer<typeof IntegerMin30Schema>

export const RtmpCaptionDataSchema = z
  .enum(['ALL', 'FIELD1_608', 'FIELD1_AND_FIELD2_608'])
  .meta({ description: 'Rtmp Caption Data' })

export type RtmpCaptionData = z.infer<typeof RtmpCaptionDataSchema>

export const InputLossActionForRtmpOutSchema = z
  .enum(['EMIT_OUTPUT', 'PAUSE_OUTPUT'])
  .meta({ description: 'Input Loss Action For Rtmp Out' })

export type InputLossActionForRtmpOut = z.infer<typeof InputLossActionForRtmpOutSchema>

export const RtmpGroupSettingsSchema = z
  .object({
    AdMarkers: z
      .intersection(
        ListOfRtmpAdMarkersSchema,
        z
          .any()
          .meta({
            description:
              'Choose the ad marker type for this output group. MediaLive will create a message based on the content of each SCTE-35 message, format it for that marker type, and insert it in the datastream.',
          }),
      )
      .exactOptional(),
    AuthenticationScheme: z
      .intersection(
        AuthenticationSchemeSchema,
        z.any().meta({ description: 'Authentication scheme to use when connecting with CDN' }),
      )
      .exactOptional(),
    CacheFullBehavior: z
      .intersection(
        RtmpCacheFullBehaviorSchema,
        z
          .any()
          .meta({
            description:
              "Controls behavior when content cache fills up. If remote origin server stalls the RTMP connection and does not accept content fast enough the 'Media Cache' will fill up. When the cache reaches the duration specified by cacheLength the cache will stop accepting new content. If set to disconnectImmediately, the RTMP output will force a disconnect. Clear the media cache, and reconnect after restartDelay seconds. If set to waitForServer, the RTMP output will wait up to 5 minutes to allow the origin server to begin accepting data again.",
          }),
      )
      .exactOptional(),
    CacheLength: z
      .intersection(
        IntegerMin30Schema,
        z
          .any()
          .meta({ description: 'Cache length, in seconds, is used to calculate buffer size.' }),
      )
      .exactOptional(),
    CaptionData: z
      .intersection(
        RtmpCaptionDataSchema,
        z
          .any()
          .meta({
            description:
              "Controls the types of data that passes to onCaptionInfo outputs.  If set to 'all' then 608 and 708 carried DTVCC data will be passed.  If set to 'field1AndField2608' then DTVCC data will be stripped out, but 608 data from both fields will be passed. If set to 'field1608' then only the data carried in 608 from field 1 video will be passed.",
          }),
      )
      .exactOptional(),
    InputLossAction: z
      .intersection(
        InputLossActionForRtmpOutSchema,
        z
          .any()
          .meta({
            description:
              'Controls the behavior of this RTMP group if input becomes unavailable.\n\n- emitOutput: Emit a slate until input returns.\n- pauseOutput: Stop transmitting data until input returns. This does not close the underlying RTMP connection.',
          }),
      )
      .exactOptional(),
    RestartDelay: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Rtmp Group Settings' })

export type RtmpGroupSettings = z.infer<typeof RtmpGroupSettingsSchema>

export const InputLossActionForUdpOutSchema = z
  .enum(['DROP_PROGRAM', 'DROP_TS', 'EMIT_PROGRAM'])
  .meta({ description: 'Input Loss Action For Udp Out' })

export type InputLossActionForUdpOut = z.infer<typeof InputLossActionForUdpOutSchema>

export const UdpTimedMetadataId3FrameSchema = z
  .enum(['NONE', 'PRIV', 'TDRL'])
  .meta({ description: 'Udp Timed Metadata Id3 Frame' })

export type UdpTimedMetadataId3Frame = z.infer<typeof UdpTimedMetadataId3FrameSchema>

export const UdpGroupSettingsSchema = z
  .object({
    InputLossAction: z
      .intersection(
        InputLossActionForUdpOutSchema,
        z
          .any()
          .meta({
            description:
              'Specifies behavior of last resort when input video is lost, and no more backup inputs are available. When dropTs is selected the entire transport stream will stop being emitted.  When dropProgram is selected the program can be dropped from the transport stream (and replaced with null packets to meet the TS bitrate requirement).  Or, when emitProgram is chosen the transport stream will continue to be produced normally with repeat frames, black frames, or slate frames substituted for the absent input video.',
          }),
      )
      .exactOptional(),
    TimedMetadataId3Frame: z
      .intersection(
        UdpTimedMetadataId3FrameSchema,
        z.any().meta({ description: 'Indicates ID3 frame that has the timecode.' }),
      )
      .exactOptional(),
    TimedMetadataId3Period: z
      .intersection(
        IntegerMin0Schema,
        z.any().meta({ description: 'Timed Metadata interval in seconds.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Udp Group Settings' })

export type UdpGroupSettings = z.infer<typeof UdpGroupSettingsSchema>

export const OutputGroupSettingsSchema = z
  .object({
    ArchiveGroupSettings: z.intersection(ArchiveGroupSettingsSchema, z.any()).exactOptional(),
    FrameCaptureGroupSettings: z
      .intersection(FrameCaptureGroupSettingsSchema, z.any())
      .exactOptional(),
    HlsGroupSettings: z.intersection(HlsGroupSettingsSchema, z.any()).exactOptional(),
    MediaPackageGroupSettings: z
      .intersection(MediaPackageGroupSettingsSchema, z.any())
      .exactOptional(),
    MsSmoothGroupSettings: z.intersection(MsSmoothGroupSettingsSchema, z.any()).exactOptional(),
    MultiplexGroupSettings: z.intersection(MultiplexGroupSettingsSchema, z.any()).exactOptional(),
    RtmpGroupSettings: z.intersection(RtmpGroupSettingsSchema, z.any()).exactOptional(),
    UdpGroupSettings: z.intersection(UdpGroupSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Output Group Settings' })

export type OutputGroupSettings = z.infer<typeof OutputGroupSettingsSchema>

export const StringMin1Max255Schema = z
  .string()
  .min(1)
  .max(255)
  .meta({ description: 'Placeholder documentation for __stringMin1Max255' })

export type StringMin1Max255 = z.infer<typeof StringMin1Max255Schema>

export const M2tsAbsentInputAudioBehaviorSchema = z
  .enum(['DROP', 'ENCODE_SILENCE'])
  .meta({ description: 'M2ts Absent Input Audio Behavior' })

export type M2tsAbsentInputAudioBehavior = z.infer<typeof M2tsAbsentInputAudioBehaviorSchema>

export const M2tsAribSchema = z.enum(['DISABLED', 'ENABLED']).meta({ description: 'M2ts Arib' })

export type M2tsArib = z.infer<typeof M2tsAribSchema>

export const M2tsAribCaptionsPidControlSchema = z
  .enum(['AUTO', 'USE_CONFIGURED'])
  .meta({ description: 'M2ts Arib Captions Pid Control' })

export type M2tsAribCaptionsPidControl = z.infer<typeof M2tsAribCaptionsPidControlSchema>

export const M2tsAudioBufferModelSchema = z
  .enum(['ATSC', 'DVB'])
  .meta({ description: 'M2ts Audio Buffer Model' })

export type M2tsAudioBufferModel = z.infer<typeof M2tsAudioBufferModelSchema>

export const M2tsAudioStreamTypeSchema = z
  .enum(['ATSC', 'DVB'])
  .meta({ description: 'M2ts Audio Stream Type' })

export type M2tsAudioStreamType = z.infer<typeof M2tsAudioStreamTypeSchema>

export const M2tsBufferModelSchema = z
  .enum(['MULTIPLEX', 'NONE'])
  .meta({ description: 'M2ts Buffer Model' })

export type M2tsBufferModel = z.infer<typeof M2tsBufferModelSchema>

export const M2tsCcDescriptorSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'M2ts Cc Descriptor' })

export type M2tsCcDescriptor = z.infer<typeof M2tsCcDescriptorSchema>

export const IntegerMin0Max65536Schema = z
  .int()
  .min(0)
  .max(65536)
  .meta({ description: 'Placeholder documentation for __integerMin0Max65536' })

export type IntegerMin0Max65536 = z.infer<typeof IntegerMin0Max65536Schema>

export const StringMin1Max256Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({ description: 'Placeholder documentation for __stringMin1Max256' })

export type StringMin1Max256 = z.infer<typeof StringMin1Max256Schema>

export const IntegerMin25Max10000Schema = z
  .int()
  .min(25)
  .max(10000)
  .meta({ description: 'Placeholder documentation for __integerMin25Max10000' })

export type IntegerMin25Max10000 = z.infer<typeof IntegerMin25Max10000Schema>

export const DvbNitSettingsSchema = z
  .object({
    NetworkId: z.intersection(
      IntegerMin0Max65536Schema,
      z
        .any()
        .meta({ description: 'The numeric value placed in the Network Information Table (NIT).' }),
    ),
    NetworkName: z.intersection(
      StringMin1Max256Schema,
      z
        .any()
        .meta({
          description:
            'The network name text placed in the networkNameDescriptor inside the Network Information Table. Maximum length is 256 characters.',
        }),
    ),
    RepInterval: z
      .intersection(
        IntegerMin25Max10000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DVB Network Information Table (NIT)' })

export type DvbNitSettings = z.infer<typeof DvbNitSettingsSchema>

export const DvbSdtOutputSdtSchema = z
  .enum(['SDT_FOLLOW', 'SDT_FOLLOW_IF_PRESENT', 'SDT_MANUAL', 'SDT_NONE'])
  .meta({ description: 'Dvb Sdt Output Sdt' })

export type DvbSdtOutputSdt = z.infer<typeof DvbSdtOutputSdtSchema>

export const IntegerMin25Max2000Schema = z
  .int()
  .min(25)
  .max(2000)
  .meta({ description: 'Placeholder documentation for __integerMin25Max2000' })

export type IntegerMin25Max2000 = z.infer<typeof IntegerMin25Max2000Schema>

export const DvbSdtSettingsSchema = z
  .object({
    OutputSdt: z
      .intersection(
        DvbSdtOutputSdtSchema,
        z
          .any()
          .meta({
            description:
              'Selects method of inserting SDT information into output stream. The sdtFollow setting copies SDT information from input stream to output stream. The sdtFollowIfPresent setting copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. The sdtManual setting means user will enter the SDT information. The sdtNone setting means output stream will not contain SDT information.',
          }),
      )
      .exactOptional(),
    RepInterval: z
      .intersection(
        IntegerMin25Max2000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
    ServiceName: z
      .intersection(
        StringMin1Max256Schema,
        z
          .any()
          .meta({
            description:
              'The service name placed in the serviceDescriptor in the Service Description Table. Maximum length is 256 characters.',
          }),
      )
      .exactOptional(),
    ServiceProviderName: z
      .intersection(
        StringMin1Max256Schema,
        z
          .any()
          .meta({
            description:
              'The service provider name placed in the serviceDescriptor in the Service Description Table. Maximum length is 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DVB Service Description Table (SDT)' })

export type DvbSdtSettings = z.infer<typeof DvbSdtSettingsSchema>

export const IntegerMin1000Max30000Schema = z
  .int()
  .min(1000)
  .max(30000)
  .meta({ description: 'Placeholder documentation for __integerMin1000Max30000' })

export type IntegerMin1000Max30000 = z.infer<typeof IntegerMin1000Max30000Schema>

export const DvbTdtSettingsSchema = z
  .object({
    RepInterval: z
      .intersection(
        IntegerMin1000Max30000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DVB Time and Date Table (SDT)' })

export type DvbTdtSettings = z.infer<typeof DvbTdtSettingsSchema>

export const M2tsEbifControlSchema = z
  .enum(['NONE', 'PASSTHROUGH'])
  .meta({ description: 'M2ts Ebif Control' })

export type M2tsEbifControl = z.infer<typeof M2tsEbifControlSchema>

export const M2tsAudioIntervalSchema = z
  .enum(['VIDEO_AND_FIXED_INTERVALS', 'VIDEO_INTERVAL'])
  .meta({ description: 'M2ts Audio Interval' })

export type M2tsAudioInterval = z.infer<typeof M2tsAudioIntervalSchema>

export const M2tsEbpPlacementSchema = z
  .enum(['VIDEO_AND_AUDIO_PIDS', 'VIDEO_PID'])
  .meta({ description: 'M2ts Ebp Placement' })

export type M2tsEbpPlacement = z.infer<typeof M2tsEbpPlacementSchema>

export const M2tsEsRateInPesSchema = z
  .enum(['EXCLUDE', 'INCLUDE'])
  .meta({ description: 'M2ts Es Rate In Pes' })

export type M2tsEsRateInPes = z.infer<typeof M2tsEsRateInPesSchema>

export const DoubleMin0Schema = z
  .number()
  .meta({ description: 'Placeholder documentation for __doubleMin0' })

export type DoubleMin0 = z.infer<typeof DoubleMin0Schema>

export const M2tsKlvSchema = z.enum(['NONE', 'PASSTHROUGH']).meta({ description: 'M2ts Klv' })

export type M2tsKlv = z.infer<typeof M2tsKlvSchema>

export const M2tsNielsenId3BehaviorSchema = z
  .enum(['NO_PASSTHROUGH', 'PASSTHROUGH'])
  .meta({ description: 'M2ts Nielsen Id3 Behavior' })

export type M2tsNielsenId3Behavior = z.infer<typeof M2tsNielsenId3BehaviorSchema>

export const IntegerMin0Max1000Schema = z
  .int()
  .min(0)
  .max(1000)
  .meta({ description: 'Placeholder documentation for __integerMin0Max1000' })

export type IntegerMin0Max1000 = z.infer<typeof IntegerMin0Max1000Schema>

export const M2tsPcrControlSchema = z
  .enum(['CONFIGURED_PCR_PERIOD', 'PCR_EVERY_PES_PACKET'])
  .meta({ description: 'M2ts Pcr Control' })

export type M2tsPcrControl = z.infer<typeof M2tsPcrControlSchema>

export const IntegerMin0Max500Schema = z
  .int()
  .min(0)
  .max(500)
  .meta({ description: 'Placeholder documentation for __integerMin0Max500' })

export type IntegerMin0Max500 = z.infer<typeof IntegerMin0Max500Schema>

export const IntegerMin0Max65535Schema = z
  .int()
  .min(0)
  .max(65535)
  .meta({ description: 'Placeholder documentation for __integerMin0Max65535' })

export type IntegerMin0Max65535 = z.infer<typeof IntegerMin0Max65535Schema>

export const M2tsRateModeSchema = z.enum(['CBR', 'VBR']).meta({ description: 'M2ts Rate Mode' })

export type M2tsRateMode = z.infer<typeof M2tsRateModeSchema>

export const M2tsScte35ControlSchema = z
  .enum(['NONE', 'PASSTHROUGH'])
  .meta({ description: 'M2ts Scte35 Control' })

export type M2tsScte35Control = z.infer<typeof M2tsScte35ControlSchema>

export const M2tsSegmentationMarkersSchema = z
  .enum(['EBP', 'EBP_LEGACY', 'NONE', 'PSI_SEGSTART', 'RAI_ADAPT', 'RAI_SEGSTART'])
  .meta({ description: 'M2ts Segmentation Markers' })

export type M2tsSegmentationMarkers = z.infer<typeof M2tsSegmentationMarkersSchema>

export const M2tsSegmentationStyleSchema = z
  .enum(['MAINTAIN_CADENCE', 'RESET_CADENCE'])
  .meta({ description: 'M2ts Segmentation Style' })

export type M2tsSegmentationStyle = z.infer<typeof M2tsSegmentationStyleSchema>

export const DoubleMin1Schema = z
  .number()
  .meta({ description: 'Placeholder documentation for __doubleMin1' })

export type DoubleMin1 = z.infer<typeof DoubleMin1Schema>

export const M2tsTimedMetadataBehaviorSchema = z
  .enum(['NO_PASSTHROUGH', 'PASSTHROUGH'])
  .meta({ description: 'M2ts Timed Metadata Behavior' })

export type M2tsTimedMetadataBehavior = z.infer<typeof M2tsTimedMetadataBehaviorSchema>

export const DoubleMin0Max5000Schema = z
  .number()
  .meta({ description: 'Placeholder documentation for __doubleMin0Max5000' })

export type DoubleMin0Max5000 = z.infer<typeof DoubleMin0Max5000Schema>

export const M2tsSettingsSchema = z
  .object({
    AbsentInputAudioBehavior: z
      .intersection(
        M2tsAbsentInputAudioBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to drop, output audio streams will be removed from the program if the selected input audio stream is removed from the input. This allows the output audio configuration to dynamically change based on input configuration. If this is set to encodeSilence, all output audio streams will output encoded silence when not connected to an active input stream.',
          }),
      )
      .exactOptional(),
    Arib: z
      .intersection(
        M2tsAribSchema,
        z
          .any()
          .meta({
            description:
              'When set to enabled, uses ARIB-compliant field muxing and removes video descriptor.',
          }),
      )
      .exactOptional(),
    AribCaptionsPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for ARIB Captions in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    AribCaptionsPidControl: z
      .intersection(
        M2tsAribCaptionsPidControlSchema,
        z
          .any()
          .meta({
            description:
              'If set to auto, pid number used for ARIB Captions will be auto-selected from unused pids.  If set to useConfigured, ARIB Captions will be on the configured pid number.',
          }),
      )
      .exactOptional(),
    AudioBufferModel: z
      .intersection(
        M2tsAudioBufferModelSchema,
        z
          .any()
          .meta({
            description:
              'When set to dvb, uses DVB buffer model for Dolby Digital audio.  When set to atsc, the ATSC model is used.',
          }),
      )
      .exactOptional(),
    AudioFramesPerPes: z
      .intersection(
        IntegerMin0Schema,
        z.any().meta({ description: 'The number of audio frames to insert for each PES packet.' }),
      )
      .exactOptional(),
    AudioPids: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    AudioStreamType: z
      .intersection(
        M2tsAudioStreamTypeSchema,
        z
          .any()
          .meta({
            description:
              'When set to atsc, uses stream type = 0x81 for AC3 and stream type = 0x87 for EAC3. When set to dvb, uses stream type = 0x06.',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'The output bitrate of the transport stream in bits per second. Setting to 0 lets the muxer automatically determine the appropriate bitrate.',
          }),
      )
      .exactOptional(),
    BufferModel: z
      .intersection(
        M2tsBufferModelSchema,
        z
          .any()
          .meta({
            description:
              'Controls the timing accuracy for output network traffic. Leave as MULTIPLEX to ensure accurate network packet timing. Or set to NONE, which might result in lower latency but will result in more variability in output network packet timing. This variability might cause interruptions, jitter, or bursty behavior in your playback or receiving devices.',
          }),
      )
      .exactOptional(),
    CcDescriptor: z
      .intersection(
        M2tsCcDescriptorSchema,
        z
          .any()
          .meta({ description: 'When set to enabled, generates captionServiceDescriptor in PMT.' }),
      )
      .exactOptional(),
    DvbNitSettings: z
      .intersection(
        DvbNitSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Inserts DVB Network Information Table (NIT) at the specified table repetition interval.',
          }),
      )
      .exactOptional(),
    DvbSdtSettings: z
      .intersection(
        DvbSdtSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Inserts DVB Service Description Table (SDT) at the specified table repetition interval.',
          }),
      )
      .exactOptional(),
    DvbSubPids: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for input source DVB Subtitle data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    DvbTdtSettings: z
      .intersection(
        DvbTdtSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Inserts DVB Time and Date Table (TDT) at the specified table repetition interval.',
          }),
      )
      .exactOptional(),
    DvbTeletextPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for input source DVB Teletext data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    Ebif: z
      .intersection(
        M2tsEbifControlSchema,
        z
          .any()
          .meta({
            description:
              'If set to passthrough, passes any EBIF data from the input source to this output.',
          }),
      )
      .exactOptional(),
    EbpAudioInterval: z
      .intersection(
        M2tsAudioIntervalSchema,
        z
          .any()
          .meta({
            description:
              'When videoAndFixedIntervals is selected, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. Only available when EBP Cablelabs segmentation markers are selected.  Partitions 1 and 2 will always follow the video interval.',
          }),
      )
      .exactOptional(),
    EbpLookaheadMs: z
      .intersection(
        IntegerMin0Max10000Schema,
        z
          .any()
          .meta({
            description:
              'When set, enforces that Encoder Boundary Points do not come within the specified time interval of each other by looking ahead at input video. If another EBP is going to come in within the specified time interval, the current EBP is not emitted, and the segment is "stretched" to the next marker.  The lookahead value does not add latency to the system. The Live Event must be configured elsewhere to create sufficient latency to make the lookahead accurate.',
          }),
      )
      .exactOptional(),
    EbpPlacement: z
      .intersection(
        M2tsEbpPlacementSchema,
        z
          .any()
          .meta({
            description:
              'Controls placement of EBP on Audio PIDs. If set to videoAndAudioPids, EBP markers will be placed on the video PID and all audio PIDs.  If set to videoPid, EBP markers will be placed on only the video PID.',
          }),
      )
      .exactOptional(),
    EcmPid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This field is unused and deprecated.' }),
      )
      .exactOptional(),
    EsRateInPes: z
      .intersection(
        M2tsEsRateInPesSchema,
        z.any().meta({ description: 'Include or exclude the ES Rate field in the PES header.' }),
      )
      .exactOptional(),
    EtvPlatformPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for input source ETV Platform data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    EtvSignalPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for input source ETV Signal data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    FragmentTime: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description: 'The length in seconds of each fragment. Only used with EBP markers.',
          }),
      )
      .exactOptional(),
    Klv: z
      .intersection(
        M2tsKlvSchema,
        z
          .any()
          .meta({
            description:
              'If set to passthrough, passes any KLV data from the input source to this output.',
          }),
      )
      .exactOptional(),
    KlvDataPids: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for input source KLV data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    NielsenId3Behavior: z
      .intersection(
        M2tsNielsenId3BehaviorSchema,
        z
          .any()
          .meta({
            description:
              'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
          }),
      )
      .exactOptional(),
    NullPacketBitrate: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description:
              'Value in bits per second of extra null packets to insert into the transport stream. This can be used if a downstream encryption system requires periodic null packets.',
          }),
      )
      .exactOptional(),
    PatInterval: z
      .intersection(
        IntegerMin0Max1000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.  Valid values are 0, 10..1000.',
          }),
      )
      .exactOptional(),
    PcrControl: z
      .intersection(
        M2tsPcrControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
          }),
      )
      .exactOptional(),
    PcrPeriod: z
      .intersection(
        IntegerMin0Max500Schema,
        z
          .any()
          .meta({
            description:
              'Maximum time in milliseconds between Program Clock Reference (PCRs) inserted into the transport stream.',
          }),
      )
      .exactOptional(),
    PcrPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    PmtInterval: z
      .intersection(
        IntegerMin0Max1000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream. Valid values are 0, 10..1000.',
          }),
      )
      .exactOptional(),
    PmtPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered as a decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    ProgramNum: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({ description: 'The value of the program number field in the Program Map Table.' }),
      )
      .exactOptional(),
    RateMode: z
      .intersection(
        M2tsRateModeSchema,
        z
          .any()
          .meta({
            description:
              'When vbr, does not insert null packets into transport stream to fill specified bitrate. The bitrate setting acts as the maximum bitrate when vbr is set.',
          }),
      )
      .exactOptional(),
    Scte27Pids: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for input source SCTE-27 data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    Scte35Control: z
      .intersection(
        M2tsScte35ControlSchema,
        z
          .any()
          .meta({
            description: 'Optionally pass SCTE-35 signals from the input source to this output.',
          }),
      )
      .exactOptional(),
    Scte35Pid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    SegmentationMarkers: z
      .intersection(
        M2tsSegmentationMarkersSchema,
        z
          .any()
          .meta({
            description:
              'Inserts segmentation markers at each segmentationTime period. raiSegstart sets the Random Access Indicator bit in the adaptation field. raiAdapt sets the RAI bit and adds the current timecode in the private data bytes. psiSegstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebpLegacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
          }),
      )
      .exactOptional(),
    SegmentationStyle: z
      .intersection(
        M2tsSegmentationStyleSchema,
        z
          .any()
          .meta({
            description:
              'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted.\n\nWhen a segmentation style of "resetCadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of $segmentationTime seconds.\n\nWhen a segmentation style of "maintainCadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentationTime seconds. Note that EBP lookahead is a slight exception to this rule.',
          }),
      )
      .exactOptional(),
    SegmentationTime: z
      .intersection(
        DoubleMin1Schema,
        z
          .any()
          .meta({
            description:
              'The length in seconds of each segment. Required unless markers is set to _none_.',
          }),
      )
      .exactOptional(),
    TimedMetadataBehavior: z
      .intersection(
        M2tsTimedMetadataBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to passthrough, timed metadata will be passed through from input to output.',
          }),
      )
      .exactOptional(),
    TimedMetadataPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    TransportStreamId: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description: 'The value of the transport stream ID field in the Program Map Table.',
          }),
      )
      .exactOptional(),
    VideoPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    Scte35PrerollPullupMilliseconds: z
      .intersection(
        DoubleMin0Max5000Schema,
        z
          .any()
          .meta({
            description:
              "Defines the amount SCTE-35 preroll will be increased (in milliseconds) on the output. Preroll is the amount of time between the presence of a SCTE-35 indication in a transport stream and the PTS of the video frame it references. Zero means don't add pullup (it doesn't mean set the preroll to zero). Negative pullup is not supported, which means that you can't make the preroll shorter. Be aware that latency in the output will increase by the pullup amount.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'M2ts Settings' })

export type M2tsSettings = z.infer<typeof M2tsSettingsSchema>

export const RawSettingsSchema = z.object({}).meta({ description: 'Raw Settings' })

export type RawSettings = z.infer<typeof RawSettingsSchema>

export const ArchiveContainerSettingsSchema = z
  .object({
    M2tsSettings: z.intersection(M2tsSettingsSchema, z.any()).exactOptional(),
    RawSettings: z.intersection(RawSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Archive Container Settings' })

export type ArchiveContainerSettings = z.infer<typeof ArchiveContainerSettingsSchema>

export const ArchiveOutputSettingsSchema = z
  .object({
    ContainerSettings: z.intersection(
      ArchiveContainerSettingsSchema,
      z.any().meta({ description: 'Settings specific to the container type of the file.' }),
    ),
    Extension: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Output file extension. If excluded, this will be auto-selected from the container type.',
          }),
      )
      .exactOptional(),
    NameModifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'String concatenated to the end of the destination filename.  Required for multiple outputs of the same type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Archive Output Settings' })

export type ArchiveOutputSettings = z.infer<typeof ArchiveOutputSettingsSchema>

export const FrameCaptureOutputSettingsSchema = z
  .object({
    NameModifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Required if the output group contains more than one output. This modifier forms part of the output file name.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Frame Capture Output Settings' })

export type FrameCaptureOutputSettings = z.infer<typeof FrameCaptureOutputSettingsSchema>

export const HlsH265PackagingTypeSchema = z
  .enum(['HEV1', 'HVC1'])
  .meta({ description: 'Hls H265 Packaging Type' })

export type HlsH265PackagingType = z.infer<typeof HlsH265PackagingTypeSchema>

export const AudioOnlyHlsTrackTypeSchema = z
  .enum([
    'ALTERNATE_AUDIO_AUTO_SELECT',
    'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT',
    'ALTERNATE_AUDIO_NOT_AUTO_SELECT',
    'AUDIO_ONLY_VARIANT_STREAM',
  ])
  .meta({ description: 'Audio Only Hls Track Type' })

export type AudioOnlyHlsTrackType = z.infer<typeof AudioOnlyHlsTrackTypeSchema>

export const AudioOnlyHlsSegmentTypeSchema = z
  .enum(['AAC', 'FMP4'])
  .meta({ description: 'Audio Only Hls Segment Type' })

export type AudioOnlyHlsSegmentType = z.infer<typeof AudioOnlyHlsSegmentTypeSchema>

export const AudioOnlyHlsSettingsSchema = z
  .object({
    AudioGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the group to which the audio Rendition belongs.' }),
      )
      .exactOptional(),
    AudioOnlyImage: z
      .intersection(
        InputLocationSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Specifies the .jpg or .png image to use as the cover art for an audio-only output. We recommend a low bit-size file because the image increases the output audio bandwidth.\n\nThe image is attached to the audio as an ID3 tag, frame type APIC, picture type 0x10, as per the "ID3 tag version 2.4.0 - Native Frames" standard.',
          }),
      )
      .exactOptional(),
    AudioTrackType: z
      .intersection(
        AudioOnlyHlsTrackTypeSchema,
        z
          .any()
          .meta({
            description:
              'Four types of audio-only tracks are supported:\n\nAudio-Only Variant Stream\nThe client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest.\n\nAlternate Audio, Auto Select, Default\nAlternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES\n\nAlternate Audio, Auto Select, Not Default\nAlternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES\n\nAlternate Audio, not Auto Select\nAlternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
          }),
      )
      .exactOptional(),
    SegmentType: z
      .intersection(
        AudioOnlyHlsSegmentTypeSchema,
        z.any().meta({ description: 'Specifies the segment type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Audio Only Hls Settings' })

export type AudioOnlyHlsSettings = z.infer<typeof AudioOnlyHlsSettingsSchema>

export const Fmp4NielsenId3BehaviorSchema = z
  .enum(['NO_PASSTHROUGH', 'PASSTHROUGH'])
  .meta({ description: 'Fmp4 Nielsen Id3 Behavior' })

export type Fmp4NielsenId3Behavior = z.infer<typeof Fmp4NielsenId3BehaviorSchema>

export const Fmp4TimedMetadataBehaviorSchema = z
  .enum(['NO_PASSTHROUGH', 'PASSTHROUGH'])
  .meta({ description: 'Fmp4 Timed Metadata Behavior' })

export type Fmp4TimedMetadataBehavior = z.infer<typeof Fmp4TimedMetadataBehaviorSchema>

export const Fmp4HlsSettingsSchema = z
  .object({
    AudioRenditionSets: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
          }),
      )
      .exactOptional(),
    NielsenId3Behavior: z
      .intersection(
        Fmp4NielsenId3BehaviorSchema,
        z
          .any()
          .meta({
            description:
              'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
          }),
      )
      .exactOptional(),
    TimedMetadataBehavior: z
      .intersection(
        Fmp4TimedMetadataBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to passthrough, timed metadata is passed through from input to output.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Fmp4 Hls Settings' })

export type Fmp4HlsSettings = z.infer<typeof Fmp4HlsSettingsSchema>

export const FrameCaptureHlsSettingsSchema = z
  .object({})
  .meta({ description: 'Frame Capture Hls Settings' })

export type FrameCaptureHlsSettings = z.infer<typeof FrameCaptureHlsSettingsSchema>

export const M3u8NielsenId3BehaviorSchema = z
  .enum(['NO_PASSTHROUGH', 'PASSTHROUGH'])
  .meta({ description: 'M3u8 Nielsen Id3 Behavior' })

export type M3u8NielsenId3Behavior = z.infer<typeof M3u8NielsenId3BehaviorSchema>

export const M3u8PcrControlSchema = z
  .enum(['CONFIGURED_PCR_PERIOD', 'PCR_EVERY_PES_PACKET'])
  .meta({ description: 'M3u8 Pcr Control' })

export type M3u8PcrControl = z.infer<typeof M3u8PcrControlSchema>

export const M3u8Scte35BehaviorSchema = z
  .enum(['NO_PASSTHROUGH', 'PASSTHROUGH'])
  .meta({ description: 'M3u8 Scte35 Behavior' })

export type M3u8Scte35Behavior = z.infer<typeof M3u8Scte35BehaviorSchema>

export const M3u8TimedMetadataBehaviorSchema = z
  .enum(['NO_PASSTHROUGH', 'PASSTHROUGH'])
  .meta({ description: 'M3u8 Timed Metadata Behavior' })

export type M3u8TimedMetadataBehavior = z.infer<typeof M3u8TimedMetadataBehaviorSchema>

export const M3u8SettingsSchema = z
  .object({
    AudioFramesPerPes: z
      .intersection(
        IntegerMin0Schema,
        z.any().meta({ description: 'The number of audio frames to insert for each PES packet.' }),
      )
      .exactOptional(),
    AudioPids: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.',
          }),
      )
      .exactOptional(),
    EcmPid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This parameter is unused and deprecated.' }),
      )
      .exactOptional(),
    NielsenId3Behavior: z
      .intersection(
        M3u8NielsenId3BehaviorSchema,
        z
          .any()
          .meta({
            description:
              'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
          }),
      )
      .exactOptional(),
    PatInterval: z
      .intersection(
        IntegerMin0Max1000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream. A value of \\"0\\" writes out the PMT once per segment file.',
          }),
      )
      .exactOptional(),
    PcrControl: z
      .intersection(
        M3u8PcrControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
          }),
      )
      .exactOptional(),
    PcrPeriod: z
      .intersection(
        IntegerMin0Max500Schema,
        z
          .any()
          .meta({
            description:
              'Maximum time in milliseconds between Program Clock References (PCRs) inserted into the transport stream.',
          }),
      )
      .exactOptional(),
    PcrPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID. Can be entered as a decimal or hexadecimal value.',
          }),
      )
      .exactOptional(),
    PmtInterval: z
      .intersection(
        IntegerMin0Max1000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream. A value of \\"0\\" writes out the PMT once per segment file.',
          }),
      )
      .exactOptional(),
    PmtPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered as a decimal or hexadecimal value.',
          }),
      )
      .exactOptional(),
    ProgramNum: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({ description: 'The value of the program number field in the Program Map Table.' }),
      )
      .exactOptional(),
    Scte35Behavior: z
      .intersection(
        M3u8Scte35BehaviorSchema,
        z
          .any()
          .meta({
            description:
              'If set to passthrough, passes any SCTE-35 signals from the input source to this output.',
          }),
      )
      .exactOptional(),
    Scte35Pid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a decimal or hexadecimal value.',
          }),
      )
      .exactOptional(),
    TimedMetadataBehavior: z
      .intersection(
        M3u8TimedMetadataBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'When set to passthrough, timed metadata is passed through from input to output.',
          }),
      )
      .exactOptional(),
    TimedMetadataPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
          }),
      )
      .exactOptional(),
    TransportStreamId: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description: 'The value of the transport stream ID field in the Program Map Table.',
          }),
      )
      .exactOptional(),
    VideoPid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered as a decimal or hexadecimal value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings information for the .m3u8 container' })

export type M3u8Settings = z.infer<typeof M3u8SettingsSchema>

export const StandardHlsSettingsSchema = z
  .object({
    AudioRenditionSets: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
          }),
      )
      .exactOptional(),
    M3u8Settings: z.intersection(M3u8SettingsSchema, z.any()),
  })
  .meta({ description: 'Standard Hls Settings' })

export type StandardHlsSettings = z.infer<typeof StandardHlsSettingsSchema>

export const HlsSettingsSchema = z
  .object({
    AudioOnlyHlsSettings: z.intersection(AudioOnlyHlsSettingsSchema, z.any()).exactOptional(),
    Fmp4HlsSettings: z.intersection(Fmp4HlsSettingsSchema, z.any()).exactOptional(),
    FrameCaptureHlsSettings: z.intersection(FrameCaptureHlsSettingsSchema, z.any()).exactOptional(),
    StandardHlsSettings: z.intersection(StandardHlsSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Hls Settings' })

export type HlsSettings = z.infer<typeof HlsSettingsSchema>

export const HlsOutputSettingsSchema = z
  .object({
    H265PackagingType: z
      .intersection(
        HlsH265PackagingTypeSchema,
        z
          .any()
          .meta({
            description:
              'Only applicable when this output is referencing an H.265 video description.\nSpecifies whether MP4 segments should be packaged as HEV1 or HVC1.',
          }),
      )
      .exactOptional(),
    HlsSettings: z.intersection(
      HlsSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Settings regarding the underlying stream. These settings are different for audio-only outputs.',
        }),
    ),
    NameModifier: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'String concatenated to the end of the destination filename. Accepts \\"Format Identifiers\\":#formatIdentifierParameters.',
          }),
      )
      .exactOptional(),
    SegmentModifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'String concatenated to end of segment filenames.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hls Output Settings' })

export type HlsOutputSettings = z.infer<typeof HlsOutputSettingsSchema>

export const MediaPackageOutputSettingsSchema = z
  .object({})
  .meta({ description: 'Media Package Output Settings' })

export type MediaPackageOutputSettings = z.infer<typeof MediaPackageOutputSettingsSchema>

export const MsSmoothH265PackagingTypeSchema = z
  .enum(['HEV1', 'HVC1'])
  .meta({ description: 'Ms Smooth H265 Packaging Type' })

export type MsSmoothH265PackagingType = z.infer<typeof MsSmoothH265PackagingTypeSchema>

export const MsSmoothOutputSettingsSchema = z
  .object({
    H265PackagingType: z
      .intersection(
        MsSmoothH265PackagingTypeSchema,
        z
          .any()
          .meta({
            description:
              'Only applicable when this output is referencing an H.265 video description.\nSpecifies whether MP4 segments should be packaged as HEV1 or HVC1.',
          }),
      )
      .exactOptional(),
    NameModifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'String concatenated to the end of the destination filename.  Required for multiple outputs of the same type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ms Smooth Output Settings' })

export type MsSmoothOutputSettings = z.infer<typeof MsSmoothOutputSettingsSchema>

export const MultiplexOutputSettingsSchema = z
  .object({
    Destination: z.intersection(
      OutputLocationRefSchema,
      z.any().meta({ description: 'Destination is a Multiplex.' }),
    ),
  })
  .meta({ description: 'Multiplex Output Settings' })

export type MultiplexOutputSettings = z.infer<typeof MultiplexOutputSettingsSchema>

export const RtmpOutputCertificateModeSchema = z
  .enum(['SELF_SIGNED', 'VERIFY_AUTHENTICITY'])
  .meta({ description: 'Rtmp Output Certificate Mode' })

export type RtmpOutputCertificateMode = z.infer<typeof RtmpOutputCertificateModeSchema>

export const RtmpOutputSettingsSchema = z
  .object({
    CertificateMode: z
      .intersection(
        RtmpOutputCertificateModeSchema,
        z
          .any()
          .meta({
            description:
              'If set to verifyAuthenticity, verify the tls certificate chain to a trusted Certificate Authority (CA).  This will cause rtmps outputs with self-signed certificates to fail.',
          }),
      )
      .exactOptional(),
    ConnectionRetryInterval: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Number of seconds to wait before retrying a connection to the Flash Media server if the connection is lost.',
          }),
      )
      .exactOptional(),
    Destination: z.intersection(
      OutputLocationRefSchema,
      z
        .any()
        .meta({
          description:
            'The RTMP endpoint excluding the stream name (eg. rtmp://host/appname). For connection to Akamai, a username and password must be supplied. URI fields accept format identifiers.',
        }),
    ),
    NumRetries: z
      .intersection(IntegerMin0Schema, z.any().meta({ description: 'Number of retry attempts.' }))
      .exactOptional(),
  })
  .meta({ description: 'Rtmp Output Settings' })

export type RtmpOutputSettings = z.infer<typeof RtmpOutputSettingsSchema>

export const UdpContainerSettingsSchema = z
  .object({ M2tsSettings: z.intersection(M2tsSettingsSchema, z.any()).exactOptional() })
  .meta({ description: 'Udp Container Settings' })

export type UdpContainerSettings = z.infer<typeof UdpContainerSettingsSchema>

export const IntegerMin4Max20Schema = z
  .int()
  .min(4)
  .max(20)
  .meta({ description: 'Placeholder documentation for __integerMin4Max20' })

export type IntegerMin4Max20 = z.infer<typeof IntegerMin4Max20Schema>

export const FecOutputIncludeFecSchema = z
  .enum(['COLUMN', 'COLUMN_AND_ROW'])
  .meta({ description: 'Fec Output Include Fec' })

export type FecOutputIncludeFec = z.infer<typeof FecOutputIncludeFecSchema>

export const IntegerMin1Max20Schema = z
  .int()
  .min(1)
  .max(20)
  .meta({ description: 'Placeholder documentation for __integerMin1Max20' })

export type IntegerMin1Max20 = z.infer<typeof IntegerMin1Max20Schema>

export const FecOutputSettingsSchema = z
  .object({
    ColumnDepth: z
      .intersection(
        IntegerMin4Max20Schema,
        z
          .any()
          .meta({
            description:
              'Parameter D from SMPTE 2022-1. The height of the FEC protection matrix.  The number of transport stream packets per column error correction packet. Must be between 4 and 20, inclusive.',
          }),
      )
      .exactOptional(),
    IncludeFec: z
      .intersection(
        FecOutputIncludeFecSchema,
        z.any().meta({ description: 'Enables column only or column and row based FEC' }),
      )
      .exactOptional(),
    RowLength: z
      .intersection(
        IntegerMin1Max20Schema,
        z
          .any()
          .meta({
            description:
              'Parameter L from SMPTE 2022-1. The width of the FEC protection matrix.  Must be between 1 and 20, inclusive. If only Column FEC is used, then larger values increase robustness.  If Row FEC is used, then this is the number of transport stream packets per row error correction packet, and the value must be between 4 and 20, inclusive, if includeFec is columnAndRow. If includeFec is column, this value must be 1 to 20, inclusive.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Fec Output Settings' })

export type FecOutputSettings = z.infer<typeof FecOutputSettingsSchema>

export const UdpOutputSettingsSchema = z
  .object({
    BufferMsec: z
      .intersection(
        IntegerMin0Max10000Schema,
        z
          .any()
          .meta({
            description:
              'UDP output buffering in milliseconds. Larger values increase latency through the transcoder but simultaneously assist the transcoder in maintaining a constant, low-jitter UDP/RTP output while accommodating clock recovery, input switching, input disruptions, picture reordering, etc.',
          }),
      )
      .exactOptional(),
    ContainerSettings: z.intersection(UdpContainerSettingsSchema, z.any()),
    Destination: z.intersection(
      OutputLocationRefSchema,
      z
        .any()
        .meta({
          description:
            'Destination address and port number for RTP or UDP packets. Can be unicast or multicast RTP or UDP (eg. rtp://239.10.10.10:5001 or udp://10.100.100.100:5002).',
        }),
    ),
    FecOutputSettings: z
      .intersection(
        FecOutputSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings for enabling and adjusting Forward Error Correction on UDP outputs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Udp Output Settings' })

export type UdpOutputSettings = z.infer<typeof UdpOutputSettingsSchema>

export const OutputSettingsSchema = z
  .object({
    ArchiveOutputSettings: z.intersection(ArchiveOutputSettingsSchema, z.any()).exactOptional(),
    FrameCaptureOutputSettings: z
      .intersection(FrameCaptureOutputSettingsSchema, z.any())
      .exactOptional(),
    HlsOutputSettings: z.intersection(HlsOutputSettingsSchema, z.any()).exactOptional(),
    MediaPackageOutputSettings: z
      .intersection(MediaPackageOutputSettingsSchema, z.any())
      .exactOptional(),
    MsSmoothOutputSettings: z.intersection(MsSmoothOutputSettingsSchema, z.any()).exactOptional(),
    MultiplexOutputSettings: z.intersection(MultiplexOutputSettingsSchema, z.any()).exactOptional(),
    RtmpOutputSettings: z.intersection(RtmpOutputSettingsSchema, z.any()).exactOptional(),
    UdpOutputSettings: z.intersection(UdpOutputSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Output Settings' })

export type OutputSettings = z.infer<typeof OutputSettingsSchema>

export const OutputSchema = z
  .object({
    AudioDescriptionNames: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The names of the AudioDescriptions used as audio sources for this output.',
          }),
      )
      .exactOptional(),
    CaptionDescriptionNames: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The names of the CaptionDescriptions used as caption sources for this output.',
          }),
      )
      .exactOptional(),
    OutputName: z
      .intersection(
        StringMin1Max255Schema,
        z.any().meta({ description: 'The name used to identify an output.' }),
      )
      .exactOptional(),
    OutputSettings: z.intersection(
      OutputSettingsSchema,
      z.any().meta({ description: 'Output type-specific settings.' }),
    ),
    VideoDescriptionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the VideoDescription used as the source for this output.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Output settings. There can be multiple outputs within a group.' })

export type Output = z.infer<typeof OutputSchema>

export const ListOfOutputSchema = z
  .array(OutputSchema)
  .meta({ description: 'Placeholder documentation for __listOfOutput' })

export type ListOfOutput = z.infer<typeof ListOfOutputSchema>

export const OutputGroupSchema = z
  .object({
    Name: z
      .intersection(
        StringMax32Schema,
        z.any().meta({ description: 'Custom output group name optionally defined by the user.' }),
      )
      .exactOptional(),
    OutputGroupSettings: z.intersection(
      OutputGroupSettingsSchema,
      z.any().meta({ description: 'Settings associated with the output group.' }),
    ),
    Outputs: z.intersection(ListOfOutputSchema, z.any()),
  })
  .meta({
    description:
      'Output groups for this Live Event. Output groups contain information about where streams should be distributed.',
  })

export type OutputGroup = z.infer<typeof OutputGroupSchema>

export const ListOfOutputGroupSchema = z
  .array(OutputGroupSchema)
  .meta({ description: 'Placeholder documentation for __listOfOutputGroup' })

export type ListOfOutputGroup = z.infer<typeof ListOfOutputGroupSchema>

export const TimecodeConfigSourceSchema = z
  .enum(['EMBEDDED', 'SYSTEMCLOCK', 'ZEROBASED'])
  .meta({ description: 'Timecode Config Source' })

export type TimecodeConfigSource = z.infer<typeof TimecodeConfigSourceSchema>

export const IntegerMin1Max1000000Schema = z
  .int()
  .min(1)
  .max(1000000)
  .meta({ description: 'Placeholder documentation for __integerMin1Max1000000' })

export type IntegerMin1Max1000000 = z.infer<typeof IntegerMin1Max1000000Schema>

export const TimecodeConfigSchema = z
  .object({
    Source: z.intersection(
      TimecodeConfigSourceSchema,
      z
        .any()
        .meta({
          description:
            'Identifies the source for the timecode that will be associated with the events outputs.\n-Embedded (embedded): Initialize the output timecode with timecode from the the source.  If no embedded timecode is detected in the source, the system falls back to using "Start at 0" (zerobased).\n-System Clock (systemclock): Use the UTC time.\n-Start at 0 (zerobased): The time of the first frame of the event will be 00:00:00:00.',
        }),
    ),
    SyncThreshold: z
      .intersection(
        IntegerMin1Max1000000Schema,
        z
          .any()
          .meta({
            description:
              'Threshold in frames beyond which output timecode is resynchronized to the input timecode. Discrepancies below this threshold are permitted to avoid unnecessary discontinuities in the output timecode. No timecode sync when this is not specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Timecode Config' })

export type TimecodeConfig = z.infer<typeof TimecodeConfigSchema>

export const IntegerMin1Max3600000Schema = z
  .int()
  .min(1)
  .max(3600000)
  .meta({ description: 'Placeholder documentation for __integerMin1Max3600000' })

export type IntegerMin1Max3600000 = z.infer<typeof IntegerMin1Max3600000Schema>

export const FrameCaptureIntervalUnitSchema = z
  .enum(['MILLISECONDS', 'SECONDS'])
  .meta({ description: 'Frame Capture Interval Unit' })

export type FrameCaptureIntervalUnit = z.infer<typeof FrameCaptureIntervalUnitSchema>

export const TimecodeBurninFontSizeSchema = z
  .enum(['EXTRA_SMALL_10', 'LARGE_48', 'MEDIUM_32', 'SMALL_16'])
  .meta({ description: 'Timecode Burnin Font Size' })

export type TimecodeBurninFontSize = z.infer<typeof TimecodeBurninFontSizeSchema>

export const TimecodeBurninPositionSchema = z
  .enum([
    'BOTTOM_CENTER',
    'BOTTOM_LEFT',
    'BOTTOM_RIGHT',
    'MIDDLE_CENTER',
    'MIDDLE_LEFT',
    'MIDDLE_RIGHT',
    'TOP_CENTER',
    'TOP_LEFT',
    'TOP_RIGHT',
  ])
  .meta({ description: 'Timecode Burnin Position' })

export type TimecodeBurninPosition = z.infer<typeof TimecodeBurninPositionSchema>

export const TimecodeBurninSettingsSchema = z
  .object({
    FontSize: z.intersection(
      TimecodeBurninFontSizeSchema,
      z.any().meta({ description: 'Choose a timecode burn-in font size' }),
    ),
    Position: z.intersection(
      TimecodeBurninPositionSchema,
      z.any().meta({ description: 'Choose a timecode burn-in output position' }),
    ),
    Prefix: z
      .intersection(
        StringMax255Schema,
        z.any().meta({ description: 'Create a timecode burn-in prefix (optional)' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Timecode Burnin Settings' })

export type TimecodeBurninSettings = z.infer<typeof TimecodeBurninSettingsSchema>

export const FrameCaptureSettingsSchema = z
  .object({
    CaptureInterval: z
      .intersection(
        IntegerMin1Max3600000Schema,
        z
          .any()
          .meta({
            description:
              'The frequency at which to capture frames for inclusion in the output. May be specified in either seconds or milliseconds, as specified by captureIntervalUnits.',
          }),
      )
      .exactOptional(),
    CaptureIntervalUnits: z
      .intersection(
        FrameCaptureIntervalUnitSchema,
        z.any().meta({ description: 'Unit for the frame capture interval.' }),
      )
      .exactOptional(),
    TimecodeBurninSettings: z
      .intersection(
        TimecodeBurninSettingsSchema,
        z.any().meta({ description: 'Timecode burn-in settings' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Frame Capture Settings' })

export type FrameCaptureSettings = z.infer<typeof FrameCaptureSettingsSchema>

export const H264AdaptiveQuantizationSchema = z
  .enum(['AUTO', 'HIGH', 'HIGHER', 'LOW', 'MAX', 'MEDIUM', 'OFF'])
  .meta({ description: 'H264 Adaptive Quantization' })

export type H264AdaptiveQuantization = z.infer<typeof H264AdaptiveQuantizationSchema>

export const AfdSignalingSchema = z
  .enum(['AUTO', 'FIXED', 'NONE'])
  .meta({ description: 'Afd Signaling' })

export type AfdSignaling = z.infer<typeof AfdSignalingSchema>

export const IntegerMin1000Schema = z
  .int()
  .min(1000)
  .meta({ description: 'Placeholder documentation for __integerMin1000' })

export type IntegerMin1000 = z.infer<typeof IntegerMin1000Schema>

export const H264ColorMetadataSchema = z
  .enum(['IGNORE', 'INSERT'])
  .meta({ description: 'H264 Color Metadata' })

export type H264ColorMetadata = z.infer<typeof H264ColorMetadataSchema>

export const ColorSpacePassthroughSettingsSchema = z
  .object({})
  .meta({ description: 'Passthrough applies no color space conversion to the output' })

export type ColorSpacePassthroughSettings = z.infer<typeof ColorSpacePassthroughSettingsSchema>

export const Rec601SettingsSchema = z.object({}).meta({ description: 'Rec601 Settings' })

export type Rec601Settings = z.infer<typeof Rec601SettingsSchema>

export const Rec709SettingsSchema = z.object({}).meta({ description: 'Rec709 Settings' })

export type Rec709Settings = z.infer<typeof Rec709SettingsSchema>

export const H264ColorSpaceSettingsSchema = z
  .object({
    ColorSpacePassthroughSettings: z
      .intersection(ColorSpacePassthroughSettingsSchema, z.any())
      .exactOptional(),
    Rec601Settings: z.intersection(Rec601SettingsSchema, z.any()).exactOptional(),
    Rec709Settings: z.intersection(Rec709SettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'H264 Color Space Settings' })

export type H264ColorSpaceSettings = z.infer<typeof H264ColorSpaceSettingsSchema>

export const H264EntropyEncodingSchema = z
  .enum(['CABAC', 'CAVLC'])
  .meta({ description: 'H264 Entropy Encoding' })

export type H264EntropyEncoding = z.infer<typeof H264EntropyEncodingSchema>

export const TemporalFilterPostFilterSharpeningSchema = z
  .enum(['AUTO', 'DISABLED', 'ENABLED'])
  .meta({ description: 'Temporal Filter Post Filter Sharpening' })

export type TemporalFilterPostFilterSharpening = z.infer<
  typeof TemporalFilterPostFilterSharpeningSchema
>

export const TemporalFilterStrengthSchema = z
  .enum([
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
  ])
  .meta({ description: 'Temporal Filter Strength' })

export type TemporalFilterStrength = z.infer<typeof TemporalFilterStrengthSchema>

export const TemporalFilterSettingsSchema = z
  .object({
    PostFilterSharpening: z
      .intersection(
        TemporalFilterPostFilterSharpeningSchema,
        z
          .any()
          .meta({
            description:
              'If you enable this filter, the results are the following:\n- If the source content is noisy (it contains excessive digital artifacts), the filter cleans up the source.\n- If the source content is already clean, the filter tends to decrease the bitrate, especially when the rate control mode is QVBR.',
          }),
      )
      .exactOptional(),
    Strength: z
      .intersection(
        TemporalFilterStrengthSchema,
        z
          .any()
          .meta({
            description:
              'Choose a filter strength. We recommend a strength of 1 or 2. A higher strength might take out good information, resulting in an image that is overly soft.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Temporal Filter Settings' })

export type TemporalFilterSettings = z.infer<typeof TemporalFilterSettingsSchema>

export const H264FilterSettingsSchema = z
  .object({
    TemporalFilterSettings: z.intersection(TemporalFilterSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'H264 Filter Settings' })

export type H264FilterSettings = z.infer<typeof H264FilterSettingsSchema>

export const FixedAfdSchema = z
  .enum([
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
  ])
  .meta({ description: 'Fixed Afd' })

export type FixedAfd = z.infer<typeof FixedAfdSchema>

export const H264FlickerAqSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'H264 Flicker Aq' })

export type H264FlickerAq = z.infer<typeof H264FlickerAqSchema>

export const H264ForceFieldPicturesSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'H264 Force Field Pictures' })

export type H264ForceFieldPictures = z.infer<typeof H264ForceFieldPicturesSchema>

export const H264FramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({ description: 'H264 Framerate Control' })

export type H264FramerateControl = z.infer<typeof H264FramerateControlSchema>

export const H264GopBReferenceSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'H264 Gop BReference' })

export type H264GopBReference = z.infer<typeof H264GopBReferenceSchema>

export const H264GopSizeUnitsSchema = z
  .enum(['FRAMES', 'SECONDS'])
  .meta({ description: 'H264 Gop Size Units' })

export type H264GopSizeUnits = z.infer<typeof H264GopSizeUnitsSchema>

export const H264LevelSchema = z
  .enum([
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
  ])
  .meta({ description: 'H264 Level' })

export type H264Level = z.infer<typeof H264LevelSchema>

export const H264LookAheadRateControlSchema = z
  .enum(['HIGH', 'LOW', 'MEDIUM'])
  .meta({ description: 'H264 Look Ahead Rate Control' })

export type H264LookAheadRateControl = z.infer<typeof H264LookAheadRateControlSchema>

export const IntegerMin0Max30Schema = z
  .int()
  .min(0)
  .max(30)
  .meta({ description: 'Placeholder documentation for __integerMin0Max30' })

export type IntegerMin0Max30 = z.infer<typeof IntegerMin0Max30Schema>

export const IntegerMin1Max6Schema = z
  .int()
  .min(1)
  .max(6)
  .meta({ description: 'Placeholder documentation for __integerMin1Max6' })

export type IntegerMin1Max6 = z.infer<typeof IntegerMin1Max6Schema>

export const H264ParControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({ description: 'H264 Par Control' })

export type H264ParControl = z.infer<typeof H264ParControlSchema>

export const H264ProfileSchema = z
  .enum(['BASELINE', 'HIGH', 'HIGH_10BIT', 'HIGH_422', 'HIGH_422_10BIT', 'MAIN'])
  .meta({ description: 'H264 Profile' })

export type H264Profile = z.infer<typeof H264ProfileSchema>

export const H264QualityLevelSchema = z
  .enum(['ENHANCED_QUALITY', 'STANDARD_QUALITY'])
  .meta({ description: 'H264 Quality Level' })

export type H264QualityLevel = z.infer<typeof H264QualityLevelSchema>

export const IntegerMin1Max10Schema = z
  .int()
  .min(1)
  .max(10)
  .meta({ description: 'Placeholder documentation for __integerMin1Max10' })

export type IntegerMin1Max10 = z.infer<typeof IntegerMin1Max10Schema>

export const H264RateControlModeSchema = z
  .enum(['CBR', 'MULTIPLEX', 'QVBR', 'VBR'])
  .meta({ description: 'H264 Rate Control Mode' })

export type H264RateControlMode = z.infer<typeof H264RateControlModeSchema>

export const H264ScanTypeSchema = z
  .enum(['INTERLACED', 'PROGRESSIVE'])
  .meta({ description: 'H264 Scan Type' })

export type H264ScanType = z.infer<typeof H264ScanTypeSchema>

export const H264SceneChangeDetectSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'H264 Scene Change Detect' })

export type H264SceneChangeDetect = z.infer<typeof H264SceneChangeDetectSchema>

export const IntegerMin1Max32Schema = z
  .int()
  .min(1)
  .max(32)
  .meta({ description: 'Placeholder documentation for __integerMin1Max32' })

export type IntegerMin1Max32 = z.infer<typeof IntegerMin1Max32Schema>

export const IntegerMin0Max128Schema = z
  .int()
  .min(0)
  .max(128)
  .meta({ description: 'Placeholder documentation for __integerMin0Max128' })

export type IntegerMin0Max128 = z.infer<typeof IntegerMin0Max128Schema>

export const H264SpatialAqSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'H264 Spatial Aq' })

export type H264SpatialAq = z.infer<typeof H264SpatialAqSchema>

export const H264SubGopLengthSchema = z
  .enum(['DYNAMIC', 'FIXED'])
  .meta({ description: 'H264 Sub Gop Length' })

export type H264SubGopLength = z.infer<typeof H264SubGopLengthSchema>

export const H264SyntaxSchema = z.enum(['DEFAULT', 'RP2027']).meta({ description: 'H264 Syntax' })

export type H264Syntax = z.infer<typeof H264SyntaxSchema>

export const H264TemporalAqSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'H264 Temporal Aq' })

export type H264TemporalAq = z.infer<typeof H264TemporalAqSchema>

export const H264TimecodeInsertionBehaviorSchema = z
  .enum(['DISABLED', 'PIC_TIMING_SEI'])
  .meta({ description: 'H264 Timecode Insertion Behavior' })

export type H264TimecodeInsertionBehavior = z.infer<typeof H264TimecodeInsertionBehaviorSchema>

export const H264SettingsSchema = z
  .object({
    AdaptiveQuantization: z
      .intersection(
        H264AdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables adaptive quantization, which is a technique MediaLive can apply to video on a frame-by-frame basis to produce more compression without losing quality. There are three types of adaptive quantization: flicker, spatial, and temporal. Set the field in one of these ways: Set to Auto. Recommended. For each type of AQ, MediaLive will determine if AQ is needed, and if so, the appropriate strength. Set a strength (a value other than Auto or Disable). This strength will apply to any of the AQ fields that you choose to enable. Set to Disabled to disable all types of adaptive quantization.',
          }),
      )
      .exactOptional(),
    AfdSignaling: z
      .intersection(
        AfdSignalingSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin1000Schema,
        z
          .any()
          .meta({
            description:
              'Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.',
          }),
      )
      .exactOptional(),
    BufFillPct: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Percentage of the buffer that should initially be filled (HRD buffer model).',
          }),
      )
      .exactOptional(),
    BufSize: z
      .intersection(
        IntegerMin0Schema,
        z.any().meta({ description: 'Size of buffer (HRD buffer model) in bits.' }),
      )
      .exactOptional(),
    ColorMetadata: z
      .intersection(
        H264ColorMetadataSchema,
        z.any().meta({ description: 'Includes colorspace metadata in the output.' }),
      )
      .exactOptional(),
    ColorSpaceSettings: z
      .intersection(
        H264ColorSpaceSettingsSchema,
        z.any().meta({ description: 'Color Space settings' }),
      )
      .exactOptional(),
    EntropyEncoding: z
      .intersection(
        H264EntropyEncodingSchema,
        z
          .any()
          .meta({
            description:
              'Entropy encoding mode.  Use cabac (must be in Main or High profile) or cavlc.',
          }),
      )
      .exactOptional(),
    FilterSettings: z
      .intersection(
        H264FilterSettingsSchema,
        z.any().meta({ description: 'Optional filters that you can apply to an encode.' }),
      )
      .exactOptional(),
    FixedAfd: z
      .intersection(
        FixedAfdSchema,
        z
          .any()
          .meta({
            description:
              "Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.",
          }),
      )
      .exactOptional(),
    FlickerAq: z
      .intersection(
        H264FlickerAqSchema,
        z
          .any()
          .meta({
            description:
              "Flicker AQ makes adjustments within each frame to reduce flicker or 'pop' on I-frames. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if flicker AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply flicker AQ using the specified strength. Disabled: MediaLive won't apply flicker AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply flicker AQ.",
          }),
      )
      .exactOptional(),
    ForceFieldPictures: z
      .intersection(
        H264ForceFieldPicturesSchema,
        z
          .any()
          .meta({
            description:
              'This setting applies only when scan type is "interlaced." It controls whether coding is performed on a field basis or on a frame basis. (When the video is progressive, the coding is always performed on a frame basis.)\nenabled: Force MediaLive to code on a field basis, so that odd and even sets of fields are coded separately.\ndisabled: Code the two sets of fields separately (on a field basis) or together (on a frame basis using PAFF), depending on what is most appropriate for the content.',
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        H264FramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'This field indicates how the output video frame rate is specified.  If "specified" is selected then the output video frame rate is determined by framerateNumerator and framerateDenominator, else if "initializeFromSource" is selected then the output video frame rate will be set equal to the input video frame rate of the first input.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(IntegerMin1Schema, z.any().meta({ description: 'Framerate denominator.' }))
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.',
          }),
      )
      .exactOptional(),
    GopBReference: z
      .intersection(
        H264GopBReferenceSchema,
        z.any().meta({ description: 'Documentation update needed' }),
      )
      .exactOptional(),
    GopClosedCadence: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
          }),
      )
      .exactOptional(),
    GopNumBFrames: z
      .intersection(
        IntegerMin0Max7Schema,
        z.any().meta({ description: 'Number of B-frames between reference frames.' }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.\nIf gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.',
          }),
      )
      .exactOptional(),
    GopSizeUnits: z
      .intersection(
        H264GopSizeUnitsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run time.',
          }),
      )
      .exactOptional(),
    Level: z
      .intersection(H264LevelSchema, z.any().meta({ description: 'H.264 Level.' }))
      .exactOptional(),
    LookAheadRateControl: z
      .intersection(
        H264LookAheadRateControlSchema,
        z
          .any()
          .meta({
            description:
              'Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.',
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerMin1000Schema,
        z
          .any()
          .meta({
            description:
              'For QVBR: See the tooltip for Quality level\n\nFor VBR: Set the maximum bitrate in order to accommodate expected spikes in the complexity of the video.',
          }),
      )
      .exactOptional(),
    MinIInterval: z
      .intersection(
        IntegerMin0Max30Schema,
        z
          .any()
          .meta({
            description:
              'Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1',
          }),
      )
      .exactOptional(),
    NumRefFrames: z
      .intersection(
        IntegerMin1Max6Schema,
        z
          .any()
          .meta({
            description:
              'Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.',
          }),
      )
      .exactOptional(),
    ParControl: z
      .intersection(
        H264ParControlSchema,
        z
          .any()
          .meta({
            description:
              'This field indicates how the output pixel aspect ratio is specified.  If "specified" is selected then the output video pixel aspect ratio is determined by parNumerator and parDenominator, else if "initializeFromSource" is selected then the output pixsel aspect ratio will be set equal to the input video pixel aspect ratio of the first input.',
          }),
      )
      .exactOptional(),
    ParDenominator: z
      .intersection(
        IntegerMin1Schema,
        z.any().meta({ description: 'Pixel Aspect Ratio denominator.' }),
      )
      .exactOptional(),
    ParNumerator: z
      .intersection(
        IntegerMin1Schema,
        z.any().meta({ description: 'Pixel Aspect Ratio numerator.' }),
      )
      .exactOptional(),
    Profile: z
      .intersection(H264ProfileSchema, z.any().meta({ description: 'H.264 Profile.' }))
      .exactOptional(),
    QualityLevel: z
      .intersection(
        H264QualityLevelSchema,
        z
          .any()
          .meta({
            description:
              'Leave as STANDARD_QUALITY or choose a different value (which might result in additional costs to run the channel).\n- ENHANCED_QUALITY: Produces a slightly better video quality without an increase in the bitrate. Has an effect only when the Rate control mode is QVBR or CBR. If this channel is in a MediaLive multiplex, the value must be ENHANCED_QUALITY.\n- STANDARD_QUALITY: Valid for any Rate control mode.',
          }),
      )
      .exactOptional(),
    QvbrQualityLevel: z
      .intersection(
        IntegerMin1Max10Schema,
        z
          .any()
          .meta({
            description:
              'Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. You can set a target quality or you can let MediaLive determine the best quality. To set a target quality, enter values in the QVBR quality level field and the Max bitrate field. Enter values that suit your most important viewing devices. Recommended values are:\n- Primary screen: Quality level: 8 to 10. Max bitrate: 4M\n- PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M\n- Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M\nTo let MediaLive decide, leave the QVBR quality level field empty, and in Max bitrate enter the maximum rate you want in the video. For more information, see the section called "Video - rate control mode" in the MediaLive user guide',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        H264RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              'Rate control mode.\n\nQVBR: Quality will match the specified quality level except when it is constrained by the\nmaximum bitrate.  Recommended if you or your viewers pay for bandwidth.\n\nVBR: Quality and bitrate vary, depending on the video complexity. Recommended instead of QVBR\nif you want to maintain a specific average bitrate over the duration of the channel.\n\nCBR: Quality varies, depending on the video complexity. Recommended only if you distribute\nyour assets to devices that cannot handle variable bitrates.\n\nMultiplex: This rate control mode is only supported (and is required) when the video is being\ndelivered to a MediaLive Multiplex in which case the rate control configuration is controlled\nby the properties within the Multiplex Program.',
          }),
      )
      .exactOptional(),
    ScanType: z
      .intersection(
        H264ScanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Sets the scan type of the output to progressive or top-field-first interlaced.',
          }),
      )
      .exactOptional(),
    SceneChangeDetect: z
      .intersection(
        H264SceneChangeDetectSchema,
        z
          .any()
          .meta({
            description:
              'Scene change detection.\n\n- On: inserts I-frames when scene change is detected.\n- Off: does not force an I-frame when scene change is detected.',
          }),
      )
      .exactOptional(),
    Slices: z
      .intersection(
        IntegerMin1Max32Schema,
        z
          .any()
          .meta({
            description:
              'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.\nThis field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.',
          }),
      )
      .exactOptional(),
    Softness: z
      .intersection(
        IntegerMin0Max128Schema,
        z
          .any()
          .meta({
            description:
              'Softness. Selects quantizer matrix, larger values reduce high-frequency content in the encoded image.  If not set to zero, must be greater than 15.',
          }),
      )
      .exactOptional(),
    SpatialAq: z
      .intersection(
        H264SpatialAqSchema,
        z
          .any()
          .meta({
            description:
              "Spatial AQ makes adjustments within each frame based on spatial variation of content complexity. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if spatial AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply spatial AQ using the specified strength. Disabled: MediaLive won't apply spatial AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply spatial AQ.",
          }),
      )
      .exactOptional(),
    SubgopLength: z
      .intersection(
        H264SubGopLengthSchema,
        z
          .any()
          .meta({
            description:
              'If set to fixed, use gopNumBFrames B-frames per sub-GOP. If set to dynamic, optimize the number of B-frames used for each sub-GOP to improve visual quality.',
          }),
      )
      .exactOptional(),
    Syntax: z
      .intersection(
        H264SyntaxSchema,
        z.any().meta({ description: 'Produces a bitstream compliant with SMPTE RP-2027.' }),
      )
      .exactOptional(),
    TemporalAq: z
      .intersection(
        H264TemporalAqSchema,
        z
          .any()
          .meta({
            description:
              "Temporal makes adjustments within each frame based on temporal variation of content complexity. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if temporal AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply temporal AQ using the specified strength. Disabled: MediaLive won't apply temporal AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply temporal AQ.",
          }),
      )
      .exactOptional(),
    TimecodeInsertion: z
      .intersection(
        H264TimecodeInsertionBehaviorSchema,
        z
          .any()
          .meta({
            description:
              "Determines how timecodes should be inserted into the video elementary stream.\n- 'disabled': Do not include timecodes\n- 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config",
          }),
      )
      .exactOptional(),
    TimecodeBurninSettings: z
      .intersection(
        TimecodeBurninSettingsSchema,
        z.any().meta({ description: 'Timecode burn-in settings' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'H264 Settings' })

export type H264Settings = z.infer<typeof H264SettingsSchema>

export const H265AdaptiveQuantizationSchema = z
  .enum(['AUTO', 'HIGH', 'HIGHER', 'LOW', 'MAX', 'MEDIUM', 'OFF'])
  .meta({ description: 'H265 Adaptive Quantization' })

export type H265AdaptiveQuantization = z.infer<typeof H265AdaptiveQuantizationSchema>

export const H265AlternativeTransferFunctionSchema = z
  .enum(['INSERT', 'OMIT'])
  .meta({ description: 'H265 Alternative Transfer Function' })

export type H265AlternativeTransferFunction = z.infer<typeof H265AlternativeTransferFunctionSchema>

export const IntegerMin100000Max40000000Schema = z
  .int()
  .min(100000)
  .max(40000000)
  .meta({ description: 'Placeholder documentation for __integerMin100000Max40000000' })

export type IntegerMin100000Max40000000 = z.infer<typeof IntegerMin100000Max40000000Schema>

export const IntegerMin100000Max80000000Schema = z
  .int()
  .min(100000)
  .max(80000000)
  .meta({ description: 'Placeholder documentation for __integerMin100000Max80000000' })

export type IntegerMin100000Max80000000 = z.infer<typeof IntegerMin100000Max80000000Schema>

export const H265ColorMetadataSchema = z
  .enum(['IGNORE', 'INSERT'])
  .meta({ description: 'H265 Color Metadata' })

export type H265ColorMetadata = z.infer<typeof H265ColorMetadataSchema>

export const DolbyVision81SettingsSchema = z
  .object({})
  .meta({ description: 'Dolby Vision81 Settings' })

export type DolbyVision81Settings = z.infer<typeof DolbyVision81SettingsSchema>

export const IntegerMin0Max32768Schema = z
  .int()
  .min(0)
  .max(32768)
  .meta({ description: 'Placeholder documentation for __integerMin0Max32768' })

export type IntegerMin0Max32768 = z.infer<typeof IntegerMin0Max32768Schema>

export const Hdr10SettingsSchema = z
  .object({
    MaxCll: z
      .intersection(
        IntegerMin0Max32768Schema,
        z
          .any()
          .meta({
            description:
              'Maximum Content Light Level\nAn integer metadata value defining the maximum light level, in nits,\nof any single pixel within an encoded HDR video stream or file.',
          }),
      )
      .exactOptional(),
    MaxFall: z
      .intersection(
        IntegerMin0Max32768Schema,
        z
          .any()
          .meta({
            description:
              'Maximum Frame Average Light Level\nAn integer metadata value defining the maximum average light level, in nits,\nfor any single frame within an encoded HDR video stream or file.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hdr10 Settings' })

export type Hdr10Settings = z.infer<typeof Hdr10SettingsSchema>

export const H265ColorSpaceSettingsSchema = z
  .object({
    ColorSpacePassthroughSettings: z
      .intersection(ColorSpacePassthroughSettingsSchema, z.any())
      .exactOptional(),
    DolbyVision81Settings: z.intersection(DolbyVision81SettingsSchema, z.any()).exactOptional(),
    Hdr10Settings: z.intersection(Hdr10SettingsSchema, z.any()).exactOptional(),
    Rec601Settings: z.intersection(Rec601SettingsSchema, z.any()).exactOptional(),
    Rec709Settings: z.intersection(Rec709SettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'H265 Color Space Settings' })

export type H265ColorSpaceSettings = z.infer<typeof H265ColorSpaceSettingsSchema>

export const H265FilterSettingsSchema = z
  .object({
    TemporalFilterSettings: z.intersection(TemporalFilterSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'H265 Filter Settings' })

export type H265FilterSettings = z.infer<typeof H265FilterSettingsSchema>

export const H265FlickerAqSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'H265 Flicker Aq' })

export type H265FlickerAq = z.infer<typeof H265FlickerAqSchema>

export const IntegerMin1Max3003Schema = z
  .int()
  .min(1)
  .max(3003)
  .meta({ description: 'Placeholder documentation for __integerMin1Max3003' })

export type IntegerMin1Max3003 = z.infer<typeof IntegerMin1Max3003Schema>

export const H265GopSizeUnitsSchema = z
  .enum(['FRAMES', 'SECONDS'])
  .meta({ description: 'H265 Gop Size Units' })

export type H265GopSizeUnits = z.infer<typeof H265GopSizeUnitsSchema>

export const H265LevelSchema = z
  .enum([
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
  ])
  .meta({ description: 'H265 Level' })

export type H265Level = z.infer<typeof H265LevelSchema>

export const H265LookAheadRateControlSchema = z
  .enum(['HIGH', 'LOW', 'MEDIUM'])
  .meta({ description: 'H265 Look Ahead Rate Control' })

export type H265LookAheadRateControl = z.infer<typeof H265LookAheadRateControlSchema>

export const H265ProfileSchema = z
  .enum(['MAIN', 'MAIN_10BIT'])
  .meta({ description: 'H265 Profile' })

export type H265Profile = z.infer<typeof H265ProfileSchema>

export const H265RateControlModeSchema = z
  .enum(['CBR', 'MULTIPLEX', 'QVBR'])
  .meta({ description: 'H265 Rate Control Mode' })

export type H265RateControlMode = z.infer<typeof H265RateControlModeSchema>

export const H265ScanTypeSchema = z
  .enum(['INTERLACED', 'PROGRESSIVE'])
  .meta({ description: 'H265 Scan Type' })

export type H265ScanType = z.infer<typeof H265ScanTypeSchema>

export const H265SceneChangeDetectSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'H265 Scene Change Detect' })

export type H265SceneChangeDetect = z.infer<typeof H265SceneChangeDetectSchema>

export const H265TierSchema = z.enum(['HIGH', 'MAIN']).meta({ description: 'H265 Tier' })

export type H265Tier = z.infer<typeof H265TierSchema>

export const H265TimecodeInsertionBehaviorSchema = z
  .enum(['DISABLED', 'PIC_TIMING_SEI'])
  .meta({ description: 'H265 Timecode Insertion Behavior' })

export type H265TimecodeInsertionBehavior = z.infer<typeof H265TimecodeInsertionBehaviorSchema>

export const H265SettingsSchema = z
  .object({
    AdaptiveQuantization: z
      .intersection(
        H265AdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'Adaptive quantization. Allows intra-frame quantizers to vary to improve visual quality.',
          }),
      )
      .exactOptional(),
    AfdSignaling: z
      .intersection(
        AfdSignalingSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.',
          }),
      )
      .exactOptional(),
    AlternativeTransferFunction: z
      .intersection(
        H265AlternativeTransferFunctionSchema,
        z
          .any()
          .meta({
            description:
              'Whether or not EML should insert an Alternative Transfer Function SEI message to support backwards compatibility with non-HDR decoders and displays.',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin100000Max40000000Schema,
        z
          .any()
          .meta({
            description:
              'Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.',
          }),
      )
      .exactOptional(),
    BufSize: z
      .intersection(
        IntegerMin100000Max80000000Schema,
        z.any().meta({ description: 'Size of buffer (HRD buffer model) in bits.' }),
      )
      .exactOptional(),
    ColorMetadata: z
      .intersection(
        H265ColorMetadataSchema,
        z.any().meta({ description: 'Includes colorspace metadata in the output.' }),
      )
      .exactOptional(),
    ColorSpaceSettings: z
      .intersection(
        H265ColorSpaceSettingsSchema,
        z.any().meta({ description: 'Color Space settings' }),
      )
      .exactOptional(),
    FilterSettings: z
      .intersection(
        H265FilterSettingsSchema,
        z.any().meta({ description: 'Optional filters that you can apply to an encode.' }),
      )
      .exactOptional(),
    FixedAfd: z
      .intersection(
        FixedAfdSchema,
        z
          .any()
          .meta({
            description:
              "Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.",
          }),
      )
      .exactOptional(),
    FlickerAq: z
      .intersection(
        H265FlickerAqSchema,
        z
          .any()
          .meta({
            description:
              "If set to enabled, adjust quantization within each frame to reduce flicker or 'pop' on I-frames.",
          }),
      )
      .exactOptional(),
    FramerateDenominator: z.intersection(
      IntegerMin1Max3003Schema,
      z.any().meta({ description: 'Framerate denominator.' }),
    ),
    FramerateNumerator: z.intersection(
      IntegerMin1Schema,
      z
        .any()
        .meta({
          description:
            'Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.',
        }),
    ),
    GopClosedCadence: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
          }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.\nIf gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.',
          }),
      )
      .exactOptional(),
    GopSizeUnits: z
      .intersection(
        H265GopSizeUnitsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run time.',
          }),
      )
      .exactOptional(),
    Level: z
      .intersection(H265LevelSchema, z.any().meta({ description: 'H.265 Level.' }))
      .exactOptional(),
    LookAheadRateControl: z
      .intersection(
        H265LookAheadRateControlSchema,
        z
          .any()
          .meta({
            description:
              'Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.',
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerMin100000Max40000000Schema,
        z.any().meta({ description: 'For QVBR: See the tooltip for Quality level' }),
      )
      .exactOptional(),
    MinIInterval: z
      .intersection(
        IntegerMin0Max30Schema,
        z
          .any()
          .meta({
            description:
              'Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1',
          }),
      )
      .exactOptional(),
    ParDenominator: z
      .intersection(
        IntegerMin1Schema,
        z.any().meta({ description: 'Pixel Aspect Ratio denominator.' }),
      )
      .exactOptional(),
    ParNumerator: z
      .intersection(
        IntegerMin1Schema,
        z.any().meta({ description: 'Pixel Aspect Ratio numerator.' }),
      )
      .exactOptional(),
    Profile: z
      .intersection(H265ProfileSchema, z.any().meta({ description: 'H.265 Profile.' }))
      .exactOptional(),
    QvbrQualityLevel: z
      .intersection(
        IntegerMin1Max10Schema,
        z
          .any()
          .meta({
            description:
              'Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. Set values for the QVBR quality level field and Max bitrate field that suit your most important viewing devices. Recommended values are:\n- Primary screen: Quality level: 8 to 10. Max bitrate: 4M\n- PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M\n- Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        H265RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              'Rate control mode.\n\nQVBR: Quality will match the specified quality level except when it is constrained by the\nmaximum bitrate.  Recommended if you or your viewers pay for bandwidth.\n\nCBR: Quality varies, depending on the video complexity. Recommended only if you distribute\nyour assets to devices that cannot handle variable bitrates.\n\nMultiplex: This rate control mode is only supported (and is required) when the video is being\ndelivered to a MediaLive Multiplex in which case the rate control configuration is controlled\nby the properties within the Multiplex Program.',
          }),
      )
      .exactOptional(),
    ScanType: z
      .intersection(
        H265ScanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Sets the scan type of the output to progressive or top-field-first interlaced.',
          }),
      )
      .exactOptional(),
    SceneChangeDetect: z
      .intersection(
        H265SceneChangeDetectSchema,
        z.any().meta({ description: 'Scene change detection.' }),
      )
      .exactOptional(),
    Slices: z
      .intersection(
        IntegerMin1Max16Schema,
        z
          .any()
          .meta({
            description:
              'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.\nThis field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(H265TierSchema, z.any().meta({ description: 'H.265 Tier.' }))
      .exactOptional(),
    TimecodeInsertion: z
      .intersection(
        H265TimecodeInsertionBehaviorSchema,
        z
          .any()
          .meta({
            description:
              "Determines how timecodes should be inserted into the video elementary stream.\n- 'disabled': Do not include timecodes\n- 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config",
          }),
      )
      .exactOptional(),
    TimecodeBurninSettings: z
      .intersection(
        TimecodeBurninSettingsSchema,
        z.any().meta({ description: 'Timecode burn-in settings' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'H265 Settings' })

export type H265Settings = z.infer<typeof H265SettingsSchema>

export const Mpeg2AdaptiveQuantizationSchema = z
  .enum(['AUTO', 'HIGH', 'LOW', 'MEDIUM', 'OFF'])
  .meta({ description: 'Mpeg2 Adaptive Quantization' })

export type Mpeg2AdaptiveQuantization = z.infer<typeof Mpeg2AdaptiveQuantizationSchema>

export const Mpeg2ColorMetadataSchema = z
  .enum(['IGNORE', 'INSERT'])
  .meta({ description: 'Mpeg2 Color Metadata' })

export type Mpeg2ColorMetadata = z.infer<typeof Mpeg2ColorMetadataSchema>

export const Mpeg2ColorSpaceSchema = z
  .enum(['AUTO', 'PASSTHROUGH'])
  .meta({ description: 'Mpeg2 Color Space' })

export type Mpeg2ColorSpace = z.infer<typeof Mpeg2ColorSpaceSchema>

export const Mpeg2DisplayRatioSchema = z
  .enum(['DISPLAYRATIO16X9', 'DISPLAYRATIO4X3'])
  .meta({ description: 'Mpeg2 Display Ratio' })

export type Mpeg2DisplayRatio = z.infer<typeof Mpeg2DisplayRatioSchema>

export const Mpeg2FilterSettingsSchema = z
  .object({
    TemporalFilterSettings: z.intersection(TemporalFilterSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Mpeg2 Filter Settings' })

export type Mpeg2FilterSettings = z.infer<typeof Mpeg2FilterSettingsSchema>

export const Mpeg2GopSizeUnitsSchema = z
  .enum(['FRAMES', 'SECONDS'])
  .meta({ description: 'Mpeg2 Gop Size Units' })

export type Mpeg2GopSizeUnits = z.infer<typeof Mpeg2GopSizeUnitsSchema>

export const Mpeg2ScanTypeSchema = z
  .enum(['INTERLACED', 'PROGRESSIVE'])
  .meta({ description: 'Mpeg2 Scan Type' })

export type Mpeg2ScanType = z.infer<typeof Mpeg2ScanTypeSchema>

export const Mpeg2SubGopLengthSchema = z
  .enum(['DYNAMIC', 'FIXED'])
  .meta({ description: 'Mpeg2 Sub Gop Length' })

export type Mpeg2SubGopLength = z.infer<typeof Mpeg2SubGopLengthSchema>

export const Mpeg2TimecodeInsertionBehaviorSchema = z
  .enum(['DISABLED', 'GOP_TIMECODE'])
  .meta({ description: 'Mpeg2 Timecode Insertion Behavior' })

export type Mpeg2TimecodeInsertionBehavior = z.infer<typeof Mpeg2TimecodeInsertionBehaviorSchema>

export const Mpeg2SettingsSchema = z
  .object({
    AdaptiveQuantization: z
      .intersection(
        Mpeg2AdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'Choose Off to disable adaptive quantization. Or choose another value to enable the quantizer and set its strength. The strengths are: Auto, Off, Low, Medium, High. When you enable this field, MediaLive allows intra-frame quantizers to vary, which might improve visual quality.',
          }),
      )
      .exactOptional(),
    AfdSignaling: z
      .intersection(
        AfdSignalingSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the AFD values that MediaLive will write into the video encode. If you do not know what AFD signaling is, or if your downstream system has not given you guidance, choose AUTO.\nAUTO: MediaLive will try to preserve the input AFD value (in cases where multiple AFD values are valid).\nFIXED: MediaLive will use the value you specify in fixedAFD.',
          }),
      )
      .exactOptional(),
    ColorMetadata: z
      .intersection(
        Mpeg2ColorMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to include the color space metadata. The metadata describes the color space that applies to the video (the colorSpace field). We recommend that you insert the metadata.',
          }),
      )
      .exactOptional(),
    ColorSpace: z
      .intersection(
        Mpeg2ColorSpaceSchema,
        z
          .any()
          .meta({
            description:
              'Choose the type of color space conversion to apply to the output. For detailed information on setting up both the input and the output to obtain the desired color space in the output, see the section on \\"MediaLive Features - Video - color space\\" in the MediaLive User Guide.\nPASSTHROUGH: Keep the color space of the input content - do not convert it.\nAUTO:Convert all content that is SD to rec 601, and convert all content that is HD to rec 709.',
          }),
      )
      .exactOptional(),
    DisplayAspectRatio: z
      .intersection(
        Mpeg2DisplayRatioSchema,
        z.any().meta({ description: 'Sets the pixel aspect ratio for the encode.' }),
      )
      .exactOptional(),
    FilterSettings: z
      .intersection(
        Mpeg2FilterSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Optionally specify a noise reduction filter, which can improve quality of compressed content. If you do not choose a filter, no filter will be applied.\nTEMPORAL: This filter is useful for both source content that is noisy (when it has excessive digital artifacts) and source content that is clean.\nWhen the content is noisy, the filter cleans up the source content before the encoding phase, with these two effects: First, it improves the output video quality because the content has been cleaned up. Secondly, it decreases the bandwidth because MediaLive does not waste bits on encoding noise.\nWhen the content is reasonably clean, the filter tends to decrease the bitrate.',
          }),
      )
      .exactOptional(),
    FixedAfd: z
      .intersection(
        FixedAfdSchema,
        z
          .any()
          .meta({
            description:
              'Complete this field only when afdSignaling is set to FIXED. Enter the AFD value (4 bits) to write on all frames of the video encode.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z.intersection(
      IntegerMin1Schema,
      z
        .any()
        .meta({
          description:
            'description": "The framerate denominator. For example, 1001. The framerate is the numerator divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.',
        }),
    ),
    FramerateNumerator: z.intersection(
      IntegerMin1Schema,
      z
        .any()
        .meta({
          description:
            'The framerate numerator. For example, 24000. The framerate is the numerator divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.',
        }),
    ),
    GopClosedCadence: z
      .intersection(IntegerMin0Schema, z.any().meta({ description: 'MPEG2: default is open GOP.' }))
      .exactOptional(),
    GopNumBFrames: z
      .intersection(
        IntegerMin0Max7Schema,
        z
          .any()
          .meta({
            description:
              'Relates to the GOP structure. The number of B-frames between reference frames. If you do not know what a B-frame is, use the default.',
          }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Relates to the GOP structure. The GOP size (keyframe interval) in the units specified in gopSizeUnits. If you do not know what GOP is, use the default.\nIf gopSizeUnits is frames, then the gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, the gopSize must be greater than 0, but does not need to be an integer.',
          }),
      )
      .exactOptional(),
    GopSizeUnits: z
      .intersection(
        Mpeg2GopSizeUnitsSchema,
        z
          .any()
          .meta({
            description:
              'Relates to the GOP structure. Specifies whether the gopSize is specified in frames or seconds. If you do not plan to change the default gopSize, leave the default. If you specify SECONDS, MediaLive will internally convert the gop size to a frame count.',
          }),
      )
      .exactOptional(),
    ScanType: z
      .intersection(
        Mpeg2ScanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Set the scan type of the output to PROGRESSIVE or INTERLACED (top field first).',
          }),
      )
      .exactOptional(),
    SubgopLength: z
      .intersection(
        Mpeg2SubGopLengthSchema,
        z
          .any()
          .meta({
            description:
              'Relates to the GOP structure. If you do not know what GOP is, use the default.\nFIXED: Set the number of B-frames in each sub-GOP to the value in gopNumBFrames.\nDYNAMIC: Let MediaLive optimize the number of B-frames in each sub-GOP, to improve visual quality.',
          }),
      )
      .exactOptional(),
    TimecodeInsertion: z
      .intersection(
        Mpeg2TimecodeInsertionBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Determines how MediaLive inserts timecodes in the output video. For detailed information about setting up the input and the output for a timecode, see the section on \\"MediaLive Features - Timecode configuration\\" in the MediaLive User Guide.\nDISABLED: do not include timecodes.\nGOP_TIMECODE: Include timecode metadata in the GOP header.',
          }),
      )
      .exactOptional(),
    TimecodeBurninSettings: z
      .intersection(
        TimecodeBurninSettingsSchema,
        z.any().meta({ description: 'Timecode burn-in settings' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Mpeg2 Settings' })

export type Mpeg2Settings = z.infer<typeof Mpeg2SettingsSchema>

export const VideoCodecSettingsSchema = z
  .object({
    FrameCaptureSettings: z.intersection(FrameCaptureSettingsSchema, z.any()).exactOptional(),
    H264Settings: z.intersection(H264SettingsSchema, z.any()).exactOptional(),
    H265Settings: z.intersection(H265SettingsSchema, z.any()).exactOptional(),
    Mpeg2Settings: z.intersection(Mpeg2SettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Video Codec Settings' })

export type VideoCodecSettings = z.infer<typeof VideoCodecSettingsSchema>

export const VideoDescriptionRespondToAfdSchema = z
  .enum(['NONE', 'PASSTHROUGH', 'RESPOND'])
  .meta({ description: 'Video Description Respond To Afd' })

export type VideoDescriptionRespondToAfd = z.infer<typeof VideoDescriptionRespondToAfdSchema>

export const VideoDescriptionScalingBehaviorSchema = z
  .enum(['DEFAULT', 'STRETCH_TO_OUTPUT'])
  .meta({ description: 'Video Description Scaling Behavior' })

export type VideoDescriptionScalingBehavior = z.infer<typeof VideoDescriptionScalingBehaviorSchema>

export const VideoDescriptionSchema = z
  .object({
    CodecSettings: z
      .intersection(
        VideoCodecSettingsSchema,
        z.any().meta({ description: 'Video codec settings.' }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Output video height, in pixels. Must be an even number. For most codecs, you can leave this field and width blank in order to use the height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec, height and width are required.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of this VideoDescription. Outputs will use this name to uniquely identify this Description.  Description names should be unique within this Live Event.',
        }),
    ),
    RespondToAfd: z
      .intersection(
        VideoDescriptionRespondToAfdSchema,
        z
          .any()
          .meta({
            description:
              'Indicates how MediaLive will respond to the AFD values that might be in the input video. If you do not know what AFD signaling is, or if your downstream system has not given you guidance, choose PASSTHROUGH.\nRESPOND: MediaLive clips the input video using a formula that uses the AFD values (configured in afdSignaling ), the input display aspect ratio, and the output display aspect ratio. MediaLive also includes the AFD values in the output, unless the codec for this encode is FRAME_CAPTURE.\nPASSTHROUGH: MediaLive ignores the AFD values and does not clip the video. But MediaLive does include the values in the output.\nNONE: MediaLive does not clip the input video and does not include the AFD values in the output',
          }),
      )
      .exactOptional(),
    ScalingBehavior: z
      .intersection(
        VideoDescriptionScalingBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'STRETCH_TO_OUTPUT configures the output position to stretch the video to the specified output resolution (height and width). This option will override any position value. DEFAULT may insert black boxes (pillar boxes or letter boxes) around the video to provide the specified output resolution.',
          }),
      )
      .exactOptional(),
    Sharpness: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Changes the strength of the anti-alias filter used for scaling. 0 is the softest setting, 100 is the sharpest. A setting of 50 is recommended for most content.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Output video width, in pixels. Must be an even number. For most codecs, you can leave this field and height blank in order to use the height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec, height and width are required.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Video settings for this stream.' })

export type VideoDescription = z.infer<typeof VideoDescriptionSchema>

export const ListOfVideoDescriptionSchema = z
  .array(VideoDescriptionSchema)
  .meta({ description: 'Placeholder documentation for __listOfVideoDescription' })

export type ListOfVideoDescription = z.infer<typeof ListOfVideoDescriptionSchema>

export const EncoderSettingsSchema = z
  .object({
    AudioDescriptions: z.intersection(ListOfAudioDescriptionSchema, z.any()),
    AvailBlanking: z
      .intersection(
        AvailBlankingSchema,
        z.any().meta({ description: 'Settings for ad avail blanking.' }),
      )
      .exactOptional(),
    AvailConfiguration: z
      .intersection(
        AvailConfigurationSchema,
        z.any().meta({ description: 'Event-wide configuration settings for ad avail insertion.' }),
      )
      .exactOptional(),
    BlackoutSlate: z
      .intersection(
        BlackoutSlateSchema,
        z.any().meta({ description: 'Settings for blackout slate.' }),
      )
      .exactOptional(),
    CaptionDescriptions: z
      .intersection(
        ListOfCaptionDescriptionSchema,
        z.any().meta({ description: 'Settings for caption decriptions' }),
      )
      .exactOptional(),
    FeatureActivations: z
      .intersection(FeatureActivationsSchema, z.any().meta({ description: 'Feature Activations' }))
      .exactOptional(),
    GlobalConfiguration: z
      .intersection(
        GlobalConfigurationSchema,
        z.any().meta({ description: 'Configuration settings that apply to the event as a whole.' }),
      )
      .exactOptional(),
    MotionGraphicsConfiguration: z
      .intersection(
        MotionGraphicsConfigurationSchema,
        z.any().meta({ description: 'Settings for motion graphics.' }),
      )
      .exactOptional(),
    NielsenConfiguration: z
      .intersection(
        NielsenConfigurationSchema,
        z.any().meta({ description: 'Nielsen configuration settings.' }),
      )
      .exactOptional(),
    OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()),
    TimecodeConfig: z.intersection(
      TimecodeConfigSchema,
      z
        .any()
        .meta({
          description:
            'Contains settings used to acquire and adjust timecode information from inputs.',
        }),
    ),
    VideoDescriptions: z.intersection(ListOfVideoDescriptionSchema, z.any()),
  })
  .meta({ description: 'Encoder Settings' })

export type EncoderSettings = z.infer<typeof EncoderSettingsSchema>

export const AudioSilenceFailoverSettingsSchema = z
  .object({
    AudioSelectorName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The name of the audio selector in the input that MediaLive should monitor to detect silence. Select your most important rendition. If you didn't create an audio selector in this input, leave blank.",
        }),
    ),
    AudioSilenceThresholdMsec: z
      .intersection(
        IntegerMin1000Schema,
        z
          .any()
          .meta({
            description:
              'The amount of time (in milliseconds) that the active input must be silent before automatic input failover occurs. Silence is defined as audio loss or audio quieter than -50 dBFS.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for AudioSilenceFailoverSettings' })

export type AudioSilenceFailoverSettings = z.infer<typeof AudioSilenceFailoverSettingsSchema>

export const IntegerMin100Schema = z
  .int()
  .min(100)
  .meta({ description: 'Placeholder documentation for __integerMin100' })

export type IntegerMin100 = z.infer<typeof IntegerMin100Schema>

export const InputLossFailoverSettingsSchema = z
  .object({
    InputLossThresholdMsec: z
      .intersection(
        IntegerMin100Schema,
        z
          .any()
          .meta({
            description:
              'The amount of time (in milliseconds) that no input is detected. After that time, an input failover will occur.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'MediaLive will perform a failover if content is not detected in this input for the specified period.',
  })

export type InputLossFailoverSettings = z.infer<typeof InputLossFailoverSettingsSchema>

export const DoubleMin0Max1Schema = z
  .number()
  .meta({ description: 'Placeholder documentation for __doubleMin0Max1' })

export type DoubleMin0Max1 = z.infer<typeof DoubleMin0Max1Schema>

export const VideoBlackFailoverSettingsSchema = z
  .object({
    BlackDetectThreshold: z
      .intersection(
        DoubleMin0Max1Schema,
        z
          .any()
          .meta({
            description:
              "A value used in calculating the threshold below which MediaLive considers a pixel to be 'black'. For the input to be considered black, every pixel in a frame must be below this threshold. The threshold is calculated as a percentage (expressed as a decimal) of white. Therefore .1 means 10% white (or 90% black). Note how the formula works for any color depth. For example, if you set this field to 0.1 in 10-bit color depth: (1023*0.1=102.3), which means a pixel value of 102 or less is 'black'. If you set this field to .1 in an 8-bit color depth: (255*0.1=25.5), which means a pixel value of 25 or less is 'black'. The range is 0.0 to 1.0, with any number of decimal places.",
          }),
      )
      .exactOptional(),
    VideoBlackThresholdMsec: z
      .intersection(
        IntegerMin1000Schema,
        z
          .any()
          .meta({
            description:
              'The amount of time (in milliseconds) that the active input must be black before automatic input failover occurs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for VideoBlackFailoverSettings' })

export type VideoBlackFailoverSettings = z.infer<typeof VideoBlackFailoverSettingsSchema>

export const FailoverConditionSettingsSchema = z
  .object({
    AudioSilenceSettings: z
      .intersection(
        AudioSilenceFailoverSettingsSchema,
        z
          .any()
          .meta({
            description:
              'MediaLive will perform a failover if the specified audio selector is silent for the specified period.',
          }),
      )
      .exactOptional(),
    InputLossSettings: z
      .intersection(
        InputLossFailoverSettingsSchema,
        z
          .any()
          .meta({
            description:
              'MediaLive will perform a failover if content is not detected in this input for the specified period.',
          }),
      )
      .exactOptional(),
    VideoBlackSettings: z
      .intersection(
        VideoBlackFailoverSettingsSchema,
        z
          .any()
          .meta({
            description:
              'MediaLive will perform a failover if content is considered black for the specified period.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for one failover condition.' })

export type FailoverConditionSettings = z.infer<typeof FailoverConditionSettingsSchema>

export const FailoverConditionSchema = z
  .object({
    FailoverConditionSettings: z
      .intersection(
        FailoverConditionSettingsSchema,
        z.any().meta({ description: 'Failover condition type-specific settings.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Failover Condition settings. There can be multiple failover conditions inside AutomaticInputFailoverSettings.',
  })

export type FailoverCondition = z.infer<typeof FailoverConditionSchema>

export const ListOfFailoverConditionSchema = z
  .array(FailoverConditionSchema)
  .meta({ description: 'Placeholder documentation for __listOfFailoverCondition' })

export type ListOfFailoverCondition = z.infer<typeof ListOfFailoverConditionSchema>

export const InputPreferenceSchema = z
  .enum(['EQUAL_INPUT_PREFERENCE', 'PRIMARY_INPUT_PREFERRED'])
  .meta({
    description:
      'Input preference when deciding which input to make active when a previously failed input has recovered.\nIf \\"EQUAL_INPUT_PREFERENCE\\", then the active input will stay active as long as it is healthy.\nIf \\"PRIMARY_INPUT_PREFERRED\\", then always switch back to the primary input when it is healthy.\n',
  })

export type InputPreference = z.infer<typeof InputPreferenceSchema>

export const AutomaticInputFailoverSettingsSchema = z
  .object({
    ErrorClearTimeMsec: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'This clear time defines the requirement a recovered input must meet to be considered healthy. The input must have no failover conditions for this length of time. Enter a time in milliseconds. This value is particularly important if the input_preference for the failover pair is set to PRIMARY_INPUT_PREFERRED, because after this time, MediaLive will switch back to the primary input.',
          }),
      )
      .exactOptional(),
    FailoverConditions: z
      .intersection(
        ListOfFailoverConditionSchema,
        z
          .any()
          .meta({
            description:
              'A list of failover conditions. If any of these conditions occur, MediaLive will perform a failover to the other input.',
          }),
      )
      .exactOptional(),
    InputPreference: z
      .intersection(
        InputPreferenceSchema,
        z
          .any()
          .meta({
            description:
              'Input preference when deciding which input to make active when a previously failed input has recovered.',
          }),
      )
      .exactOptional(),
    SecondaryInputId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The input ID of the secondary input in the automatic input failover pair.',
        }),
    ),
  })
  .meta({ description: 'The settings for Automatic Input Failover.' })

export type AutomaticInputFailoverSettings = z.infer<typeof AutomaticInputFailoverSettingsSchema>

export const AudioHlsRenditionSelectionSchema = z
  .object({
    GroupId: z.intersection(
      StringMin1Schema,
      z
        .any()
        .meta({
          description:
            'Specifies the GROUP-ID in the #EXT-X-MEDIA tag of the target HLS audio rendition.',
        }),
    ),
    Name: z.intersection(
      StringMin1Schema,
      z
        .any()
        .meta({
          description:
            'Specifies the NAME in the #EXT-X-MEDIA tag of the target HLS audio rendition.',
        }),
    ),
  })
  .meta({ description: 'Audio Hls Rendition Selection' })

export type AudioHlsRenditionSelection = z.infer<typeof AudioHlsRenditionSelectionSchema>

export const AudioLanguageSelectionPolicySchema = z
  .enum(['LOOSE', 'STRICT'])
  .meta({ description: 'Audio Language Selection Policy' })

export type AudioLanguageSelectionPolicy = z.infer<typeof AudioLanguageSelectionPolicySchema>

export const AudioLanguageSelectionSchema = z
  .object({
    LanguageCode: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Selects a specific three-letter language code from within an audio source.',
        }),
    ),
    LanguageSelectionPolicy: z
      .intersection(
        AudioLanguageSelectionPolicySchema,
        z
          .any()
          .meta({
            description:
              'When set to "strict", the transport stream demux strictly identifies audio streams by their language descriptor. If a PMT update occurs such that an audio stream matching the initially selected language is no longer present then mute will be encoded until the language returns. If "loose", then on a PMT update the demux will choose another audio stream in the program with the same stream type if it can\'t find one with the same language.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Audio Language Selection' })

export type AudioLanguageSelection = z.infer<typeof AudioLanguageSelectionSchema>

export const IntegerMin0Max8191Schema = z
  .int()
  .min(0)
  .max(8191)
  .meta({ description: 'Placeholder documentation for __integerMin0Max8191' })

export type IntegerMin0Max8191 = z.infer<typeof IntegerMin0Max8191Schema>

export const AudioPidSelectionSchema = z
  .object({
    Pid: z.intersection(
      IntegerMin0Max8191Schema,
      z.any().meta({ description: 'Selects a specific PID from within a source.' }),
    ),
  })
  .meta({ description: 'Audio Pid Selection' })

export type AudioPidSelection = z.infer<typeof AudioPidSelectionSchema>

export const AudioTrackSchema = z
  .object({
    Track: z.intersection(
      IntegerMin1Schema,
      z.any().meta({ description: '1-based integer value that maps to a specific audio track' }),
    ),
  })
  .meta({ description: 'Audio Track' })

export type AudioTrack = z.infer<typeof AudioTrackSchema>

export const ListOfAudioTrackSchema = z
  .array(AudioTrackSchema)
  .meta({ description: 'Placeholder documentation for __listOfAudioTrack' })

export type ListOfAudioTrack = z.infer<typeof ListOfAudioTrackSchema>

export const DolbyEProgramSelectionSchema = z
  .enum([
    'ALL_CHANNELS',
    'PROGRAM_1',
    'PROGRAM_2',
    'PROGRAM_3',
    'PROGRAM_4',
    'PROGRAM_5',
    'PROGRAM_6',
    'PROGRAM_7',
    'PROGRAM_8',
  ])
  .meta({ description: 'Dolby EProgram Selection' })

export type DolbyEProgramSelection = z.infer<typeof DolbyEProgramSelectionSchema>

export const AudioDolbyEDecodeSchema = z
  .object({
    ProgramSelection: z.intersection(
      DolbyEProgramSelectionSchema,
      z
        .any()
        .meta({
          description:
            'Applies only to Dolby E. Enter the program ID (according to the metadata in the audio) of the Dolby E program to extract from the specified track. One program extracted per audio selector. To select multiple programs, create multiple selectors with the same Track and different Program numbers. “All channels” means to ignore the program IDs and include all the channels in this selector; useful if metadata is known to be incorrect.',
        }),
    ),
  })
  .meta({ description: 'Audio Dolby EDecode' })

export type AudioDolbyEDecode = z.infer<typeof AudioDolbyEDecodeSchema>

export const AudioTrackSelectionSchema = z
  .object({
    Tracks: z.intersection(
      ListOfAudioTrackSchema,
      z
        .any()
        .meta({ description: 'Selects one or more unique audio tracks from within a source.' }),
    ),
    DolbyEDecode: z
      .intersection(
        AudioDolbyEDecodeSchema,
        z
          .any()
          .meta({
            description:
              'Configure decoding options for Dolby E streams - these should be Dolby E frames carried in PCM streams tagged with SMPTE-337',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Audio Track Selection' })

export type AudioTrackSelection = z.infer<typeof AudioTrackSelectionSchema>

export const AudioSelectorSettingsSchema = z
  .object({
    AudioHlsRenditionSelection: z
      .intersection(AudioHlsRenditionSelectionSchema, z.any())
      .exactOptional(),
    AudioLanguageSelection: z.intersection(AudioLanguageSelectionSchema, z.any()).exactOptional(),
    AudioPidSelection: z.intersection(AudioPidSelectionSchema, z.any()).exactOptional(),
    AudioTrackSelection: z.intersection(AudioTrackSelectionSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Audio Selector Settings' })

export type AudioSelectorSettings = z.infer<typeof AudioSelectorSettingsSchema>

export const AudioSelectorSchema = z
  .object({
    Name: z.intersection(
      StringMin1Schema,
      z
        .any()
        .meta({
          description:
            'The name of this AudioSelector. AudioDescriptions will use this name to uniquely identify this Selector.  Selector names should be unique per input.',
        }),
    ),
    SelectorSettings: z
      .intersection(
        AudioSelectorSettingsSchema,
        z.any().meta({ description: 'The audio selector settings.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Audio Selector' })

export type AudioSelector = z.infer<typeof AudioSelectorSchema>

export const ListOfAudioSelectorSchema = z
  .array(AudioSelectorSchema)
  .meta({ description: 'Placeholder documentation for __listOfAudioSelector' })

export type ListOfAudioSelector = z.infer<typeof ListOfAudioSelectorSchema>

export const AncillarySourceSettingsSchema = z
  .object({
    SourceAncillaryChannelNumber: z
      .intersection(
        IntegerMin1Max4Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the number (1 to 4) of the captions channel you want to extract from the ancillary captions. If you plan to convert the ancillary captions to another format, complete this field. If you plan to choose Embedded as the captions destination in the output (to pass through all the channels in the ancillary captions), leave this field blank because MediaLive ignores the field.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ancillary Source Settings' })

export type AncillarySourceSettings = z.infer<typeof AncillarySourceSettingsSchema>

export const AribSourceSettingsSchema = z.object({}).meta({ description: 'Arib Source Settings' })

export type AribSourceSettings = z.infer<typeof AribSourceSettingsSchema>

export const DvbSubOcrLanguageSchema = z
  .enum(['DEU', 'ENG', 'FRA', 'NLD', 'POR', 'SPA'])
  .meta({ description: 'Dvb Sub Ocr Language' })

export type DvbSubOcrLanguage = z.infer<typeof DvbSubOcrLanguageSchema>

export const DvbSubSourceSettingsSchema = z
  .object({
    OcrLanguage: z
      .intersection(
        DvbSubOcrLanguageSchema,
        z
          .any()
          .meta({
            description:
              'If you will configure a WebVTT caption description that references this caption selector, use this field to\nprovide the language to consider when translating the image-based source to text.',
          }),
      )
      .exactOptional(),
    Pid: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'When using DVB-Sub with Burn-In or SMPTE-TT, use this PID for the source content. Unused for DVB-Sub passthrough. All DVB-Sub content is passed through, regardless of selectors.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dvb Sub Source Settings' })

export type DvbSubSourceSettings = z.infer<typeof DvbSubSourceSettingsSchema>

export const EmbeddedConvert608To708Schema = z
  .enum(['DISABLED', 'UPCONVERT'])
  .meta({ description: 'Embedded Convert608 To708' })

export type EmbeddedConvert608To708 = z.infer<typeof EmbeddedConvert608To708Schema>

export const EmbeddedScte20DetectionSchema = z
  .enum(['AUTO', 'OFF'])
  .meta({ description: 'Embedded Scte20 Detection' })

export type EmbeddedScte20Detection = z.infer<typeof EmbeddedScte20DetectionSchema>

export const IntegerMin1Max5Schema = z
  .int()
  .min(1)
  .max(5)
  .meta({ description: 'Placeholder documentation for __integerMin1Max5' })

export type IntegerMin1Max5 = z.infer<typeof IntegerMin1Max5Schema>

export const EmbeddedSourceSettingsSchema = z
  .object({
    Convert608To708: z
      .intersection(
        EmbeddedConvert608To708Schema,
        z
          .any()
          .meta({
            description:
              'If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708 wrapper as well as translated into 708. 708 data present in the source content will be discarded.',
          }),
      )
      .exactOptional(),
    Scte20Detection: z
      .intersection(
        EmbeddedScte20DetectionSchema,
        z
          .any()
          .meta({
            description:
              'Set to "auto" to handle streams with intermittent and/or non-aligned SCTE-20 and Embedded captions.',
          }),
      )
      .exactOptional(),
    Source608ChannelNumber: z
      .intersection(
        IntegerMin1Max4Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
          }),
      )
      .exactOptional(),
    Source608TrackNumber: z
      .intersection(
        IntegerMin1Max5Schema,
        z.any().meta({ description: 'This field is unused and deprecated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Embedded Source Settings' })

export type EmbeddedSourceSettings = z.infer<typeof EmbeddedSourceSettingsSchema>

export const Scte20Convert608To708Schema = z
  .enum(['DISABLED', 'UPCONVERT'])
  .meta({ description: 'Scte20 Convert608 To708' })

export type Scte20Convert608To708 = z.infer<typeof Scte20Convert608To708Schema>

export const Scte20SourceSettingsSchema = z
  .object({
    Convert608To708: z
      .intersection(
        Scte20Convert608To708Schema,
        z
          .any()
          .meta({
            description:
              'If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708 wrapper as well as translated into 708. 708 data present in the source content will be discarded.',
          }),
      )
      .exactOptional(),
    Source608ChannelNumber: z
      .intersection(
        IntegerMin1Max4Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Scte20 Source Settings' })

export type Scte20SourceSettings = z.infer<typeof Scte20SourceSettingsSchema>

export const Scte27OcrLanguageSchema = z
  .enum(['DEU', 'ENG', 'FRA', 'NLD', 'POR', 'SPA'])
  .meta({ description: 'Scte27 Ocr Language' })

export type Scte27OcrLanguage = z.infer<typeof Scte27OcrLanguageSchema>

export const Scte27SourceSettingsSchema = z
  .object({
    OcrLanguage: z
      .intersection(
        Scte27OcrLanguageSchema,
        z
          .any()
          .meta({
            description:
              'If you will configure a WebVTT caption description that references this caption selector, use this field to\nprovide the language to consider when translating the image-based source to text.',
          }),
      )
      .exactOptional(),
    Pid: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'The pid field is used in conjunction with the caption selector languageCode field as follows:\n  - Specify PID and Language: Extracts captions from that PID; the language is "informational".\n  - Specify PID and omit Language: Extracts the specified PID.\n  - Omit PID and specify Language: Extracts the specified language, whichever PID that happens to be.\n  - Omit PID and omit Language: Valid only if source is DVB-Sub that is being passed through; all languages will be passed through.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Scte27 Source Settings' })

export type Scte27SourceSettings = z.infer<typeof Scte27SourceSettingsSchema>

export const DoubleMin0Max100Schema = z
  .number()
  .meta({ description: 'Placeholder documentation for __doubleMin0Max100' })

export type DoubleMin0Max100 = z.infer<typeof DoubleMin0Max100Schema>

export const CaptionRectangleSchema = z
  .object({
    Height: z.intersection(
      DoubleMin0Max100Schema,
      z
        .any()
        .meta({
          description:
            'See the description in leftOffset.\nFor height, specify the entire height of the rectangle as a percentage of the underlying frame height. For example, \\"80\\" means the rectangle height is 80% of the underlying frame height. The topOffset and rectangleHeight must add up to 100% or less.\nThis field corresponds to tts:extent - Y in the TTML standard.',
        }),
    ),
    LeftOffset: z.intersection(
      DoubleMin0Max100Schema,
      z
        .any()
        .meta({
          description:
            'Applies only if you plan to convert these source captions to EBU-TT-D or TTML in an output. (Make sure to leave the default if you don\'t have either of these formats in the output.) You can define a display rectangle for the captions that is smaller than the underlying video frame. You define the rectangle by specifying the position of the left edge, top edge, bottom edge, and right edge of the rectangle, all within the underlying video frame. The units for the measurements are percentages.\nIf you specify a value for one of these fields, you must specify a value for all of them.\nFor leftOffset, specify the position of the left edge of the rectangle, as a percentage of the underlying frame width, and relative to the left edge of the frame. For example, \\"10\\" means the measurement is 10% of the underlying frame width. The rectangle left edge starts at that position from the left edge of the frame.\nThis field corresponds to tts:origin - X in the TTML standard.',
        }),
    ),
    TopOffset: z.intersection(
      DoubleMin0Max100Schema,
      z
        .any()
        .meta({
          description:
            'See the description in leftOffset.\nFor topOffset, specify the position of the top edge of the rectangle, as a percentage of the underlying frame height, and relative to the top edge of the frame. For example, \\"10\\" means the measurement is 10% of the underlying frame height. The rectangle top edge starts at that position from the top edge of the frame.\nThis field corresponds to tts:origin - Y in the TTML standard.',
        }),
    ),
    Width: z.intersection(
      DoubleMin0Max100Schema,
      z
        .any()
        .meta({
          description:
            'See the description in leftOffset.\nFor width, specify the entire width of the rectangle as a percentage of the underlying frame width. For example, \\"80\\" means the rectangle width is 80% of the underlying frame width. The leftOffset and rectangleWidth must add up to 100% or less.\nThis field corresponds to tts:extent - X in the TTML standard.',
        }),
    ),
  })
  .meta({ description: 'Caption Rectangle' })

export type CaptionRectangle = z.infer<typeof CaptionRectangleSchema>

export const TeletextSourceSettingsSchema = z
  .object({
    OutputRectangle: z
      .intersection(
        CaptionRectangleSchema,
        z
          .any()
          .meta({
            description: 'Optionally defines a region where TTML style captions will be displayed',
          }),
      )
      .exactOptional(),
    PageNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the teletext page number within the data stream from which to extract captions. Range of 0x100 (256) to 0x8FF (2303). Unused for passthrough. Should be specified as a hexadecimal string with no "0x" prefix.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Teletext Source Settings' })

export type TeletextSourceSettings = z.infer<typeof TeletextSourceSettingsSchema>

export const CaptionSelectorSettingsSchema = z
  .object({
    AncillarySourceSettings: z.intersection(AncillarySourceSettingsSchema, z.any()).exactOptional(),
    AribSourceSettings: z.intersection(AribSourceSettingsSchema, z.any()).exactOptional(),
    DvbSubSourceSettings: z.intersection(DvbSubSourceSettingsSchema, z.any()).exactOptional(),
    EmbeddedSourceSettings: z.intersection(EmbeddedSourceSettingsSchema, z.any()).exactOptional(),
    Scte20SourceSettings: z.intersection(Scte20SourceSettingsSchema, z.any()).exactOptional(),
    Scte27SourceSettings: z.intersection(Scte27SourceSettingsSchema, z.any()).exactOptional(),
    TeletextSourceSettings: z.intersection(TeletextSourceSettingsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Caption Selector Settings' })

export type CaptionSelectorSettings = z.infer<typeof CaptionSelectorSettingsSchema>

export const CaptionSelectorSchema = z
  .object({
    LanguageCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'When specified this field indicates the three letter language code of the caption track to extract from the source.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringMin1Schema,
      z
        .any()
        .meta({
          description:
            'Name identifier for a caption selector.  This name is used to associate this caption selector with one or more caption descriptions.  Names must be unique within an event.',
        }),
    ),
    SelectorSettings: z
      .intersection(
        CaptionSelectorSettingsSchema,
        z.any().meta({ description: 'Caption selector settings.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Caption Selector' })

export type CaptionSelector = z.infer<typeof CaptionSelectorSchema>

export const ListOfCaptionSelectorSchema = z
  .array(CaptionSelectorSchema)
  .meta({ description: 'Placeholder documentation for __listOfCaptionSelector' })

export type ListOfCaptionSelector = z.infer<typeof ListOfCaptionSelectorSchema>

export const InputDeblockFilterSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Input Deblock Filter' })

export type InputDeblockFilter = z.infer<typeof InputDeblockFilterSchema>

export const InputDenoiseFilterSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Input Denoise Filter' })

export type InputDenoiseFilter = z.infer<typeof InputDenoiseFilterSchema>

export const InputFilterSchema = z
  .enum(['AUTO', 'DISABLED', 'FORCED'])
  .meta({ description: 'Input Filter' })

export type InputFilter = z.infer<typeof InputFilterSchema>

export const HlsScte35SourceTypeSchema = z
  .enum(['MANIFEST', 'SEGMENTS'])
  .meta({ description: 'Hls Scte35 Source Type' })

export type HlsScte35SourceType = z.infer<typeof HlsScte35SourceTypeSchema>

export const HlsInputSettingsSchema = z
  .object({
    Bandwidth: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'When specified the HLS stream with the m3u8 BANDWIDTH that most closely matches this value will be chosen, otherwise the highest bandwidth stream in the m3u8 will be chosen.  The bitrate is specified in bits per second, as in an HLS manifest.',
          }),
      )
      .exactOptional(),
    BufferSegments: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'When specified, reading of the HLS input will begin this many buffer segments from the end (most recently written segment).  When not specified, the HLS input will begin with the first segment specified in the m3u8.',
          }),
      )
      .exactOptional(),
    Retries: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive times that attempts to read a manifest or segment must fail before the input is considered unavailable.',
          }),
      )
      .exactOptional(),
    RetryInterval: z
      .intersection(
        IntegerMin0Schema,
        z
          .any()
          .meta({
            description:
              'The number of seconds between retries when an attempt to read a manifest or segment fails.',
          }),
      )
      .exactOptional(),
    Scte35Source: z
      .intersection(
        HlsScte35SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the source for the SCTE-35 messages that MediaLive will ingest. Messages can be ingested from the content segments (in the stream) or from tags in the playlist (the HLS manifest). MediaLive ignores SCTE-35 information in the source that is not selected.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Hls Input Settings' })

export type HlsInputSettings = z.infer<typeof HlsInputSettingsSchema>

export const NetworkInputServerValidationSchema = z
  .enum(['CHECK_CRYPTOGRAPHY_AND_VALIDATE_NAME', 'CHECK_CRYPTOGRAPHY_ONLY'])
  .meta({ description: 'Network Input Server Validation' })

export type NetworkInputServerValidation = z.infer<typeof NetworkInputServerValidationSchema>

export const NetworkInputSettingsSchema = z
  .object({
    HlsInputSettings: z
      .intersection(
        HlsInputSettingsSchema,
        z
          .any()
          .meta({
            description: 'Specifies HLS input settings when the uri is for a HLS manifest.',
          }),
      )
      .exactOptional(),
    ServerValidation: z
      .intersection(
        NetworkInputServerValidationSchema,
        z
          .any()
          .meta({
            description:
              "Check HTTPS server certificates. When set to checkCryptographyOnly, cryptography in the certificate will be checked, but not the server's name. Certain subdomains (notably S3 buckets that use dots in the bucket name) do not strictly match the corresponding certificate's wildcard pattern and would otherwise cause the event to error. This setting is ignored for protocols that do not use https.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Network source to transcode. Must be accessible to the Elemental Live node that is running the live event through a network connection.',
  })

export type NetworkInputSettings = z.infer<typeof NetworkInputSettingsSchema>

export const IntegerMin32Max8191Schema = z
  .int()
  .min(32)
  .max(8191)
  .meta({ description: 'Placeholder documentation for __integerMin32Max8191' })

export type IntegerMin32Max8191 = z.infer<typeof IntegerMin32Max8191Schema>

export const Smpte2038DataPreferenceSchema = z
  .enum(['IGNORE', 'PREFER'])
  .meta({ description: 'Smpte2038 Data Preference' })

export type Smpte2038DataPreference = z.infer<typeof Smpte2038DataPreferenceSchema>

export const InputSourceEndBehaviorSchema = z
  .enum(['CONTINUE', 'LOOP'])
  .meta({ description: 'Input Source End Behavior' })

export type InputSourceEndBehavior = z.infer<typeof InputSourceEndBehaviorSchema>

export const VideoSelectorColorSpaceSchema = z
  .enum(['FOLLOW', 'HDR10', 'HLG_2020', 'REC_601', 'REC_709'])
  .meta({ description: 'Video Selector Color Space' })

export type VideoSelectorColorSpace = z.infer<typeof VideoSelectorColorSpaceSchema>

export const VideoSelectorColorSpaceSettingsSchema = z
  .object({ Hdr10Settings: z.intersection(Hdr10SettingsSchema, z.any()).exactOptional() })
  .meta({ description: 'Video Selector Color Space Settings' })

export type VideoSelectorColorSpaceSettings = z.infer<typeof VideoSelectorColorSpaceSettingsSchema>

export const VideoSelectorColorSpaceUsageSchema = z
  .enum(['FALLBACK', 'FORCE'])
  .meta({ description: 'Video Selector Color Space Usage' })

export type VideoSelectorColorSpaceUsage = z.infer<typeof VideoSelectorColorSpaceUsageSchema>

export const VideoSelectorPidSchema = z
  .object({
    Pid: z
      .intersection(
        IntegerMin0Max8191Schema,
        z.any().meta({ description: 'Selects a specific PID from within a video source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Video Selector Pid' })

export type VideoSelectorPid = z.infer<typeof VideoSelectorPidSchema>

export const VideoSelectorProgramIdSchema = z
  .object({
    ProgramId: z
      .intersection(
        IntegerMin0Max65536Schema,
        z
          .any()
          .meta({
            description:
              "Selects a specific program from within a multi-program transport stream. If the program doesn't exist, the first program within the transport stream will be selected by default.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Video Selector Program Id' })

export type VideoSelectorProgramId = z.infer<typeof VideoSelectorProgramIdSchema>

export const VideoSelectorSettingsSchema = z
  .object({
    VideoSelectorPid: z.intersection(VideoSelectorPidSchema, z.any()).exactOptional(),
    VideoSelectorProgramId: z.intersection(VideoSelectorProgramIdSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Video Selector Settings' })

export type VideoSelectorSettings = z.infer<typeof VideoSelectorSettingsSchema>

export const VideoSelectorSchema = z
  .object({
    ColorSpace: z
      .intersection(
        VideoSelectorColorSpaceSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the color space of an input. This setting works in tandem with colorSpaceUsage and a video description's colorSpaceSettingsChoice to determine if any conversion will be performed.",
          }),
      )
      .exactOptional(),
    ColorSpaceSettings: z
      .intersection(
        VideoSelectorColorSpaceSettingsSchema,
        z.any().meta({ description: 'Color space settings' }),
      )
      .exactOptional(),
    ColorSpaceUsage: z
      .intersection(
        VideoSelectorColorSpaceUsageSchema,
        z
          .any()
          .meta({
            description:
              'Applies only if colorSpace is a value other than follow. This field controls how the value in the colorSpace field will be used. fallback means that when the input does include color space data, that data will be used, but when the input has no color space data, the value in colorSpace will be used. Choose fallback if your input is sometimes missing color space data, but when it does have color space data, that data is correct. force means to always use the value in colorSpace. Choose force if your input usually has no color space data or might have unreliable color space data.',
          }),
      )
      .exactOptional(),
    SelectorSettings: z
      .intersection(
        VideoSelectorSettingsSchema,
        z.any().meta({ description: 'The video selector settings.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a particular video stream within an input source. An input may have only a single video selector.',
  })

export type VideoSelector = z.infer<typeof VideoSelectorSchema>

export const InputSettingsSchema = z
  .object({
    AudioSelectors: z
      .intersection(
        ListOfAudioSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Used to select the audio stream to decode for inputs that have multiple available.',
          }),
      )
      .exactOptional(),
    CaptionSelectors: z
      .intersection(
        ListOfCaptionSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Used to select the caption input to use for inputs that have multiple available.',
          }),
      )
      .exactOptional(),
    DeblockFilter: z
      .intersection(
        InputDeblockFilterSchema,
        z.any().meta({ description: 'Enable or disable the deblock filter when filtering.' }),
      )
      .exactOptional(),
    DenoiseFilter: z
      .intersection(
        InputDenoiseFilterSchema,
        z.any().meta({ description: 'Enable or disable the denoise filter when filtering.' }),
      )
      .exactOptional(),
    FilterStrength: z
      .intersection(
        IntegerMin1Max5Schema,
        z
          .any()
          .meta({
            description: 'Adjusts the magnitude of filtering from 1 (minimal) to 5 (strongest).',
          }),
      )
      .exactOptional(),
    InputFilter: z
      .intersection(
        InputFilterSchema,
        z
          .any()
          .meta({
            description:
              'Turns on the filter for this input. MPEG-2 inputs have the deblocking filter enabled by default.\n1) auto - filtering will be applied depending on input type/quality\n2) disabled - no filtering will be applied to the input\n3) forced - filtering will be applied regardless of input type',
          }),
      )
      .exactOptional(),
    NetworkInputSettings: z
      .intersection(NetworkInputSettingsSchema, z.any().meta({ description: 'Input settings.' }))
      .exactOptional(),
    Scte35Pid: z
      .intersection(
        IntegerMin32Max8191Schema,
        z
          .any()
          .meta({
            description:
              'PID from which to read SCTE-35 messages. If left undefined, EML will select the first SCTE-35 PID found in the input.',
          }),
      )
      .exactOptional(),
    Smpte2038DataPreference: z
      .intersection(
        Smpte2038DataPreferenceSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to extract applicable ancillary data from a SMPTE-2038 source in this input. Applicable data types are captions, timecode, AFD, and SCTE-104 messages.\n- PREFER: Extract from SMPTE-2038 if present in this input, otherwise extract from another source (if any).\n- IGNORE: Never extract any ancillary data from SMPTE-2038.',
          }),
      )
      .exactOptional(),
    SourceEndBehavior: z
      .intersection(
        InputSourceEndBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Loop input if it is a file. This allows a file input to be streamed indefinitely.',
          }),
      )
      .exactOptional(),
    VideoSelector: z
      .intersection(
        VideoSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Informs which video elementary stream to decode for input types that have multiple available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Live Event input parameters. There can be multiple inputs in a single Live Event.',
  })

export type InputSettings = z.infer<typeof InputSettingsSchema>

export const InputAttachmentSchema = z
  .object({
    AutomaticInputFailoverSettings: z
      .intersection(
        AutomaticInputFailoverSettingsSchema,
        z
          .any()
          .meta({
            description:
              'User-specified settings for defining what the conditions are for declaring the input unhealthy and failing over to a different input.',
          }),
      )
      .exactOptional(),
    InputAttachmentName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'User-specified name for the attachment. This is required if the user wants to use this input in an input switch action.',
          }),
      )
      .exactOptional(),
    InputId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the input' }))
      .exactOptional(),
    InputSettings: z
      .intersection(
        InputSettingsSchema,
        z.any().meta({ description: 'Settings of an input (caption selector, etc.)' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for InputAttachment' })

export type InputAttachment = z.infer<typeof InputAttachmentSchema>

export const ListOfInputAttachmentSchema = z
  .array(InputAttachmentSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })

export type ListOfInputAttachment = z.infer<typeof ListOfInputAttachmentSchema>

export const InputCodecSchema = z
  .enum(['MPEG2', 'AVC', 'HEVC'])
  .meta({ description: 'codec in increasing order of complexity' })

export type InputCodec = z.infer<typeof InputCodecSchema>

export const InputMaximumBitrateSchema = z
  .enum(['MAX_10_MBPS', 'MAX_20_MBPS', 'MAX_50_MBPS'])
  .meta({
    description:
      'Maximum input bitrate in megabits per second. Bitrates up to 50 Mbps are supported currently.',
  })

export type InputMaximumBitrate = z.infer<typeof InputMaximumBitrateSchema>

export const InputResolutionSchema = z
  .enum(['SD', 'HD', 'UHD'])
  .meta({
    description:
      'Input resolution based on lines of vertical resolution in the input; SD is less than 720 lines, HD is 720 to 1080 lines, UHD is greater than 1080 lines\n',
  })

export type InputResolution = z.infer<typeof InputResolutionSchema>

export const InputSpecificationSchema = z
  .object({
    Codec: z
      .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
      .exactOptional(),
    MaximumBitrate: z
      .intersection(
        InputMaximumBitrateSchema,
        z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
      )
      .exactOptional(),
    Resolution: z
      .intersection(
        InputResolutionSchema,
        z.any().meta({ description: 'Input resolution, categorized coarsely' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for InputSpecification' })

export type InputSpecification = z.infer<typeof InputSpecificationSchema>

export const LogLevelSchema = z
  .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
  .meta({ description: 'The log level the user wants for their channel.' })

export type LogLevel = z.infer<typeof LogLevelSchema>

export const MaintenanceDaySchema = z
  .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
  .meta({ description: 'The currently selected maintenance day.' })

export type MaintenanceDay = z.infer<typeof MaintenanceDaySchema>

export const MaintenanceStatusSchema = z
  .object({
    MaintenanceDay: z
      .intersection(
        MaintenanceDaySchema,
        z.any().meta({ description: 'The currently selected maintenance day.' }),
      )
      .exactOptional(),
    MaintenanceDeadline: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Maintenance is required by the displayed date and time. Date and time is in ISO.',
          }),
      )
      .exactOptional(),
    MaintenanceScheduledDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The currently scheduled maintenance date and time. Date and time is in ISO.',
          }),
      )
      .exactOptional(),
    MaintenanceStartTime: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The currently selected maintenance start time. Time is in UTC.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for MaintenanceStatus' })

export type MaintenanceStatus = z.infer<typeof MaintenanceStatusSchema>

export const PipelineDetailSchema = z
  .object({
    ActiveInputAttachmentName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the active input attachment currently being ingested by this pipeline.',
          }),
      )
      .exactOptional(),
    ActiveInputSwitchActionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the input switch schedule action that occurred most recently and that resulted in the switch to the current input attachment for this pipeline.',
          }),
      )
      .exactOptional(),
    ActiveMotionGraphicsActionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the motion graphics activate action that occurred most recently and that resulted in the current graphics URI for this pipeline.',
          }),
      )
      .exactOptional(),
    ActiveMotionGraphicsUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The current URI being used for HTML5 motion graphics for this pipeline.',
          }),
      )
      .exactOptional(),
    PipelineId: z
      .intersection(StringSchema, z.any().meta({ description: 'Pipeline ID' }))
      .exactOptional(),
  })
  .meta({ description: 'Runtime details of a pipeline when a channel is running.' })

export type PipelineDetail = z.infer<typeof PipelineDetailSchema>

export const ListOfPipelineDetailSchema = z
  .array(PipelineDetailSchema)
  .meta({ description: 'Placeholder documentation for __listOfPipelineDetail' })

export type ListOfPipelineDetail = z.infer<typeof ListOfPipelineDetailSchema>

export const ChannelStateSchema = z
  .enum([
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
  ])
  .meta({ description: 'Placeholder documentation for ChannelState' })

export type ChannelState = z.infer<typeof ChannelStateSchema>

export const TagsSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: 'Placeholder documentation for Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const VpcOutputSettingsDescriptionSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zones where the vpc subnets are located.\nThe first Availability Zone applies to the first subnet in the list of subnets.\nThe second Availability Zone applies to the second subnet.\n',
          }),
      )
      .exactOptional(),
    NetworkInterfaceIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "A list of Elastic Network Interfaces created by MediaLive in the customer's VPC\n",
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of up EC2 VPC security group IDs attached to the Output VPC network interfaces.\n',
          }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The properties for a private VPC Output\n' })

export type VpcOutputSettingsDescription = z.infer<typeof VpcOutputSettingsDescriptionSchema>

export const ChannelSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the channel.' }))
      .exactOptional(),
    CdiInputSpecification: z
      .intersection(
        CdiInputSpecificationSchema,
        z.any().meta({ description: 'Specification of CDI inputs for this channel' }),
      )
      .exactOptional(),
    ChannelClass: z
      .intersection(
        ChannelClassSchema,
        z
          .any()
          .meta({
            description:
              'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfOutputDestinationSchema,
        z
          .any()
          .meta({
            description:
              'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          }),
      )
      .exactOptional(),
    EgressEndpoints: z
      .intersection(
        ListOfChannelEgressEndpointSchema,
        z.any().meta({ description: 'The endpoints where outgoing connections initiate from' }),
      )
      .exactOptional(),
    EncoderSettings: z.intersection(EncoderSettingsSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the channel.' }))
      .exactOptional(),
    InputAttachments: z
      .intersection(
        ListOfInputAttachmentSchema,
        z.any().meta({ description: 'List of input attachments for channel.' }),
      )
      .exactOptional(),
    InputSpecification: z
      .intersection(
        InputSpecificationSchema,
        z.any().meta({ description: 'Specification of network and file inputs for this channel' }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z.any().meta({ description: 'The log level being written to CloudWatch Logs.' }),
      )
      .exactOptional(),
    Maintenance: z
      .intersection(
        MaintenanceStatusSchema,
        z.any().meta({ description: 'Maintenance settings for this channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the channel. (user-mutable)' }),
      )
      .exactOptional(),
    PipelineDetails: z
      .intersection(
        ListOfPipelineDetailSchema,
        z.any().meta({ description: 'Runtime details for the pipelines of a running channel.' }),
      )
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          }),
      )
      .exactOptional(),
    State: z.intersection(ChannelStateSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Vpc: z
      .intersection(
        VpcOutputSettingsDescriptionSchema,
        z.any().meta({ description: 'Settings for VPC output' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const CreateChannelResponseSchema = z
  .object({ Channel: z.intersection(ChannelSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for CreateChannelResponse' })

export type CreateChannelResponse = z.infer<typeof CreateChannelResponseSchema>

export const StringPattern010920300Schema = z
  .string()
  .regex(/^([0,1]?[0-9]|2[0-3]):00$/)
  .meta({ description: 'Placeholder documentation for __stringPattern010920300' })

export type StringPattern010920300 = z.infer<typeof StringPattern010920300Schema>

export const InputDestinationVpcSchema = z
  .object({
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The availability zone of the Input destination.\n' }),
      )
      .exactOptional(),
    NetworkInterfaceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The network interface ID of the Input destination in the VPC.\n' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The properties for a VPC type input destination.' })

export type InputDestinationVpc = z.infer<typeof InputDestinationVpcSchema>

export const InputDestinationSchema = z
  .object({
    Ip: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The system-generated static IP address of endpoint.\nIt remains fixed for the lifetime of the input.\n',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(StringSchema, z.any().meta({ description: 'The port number for the input.' }))
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This represents the endpoint that the customer stream will be\npushed to.\n',
          }),
      )
      .exactOptional(),
    Vpc: z.intersection(InputDestinationVpcSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'The settings for a PUSH type input.' })

export type InputDestination = z.infer<typeof InputDestinationSchema>

export const ListOfInputDestinationSchema = z
  .array(InputDestinationSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputDestination' })

export type ListOfInputDestination = z.infer<typeof ListOfInputDestinationSchema>

export const InputClassSchema = z
  .enum(['STANDARD', 'SINGLE_PIPELINE'])
  .meta({
    description: 'A standard input has two sources and a single pipeline input only has one.',
  })

export type InputClass = z.infer<typeof InputClassSchema>

export const InputDeviceSettingsSchema = z
  .object({
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique ID for the device.' }))
      .exactOptional(),
  })
  .meta({ description: 'Settings for an input device.' })

export type InputDeviceSettings = z.infer<typeof InputDeviceSettingsSchema>

export const ListOfInputDeviceSettingsSchema = z
  .array(InputDeviceSettingsSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputDeviceSettings' })

export type ListOfInputDeviceSettings = z.infer<typeof ListOfInputDeviceSettingsSchema>

export const InputSourceTypeSchema = z
  .enum(['STATIC', 'DYNAMIC'])
  .meta({
    description:
      'There are two types of input sources, static and dynamic. If an input source is dynamic you can\nchange the source url of the input dynamically using an input switch action. Currently, two input types\nsupport a dynamic url at this time, MP4_FILE and TS_FILE. By default all input sources are static.\n',
  })

export type InputSourceType = z.infer<typeof InputSourceTypeSchema>

export const MediaConnectFlowSchema = z
  .object({
    FlowArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The unique ARN of the MediaConnect Flow being used as a source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for a MediaConnect Flow.' })

export type MediaConnectFlow = z.infer<typeof MediaConnectFlowSchema>

export const ListOfMediaConnectFlowSchema = z
  .array(MediaConnectFlowSchema)
  .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlow' })

export type ListOfMediaConnectFlow = z.infer<typeof ListOfMediaConnectFlowSchema>

export const InputSourceSchema = z
  .object({
    PasswordParam: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The key used to extract the password from EC2 Parameter store.' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "This represents the customer's source URL where stream is\npulled from.\n",
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The username for the input source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for a PULL type input.' })

export type InputSource = z.infer<typeof InputSourceSchema>

export const ListOfInputSourceSchema = z
  .array(InputSourceSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputSource' })

export type ListOfInputSource = z.infer<typeof ListOfInputSourceSchema>

export const InputStateSchema = z
  .enum(['CREATING', 'DETACHED', 'ATTACHED', 'DELETING', 'DELETED'])
  .meta({ description: 'Placeholder documentation for InputState' })

export type InputState = z.infer<typeof InputStateSchema>

export const InputTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The different types of inputs that AWS Elemental MediaLive supports.' })

export type InputType = z.infer<typeof InputTypeSchema>

export const InputSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Unique ARN of the input (generated, immutable).' }),
      )
      .exactOptional(),
    AttachedChannels: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfInputDestinationSchema,
        z.any().meta({ description: 'A list of the destinations of the input (PUSH-type).' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The generated ID of the input (unique for user account, immutable).',
          }),
      )
      .exactOptional(),
    InputClass: z
      .intersection(
        InputClassSchema,
        z
          .any()
          .meta({
            description:
              'STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first source fails.\nSINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also  SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.\n',
          }),
      )
      .exactOptional(),
    InputDevices: z
      .intersection(
        ListOfInputDeviceSettingsSchema,
        z.any().meta({ description: 'Settings for the input devices.' }),
      )
      .exactOptional(),
    InputPartnerIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({ description: 'A list of IDs for all Inputs which are partners of this one.' }),
      )
      .exactOptional(),
    InputSourceType: z
      .intersection(
        InputSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              "Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes\nduring input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.\n",
          }),
      )
      .exactOptional(),
    MediaConnectFlows: z
      .intersection(
        ListOfMediaConnectFlowSchema,
        z.any().meta({ description: 'A list of MediaConnect Flows for this input.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user-assigned name (This is a mutable value).' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'A list of IDs for all the Input Security Groups attached to the input.',
          }),
      )
      .exactOptional(),
    Sources: z
      .intersection(
        ListOfInputSourceSchema,
        z.any().meta({ description: 'A list of the sources of the input (PULL-type).' }),
      )
      .exactOptional(),
    State: z.intersection(InputStateSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Type: z.intersection(InputTypeSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for Input' })

export type Input = z.infer<typeof InputSchema>

export const CreateInputResponseSchema = z
  .object({ Input: z.intersection(InputSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for CreateInputResponse' })

export type CreateInputResponse = z.infer<typeof CreateInputResponseSchema>

export const InputDestinationRequestSchema = z
  .object({
    StreamName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A unique name for the location the RTMP stream is being pushed\nto.\n',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Endpoint settings for a PUSH type input.' })

export type InputDestinationRequest = z.infer<typeof InputDestinationRequestSchema>

export const MediaConnectFlowRequestSchema = z
  .object({
    FlowArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the MediaConnect Flow that you want to use as a source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for a MediaConnect Flow.' })

export type MediaConnectFlowRequest = z.infer<typeof MediaConnectFlowRequestSchema>

export const InputSourceRequestSchema = z
  .object({
    PasswordParam: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The key used to extract the password from EC2 Parameter store.' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "This represents the customer's source URL where stream is\npulled from.\n",
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The username for the input source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for for a PULL type input.' })

export type InputSourceRequest = z.infer<typeof InputSourceRequestSchema>

export const InputSecurityGroupStateSchema = z
  .enum(['IDLE', 'IN_USE', 'UPDATING', 'DELETED'])
  .meta({ description: 'Placeholder documentation for InputSecurityGroupState' })

export type InputSecurityGroupState = z.infer<typeof InputSecurityGroupStateSchema>

export const InputWhitelistRuleSchema = z
  .object({
    Cidr: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The IPv4 CIDR that's whitelisted." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Whitelist rule' })

export type InputWhitelistRule = z.infer<typeof InputWhitelistRuleSchema>

export const ListOfInputWhitelistRuleSchema = z
  .array(InputWhitelistRuleSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRule' })

export type ListOfInputWhitelistRule = z.infer<typeof ListOfInputWhitelistRuleSchema>

export const InputSecurityGroupSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Unique ARN of Input Security Group' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Id of the Input Security Group' }),
      )
      .exactOptional(),
    Inputs: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({ description: 'The list of inputs currently using this Input Security Group.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        InputSecurityGroupStateSchema,
        z.any().meta({ description: 'The current state of the Input Security Group.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    WhitelistRules: z
      .intersection(
        ListOfInputWhitelistRuleSchema,
        z.any().meta({ description: 'Whitelist rules and their sync status' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An Input Security Group' })

export type InputSecurityGroup = z.infer<typeof InputSecurityGroupSchema>

export const CreateInputSecurityGroupResponseSchema = z
  .object({ SecurityGroup: z.intersection(InputSecurityGroupSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for CreateInputSecurityGroupResponse' })

export type CreateInputSecurityGroupResponse = z.infer<
  typeof CreateInputSecurityGroupResponseSchema
>

export const InputWhitelistRuleCidrSchema = z
  .object({
    Cidr: z
      .intersection(StringSchema, z.any().meta({ description: 'The IPv4 CIDR to whitelist.' }))
      .exactOptional(),
  })
  .meta({ description: 'An IPv4 CIDR to whitelist.' })

export type InputWhitelistRuleCidr = z.infer<typeof InputWhitelistRuleCidrSchema>

export const MultiplexMediaConnectOutputDestinationSettingsSchema = z
  .object({
    EntitlementArn: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({ description: 'The MediaConnect entitlement ARN available as a Flow source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Multiplex MediaConnect output destination settings.' })

export type MultiplexMediaConnectOutputDestinationSettings = z.infer<
  typeof MultiplexMediaConnectOutputDestinationSettingsSchema
>

export const MultiplexOutputDestinationSchema = z
  .object({
    MediaConnectSettings: z
      .intersection(
        MultiplexMediaConnectOutputDestinationSettingsSchema,
        z.any().meta({ description: 'Multiplex MediaConnect output destination settings.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Multiplex output destination settings' })

export type MultiplexOutputDestination = z.infer<typeof MultiplexOutputDestinationSchema>

export const ListOfMultiplexOutputDestinationSchema = z
  .array(MultiplexOutputDestinationSchema)
  .meta({ description: 'Placeholder documentation for __listOfMultiplexOutputDestination' })

export type ListOfMultiplexOutputDestination = z.infer<
  typeof ListOfMultiplexOutputDestinationSchema
>

export const IntegerMin800Max3000Schema = z
  .int()
  .min(800)
  .max(3000)
  .meta({ description: 'Placeholder documentation for __integerMin800Max3000' })

export type IntegerMin800Max3000 = z.infer<typeof IntegerMin800Max3000Schema>

export const IntegerMin1000000Max100000000Schema = z
  .int()
  .min(1000000)
  .max(100000000)
  .meta({ description: 'Placeholder documentation for __integerMin1000000Max100000000' })

export type IntegerMin1000000Max100000000 = z.infer<typeof IntegerMin1000000Max100000000Schema>

export const IntegerMin0Max100000000Schema = z
  .int()
  .min(0)
  .max(100000000)
  .meta({ description: 'Placeholder documentation for __integerMin0Max100000000' })

export type IntegerMin0Max100000000 = z.infer<typeof IntegerMin0Max100000000Schema>

export const MultiplexSettingsSchema = z
  .object({
    MaximumVideoBufferDelayMilliseconds: z
      .intersection(
        IntegerMin800Max3000Schema,
        z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
      )
      .exactOptional(),
    TransportStreamBitrate: z.intersection(
      IntegerMin1000000Max100000000Schema,
      z.any().meta({ description: 'Transport stream bit rate.' }),
    ),
    TransportStreamId: z.intersection(
      IntegerMin0Max65535Schema,
      z.any().meta({ description: 'Transport stream ID.' }),
    ),
    TransportStreamReservedBitrate: z
      .intersection(
        IntegerMin0Max100000000Schema,
        z.any().meta({ description: 'Transport stream reserved bit rate.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains configuration for a Multiplex event' })

export type MultiplexSettings = z.infer<typeof MultiplexSettingsSchema>

export const MultiplexStateSchema = z
  .enum([
    'CREATING',
    'CREATE_FAILED',
    'IDLE',
    'STARTING',
    'RUNNING',
    'RECOVERING',
    'STOPPING',
    'DELETING',
    'DELETED',
  ])
  .meta({ description: 'The current state of the multiplex.' })

export type MultiplexState = z.infer<typeof MultiplexStateSchema>

export const MultiplexSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the multiplex.' }))
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of availability zones for the multiplex.' }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfMultiplexOutputDestinationSchema,
        z.any().meta({ description: 'A list of the multiplex output destinations.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the multiplex.' }))
      .exactOptional(),
    MultiplexSettings: z
      .intersection(
        MultiplexSettingsSchema,
        z.any().meta({ description: 'Configuration for a multiplex event.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the multiplex.' }))
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    ProgramCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of programs in the multiplex.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MultiplexStateSchema,
        z.any().meta({ description: 'The current state of the multiplex.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'The multiplex object.' })

export type Multiplex = z.infer<typeof MultiplexSchema>

export const CreateMultiplexResponseSchema = z
  .object({
    Multiplex: z
      .intersection(MultiplexSchema, z.any().meta({ description: 'The newly created multiplex.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for CreateMultiplexResponse' })

export type CreateMultiplexResponse = z.infer<typeof CreateMultiplexResponseSchema>

export const PreferredChannelPipelineSchema = z
  .enum(['CURRENTLY_ACTIVE', 'PIPELINE_0', 'PIPELINE_1'])
  .meta({
    description:
      'Indicates which pipeline is preferred by the multiplex for program ingest.\nIf set to \\"PIPELINE_0\\" or \\"PIPELINE_1\\" and an unhealthy ingest causes the multiplex to switch to the non-preferred pipeline,\nit will switch back once that ingest is healthy again. If set to \\"CURRENTLY_ACTIVE\\",\nit will not switch back to the other pipeline based on it recovering to a healthy state,\nit will only switch if the active pipeline becomes unhealthy.\n',
  })

export type PreferredChannelPipeline = z.infer<typeof PreferredChannelPipelineSchema>

export const MultiplexProgramServiceDescriptorSchema = z
  .object({
    ProviderName: z.intersection(
      StringMax256Schema,
      z.any().meta({ description: 'Name of the provider.' }),
    ),
    ServiceName: z.intersection(
      StringMax256Schema,
      z.any().meta({ description: 'Name of the service.' }),
    ),
  })
  .meta({
    description: 'Transport stream service descriptor configuration for the Multiplex program.',
  })

export type MultiplexProgramServiceDescriptor = z.infer<
  typeof MultiplexProgramServiceDescriptorSchema
>

export const IntegerMin100000Max100000000Schema = z
  .int()
  .min(100000)
  .max(100000000)
  .meta({ description: 'Placeholder documentation for __integerMin100000Max100000000' })

export type IntegerMin100000Max100000000 = z.infer<typeof IntegerMin100000Max100000000Schema>

export const IntegerMinNegative5Max5Schema = z
  .int()
  .min(-5)
  .max(5)
  .meta({ description: 'Placeholder documentation for __integerMinNegative5Max5' })

export type IntegerMinNegative5Max5 = z.infer<typeof IntegerMinNegative5Max5Schema>

export const MultiplexStatmuxVideoSettingsSchema = z
  .object({
    MaximumBitrate: z
      .intersection(
        IntegerMin100000Max100000000Schema,
        z.any().meta({ description: 'Maximum statmux bitrate.' }),
      )
      .exactOptional(),
    MinimumBitrate: z
      .intersection(
        IntegerMin100000Max100000000Schema,
        z.any().meta({ description: 'Minimum statmux bitrate.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        IntegerMinNegative5Max5Schema,
        z
          .any()
          .meta({
            description:
              'The purpose of the priority is to use a combination of the\\nmultiplex rate control algorithm and the QVBR capability of the\\nencoder to prioritize the video quality of some channels in a\\nmultiplex over others.  Channels that have a higher priority will\\nget higher video quality at the expense of the video quality of\\nother channels in the multiplex with lower priority.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statmux rate control settings' })

export type MultiplexStatmuxVideoSettings = z.infer<typeof MultiplexStatmuxVideoSettingsSchema>

export const MultiplexVideoSettingsSchema = z
  .object({
    ConstantBitrate: z
      .intersection(
        IntegerMin100000Max100000000Schema,
        z
          .any()
          .meta({
            description:
              'The constant bitrate configuration for the video encode.\nWhen this field is defined, StatmuxSettings must be undefined.',
          }),
      )
      .exactOptional(),
    StatmuxSettings: z
      .intersection(
        MultiplexStatmuxVideoSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Statmux rate control settings.\nWhen this field is defined, ConstantBitrate must be undefined.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The video configuration for each program in a multiplex.' })

export type MultiplexVideoSettings = z.infer<typeof MultiplexVideoSettingsSchema>

export const MultiplexProgramSettingsSchema = z
  .object({
    PreferredChannelPipeline: z
      .intersection(
        PreferredChannelPipelineSchema,
        z
          .any()
          .meta({
            description:
              'Indicates which pipeline is preferred by the multiplex for program ingest.',
          }),
      )
      .exactOptional(),
    ProgramNumber: z.intersection(
      IntegerMin0Max65535Schema,
      z.any().meta({ description: 'Unique program number.' }),
    ),
    ServiceDescriptor: z
      .intersection(
        MultiplexProgramServiceDescriptorSchema,
        z
          .any()
          .meta({
            description:
              'Transport stream service descriptor configuration for the Multiplex program.',
          }),
      )
      .exactOptional(),
    VideoSettings: z
      .intersection(
        MultiplexVideoSettingsSchema,
        z.any().meta({ description: 'Program video settings configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Multiplex Program settings configuration.' })

export type MultiplexProgramSettings = z.infer<typeof MultiplexProgramSettingsSchema>

export const ListOfIntegerSchema = z
  .array(IntegerSchema)
  .meta({ description: 'Placeholder documentation for __listOf__integer' })

export type ListOfInteger = z.infer<typeof ListOfIntegerSchema>

export const MultiplexProgramPacketIdentifiersMapSchema = z
  .object({
    AudioPids: z.intersection(ListOfIntegerSchema, z.any()).exactOptional(),
    DvbSubPids: z.intersection(ListOfIntegerSchema, z.any()).exactOptional(),
    DvbTeletextPid: z.intersection(IntegerSchema, z.any()).exactOptional(),
    EtvPlatformPid: z.intersection(IntegerSchema, z.any()).exactOptional(),
    EtvSignalPid: z.intersection(IntegerSchema, z.any()).exactOptional(),
    KlvDataPids: z.intersection(ListOfIntegerSchema, z.any()).exactOptional(),
    PcrPid: z.intersection(IntegerSchema, z.any()).exactOptional(),
    PmtPid: z.intersection(IntegerSchema, z.any()).exactOptional(),
    PrivateMetadataPid: z.intersection(IntegerSchema, z.any()).exactOptional(),
    Scte27Pids: z.intersection(ListOfIntegerSchema, z.any()).exactOptional(),
    Scte35Pid: z.intersection(IntegerSchema, z.any()).exactOptional(),
    TimedMetadataPid: z.intersection(IntegerSchema, z.any()).exactOptional(),
    VideoPid: z.intersection(IntegerSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Packet identifiers map for a given Multiplex program.' })

export type MultiplexProgramPacketIdentifiersMap = z.infer<
  typeof MultiplexProgramPacketIdentifiersMapSchema
>

export const MultiplexProgramPipelineDetailSchema = z
  .object({
    ActiveChannelPipeline: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the channel pipeline that is currently active for the pipeline (identified by PipelineId) in the multiplex.',
          }),
      )
      .exactOptional(),
    PipelineId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies a specific pipeline in the multiplex.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The current source for one of the pipelines in the multiplex.' })

export type MultiplexProgramPipelineDetail = z.infer<typeof MultiplexProgramPipelineDetailSchema>

export const ListOfMultiplexProgramPipelineDetailSchema = z
  .array(MultiplexProgramPipelineDetailSchema)
  .meta({ description: 'Placeholder documentation for __listOfMultiplexProgramPipelineDetail' })

export type ListOfMultiplexProgramPipelineDetail = z.infer<
  typeof ListOfMultiplexProgramPipelineDetailSchema
>

export const MultiplexProgramSchema = z
  .object({
    ChannelId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The MediaLive channel associated with the program.' }),
      )
      .exactOptional(),
    MultiplexProgramSettings: z
      .intersection(
        MultiplexProgramSettingsSchema,
        z.any().meta({ description: 'The settings for this multiplex program.' }),
      )
      .exactOptional(),
    PacketIdentifiersMap: z
      .intersection(
        MultiplexProgramPacketIdentifiersMapSchema,
        z.any().meta({ description: 'The packet identifier map for this multiplex program.' }),
      )
      .exactOptional(),
    PipelineDetails: z
      .intersection(
        ListOfMultiplexProgramPipelineDetailSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
          }),
      )
      .exactOptional(),
    ProgramName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the multiplex program.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The multiplex program object.' })

export type MultiplexProgram = z.infer<typeof MultiplexProgramSchema>

export const CreateMultiplexProgramResponseSchema = z
  .object({
    MultiplexProgram: z
      .intersection(
        MultiplexProgramSchema,
        z.any().meta({ description: 'The newly created multiplex program.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for CreateMultiplexProgramResponse' })

export type CreateMultiplexProgramResponse = z.infer<typeof CreateMultiplexProgramResponseSchema>

export const CreatePartnerInputResponseSchema = z
  .object({ Input: z.intersection(InputSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for CreatePartnerInputResponse' })

export type CreatePartnerInputResponse = z.infer<typeof CreatePartnerInputResponseSchema>

export const DeleteChannelResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the channel.' }))
      .exactOptional(),
    CdiInputSpecification: z
      .intersection(
        CdiInputSpecificationSchema,
        z.any().meta({ description: 'Specification of CDI inputs for this channel' }),
      )
      .exactOptional(),
    ChannelClass: z
      .intersection(
        ChannelClassSchema,
        z
          .any()
          .meta({
            description:
              'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfOutputDestinationSchema,
        z
          .any()
          .meta({
            description:
              'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          }),
      )
      .exactOptional(),
    EgressEndpoints: z
      .intersection(
        ListOfChannelEgressEndpointSchema,
        z.any().meta({ description: 'The endpoints where outgoing connections initiate from' }),
      )
      .exactOptional(),
    EncoderSettings: z.intersection(EncoderSettingsSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the channel.' }))
      .exactOptional(),
    InputAttachments: z
      .intersection(
        ListOfInputAttachmentSchema,
        z.any().meta({ description: 'List of input attachments for channel.' }),
      )
      .exactOptional(),
    InputSpecification: z
      .intersection(
        InputSpecificationSchema,
        z.any().meta({ description: 'Specification of network and file inputs for this channel' }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z.any().meta({ description: 'The log level being written to CloudWatch Logs.' }),
      )
      .exactOptional(),
    Maintenance: z
      .intersection(
        MaintenanceStatusSchema,
        z.any().meta({ description: 'Maintenance settings for this channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the channel. (user-mutable)' }),
      )
      .exactOptional(),
    PipelineDetails: z
      .intersection(
        ListOfPipelineDetailSchema,
        z.any().meta({ description: 'Runtime details for the pipelines of a running channel.' }),
      )
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          }),
      )
      .exactOptional(),
    State: z.intersection(ChannelStateSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Vpc: z
      .intersection(
        VpcOutputSettingsDescriptionSchema,
        z.any().meta({ description: 'Settings for VPC output' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DeleteChannelResponse' })

export type DeleteChannelResponse = z.infer<typeof DeleteChannelResponseSchema>

export const DeleteInputResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteInputResponse' })

export type DeleteInputResponse = z.infer<typeof DeleteInputResponseSchema>

export const DeleteInputSecurityGroupResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteInputSecurityGroupResponse' })

export type DeleteInputSecurityGroupResponse = z.infer<
  typeof DeleteInputSecurityGroupResponseSchema
>

export const DeleteMultiplexResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the multiplex.' }))
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of availability zones for the multiplex.' }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfMultiplexOutputDestinationSchema,
        z.any().meta({ description: 'A list of the multiplex output destinations.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the multiplex.' }))
      .exactOptional(),
    MultiplexSettings: z
      .intersection(
        MultiplexSettingsSchema,
        z.any().meta({ description: 'Configuration for a multiplex event.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the multiplex.' }))
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    ProgramCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of programs in the multiplex.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MultiplexStateSchema,
        z.any().meta({ description: 'The current state of the multiplex.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DeleteMultiplexResponse' })

export type DeleteMultiplexResponse = z.infer<typeof DeleteMultiplexResponseSchema>

export const DeleteMultiplexProgramResponseSchema = z
  .object({
    ChannelId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The MediaLive channel associated with the program.' }),
      )
      .exactOptional(),
    MultiplexProgramSettings: z
      .intersection(
        MultiplexProgramSettingsSchema,
        z.any().meta({ description: 'The settings for this multiplex program.' }),
      )
      .exactOptional(),
    PacketIdentifiersMap: z
      .intersection(
        MultiplexProgramPacketIdentifiersMapSchema,
        z.any().meta({ description: 'The packet identifier map for this multiplex program.' }),
      )
      .exactOptional(),
    PipelineDetails: z
      .intersection(
        ListOfMultiplexProgramPipelineDetailSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
          }),
      )
      .exactOptional(),
    ProgramName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the multiplex program.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DeleteMultiplexProgramResponse' })

export type DeleteMultiplexProgramResponse = z.infer<typeof DeleteMultiplexProgramResponseSchema>

export const OfferingDurationUnitsSchema = z
  .literal('MONTHS')
  .meta({ description: "Units for duration, e.g. 'MONTHS'" })

export type OfferingDurationUnits = z.infer<typeof OfferingDurationUnitsSchema>

export const OfferingTypeSchema = z
  .literal('NO_UPFRONT')
  .meta({ description: "Offering type, e.g. 'NO_UPFRONT'" })

export type OfferingType = z.infer<typeof OfferingTypeSchema>

export const ReservationAutomaticRenewalSchema = z
  .enum(['DISABLED', 'ENABLED', 'UNAVAILABLE'])
  .meta({ description: 'Automatic Renewal Status for Reservation' })

export type ReservationAutomaticRenewal = z.infer<typeof ReservationAutomaticRenewalSchema>

export const RenewalSettingsSchema = z
  .object({
    AutomaticRenewal: z
      .intersection(
        ReservationAutomaticRenewalSchema,
        z.any().meta({ description: 'Automatic renewal status for the reservation' }),
      )
      .exactOptional(),
    RenewalCount: z
      .intersection(
        IntegerMin1Schema,
        z.any().meta({ description: 'Count for the reservation renewal' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Renewal settings for Reservations' })

export type RenewalSettings = z.infer<typeof RenewalSettingsSchema>

export const ReservationCodecSchema = z
  .enum(['MPEG2', 'AVC', 'HEVC', 'AUDIO', 'LINK'])
  .meta({ description: "Codec, 'MPEG2', 'AVC', 'HEVC', or 'AUDIO'" })

export type ReservationCodec = z.infer<typeof ReservationCodecSchema>

export const ReservationMaximumBitrateSchema = z
  .enum(['MAX_10_MBPS', 'MAX_20_MBPS', 'MAX_50_MBPS'])
  .meta({ description: 'Maximum bitrate in megabits per second' })

export type ReservationMaximumBitrate = z.infer<typeof ReservationMaximumBitrateSchema>

export const ReservationMaximumFramerateSchema = z
  .enum(['MAX_30_FPS', 'MAX_60_FPS'])
  .meta({ description: 'Maximum framerate in frames per second (Outputs only)' })

export type ReservationMaximumFramerate = z.infer<typeof ReservationMaximumFramerateSchema>

export const ReservationResolutionSchema = z
  .enum(['SD', 'HD', 'FHD', 'UHD'])
  .meta({
    description:
      'Resolution based on lines of vertical resolution; SD is less than 720 lines, HD is 720 to 1080 lines, FHD is 1080 lines, UHD is greater than 1080 lines\n',
  })

export type ReservationResolution = z.infer<typeof ReservationResolutionSchema>

export const ReservationResourceTypeSchema = z
  .enum(['INPUT', 'OUTPUT', 'MULTIPLEX', 'CHANNEL'])
  .meta({ description: "Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'" })

export type ReservationResourceType = z.infer<typeof ReservationResourceTypeSchema>

export const ReservationSpecialFeatureSchema = z
  .enum(['ADVANCED_AUDIO', 'AUDIO_NORMALIZATION', 'MGHD', 'MGUHD'])
  .meta({
    description: "Special features, 'ADVANCED_AUDIO' 'AUDIO_NORMALIZATION' 'MGHD' or 'MGUHD'",
  })

export type ReservationSpecialFeature = z.infer<typeof ReservationSpecialFeatureSchema>

export const ReservationVideoQualitySchema = z
  .enum(['STANDARD', 'ENHANCED', 'PREMIUM'])
  .meta({ description: "Video quality, e.g. 'STANDARD' (Outputs only)" })

export type ReservationVideoQuality = z.infer<typeof ReservationVideoQualitySchema>

export const ReservationResourceSpecificationSchema = z
  .object({
    ChannelClass: z
      .intersection(
        ChannelClassSchema,
        z.any().meta({ description: "Channel class, e.g. 'STANDARD'" }),
      )
      .exactOptional(),
    Codec: z
      .intersection(ReservationCodecSchema, z.any().meta({ description: "Codec, e.g. 'AVC'" }))
      .exactOptional(),
    MaximumBitrate: z
      .intersection(
        ReservationMaximumBitrateSchema,
        z.any().meta({ description: "Maximum bitrate, e.g. 'MAX_20_MBPS'" }),
      )
      .exactOptional(),
    MaximumFramerate: z
      .intersection(
        ReservationMaximumFramerateSchema,
        z.any().meta({ description: "Maximum framerate, e.g. 'MAX_30_FPS' (Outputs only)" }),
      )
      .exactOptional(),
    Resolution: z
      .intersection(
        ReservationResolutionSchema,
        z.any().meta({ description: "Resolution, e.g. 'HD'" }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ReservationResourceTypeSchema,
        z
          .any()
          .meta({ description: "Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'" }),
      )
      .exactOptional(),
    SpecialFeature: z
      .intersection(
        ReservationSpecialFeatureSchema,
        z
          .any()
          .meta({ description: "Special feature, e.g. 'AUDIO_NORMALIZATION' (Channels only)" }),
      )
      .exactOptional(),
    VideoQuality: z
      .intersection(
        ReservationVideoQualitySchema,
        z.any().meta({ description: "Video quality, e.g. 'STANDARD' (Outputs only)" }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Resource configuration (codec, resolution, bitrate, ...)' })

export type ReservationResourceSpecification = z.infer<
  typeof ReservationResourceSpecificationSchema
>

export const ReservationStateSchema = z
  .enum(['ACTIVE', 'EXPIRED', 'CANCELED', 'DELETED'])
  .meta({ description: 'Current reservation state' })

export type ReservationState = z.infer<typeof ReservationStateSchema>

export const DeleteReservationResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
          }),
      )
      .exactOptional(),
    Count: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Number of reserved resources' }))
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(IntegerSchema, z.any().meta({ description: "Lease duration, e.g. '12'" }))
      .exactOptional(),
    DurationUnits: z
      .intersection(
        OfferingDurationUnitsSchema,
        z.any().meta({ description: "Units for duration, e.g. 'MONTHS'" }),
      )
      .exactOptional(),
    End: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
          }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'User specified reservation name' }))
      .exactOptional(),
    OfferingDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          }),
      )
      .exactOptional(),
    OfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Unique offering ID, e.g. '87654321'" }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        OfferingTypeSchema,
        z.any().meta({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      )
      .exactOptional(),
    Region: z
      .intersection(StringSchema, z.any().meta({ description: "AWS region, e.g. 'us-west-2'" }))
      .exactOptional(),
    RenewalSettings: z
      .intersection(
        RenewalSettingsSchema,
        z.any().meta({ description: 'Renewal settings for the reservation' }),
      )
      .exactOptional(),
    ReservationId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Unique reservation ID, e.g. '1234567'" }),
      )
      .exactOptional(),
    ResourceSpecification: z
      .intersection(
        ReservationResourceSpecificationSchema,
        z.any().meta({ description: 'Resource configuration details' }),
      )
      .exactOptional(),
    Start: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ReservationStateSchema,
        z.any().meta({ description: "Current state of reservation, e.g. 'ACTIVE'" }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs' }))
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: "Recurring usage charge for each reserved resource, e.g. '157.0'" }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DeleteReservationResponse' })

export type DeleteReservationResponse = z.infer<typeof DeleteReservationResponseSchema>

export const DeleteScheduleResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteScheduleResponse' })

export type DeleteScheduleResponse = z.infer<typeof DeleteScheduleResponseSchema>

export const DescribeChannelResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the channel.' }))
      .exactOptional(),
    CdiInputSpecification: z
      .intersection(
        CdiInputSpecificationSchema,
        z.any().meta({ description: 'Specification of CDI inputs for this channel' }),
      )
      .exactOptional(),
    ChannelClass: z
      .intersection(
        ChannelClassSchema,
        z
          .any()
          .meta({
            description:
              'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfOutputDestinationSchema,
        z
          .any()
          .meta({
            description:
              'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          }),
      )
      .exactOptional(),
    EgressEndpoints: z
      .intersection(
        ListOfChannelEgressEndpointSchema,
        z.any().meta({ description: 'The endpoints where outgoing connections initiate from' }),
      )
      .exactOptional(),
    EncoderSettings: z.intersection(EncoderSettingsSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the channel.' }))
      .exactOptional(),
    InputAttachments: z
      .intersection(
        ListOfInputAttachmentSchema,
        z.any().meta({ description: 'List of input attachments for channel.' }),
      )
      .exactOptional(),
    InputSpecification: z
      .intersection(
        InputSpecificationSchema,
        z.any().meta({ description: 'Specification of network and file inputs for this channel' }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z.any().meta({ description: 'The log level being written to CloudWatch Logs.' }),
      )
      .exactOptional(),
    Maintenance: z
      .intersection(
        MaintenanceStatusSchema,
        z.any().meta({ description: 'Maintenance settings for this channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the channel. (user-mutable)' }),
      )
      .exactOptional(),
    PipelineDetails: z
      .intersection(
        ListOfPipelineDetailSchema,
        z.any().meta({ description: 'Runtime details for the pipelines of a running channel.' }),
      )
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          }),
      )
      .exactOptional(),
    State: z.intersection(ChannelStateSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Vpc: z
      .intersection(
        VpcOutputSettingsDescriptionSchema,
        z.any().meta({ description: 'Settings for VPC output' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeChannelResponse' })

export type DescribeChannelResponse = z.infer<typeof DescribeChannelResponseSchema>

export const DescribeInputResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Unique ARN of the input (generated, immutable).' }),
      )
      .exactOptional(),
    AttachedChannels: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfInputDestinationSchema,
        z.any().meta({ description: 'A list of the destinations of the input (PUSH-type).' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The generated ID of the input (unique for user account, immutable).',
          }),
      )
      .exactOptional(),
    InputClass: z
      .intersection(
        InputClassSchema,
        z
          .any()
          .meta({
            description:
              'STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first source fails.\nSINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also  SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.\n',
          }),
      )
      .exactOptional(),
    InputDevices: z
      .intersection(
        ListOfInputDeviceSettingsSchema,
        z.any().meta({ description: 'Settings for the input devices.' }),
      )
      .exactOptional(),
    InputPartnerIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({ description: 'A list of IDs for all Inputs which are partners of this one.' }),
      )
      .exactOptional(),
    InputSourceType: z
      .intersection(
        InputSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              "Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes\nduring input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.\n",
          }),
      )
      .exactOptional(),
    MediaConnectFlows: z
      .intersection(
        ListOfMediaConnectFlowSchema,
        z.any().meta({ description: 'A list of MediaConnect Flows for this input.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user-assigned name (This is a mutable value).' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'A list of IDs for all the Input Security Groups attached to the input.',
          }),
      )
      .exactOptional(),
    Sources: z
      .intersection(
        ListOfInputSourceSchema,
        z.any().meta({ description: 'A list of the sources of the input (PULL-type).' }),
      )
      .exactOptional(),
    State: z.intersection(InputStateSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Type: z.intersection(InputTypeSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeInputResponse' })

export type DescribeInputResponse = z.infer<typeof DescribeInputResponseSchema>

export const InputDeviceConnectionStateSchema = z
  .enum(['DISCONNECTED', 'CONNECTED'])
  .meta({ description: 'The state of the connection between the input device and AWS.' })

export type InputDeviceConnectionState = z.infer<typeof InputDeviceConnectionStateSchema>

export const DeviceSettingsSyncStateSchema = z
  .enum(['SYNCED', 'SYNCING'])
  .meta({
    description:
      'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
  })

export type DeviceSettingsSyncState = z.infer<typeof DeviceSettingsSyncStateSchema>

export const DeviceUpdateStatusSchema = z
  .enum(['UP_TO_DATE', 'NOT_UP_TO_DATE', 'UPDATING'])
  .meta({ description: 'The status of software on the input device.' })

export type DeviceUpdateStatus = z.infer<typeof DeviceUpdateStatusSchema>

export const InputDeviceActiveInputSchema = z
  .enum(['HDMI', 'SDI'])
  .meta({ description: 'The source at the input device that is currently active.' })

export type InputDeviceActiveInput = z.infer<typeof InputDeviceActiveInputSchema>

export const InputDeviceConfiguredInputSchema = z
  .enum(['AUTO', 'HDMI', 'SDI'])
  .meta({ description: 'The source to activate (use) from the input device.' })

export type InputDeviceConfiguredInput = z.infer<typeof InputDeviceConfiguredInputSchema>

export const InputDeviceStateSchema = z
  .enum(['IDLE', 'STREAMING'])
  .meta({ description: 'The state of the input device.' })

export type InputDeviceState = z.infer<typeof InputDeviceStateSchema>

export const InputDeviceScanTypeSchema = z
  .enum(['INTERLACED', 'PROGRESSIVE'])
  .meta({ description: 'The scan type of the video source.' })

export type InputDeviceScanType = z.infer<typeof InputDeviceScanTypeSchema>

export const InputDeviceHdSettingsSchema = z
  .object({
    ActiveInput: z
      .intersection(
        InputDeviceActiveInputSchema,
        z
          .any()
          .meta({
            description:
              'If you specified Auto as the configured input, specifies which of the sources is currently active (SDI or HDMI).',
          }),
      )
      .exactOptional(),
    ConfiguredInput: z
      .intersection(
        InputDeviceConfiguredInputSchema,
        z
          .any()
          .meta({
            description:
              'The source at the input device that is currently active. You can specify this source.',
          }),
      )
      .exactOptional(),
    DeviceState: z
      .intersection(
        InputDeviceStateSchema,
        z.any().meta({ description: 'The state of the input device.' }),
      )
      .exactOptional(),
    Framerate: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The frame rate of the video source.' }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The height of the video source, in pixels.' }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The current maximum bitrate for ingesting this source, in bits per second. You can specify this maximum.',
          }),
      )
      .exactOptional(),
    ScanType: z
      .intersection(
        InputDeviceScanTypeSchema,
        z.any().meta({ description: 'The scan type of the video source.' }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The width of the video source, in pixels.' }),
      )
      .exactOptional(),
    LatencyMs: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The Link device's buffer size (latency) in milliseconds (ms). You can specify this value.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that describe the active source from the input device, and the video characteristics of that source.',
  })

export type InputDeviceHdSettings = z.infer<typeof InputDeviceHdSettingsSchema>

export const InputDeviceIpSchemeSchema = z
  .enum(['STATIC', 'DHCP'])
  .meta({
    description:
      'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
  })

export type InputDeviceIpScheme = z.infer<typeof InputDeviceIpSchemeSchema>

export const InputDeviceNetworkSettingsSchema = z
  .object({
    DnsAddresses: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'The DNS addresses of the input device.' }),
      )
      .exactOptional(),
    Gateway: z
      .intersection(StringSchema, z.any().meta({ description: 'The network gateway IP address.' }))
      .exactOptional(),
    IpAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IP address of the input device.' }),
      )
      .exactOptional(),
    IpScheme: z
      .intersection(
        InputDeviceIpSchemeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
          }),
      )
      .exactOptional(),
    SubnetMask: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The subnet mask of the input device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The network settings for the input device.' })

export type InputDeviceNetworkSettings = z.infer<typeof InputDeviceNetworkSettingsSchema>

export const InputDeviceTypeSchema = z
  .enum(['HD', 'UHD'])
  .meta({
    description:
      'The type of the input device. For an AWS Elemental Link device that outputs resolutions up to 1080, choose "HD".',
  })

export type InputDeviceType = z.infer<typeof InputDeviceTypeSchema>

export const InputDeviceUhdSettingsSchema = z
  .object({
    ActiveInput: z
      .intersection(
        InputDeviceActiveInputSchema,
        z
          .any()
          .meta({
            description:
              'If you specified Auto as the configured input, specifies which of the sources is currently active (SDI or HDMI).',
          }),
      )
      .exactOptional(),
    ConfiguredInput: z
      .intersection(
        InputDeviceConfiguredInputSchema,
        z
          .any()
          .meta({
            description:
              'The source at the input device that is currently active. You can specify this source.',
          }),
      )
      .exactOptional(),
    DeviceState: z
      .intersection(
        InputDeviceStateSchema,
        z.any().meta({ description: 'The state of the input device.' }),
      )
      .exactOptional(),
    Framerate: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The frame rate of the video source.' }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The height of the video source, in pixels.' }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The current maximum bitrate for ingesting this source, in bits per second. You can specify this maximum.',
          }),
      )
      .exactOptional(),
    ScanType: z
      .intersection(
        InputDeviceScanTypeSchema,
        z.any().meta({ description: 'The scan type of the video source.' }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The width of the video source, in pixels.' }),
      )
      .exactOptional(),
    LatencyMs: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The Link device's buffer size (latency) in milliseconds (ms). You can specify this value.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that describe the active source from the input device, and the video characteristics of that source.',
  })

export type InputDeviceUhdSettings = z.infer<typeof InputDeviceUhdSettingsSchema>

export const DescribeInputDeviceResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ARN of the input device.' }),
      )
      .exactOptional(),
    ConnectionState: z
      .intersection(
        InputDeviceConnectionStateSchema,
        z
          .any()
          .meta({ description: 'The state of the connection between the input device and AWS.' }),
      )
      .exactOptional(),
    DeviceSettingsSyncState: z
      .intersection(
        DeviceSettingsSyncStateSchema,
        z
          .any()
          .meta({
            description:
              'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
          }),
      )
      .exactOptional(),
    DeviceUpdateStatus: z
      .intersection(
        DeviceUpdateStatusSchema,
        z.any().meta({ description: 'The status of software on the input device.' }),
      )
      .exactOptional(),
    HdDeviceSettings: z
      .intersection(
        InputDeviceHdSettingsSchema,
        z.any().meta({ description: 'Settings that describe an input device that is type HD.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of the input device.' }),
      )
      .exactOptional(),
    MacAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The network MAC address of the input device.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A name that you specify for the input device.' }),
      )
      .exactOptional(),
    NetworkSettings: z
      .intersection(
        InputDeviceNetworkSettingsSchema,
        z.any().meta({ description: 'The network settings for the input device.' }),
      )
      .exactOptional(),
    SerialNumber: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique serial number of the input device.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        InputDeviceTypeSchema,
        z.any().meta({ description: 'The type of the input device.' }),
      )
      .exactOptional(),
    UhdDeviceSettings: z
      .intersection(
        InputDeviceUhdSettingsSchema,
        z.any().meta({ description: 'Settings that describe an input device that is type UHD.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeInputDeviceResponse' })

export type DescribeInputDeviceResponse = z.infer<typeof DescribeInputDeviceResponseSchema>

export const InputDeviceThumbnailSchema = z
  .string()
  .meta({
    description:
      'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
  })

export type InputDeviceThumbnail = z.infer<typeof InputDeviceThumbnailSchema>

export const DescribeInputDeviceThumbnailResponseSchema = z
  .object({
    Body: z
      .intersection(
        InputDeviceThumbnailSchema,
        z
          .any()
          .meta({
            description:
              'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeInputDeviceThumbnailResponse' })

export type DescribeInputDeviceThumbnailResponse = z.infer<
  typeof DescribeInputDeviceThumbnailResponseSchema
>

export const DescribeInputSecurityGroupResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Unique ARN of Input Security Group' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Id of the Input Security Group' }),
      )
      .exactOptional(),
    Inputs: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({ description: 'The list of inputs currently using this Input Security Group.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        InputSecurityGroupStateSchema,
        z.any().meta({ description: 'The current state of the Input Security Group.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    WhitelistRules: z
      .intersection(
        ListOfInputWhitelistRuleSchema,
        z.any().meta({ description: 'Whitelist rules and their sync status' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeInputSecurityGroupResponse' })

export type DescribeInputSecurityGroupResponse = z.infer<
  typeof DescribeInputSecurityGroupResponseSchema
>

export const DescribeMultiplexResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the multiplex.' }))
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of availability zones for the multiplex.' }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfMultiplexOutputDestinationSchema,
        z.any().meta({ description: 'A list of the multiplex output destinations.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the multiplex.' }))
      .exactOptional(),
    MultiplexSettings: z
      .intersection(
        MultiplexSettingsSchema,
        z.any().meta({ description: 'Configuration for a multiplex event.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the multiplex.' }))
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    ProgramCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of programs in the multiplex.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MultiplexStateSchema,
        z.any().meta({ description: 'The current state of the multiplex.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeMultiplexResponse' })

export type DescribeMultiplexResponse = z.infer<typeof DescribeMultiplexResponseSchema>

export const DescribeMultiplexProgramResponseSchema = z
  .object({
    ChannelId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The MediaLive channel associated with the program.' }),
      )
      .exactOptional(),
    MultiplexProgramSettings: z
      .intersection(
        MultiplexProgramSettingsSchema,
        z.any().meta({ description: 'The settings for this multiplex program.' }),
      )
      .exactOptional(),
    PacketIdentifiersMap: z
      .intersection(
        MultiplexProgramPacketIdentifiersMapSchema,
        z.any().meta({ description: 'The packet identifier map for this multiplex program.' }),
      )
      .exactOptional(),
    PipelineDetails: z
      .intersection(
        ListOfMultiplexProgramPipelineDetailSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
          }),
      )
      .exactOptional(),
    ProgramName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the multiplex program.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeMultiplexProgramResponse' })

export type DescribeMultiplexProgramResponse = z.infer<
  typeof DescribeMultiplexProgramResponseSchema
>

export const DescribeOfferingResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'",
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(IntegerSchema, z.any().meta({ description: "Lease duration, e.g. '12'" }))
      .exactOptional(),
    DurationUnits: z
      .intersection(
        OfferingDurationUnitsSchema,
        z.any().meta({ description: "Units for duration, e.g. 'MONTHS'" }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          }),
      )
      .exactOptional(),
    OfferingDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          }),
      )
      .exactOptional(),
    OfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Unique offering ID, e.g. '87654321'" }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        OfferingTypeSchema,
        z.any().meta({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      )
      .exactOptional(),
    Region: z
      .intersection(StringSchema, z.any().meta({ description: "AWS region, e.g. 'us-west-2'" }))
      .exactOptional(),
    ResourceSpecification: z
      .intersection(
        ReservationResourceSpecificationSchema,
        z.any().meta({ description: 'Resource configuration details' }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: "Recurring usage charge for each reserved resource, e.g. '157.0'" }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeOfferingResponse' })

export type DescribeOfferingResponse = z.infer<typeof DescribeOfferingResponseSchema>

export const DescribeReservationResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
          }),
      )
      .exactOptional(),
    Count: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Number of reserved resources' }))
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(IntegerSchema, z.any().meta({ description: "Lease duration, e.g. '12'" }))
      .exactOptional(),
    DurationUnits: z
      .intersection(
        OfferingDurationUnitsSchema,
        z.any().meta({ description: "Units for duration, e.g. 'MONTHS'" }),
      )
      .exactOptional(),
    End: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
          }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'User specified reservation name' }))
      .exactOptional(),
    OfferingDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          }),
      )
      .exactOptional(),
    OfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Unique offering ID, e.g. '87654321'" }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        OfferingTypeSchema,
        z.any().meta({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      )
      .exactOptional(),
    Region: z
      .intersection(StringSchema, z.any().meta({ description: "AWS region, e.g. 'us-west-2'" }))
      .exactOptional(),
    RenewalSettings: z
      .intersection(
        RenewalSettingsSchema,
        z.any().meta({ description: 'Renewal settings for the reservation' }),
      )
      .exactOptional(),
    ReservationId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Unique reservation ID, e.g. '1234567'" }),
      )
      .exactOptional(),
    ResourceSpecification: z
      .intersection(
        ReservationResourceSpecificationSchema,
        z.any().meta({ description: 'Resource configuration details' }),
      )
      .exactOptional(),
    Start: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ReservationStateSchema,
        z.any().meta({ description: "Current state of reservation, e.g. 'ACTIVE'" }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs' }))
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: "Recurring usage charge for each reserved resource, e.g. '157.0'" }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeReservationResponse' })

export type DescribeReservationResponse = z.infer<typeof DescribeReservationResponseSchema>

export const DescribeScheduleResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The next token; for use in pagination.' }),
      )
      .exactOptional(),
    ScheduleActions: z
      .intersection(
        ListOfScheduleActionSchema,
        z.any().meta({ description: 'The list of actions in the schedule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for DescribeScheduleResponse' })

export type DescribeScheduleResponse = z.infer<typeof DescribeScheduleResponseSchema>

export const ChannelSummarySchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the channel.' }))
      .exactOptional(),
    CdiInputSpecification: z
      .intersection(
        CdiInputSpecificationSchema,
        z.any().meta({ description: 'Specification of CDI inputs for this channel' }),
      )
      .exactOptional(),
    ChannelClass: z
      .intersection(
        ChannelClassSchema,
        z
          .any()
          .meta({
            description:
              'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfOutputDestinationSchema,
        z
          .any()
          .meta({
            description:
              'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          }),
      )
      .exactOptional(),
    EgressEndpoints: z
      .intersection(
        ListOfChannelEgressEndpointSchema,
        z.any().meta({ description: 'The endpoints where outgoing connections initiate from' }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the channel.' }))
      .exactOptional(),
    InputAttachments: z
      .intersection(
        ListOfInputAttachmentSchema,
        z.any().meta({ description: 'List of input attachments for channel.' }),
      )
      .exactOptional(),
    InputSpecification: z
      .intersection(
        InputSpecificationSchema,
        z.any().meta({ description: 'Specification of network and file inputs for this channel' }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z.any().meta({ description: 'The log level being written to CloudWatch Logs.' }),
      )
      .exactOptional(),
    Maintenance: z
      .intersection(
        MaintenanceStatusSchema,
        z.any().meta({ description: 'Maintenance settings for this channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the channel. (user-mutable)' }),
      )
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          }),
      )
      .exactOptional(),
    State: z.intersection(ChannelStateSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Vpc: z
      .intersection(
        VpcOutputSettingsDescriptionSchema,
        z.any().meta({ description: 'Settings for any VPC outputs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ChannelSummary' })

export type ChannelSummary = z.infer<typeof ChannelSummarySchema>

export const ListOfChannelSummarySchema = z
  .array(ChannelSummarySchema)
  .meta({ description: 'Placeholder documentation for __listOfChannelSummary' })

export type ListOfChannelSummary = z.infer<typeof ListOfChannelSummarySchema>

export const ListChannelsResponseSchema = z
  .object({
    Channels: z.intersection(ListOfChannelSummarySchema, z.any()).exactOptional(),
    NextToken: z.intersection(StringSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListChannelsResponse' })

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const InputDeviceTransferTypeSchema = z
  .enum(['OUTGOING', 'INCOMING'])
  .meta({
    description:
      'The type of device transfer. INCOMING for an input device that is being transferred to you, OUTGOING for an input device that you are transferring to another AWS account.',
  })

export type InputDeviceTransferType = z.infer<typeof InputDeviceTransferTypeSchema>

export const TransferringInputDeviceSummarySchema = z
  .object({
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of the input device.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The optional message that the sender has attached to the transfer.',
          }),
      )
      .exactOptional(),
    TargetCustomerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The AWS account ID for the recipient of the input device transfer.',
          }),
      )
      .exactOptional(),
    TransferType: z
      .intersection(
        InputDeviceTransferTypeSchema,
        z.any().meta({ description: 'The type (direction) of the input device transfer.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the input device that is being transferred.' })

export type TransferringInputDeviceSummary = z.infer<typeof TransferringInputDeviceSummarySchema>

export const ListOfTransferringInputDeviceSummarySchema = z
  .array(TransferringInputDeviceSummarySchema)
  .meta({ description: 'Placeholder documentation for __listOfTransferringInputDeviceSummary' })

export type ListOfTransferringInputDeviceSummary = z.infer<
  typeof ListOfTransferringInputDeviceSummarySchema
>

export const ListInputDeviceTransfersResponseSchema = z
  .object({
    InputDeviceTransfers: z
      .intersection(
        ListOfTransferringInputDeviceSummarySchema,
        z
          .any()
          .meta({
            description:
              'The list of devices that you are transferring or are being transferred to you.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A token to get additional list results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListInputDeviceTransfersResponse' })

export type ListInputDeviceTransfersResponse = z.infer<
  typeof ListInputDeviceTransfersResponseSchema
>

export const InputDeviceSummarySchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ARN of the input device.' }),
      )
      .exactOptional(),
    ConnectionState: z
      .intersection(
        InputDeviceConnectionStateSchema,
        z
          .any()
          .meta({ description: 'The state of the connection between the input device and AWS.' }),
      )
      .exactOptional(),
    DeviceSettingsSyncState: z
      .intersection(
        DeviceSettingsSyncStateSchema,
        z
          .any()
          .meta({
            description:
              'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
          }),
      )
      .exactOptional(),
    DeviceUpdateStatus: z
      .intersection(
        DeviceUpdateStatusSchema,
        z.any().meta({ description: 'The status of software on the input device.' }),
      )
      .exactOptional(),
    HdDeviceSettings: z
      .intersection(
        InputDeviceHdSettingsSchema,
        z.any().meta({ description: 'Settings that describe an input device that is type HD.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of the input device.' }),
      )
      .exactOptional(),
    MacAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The network MAC address of the input device.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A name that you specify for the input device.' }),
      )
      .exactOptional(),
    NetworkSettings: z
      .intersection(
        InputDeviceNetworkSettingsSchema,
        z.any().meta({ description: 'Network settings for the input device.' }),
      )
      .exactOptional(),
    SerialNumber: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique serial number of the input device.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        InputDeviceTypeSchema,
        z.any().meta({ description: 'The type of the input device.' }),
      )
      .exactOptional(),
    UhdDeviceSettings: z
      .intersection(
        InputDeviceUhdSettingsSchema,
        z.any().meta({ description: 'Settings that describe an input device that is type UHD.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details of the input device.' })

export type InputDeviceSummary = z.infer<typeof InputDeviceSummarySchema>

export const ListOfInputDeviceSummarySchema = z
  .array(InputDeviceSummarySchema)
  .meta({ description: 'Placeholder documentation for __listOfInputDeviceSummary' })

export type ListOfInputDeviceSummary = z.infer<typeof ListOfInputDeviceSummarySchema>

export const ListInputDevicesResponseSchema = z
  .object({
    InputDevices: z
      .intersection(
        ListOfInputDeviceSummarySchema,
        z.any().meta({ description: 'The list of input devices.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A token to get additional list results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListInputDevicesResponse' })

export type ListInputDevicesResponse = z.infer<typeof ListInputDevicesResponseSchema>

export const ListOfInputSecurityGroupSchema = z
  .array(InputSecurityGroupSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputSecurityGroup' })

export type ListOfInputSecurityGroup = z.infer<typeof ListOfInputSecurityGroupSchema>

export const ListInputSecurityGroupsResponseSchema = z
  .object({
    InputSecurityGroups: z
      .intersection(
        ListOfInputSecurityGroupSchema,
        z.any().meta({ description: 'List of input security groups' }),
      )
      .exactOptional(),
    NextToken: z.intersection(StringSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListInputSecurityGroupsResponse' })

export type ListInputSecurityGroupsResponse = z.infer<typeof ListInputSecurityGroupsResponseSchema>

export const ListOfInputSchema = z
  .array(InputSchema)
  .meta({ description: 'Placeholder documentation for __listOfInput' })

export type ListOfInput = z.infer<typeof ListOfInputSchema>

export const ListInputsResponseSchema = z
  .object({
    Inputs: z.intersection(ListOfInputSchema, z.any()).exactOptional(),
    NextToken: z.intersection(StringSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListInputsResponse' })

export type ListInputsResponse = z.infer<typeof ListInputsResponseSchema>

export const MultiplexProgramSummarySchema = z
  .object({
    ChannelId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The MediaLive Channel associated with the program.' }),
      )
      .exactOptional(),
    ProgramName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the multiplex program.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for MultiplexProgramSummary' })

export type MultiplexProgramSummary = z.infer<typeof MultiplexProgramSummarySchema>

export const ListOfMultiplexProgramSummarySchema = z
  .array(MultiplexProgramSummarySchema)
  .meta({ description: 'Placeholder documentation for __listOfMultiplexProgramSummary' })

export type ListOfMultiplexProgramSummary = z.infer<typeof ListOfMultiplexProgramSummarySchema>

export const ListMultiplexProgramsResponseSchema = z
  .object({
    MultiplexPrograms: z
      .intersection(
        ListOfMultiplexProgramSummarySchema,
        z.any().meta({ description: 'List of multiplex programs.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next ListMultiplexProgram request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListMultiplexProgramsResponse' })

export type ListMultiplexProgramsResponse = z.infer<typeof ListMultiplexProgramsResponseSchema>

export const MultiplexSettingsSummarySchema = z
  .object({
    TransportStreamBitrate: z
      .intersection(
        IntegerMin1000000Max100000000Schema,
        z.any().meta({ description: 'Transport stream bit rate.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary configuration for a Multiplex event.' })

export type MultiplexSettingsSummary = z.infer<typeof MultiplexSettingsSummarySchema>

export const MultiplexSummarySchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the multiplex.' }))
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of availability zones for the multiplex.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the multiplex.' }))
      .exactOptional(),
    MultiplexSettings: z
      .intersection(
        MultiplexSettingsSummarySchema,
        z.any().meta({ description: 'Configuration for a multiplex event.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the multiplex.' }))
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    ProgramCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of programs in the multiplex.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MultiplexStateSchema,
        z.any().meta({ description: 'The current state of the multiplex.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for MultiplexSummary' })

export type MultiplexSummary = z.infer<typeof MultiplexSummarySchema>

export const ListOfMultiplexSummarySchema = z
  .array(MultiplexSummarySchema)
  .meta({ description: 'Placeholder documentation for __listOfMultiplexSummary' })

export type ListOfMultiplexSummary = z.infer<typeof ListOfMultiplexSummarySchema>

export const ListMultiplexesResponseSchema = z
  .object({
    Multiplexes: z
      .intersection(
        ListOfMultiplexSummarySchema,
        z.any().meta({ description: 'List of multiplexes.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next ListMultiplexes request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListMultiplexesResponse' })

export type ListMultiplexesResponse = z.infer<typeof ListMultiplexesResponseSchema>

export const OfferingSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'",
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(IntegerSchema, z.any().meta({ description: "Lease duration, e.g. '12'" }))
      .exactOptional(),
    DurationUnits: z
      .intersection(
        OfferingDurationUnitsSchema,
        z.any().meta({ description: "Units for duration, e.g. 'MONTHS'" }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          }),
      )
      .exactOptional(),
    OfferingDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          }),
      )
      .exactOptional(),
    OfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Unique offering ID, e.g. '87654321'" }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        OfferingTypeSchema,
        z.any().meta({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      )
      .exactOptional(),
    Region: z
      .intersection(StringSchema, z.any().meta({ description: "AWS region, e.g. 'us-west-2'" }))
      .exactOptional(),
    ResourceSpecification: z
      .intersection(
        ReservationResourceSpecificationSchema,
        z.any().meta({ description: 'Resource configuration details' }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: "Recurring usage charge for each reserved resource, e.g. '157.0'" }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Reserved resources available for purchase' })

export type Offering = z.infer<typeof OfferingSchema>

export const ListOfOfferingSchema = z
  .array(OfferingSchema)
  .meta({ description: 'Placeholder documentation for __listOfOffering' })

export type ListOfOffering = z.infer<typeof ListOfOfferingSchema>

export const ListOfferingsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token to retrieve the next page of results' }),
      )
      .exactOptional(),
    Offerings: z
      .intersection(ListOfOfferingSchema, z.any().meta({ description: 'List of offerings' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListOfferingsResponse' })

export type ListOfferingsResponse = z.infer<typeof ListOfferingsResponseSchema>

export const ReservationSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
          }),
      )
      .exactOptional(),
    Count: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Number of reserved resources' }))
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(IntegerSchema, z.any().meta({ description: "Lease duration, e.g. '12'" }))
      .exactOptional(),
    DurationUnits: z
      .intersection(
        OfferingDurationUnitsSchema,
        z.any().meta({ description: "Units for duration, e.g. 'MONTHS'" }),
      )
      .exactOptional(),
    End: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
          }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'User specified reservation name' }))
      .exactOptional(),
    OfferingDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
          }),
      )
      .exactOptional(),
    OfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Unique offering ID, e.g. '87654321'" }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        OfferingTypeSchema,
        z.any().meta({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      )
      .exactOptional(),
    Region: z
      .intersection(StringSchema, z.any().meta({ description: "AWS region, e.g. 'us-west-2'" }))
      .exactOptional(),
    RenewalSettings: z
      .intersection(
        RenewalSettingsSchema,
        z.any().meta({ description: 'Renewal settings for the reservation' }),
      )
      .exactOptional(),
    ReservationId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Unique reservation ID, e.g. '1234567'" }),
      )
      .exactOptional(),
    ResourceSpecification: z
      .intersection(
        ReservationResourceSpecificationSchema,
        z.any().meta({ description: 'Resource configuration details' }),
      )
      .exactOptional(),
    Start: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ReservationStateSchema,
        z.any().meta({ description: "Current state of reservation, e.g. 'ACTIVE'" }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs' }))
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: "Recurring usage charge for each reserved resource, e.g. '157.0'" }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Reserved resources available to use' })

export type Reservation = z.infer<typeof ReservationSchema>

export const ListOfReservationSchema = z
  .array(ReservationSchema)
  .meta({ description: 'Placeholder documentation for __listOfReservation' })

export type ListOfReservation = z.infer<typeof ListOfReservationSchema>

export const ListReservationsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token to retrieve the next page of results' }),
      )
      .exactOptional(),
    Reservations: z
      .intersection(ListOfReservationSchema, z.any().meta({ description: 'List of reservations' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for ListReservationsResponse' })

export type ListReservationsResponse = z.infer<typeof ListReservationsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({ Tags: z.intersection(TagsSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PurchaseOfferingResponseSchema = z
  .object({ Reservation: z.intersection(ReservationSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for PurchaseOfferingResponse' })

export type PurchaseOfferingResponse = z.infer<typeof PurchaseOfferingResponseSchema>

export const RebootInputDeviceResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for RebootInputDeviceResponse' })

export type RebootInputDeviceResponse = z.infer<typeof RebootInputDeviceResponseSchema>

export const RejectInputDeviceTransferResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for RejectInputDeviceTransferResponse' })

export type RejectInputDeviceTransferResponse = z.infer<
  typeof RejectInputDeviceTransferResponseSchema
>

export const StartChannelResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the channel.' }))
      .exactOptional(),
    CdiInputSpecification: z
      .intersection(
        CdiInputSpecificationSchema,
        z.any().meta({ description: 'Specification of CDI inputs for this channel' }),
      )
      .exactOptional(),
    ChannelClass: z
      .intersection(
        ChannelClassSchema,
        z
          .any()
          .meta({
            description:
              'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfOutputDestinationSchema,
        z
          .any()
          .meta({
            description:
              'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          }),
      )
      .exactOptional(),
    EgressEndpoints: z
      .intersection(
        ListOfChannelEgressEndpointSchema,
        z.any().meta({ description: 'The endpoints where outgoing connections initiate from' }),
      )
      .exactOptional(),
    EncoderSettings: z.intersection(EncoderSettingsSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the channel.' }))
      .exactOptional(),
    InputAttachments: z
      .intersection(
        ListOfInputAttachmentSchema,
        z.any().meta({ description: 'List of input attachments for channel.' }),
      )
      .exactOptional(),
    InputSpecification: z
      .intersection(
        InputSpecificationSchema,
        z.any().meta({ description: 'Specification of network and file inputs for this channel' }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z.any().meta({ description: 'The log level being written to CloudWatch Logs.' }),
      )
      .exactOptional(),
    Maintenance: z
      .intersection(
        MaintenanceStatusSchema,
        z.any().meta({ description: 'Maintenance settings for this channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the channel. (user-mutable)' }),
      )
      .exactOptional(),
    PipelineDetails: z
      .intersection(
        ListOfPipelineDetailSchema,
        z.any().meta({ description: 'Runtime details for the pipelines of a running channel.' }),
      )
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          }),
      )
      .exactOptional(),
    State: z.intersection(ChannelStateSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Vpc: z
      .intersection(
        VpcOutputSettingsDescriptionSchema,
        z.any().meta({ description: 'Settings for VPC output' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for StartChannelResponse' })

export type StartChannelResponse = z.infer<typeof StartChannelResponseSchema>

export const StartInputDeviceMaintenanceWindowResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for StartInputDeviceMaintenanceWindowResponse' })

export type StartInputDeviceMaintenanceWindowResponse = z.infer<
  typeof StartInputDeviceMaintenanceWindowResponseSchema
>

export const StartMultiplexResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the multiplex.' }))
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of availability zones for the multiplex.' }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfMultiplexOutputDestinationSchema,
        z.any().meta({ description: 'A list of the multiplex output destinations.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the multiplex.' }))
      .exactOptional(),
    MultiplexSettings: z
      .intersection(
        MultiplexSettingsSchema,
        z.any().meta({ description: 'Configuration for a multiplex event.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the multiplex.' }))
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    ProgramCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of programs in the multiplex.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MultiplexStateSchema,
        z.any().meta({ description: 'The current state of the multiplex.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for StartMultiplexResponse' })

export type StartMultiplexResponse = z.infer<typeof StartMultiplexResponseSchema>

export const StopChannelResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the channel.' }))
      .exactOptional(),
    CdiInputSpecification: z
      .intersection(
        CdiInputSpecificationSchema,
        z.any().meta({ description: 'Specification of CDI inputs for this channel' }),
      )
      .exactOptional(),
    ChannelClass: z
      .intersection(
        ChannelClassSchema,
        z
          .any()
          .meta({
            description:
              'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfOutputDestinationSchema,
        z
          .any()
          .meta({
            description:
              'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
          }),
      )
      .exactOptional(),
    EgressEndpoints: z
      .intersection(
        ListOfChannelEgressEndpointSchema,
        z.any().meta({ description: 'The endpoints where outgoing connections initiate from' }),
      )
      .exactOptional(),
    EncoderSettings: z.intersection(EncoderSettingsSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the channel.' }))
      .exactOptional(),
    InputAttachments: z
      .intersection(
        ListOfInputAttachmentSchema,
        z.any().meta({ description: 'List of input attachments for channel.' }),
      )
      .exactOptional(),
    InputSpecification: z
      .intersection(
        InputSpecificationSchema,
        z.any().meta({ description: 'Specification of network and file inputs for this channel' }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z.any().meta({ description: 'The log level being written to CloudWatch Logs.' }),
      )
      .exactOptional(),
    Maintenance: z
      .intersection(
        MaintenanceStatusSchema,
        z.any().meta({ description: 'Maintenance settings for this channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the channel. (user-mutable)' }),
      )
      .exactOptional(),
    PipelineDetails: z
      .intersection(
        ListOfPipelineDetailSchema,
        z.any().meta({ description: 'Runtime details for the pipelines of a running channel.' }),
      )
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
          }),
      )
      .exactOptional(),
    State: z.intersection(ChannelStateSchema, z.any()).exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Vpc: z
      .intersection(
        VpcOutputSettingsDescriptionSchema,
        z.any().meta({ description: 'Settings for VPC output' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for StopChannelResponse' })

export type StopChannelResponse = z.infer<typeof StopChannelResponseSchema>

export const StopMultiplexResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique arn of the multiplex.' }))
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of availability zones for the multiplex.' }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfMultiplexOutputDestinationSchema,
        z.any().meta({ description: 'A list of the multiplex output destinations.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique id of the multiplex.' }))
      .exactOptional(),
    MultiplexSettings: z
      .intersection(
        MultiplexSettingsSchema,
        z.any().meta({ description: 'Configuration for a multiplex event.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the multiplex.' }))
      .exactOptional(),
    PipelinesRunningCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of currently healthy pipelines.' }),
      )
      .exactOptional(),
    ProgramCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of programs in the multiplex.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MultiplexStateSchema,
        z.any().meta({ description: 'The current state of the multiplex.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for StopMultiplexResponse' })

export type StopMultiplexResponse = z.infer<typeof StopMultiplexResponseSchema>

export const TransferInputDeviceResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for TransferInputDeviceResponse' })

export type TransferInputDeviceResponse = z.infer<typeof TransferInputDeviceResponseSchema>

export const UpdateChannelResponseSchema = z
  .object({ Channel: z.intersection(ChannelSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for UpdateChannelResponse' })

export type UpdateChannelResponse = z.infer<typeof UpdateChannelResponseSchema>

export const UpdateChannelClassResponseSchema = z
  .object({ Channel: z.intersection(ChannelSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for UpdateChannelClassResponse' })

export type UpdateChannelClassResponse = z.infer<typeof UpdateChannelClassResponseSchema>

export const UpdateInputResponseSchema = z
  .object({ Input: z.intersection(InputSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for UpdateInputResponse' })

export type UpdateInputResponse = z.infer<typeof UpdateInputResponseSchema>

export const InputDeviceRequestSchema = z
  .object({
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique ID for the device.' }))
      .exactOptional(),
  })
  .meta({ description: 'Settings for an input device.' })

export type InputDeviceRequest = z.infer<typeof InputDeviceRequestSchema>

export const UpdateInputDeviceResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ARN of the input device.' }),
      )
      .exactOptional(),
    ConnectionState: z
      .intersection(
        InputDeviceConnectionStateSchema,
        z
          .any()
          .meta({ description: 'The state of the connection between the input device and AWS.' }),
      )
      .exactOptional(),
    DeviceSettingsSyncState: z
      .intersection(
        DeviceSettingsSyncStateSchema,
        z
          .any()
          .meta({
            description:
              'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
          }),
      )
      .exactOptional(),
    DeviceUpdateStatus: z
      .intersection(
        DeviceUpdateStatusSchema,
        z.any().meta({ description: 'The status of software on the input device.' }),
      )
      .exactOptional(),
    HdDeviceSettings: z
      .intersection(
        InputDeviceHdSettingsSchema,
        z.any().meta({ description: 'Settings that describe an input device that is type HD.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID of the input device.' }),
      )
      .exactOptional(),
    MacAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The network MAC address of the input device.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A name that you specify for the input device.' }),
      )
      .exactOptional(),
    NetworkSettings: z
      .intersection(
        InputDeviceNetworkSettingsSchema,
        z.any().meta({ description: 'The network settings for the input device.' }),
      )
      .exactOptional(),
    SerialNumber: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique serial number of the input device.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        InputDeviceTypeSchema,
        z.any().meta({ description: 'The type of the input device.' }),
      )
      .exactOptional(),
    UhdDeviceSettings: z
      .intersection(
        InputDeviceUhdSettingsSchema,
        z.any().meta({ description: 'Settings that describe an input device that is type UHD.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for UpdateInputDeviceResponse' })

export type UpdateInputDeviceResponse = z.infer<typeof UpdateInputDeviceResponseSchema>

export const UpdateInputSecurityGroupResponseSchema = z
  .object({ SecurityGroup: z.intersection(InputSecurityGroupSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for UpdateInputSecurityGroupResponse' })

export type UpdateInputSecurityGroupResponse = z.infer<
  typeof UpdateInputSecurityGroupResponseSchema
>

export const UpdateMultiplexResponseSchema = z
  .object({
    Multiplex: z
      .intersection(MultiplexSchema, z.any().meta({ description: 'The updated multiplex.' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for UpdateMultiplexResponse' })

export type UpdateMultiplexResponse = z.infer<typeof UpdateMultiplexResponseSchema>

export const UpdateMultiplexProgramResponseSchema = z
  .object({
    MultiplexProgram: z
      .intersection(
        MultiplexProgramSchema,
        z.any().meta({ description: 'The updated multiplex program.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for UpdateMultiplexProgramResponse' })

export type UpdateMultiplexProgramResponse = z.infer<typeof UpdateMultiplexProgramResponseSchema>

export const UpdateReservationResponseSchema = z
  .object({ Reservation: z.intersection(ReservationSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for UpdateReservationResponse' })

export type UpdateReservationResponse = z.infer<typeof UpdateReservationResponseSchema>

export const AcceptInputDeviceTransferRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for AcceptInputDeviceTransferRequest' })

export type AcceptInputDeviceTransferRequest = z.infer<
  typeof AcceptInputDeviceTransferRequestSchema
>

export const BatchDeleteRequestSchema = z
  .object({
    ChannelIds: z
      .intersection(ListOfStringSchema, z.any().meta({ description: 'List of channel IDs' }))
      .exactOptional(),
    InputIds: z
      .intersection(ListOfStringSchema, z.any().meta({ description: 'List of input IDs' }))
      .exactOptional(),
    InputSecurityGroupIds: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'List of input security group IDs' }),
      )
      .exactOptional(),
    MultiplexIds: z
      .intersection(ListOfStringSchema, z.any().meta({ description: 'List of multiplex IDs' }))
      .exactOptional(),
  })
  .meta({ description: 'A request to delete resources' })

export type BatchDeleteRequest = z.infer<typeof BatchDeleteRequestSchema>

export const BatchScheduleActionCreateRequestSchema = z
  .object({
    ScheduleActions: z.intersection(
      ListOfScheduleActionSchema,
      z.any().meta({ description: 'A list of schedule actions to create.' }),
    ),
  })
  .meta({
    description:
      'A list of schedule actions to create (in a request) or that have been created (in a response).',
  })

export type BatchScheduleActionCreateRequest = z.infer<
  typeof BatchScheduleActionCreateRequestSchema
>

export const BatchScheduleActionDeleteRequestSchema = z
  .object({
    ActionNames: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: 'A list of schedule actions to delete.' }),
    ),
  })
  .meta({ description: 'A list of schedule actions to delete.' })

export type BatchScheduleActionDeleteRequest = z.infer<
  typeof BatchScheduleActionDeleteRequestSchema
>

export const BatchStartRequestSchema = z
  .object({
    ChannelIds: z
      .intersection(ListOfStringSchema, z.any().meta({ description: 'List of channel IDs' }))
      .exactOptional(),
    MultiplexIds: z
      .intersection(ListOfStringSchema, z.any().meta({ description: 'List of multiplex IDs' }))
      .exactOptional(),
  })
  .meta({ description: 'A request to start resources' })

export type BatchStartRequest = z.infer<typeof BatchStartRequestSchema>

export const BatchStopRequestSchema = z
  .object({
    ChannelIds: z
      .intersection(ListOfStringSchema, z.any().meta({ description: 'List of channel IDs' }))
      .exactOptional(),
    MultiplexIds: z
      .intersection(ListOfStringSchema, z.any().meta({ description: 'List of multiplex IDs' }))
      .exactOptional(),
  })
  .meta({ description: 'A request to stop resources' })

export type BatchStopRequest = z.infer<typeof BatchStopRequestSchema>

export const BatchUpdateScheduleRequestSchema = z
  .object({
    Creates: z
      .intersection(
        BatchScheduleActionCreateRequestSchema,
        z.any().meta({ description: 'Schedule actions to create in the schedule.' }),
      )
      .exactOptional(),
    Deletes: z
      .intersection(
        BatchScheduleActionDeleteRequestSchema,
        z.any().meta({ description: 'Schedule actions to delete from the schedule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of actions to create and list of actions to delete.' })

export type BatchUpdateScheduleRequest = z.infer<typeof BatchUpdateScheduleRequestSchema>

export const CancelInputDeviceTransferRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for CancelInputDeviceTransferRequest' })

export type CancelInputDeviceTransferRequest = z.infer<
  typeof CancelInputDeviceTransferRequestSchema
>

export const ClaimDeviceRequestSchema = z
  .object({
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The id of the device you want to claim.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to claim an AWS Elemental device that you have purchased from a third-party vendor.',
  })

export type ClaimDeviceRequest = z.infer<typeof ClaimDeviceRequestSchema>

export const MaintenanceCreateSettingsSchema = z
  .object({
    MaintenanceDay: z
      .intersection(
        MaintenanceDaySchema,
        z
          .any()
          .meta({
            description:
              'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
          }),
      )
      .exactOptional(),
    MaintenanceStartTime: z
      .intersection(
        StringPattern010920300Schema,
        z
          .any()
          .meta({
            description:
              'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for MaintenanceCreateSettings' })

export type MaintenanceCreateSettings = z.infer<typeof MaintenanceCreateSettingsSchema>

export const VpcOutputSettingsSchema = z
  .object({
    PublicAddressAllocationIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
          }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
        }),
    ),
  })
  .meta({
    description:
      'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
  })

export type VpcOutputSettings = z.infer<typeof VpcOutputSettingsSchema>

export const CreateChannelRequestSchema = z
  .object({
    CdiInputSpecification: z
      .intersection(
        CdiInputSpecificationSchema,
        z.any().meta({ description: 'Specification of CDI inputs for this channel' }),
      )
      .exactOptional(),
    ChannelClass: z
      .intersection(
        ChannelClassSchema,
        z
          .any()
          .meta({
            description:
              'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
          }),
      )
      .exactOptional(),
    Destinations: z.intersection(ListOfOutputDestinationSchema, z.any()).exactOptional(),
    EncoderSettings: z.intersection(EncoderSettingsSchema, z.any()).exactOptional(),
    InputAttachments: z
      .intersection(
        ListOfInputAttachmentSchema,
        z.any().meta({ description: 'List of input attachments for channel.' }),
      )
      .exactOptional(),
    InputSpecification: z
      .intersection(
        InputSpecificationSchema,
        z.any().meta({ description: 'Specification of network and file inputs for this channel' }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z.any().meta({ description: 'The log level to write to CloudWatch Logs.' }),
      )
      .exactOptional(),
    Maintenance: z
      .intersection(
        MaintenanceCreateSettingsSchema,
        z.any().meta({ description: 'Maintenance settings for this channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of channel.' }))
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique request ID to be specified. This is needed to prevent retries from\ncreating multiple resources.\n',
          }),
      )
      .exactOptional(),
    Reserved: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: "Deprecated field that's only usable by whitelisted customers.",
            deprecated: true,
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional Amazon Resource Name (ARN) of the role to assume when running the Channel.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Vpc: z
      .intersection(
        VpcOutputSettingsSchema,
        z.any().meta({ description: 'Settings for the VPC outputs' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to create a channel' })

export type CreateChannelRequest = z.infer<typeof CreateChannelRequestSchema>

export const ListOfInputDestinationRequestSchema = z
  .array(InputDestinationRequestSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })

export type ListOfInputDestinationRequest = z.infer<typeof ListOfInputDestinationRequestSchema>

export const ListOfMediaConnectFlowRequestSchema = z
  .array(MediaConnectFlowRequestSchema)
  .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })

export type ListOfMediaConnectFlowRequest = z.infer<typeof ListOfMediaConnectFlowRequestSchema>

export const ListOfInputSourceRequestSchema = z
  .array(InputSourceRequestSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })

export type ListOfInputSourceRequest = z.infer<typeof ListOfInputSourceRequestSchema>

export const InputVpcRequestSchema = z
  .object({
    SecurityGroupIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
          }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
        }),
    ),
  })
  .meta({
    description:
      'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
  })

export type InputVpcRequest = z.infer<typeof InputVpcRequestSchema>

export const CreateInputRequestSchema = z
  .object({
    Destinations: z
      .intersection(
        ListOfInputDestinationRequestSchema,
        z.any().meta({ description: 'Destination settings for PUSH type inputs.' }),
      )
      .exactOptional(),
    InputDevices: z
      .intersection(
        ListOfInputDeviceSettingsSchema,
        z.any().meta({ description: 'Settings for the devices.' }),
      )
      .exactOptional(),
    InputSecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'A list of security groups referenced by IDs to attach to the input.',
          }),
      )
      .exactOptional(),
    MediaConnectFlows: z
      .intersection(
        ListOfMediaConnectFlowRequestSchema,
        z
          .any()
          .meta({
            description:
              'A list of the MediaConnect Flows that you want to use in this input. You can specify as few as one\nFlow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a\nseparate Availability Zone as this ensures your EML input is redundant to AZ issues.\n',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the input.' }))
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier of the request to ensure the request is handled\nexactly once in case of retries.\n',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
          }),
      )
      .exactOptional(),
    Sources: z
      .intersection(
        ListOfInputSourceRequestSchema,
        z
          .any()
          .meta({
            description:
              'The source URLs for a PULL-type input. Every PULL type input needs\nexactly two source URLs for redundancy.\nOnly specify sources for PULL type Inputs. Leave Destinations empty.\n',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    Type: z.intersection(InputTypeSchema, z.any()).exactOptional(),
    Vpc: z.intersection(InputVpcRequestSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'The name of the input' })

export type CreateInputRequest = z.infer<typeof CreateInputRequestSchema>

export const ListOfInputWhitelistRuleCidrSchema = z
  .array(InputWhitelistRuleCidrSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })

export type ListOfInputWhitelistRuleCidr = z.infer<typeof ListOfInputWhitelistRuleCidrSchema>

export const CreateInputSecurityGroupRequestSchema = z
  .object({
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    WhitelistRules: z
      .intersection(
        ListOfInputWhitelistRuleCidrSchema,
        z.any().meta({ description: 'List of IPv4 CIDR addresses to whitelist' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The IPv4 CIDRs to whitelist for this Input Security Group' })

export type CreateInputSecurityGroupRequest = z.infer<typeof CreateInputSecurityGroupRequestSchema>

export const CreateMultiplexProgramRequestSchema = z
  .object({
    MultiplexProgramSettings: z.intersection(
      MultiplexProgramSettingsSchema,
      z.any().meta({ description: 'The settings for this multiplex program.' }),
    ),
    ProgramName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Name of multiplex program.' }),
    ),
    RequestId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique request ID. This prevents retries from creating multiple\nresources.\n',
        }),
    ),
  })
  .meta({ description: 'A request to create a program in a multiplex.' })

export type CreateMultiplexProgramRequest = z.infer<typeof CreateMultiplexProgramRequestSchema>

export const CreateMultiplexRequestSchema = z
  .object({
    AvailabilityZones: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A list of availability zones for the multiplex. You must specify exactly two.',
        }),
    ),
    MultiplexSettings: z.intersection(
      MultiplexSettingsSchema,
      z.any().meta({ description: 'Configuration for a multiplex event.' }),
    ),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'Name of multiplex.' })),
    RequestId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique request ID. This prevents retries from creating multiple\nresources.\n',
        }),
    ),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'A request to create a multiplex.' })

export type CreateMultiplexRequest = z.infer<typeof CreateMultiplexRequestSchema>

export const CreatePartnerInputRequestSchema = z
  .object({
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier of the request to ensure the request is handled\nexactly once in case of retries.\n',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ description: 'A request to create a partner input' })

export type CreatePartnerInputRequest = z.infer<typeof CreatePartnerInputRequestSchema>

export const CreateTagsRequestSchema = z
  .object({ Tags: z.intersection(TagsSchema, z.any()).exactOptional() })
  .meta({ description: 'Placeholder documentation for CreateTagsRequest' })

export type CreateTagsRequest = z.infer<typeof CreateTagsRequestSchema>

export const DeleteChannelRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteChannelRequest' })

export type DeleteChannelRequest = z.infer<typeof DeleteChannelRequestSchema>

export const DeleteInputRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteInputRequest' })

export type DeleteInputRequest = z.infer<typeof DeleteInputRequestSchema>

export const DeleteInputSecurityGroupRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteInputSecurityGroupRequest' })

export type DeleteInputSecurityGroupRequest = z.infer<typeof DeleteInputSecurityGroupRequestSchema>

export const DeleteMultiplexProgramRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteMultiplexProgramRequest' })

export type DeleteMultiplexProgramRequest = z.infer<typeof DeleteMultiplexProgramRequestSchema>

export const DeleteMultiplexRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteMultiplexRequest' })

export type DeleteMultiplexRequest = z.infer<typeof DeleteMultiplexRequestSchema>

export const DeleteReservationRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteReservationRequest' })

export type DeleteReservationRequest = z.infer<typeof DeleteReservationRequestSchema>

export const DeleteScheduleRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteScheduleRequest' })

export type DeleteScheduleRequest = z.infer<typeof DeleteScheduleRequestSchema>

export const DeleteTagsRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DeleteTagsRequest' })

export type DeleteTagsRequest = z.infer<typeof DeleteTagsRequestSchema>

export const DescribeChannelRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeChannelRequest' })

export type DescribeChannelRequest = z.infer<typeof DescribeChannelRequestSchema>

export const DescribeInputDeviceRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeInputDeviceRequest' })

export type DescribeInputDeviceRequest = z.infer<typeof DescribeInputDeviceRequestSchema>

export const AcceptHeaderSchema = z
  .literal('image/jpeg')
  .meta({ description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.' })

export type AcceptHeader = z.infer<typeof AcceptHeaderSchema>

export const DescribeInputDeviceThumbnailRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeInputDeviceThumbnailRequest' })

export type DescribeInputDeviceThumbnailRequest = z.infer<
  typeof DescribeInputDeviceThumbnailRequestSchema
>

export const ContentTypeSchema = z
  .literal('image/jpeg')
  .meta({ description: 'Specifies the media type of the thumbnail.' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const LongSchema = z.int().meta({ description: 'Placeholder documentation for __long' })

export type Long = z.infer<typeof LongSchema>

export const TimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Placeholder documentation for __timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const DescribeInputRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeInputRequest' })

export type DescribeInputRequest = z.infer<typeof DescribeInputRequestSchema>

export const DescribeInputSecurityGroupRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeInputSecurityGroupRequest' })

export type DescribeInputSecurityGroupRequest = z.infer<
  typeof DescribeInputSecurityGroupRequestSchema
>

export const DescribeMultiplexProgramRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeMultiplexProgramRequest' })

export type DescribeMultiplexProgramRequest = z.infer<typeof DescribeMultiplexProgramRequestSchema>

export const DescribeMultiplexRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeMultiplexRequest' })

export type DescribeMultiplexRequest = z.infer<typeof DescribeMultiplexRequestSchema>

export const DescribeOfferingRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeOfferingRequest' })

export type DescribeOfferingRequest = z.infer<typeof DescribeOfferingRequestSchema>

export const DescribeReservationRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeReservationRequest' })

export type DescribeReservationRequest = z.infer<typeof DescribeReservationRequestSchema>

export const MaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ description: 'Placeholder documentation for MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeScheduleRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for DescribeScheduleRequest' })

export type DescribeScheduleRequest = z.infer<typeof DescribeScheduleRequestSchema>

export const InputDeviceConfigurableSettingsSchema = z
  .object({
    ConfiguredInput: z
      .intersection(
        InputDeviceConfiguredInputSchema,
        z
          .any()
          .meta({
            description:
              "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
          }),
      )
      .exactOptional(),
    LatencyMs: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: "The Link device's buffer size (latency) in milliseconds (ms)." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configurable settings for the input device.' })

export type InputDeviceConfigurableSettings = z.infer<typeof InputDeviceConfigurableSettingsSchema>

export const ListChannelsRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListChannelsRequest' })

export type ListChannelsRequest = z.infer<typeof ListChannelsRequestSchema>

export const ListInputDeviceTransfersRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListInputDeviceTransfersRequest' })

export type ListInputDeviceTransfersRequest = z.infer<typeof ListInputDeviceTransfersRequestSchema>

export const ListInputDevicesRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListInputDevicesRequest' })

export type ListInputDevicesRequest = z.infer<typeof ListInputDevicesRequestSchema>

export const ListInputSecurityGroupsRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListInputSecurityGroupsRequest' })

export type ListInputSecurityGroupsRequest = z.infer<typeof ListInputSecurityGroupsRequestSchema>

export const ListInputsRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListInputsRequest' })

export type ListInputsRequest = z.infer<typeof ListInputsRequestSchema>

export const ListMultiplexProgramsRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListMultiplexProgramsRequest' })

export type ListMultiplexProgramsRequest = z.infer<typeof ListMultiplexProgramsRequestSchema>

export const ListMultiplexesRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListMultiplexesRequest' })

export type ListMultiplexesRequest = z.infer<typeof ListMultiplexesRequestSchema>

export const ListOfferingsRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListOfferingsRequest' })

export type ListOfferingsRequest = z.infer<typeof ListOfferingsRequestSchema>

export const ListReservationsRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListReservationsRequest' })

export type ListReservationsRequest = z.infer<typeof ListReservationsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const MaintenanceUpdateSettingsSchema = z
  .object({
    MaintenanceDay: z
      .intersection(
        MaintenanceDaySchema,
        z
          .any()
          .meta({
            description:
              'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
          }),
      )
      .exactOptional(),
    MaintenanceScheduledDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
          }),
      )
      .exactOptional(),
    MaintenanceStartTime: z
      .intersection(
        StringPattern010920300Schema,
        z
          .any()
          .meta({
            description:
              'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for MaintenanceUpdateSettings' })

export type MaintenanceUpdateSettings = z.infer<typeof MaintenanceUpdateSettingsSchema>

export const PurchaseOfferingRequestSchema = z
  .object({
    Count: z.intersection(IntegerMin1Schema, z.any().meta({ description: 'Number of resources' })),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name for the new reservation' }))
      .exactOptional(),
    RenewalSettings: z
      .intersection(
        RenewalSettingsSchema,
        z.any().meta({ description: 'Renewal settings for the reservation' }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique request ID to be specified. This is needed to prevent retries from creating multiple resources.',
          }),
      )
      .exactOptional(),
    Start: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Requested reservation start time (UTC) in ISO-8601 format. The specified time must be between the first day of the current month and one year from now. If no value is given, the default is now.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs' }))
      .exactOptional(),
  })
  .meta({ description: 'Placeholder documentation for PurchaseOfferingRequest' })

export type PurchaseOfferingRequest = z.infer<typeof PurchaseOfferingRequestSchema>

export const RebootInputDeviceForceSchema = z
  .enum(['NO', 'YES'])
  .meta({ description: 'Whether or not to force reboot the input device.' })

export type RebootInputDeviceForce = z.infer<typeof RebootInputDeviceForceSchema>

export const RebootInputDeviceRequestSchema = z
  .object({
    Force: z
      .intersection(
        RebootInputDeviceForceSchema,
        z
          .any()
          .meta({
            description:
              'Force a reboot of an input device. If the device is streaming, it will stop streaming and begin rebooting within a few seconds of sending the command. If the device was streaming prior to the reboot, the device will resume streaming when the reboot completes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to reboot an AWS Elemental device.' })

export type RebootInputDeviceRequest = z.infer<typeof RebootInputDeviceRequestSchema>

export const RejectInputDeviceTransferRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for RejectInputDeviceTransferRequest' })

export type RejectInputDeviceTransferRequest = z.infer<
  typeof RejectInputDeviceTransferRequestSchema
>

export const StartChannelRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for StartChannelRequest' })

export type StartChannelRequest = z.infer<typeof StartChannelRequestSchema>

export const StartInputDeviceMaintenanceWindowRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for StartInputDeviceMaintenanceWindowRequest' })

export type StartInputDeviceMaintenanceWindowRequest = z.infer<
  typeof StartInputDeviceMaintenanceWindowRequestSchema
>

export const StartMultiplexRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for StartMultiplexRequest' })

export type StartMultiplexRequest = z.infer<typeof StartMultiplexRequestSchema>

export const StopChannelRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for StopChannelRequest' })

export type StopChannelRequest = z.infer<typeof StopChannelRequestSchema>

export const StopMultiplexRequestSchema = z
  .object({})
  .meta({ description: 'Placeholder documentation for StopMultiplexRequest' })

export type StopMultiplexRequest = z.infer<typeof StopMultiplexRequestSchema>

export const TransferInputDeviceRequestSchema = z
  .object({
    TargetCustomerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The AWS account ID (12 digits) for the recipient of the device transfer.',
          }),
      )
      .exactOptional(),
    TargetRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The target AWS region to transfer the device.' }),
      )
      .exactOptional(),
    TransferMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'An optional message for the recipient. Maximum 280 characters.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to transfer an input device.' })

export type TransferInputDeviceRequest = z.infer<typeof TransferInputDeviceRequestSchema>

export const UpdateChannelClassRequestSchema = z
  .object({
    ChannelClass: z.intersection(
      ChannelClassSchema,
      z
        .any()
        .meta({ description: 'The channel class that you wish to update this channel to use.' }),
    ),
    Destinations: z
      .intersection(
        ListOfOutputDestinationSchema,
        z.any().meta({ description: 'A list of output destinations for this channel.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Channel class that the channel should be updated to.' })

export type UpdateChannelClassRequest = z.infer<typeof UpdateChannelClassRequestSchema>

export const UpdateChannelRequestSchema = z
  .object({
    CdiInputSpecification: z
      .intersection(
        CdiInputSpecificationSchema,
        z.any().meta({ description: 'Specification of CDI inputs for this channel' }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ListOfOutputDestinationSchema,
        z.any().meta({ description: 'A list of output destinations for this channel.' }),
      )
      .exactOptional(),
    EncoderSettings: z
      .intersection(
        EncoderSettingsSchema,
        z.any().meta({ description: 'The encoder settings for this channel.' }),
      )
      .exactOptional(),
    InputAttachments: z.intersection(ListOfInputAttachmentSchema, z.any()).exactOptional(),
    InputSpecification: z
      .intersection(
        InputSpecificationSchema,
        z.any().meta({ description: 'Specification of network and file inputs for this channel' }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z.any().meta({ description: 'The log level to write to CloudWatch Logs.' }),
      )
      .exactOptional(),
    Maintenance: z
      .intersection(
        MaintenanceUpdateSettingsSchema,
        z.any().meta({ description: 'Maintenance settings for this channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the channel.' }))
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional Amazon Resource Name (ARN) of the role to assume when running the Channel. If you do not specify this on an update call but the role was previously set that role will be removed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to update a channel.' })

export type UpdateChannelRequest = z.infer<typeof UpdateChannelRequestSchema>

export const UpdateInputDeviceRequestSchema = z
  .object({
    HdDeviceSettings: z
      .intersection(
        InputDeviceConfigurableSettingsSchema,
        z
          .any()
          .meta({ description: 'The settings that you want to apply to the HD input device.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name that you assigned to this input device (not the unique ID).',
          }),
      )
      .exactOptional(),
    UhdDeviceSettings: z
      .intersection(
        InputDeviceConfigurableSettingsSchema,
        z
          .any()
          .meta({ description: 'The settings that you want to apply to the UHD input device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to update an input device.' })

export type UpdateInputDeviceRequest = z.infer<typeof UpdateInputDeviceRequestSchema>

export const ListOfInputDeviceRequestSchema = z
  .array(InputDeviceRequestSchema)
  .meta({ description: 'Placeholder documentation for __listOfInputDeviceRequest' })

export type ListOfInputDeviceRequest = z.infer<typeof ListOfInputDeviceRequestSchema>

export const UpdateInputRequestSchema = z
  .object({
    Destinations: z
      .intersection(
        ListOfInputDestinationRequestSchema,
        z.any().meta({ description: 'Destination settings for PUSH type inputs.' }),
      )
      .exactOptional(),
    InputDevices: z
      .intersection(
        ListOfInputDeviceRequestSchema,
        z.any().meta({ description: 'Settings for the devices.' }),
      )
      .exactOptional(),
    InputSecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'A list of security groups referenced by IDs to attach to the input.',
          }),
      )
      .exactOptional(),
    MediaConnectFlows: z
      .intersection(
        ListOfMediaConnectFlowRequestSchema,
        z
          .any()
          .meta({
            description:
              'A list of the MediaConnect Flow ARNs that you want to use as the source of the input. You can specify as few as one\nFlow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a\nseparate Availability Zone as this ensures your EML input is redundant to AZ issues.\n',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the input.' }))
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
          }),
      )
      .exactOptional(),
    Sources: z
      .intersection(
        ListOfInputSourceRequestSchema,
        z
          .any()
          .meta({
            description:
              'The source URLs for a PULL-type input. Every PULL type input needs\nexactly two source URLs for redundancy.\nOnly specify sources for PULL type Inputs. Leave Destinations empty.\n',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to update an input.' })

export type UpdateInputRequest = z.infer<typeof UpdateInputRequestSchema>

export const UpdateInputSecurityGroupRequestSchema = z
  .object({
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A collection of key-value pairs.' }))
      .exactOptional(),
    WhitelistRules: z
      .intersection(
        ListOfInputWhitelistRuleCidrSchema,
        z.any().meta({ description: 'List of IPv4 CIDR addresses to whitelist' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The request to update some combination of the Input Security Group name and the IPv4 CIDRs the Input Security Group should allow.',
  })

export type UpdateInputSecurityGroupRequest = z.infer<typeof UpdateInputSecurityGroupRequestSchema>

export const UpdateMultiplexProgramRequestSchema = z
  .object({
    MultiplexProgramSettings: z
      .intersection(
        MultiplexProgramSettingsSchema,
        z.any().meta({ description: 'The new settings for a multiplex program.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to update a program in a multiplex.' })

export type UpdateMultiplexProgramRequest = z.infer<typeof UpdateMultiplexProgramRequestSchema>

export const UpdateMultiplexRequestSchema = z
  .object({
    MultiplexSettings: z
      .intersection(
        MultiplexSettingsSchema,
        z.any().meta({ description: 'The new settings for a multiplex.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the multiplex.' }))
      .exactOptional(),
  })
  .meta({ description: 'A request to update a multiplex.' })

export type UpdateMultiplexRequest = z.infer<typeof UpdateMultiplexRequestSchema>

export const UpdateReservationRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the reservation' }))
      .exactOptional(),
    RenewalSettings: z
      .intersection(
        RenewalSettingsSchema,
        z.any().meta({ description: 'Renewal settings for the reservation' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to update a reservation' })

export type UpdateReservationRequest = z.infer<typeof UpdateReservationRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postProdInputDevicesInputDeviceIdAcceptHandler = defineHandler({
  param: z.object({
    inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: AcceptInputDeviceTransferResponseSchema,
})

export const postProdBatchDeleteHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    channelIds: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
    inputIds: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
    inputSecurityGroupIds: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
    multiplexIds: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
  }),
  response: BatchDeleteResponseSchema,
})

export const postProdBatchStartHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    channelIds: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
    multiplexIds: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
  }),
  response: BatchStartResponseSchema,
})

export const postProdBatchStopHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    channelIds: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
    multiplexIds: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
  }),
  response: BatchStopResponseSchema,
})

export const getProdChannelsChannelIdScheduleHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeScheduleResponseSchema,
})

export const putProdChannelsChannelIdScheduleHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    creates: z
      .object({
        ScheduleActions: z
          .intersection(
            ListOfScheduleActionSchema,
            z.any().meta({ description: 'A list of schedule actions to create.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A list of schedule actions to create (in a request) or that have been created (in a response).',
      })
      .exactOptional(),
    deletes: z
      .object({
        ActionNames: z
          .intersection(
            ListOfStringSchema,
            z.any().meta({ description: 'A list of schedule actions to delete.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A list of schedule actions to delete.' })
      .exactOptional(),
  }),
  response: BatchUpdateScheduleResponseSchema,
})

export const deleteProdChannelsChannelIdScheduleHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteScheduleResponseSchema,
})

export const postProdInputDevicesInputDeviceIdCancelHandler = defineHandler({
  param: z.object({
    inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelInputDeviceTransferResponseSchema,
})

export const postProdClaimDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    id: z.string().meta({ description: 'Placeholder documentation for __string' }).exactOptional(),
  }),
  response: ClaimDeviceResponseSchema,
})

export const getProdChannelsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListChannelsResponseSchema,
})

export const postProdChannelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    cdiInputSpecification: z
      .object({
        Resolution: z
          .intersection(
            CdiInputResolutionSchema,
            z.any().meta({ description: 'Maximum CDI input resolution' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Placeholder documentation for CdiInputSpecification' })
      .exactOptional(),
    channelClass: z
      .enum(['STANDARD', 'SINGLE_PIPELINE'])
      .meta({
        description:
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
      })
      .exactOptional(),
    destinations: z
      .array(OutputDestinationSchema)
      .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
      .exactOptional(),
    encoderSettings: z
      .object({
        AudioDescriptions: z.intersection(ListOfAudioDescriptionSchema, z.any()).exactOptional(),
        AvailBlanking: z
          .intersection(
            AvailBlankingSchema,
            z.any().meta({ description: 'Settings for ad avail blanking.' }),
          )
          .exactOptional(),
        AvailConfiguration: z
          .intersection(
            AvailConfigurationSchema,
            z
              .any()
              .meta({ description: 'Event-wide configuration settings for ad avail insertion.' }),
          )
          .exactOptional(),
        BlackoutSlate: z
          .intersection(
            BlackoutSlateSchema,
            z.any().meta({ description: 'Settings for blackout slate.' }),
          )
          .exactOptional(),
        CaptionDescriptions: z
          .intersection(
            ListOfCaptionDescriptionSchema,
            z.any().meta({ description: 'Settings for caption decriptions' }),
          )
          .exactOptional(),
        FeatureActivations: z
          .intersection(
            FeatureActivationsSchema,
            z.any().meta({ description: 'Feature Activations' }),
          )
          .exactOptional(),
        GlobalConfiguration: z
          .intersection(
            GlobalConfigurationSchema,
            z
              .any()
              .meta({ description: 'Configuration settings that apply to the event as a whole.' }),
          )
          .exactOptional(),
        MotionGraphicsConfiguration: z
          .intersection(
            MotionGraphicsConfigurationSchema,
            z.any().meta({ description: 'Settings for motion graphics.' }),
          )
          .exactOptional(),
        NielsenConfiguration: z
          .intersection(
            NielsenConfigurationSchema,
            z.any().meta({ description: 'Nielsen configuration settings.' }),
          )
          .exactOptional(),
        OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()).exactOptional(),
        TimecodeConfig: z
          .intersection(
            TimecodeConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Contains settings used to acquire and adjust timecode information from inputs.',
              }),
          )
          .exactOptional(),
        VideoDescriptions: z.intersection(ListOfVideoDescriptionSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'Encoder Settings' })
      .exactOptional(),
    inputAttachments: z
      .array(InputAttachmentSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })
      .exactOptional(),
    inputSpecification: z
      .object({
        Codec: z
          .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
          .exactOptional(),
        MaximumBitrate: z
          .intersection(
            InputMaximumBitrateSchema,
            z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
          )
          .exactOptional(),
        Resolution: z
          .intersection(
            InputResolutionSchema,
            z.any().meta({ description: 'Input resolution, categorized coarsely' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Placeholder documentation for InputSpecification' })
      .exactOptional(),
    logLevel: z
      .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
      .meta({ description: 'The log level the user wants for their channel.' })
      .exactOptional(),
    maintenance: z
      .object({
        MaintenanceDay: z
          .intersection(
            MaintenanceDaySchema,
            z
              .any()
              .meta({
                description:
                  'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
              }),
          )
          .exactOptional(),
        MaintenanceStartTime: z
          .intersection(
            StringPattern010920300Schema,
            z
              .any()
              .meta({
                description:
                  'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Placeholder documentation for MaintenanceCreateSettings' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    reserved: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    roleArn: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Placeholder documentation for Tags' })
      .exactOptional(),
    vpc: z
      .object({
        PublicAddressAllocationIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
              }),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
              }),
          )
          .exactOptional(),
        SubnetIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
      })
      .exactOptional(),
  }),
  response: CreateChannelResponseSchema,
})

export const getProdInputsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListInputsResponseSchema,
})

export const postProdInputsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    destinations: z
      .array(InputDestinationRequestSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })
      .exactOptional(),
    inputDevices: z
      .array(InputDeviceSettingsSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputDeviceSettings' })
      .exactOptional(),
    inputSecurityGroups: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
    mediaConnectFlows: z
      .array(MediaConnectFlowRequestSchema)
      .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    roleArn: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    sources: z
      .array(InputSourceRequestSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Placeholder documentation for Tags' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The different types of inputs that AWS Elemental MediaLive supports.' })
      .exactOptional(),
    vpc: z
      .object({
        SecurityGroupIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
              }),
          )
          .exactOptional(),
        SubnetIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
      })
      .exactOptional(),
  }),
  response: CreateInputResponseSchema,
})

export const getProdInputSecurityGroupsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListInputSecurityGroupsResponseSchema,
})

export const postProdInputSecurityGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Placeholder documentation for Tags' })
      .exactOptional(),
    whitelistRules: z
      .array(InputWhitelistRuleCidrSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })
      .exactOptional(),
  }),
  response: CreateInputSecurityGroupResponseSchema,
})

export const getProdMultiplexesHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMultiplexesResponseSchema,
})

export const postProdMultiplexesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    availabilityZones: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' }),
    multiplexSettings: z
      .object({
        MaximumVideoBufferDelayMilliseconds: z
          .intersection(
            IntegerMin800Max3000Schema,
            z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
          )
          .exactOptional(),
        TransportStreamBitrate: z
          .intersection(
            IntegerMin1000000Max100000000Schema,
            z.any().meta({ description: 'Transport stream bit rate.' }),
          )
          .exactOptional(),
        TransportStreamId: z
          .intersection(
            IntegerMin0Max65535Schema,
            z.any().meta({ description: 'Transport stream ID.' }),
          )
          .exactOptional(),
        TransportStreamReservedBitrate: z
          .intersection(
            IntegerMin0Max100000000Schema,
            z.any().meta({ description: 'Transport stream reserved bit rate.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains configuration for a Multiplex event' }),
    name: z.string().meta({ description: 'Placeholder documentation for __string' }),
    requestId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Placeholder documentation for Tags' })
      .exactOptional(),
  }),
  response: CreateMultiplexResponseSchema,
})

export const getProdMultiplexesMultiplexIdProgramsHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMultiplexProgramsResponseSchema,
})

export const postProdMultiplexesMultiplexIdProgramsHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    multiplexProgramSettings: z
      .object({
        PreferredChannelPipeline: z
          .intersection(
            PreferredChannelPipelineSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates which pipeline is preferred by the multiplex for program ingest.',
              }),
          )
          .exactOptional(),
        ProgramNumber: z
          .intersection(
            IntegerMin0Max65535Schema,
            z.any().meta({ description: 'Unique program number.' }),
          )
          .exactOptional(),
        ServiceDescriptor: z
          .intersection(
            MultiplexProgramServiceDescriptorSchema,
            z
              .any()
              .meta({
                description:
                  'Transport stream service descriptor configuration for the Multiplex program.',
              }),
          )
          .exactOptional(),
        VideoSettings: z
          .intersection(
            MultiplexVideoSettingsSchema,
            z.any().meta({ description: 'Program video settings configuration.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Multiplex Program settings configuration.' }),
    programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
    requestId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  response: CreateMultiplexProgramResponseSchema,
})

export const postProdInputsInputIdPartnersHandler = defineHandler({
  param: z.object({
    inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    requestId: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Placeholder documentation for Tags' })
      .exactOptional(),
  }),
  response: CreatePartnerInputResponseSchema,
})

export const getProdTagsResourceArnHandler = defineHandler({
  param: z.object({
    'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postProdTagsResourceArnHandler = defineHandler({
  param: z.object({
    'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Placeholder documentation for Tags' })
      .exactOptional(),
  }),
})

export const getProdChannelsChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeChannelResponseSchema,
})

export const putProdChannelsChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    cdiInputSpecification: z
      .object({
        Resolution: z
          .intersection(
            CdiInputResolutionSchema,
            z.any().meta({ description: 'Maximum CDI input resolution' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Placeholder documentation for CdiInputSpecification' })
      .exactOptional(),
    destinations: z
      .array(OutputDestinationSchema)
      .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
      .exactOptional(),
    encoderSettings: z
      .object({
        AudioDescriptions: z.intersection(ListOfAudioDescriptionSchema, z.any()).exactOptional(),
        AvailBlanking: z
          .intersection(
            AvailBlankingSchema,
            z.any().meta({ description: 'Settings for ad avail blanking.' }),
          )
          .exactOptional(),
        AvailConfiguration: z
          .intersection(
            AvailConfigurationSchema,
            z
              .any()
              .meta({ description: 'Event-wide configuration settings for ad avail insertion.' }),
          )
          .exactOptional(),
        BlackoutSlate: z
          .intersection(
            BlackoutSlateSchema,
            z.any().meta({ description: 'Settings for blackout slate.' }),
          )
          .exactOptional(),
        CaptionDescriptions: z
          .intersection(
            ListOfCaptionDescriptionSchema,
            z.any().meta({ description: 'Settings for caption decriptions' }),
          )
          .exactOptional(),
        FeatureActivations: z
          .intersection(
            FeatureActivationsSchema,
            z.any().meta({ description: 'Feature Activations' }),
          )
          .exactOptional(),
        GlobalConfiguration: z
          .intersection(
            GlobalConfigurationSchema,
            z
              .any()
              .meta({ description: 'Configuration settings that apply to the event as a whole.' }),
          )
          .exactOptional(),
        MotionGraphicsConfiguration: z
          .intersection(
            MotionGraphicsConfigurationSchema,
            z.any().meta({ description: 'Settings for motion graphics.' }),
          )
          .exactOptional(),
        NielsenConfiguration: z
          .intersection(
            NielsenConfigurationSchema,
            z.any().meta({ description: 'Nielsen configuration settings.' }),
          )
          .exactOptional(),
        OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()).exactOptional(),
        TimecodeConfig: z
          .intersection(
            TimecodeConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Contains settings used to acquire and adjust timecode information from inputs.',
              }),
          )
          .exactOptional(),
        VideoDescriptions: z.intersection(ListOfVideoDescriptionSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'Encoder Settings' })
      .exactOptional(),
    inputAttachments: z
      .array(InputAttachmentSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })
      .exactOptional(),
    inputSpecification: z
      .object({
        Codec: z
          .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
          .exactOptional(),
        MaximumBitrate: z
          .intersection(
            InputMaximumBitrateSchema,
            z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
          )
          .exactOptional(),
        Resolution: z
          .intersection(
            InputResolutionSchema,
            z.any().meta({ description: 'Input resolution, categorized coarsely' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Placeholder documentation for InputSpecification' })
      .exactOptional(),
    logLevel: z
      .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
      .meta({ description: 'The log level the user wants for their channel.' })
      .exactOptional(),
    maintenance: z
      .object({
        MaintenanceDay: z
          .intersection(
            MaintenanceDaySchema,
            z
              .any()
              .meta({
                description:
                  'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
              }),
          )
          .exactOptional(),
        MaintenanceScheduledDate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
              }),
          )
          .exactOptional(),
        MaintenanceStartTime: z
          .intersection(
            StringPattern010920300Schema,
            z
              .any()
              .meta({
                description:
                  'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Placeholder documentation for MaintenanceUpdateSettings' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    roleArn: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
  }),
  response: UpdateChannelResponseSchema,
})

export const deleteProdChannelsChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteChannelResponseSchema,
})

export const getProdInputsInputIdHandler = defineHandler({
  param: z.object({
    inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeInputResponseSchema,
})

export const putProdInputsInputIdHandler = defineHandler({
  param: z.object({
    inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    destinations: z
      .array(InputDestinationRequestSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })
      .exactOptional(),
    inputDevices: z
      .array(InputDeviceRequestSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputDeviceRequest' })
      .exactOptional(),
    inputSecurityGroups: z
      .array(StringSchema)
      .meta({ description: 'Placeholder documentation for __listOf__string' })
      .exactOptional(),
    mediaConnectFlows: z
      .array(MediaConnectFlowRequestSchema)
      .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    roleArn: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    sources: z
      .array(InputSourceRequestSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })
      .exactOptional(),
  }),
  response: UpdateInputResponseSchema,
})

export const deleteProdInputsInputIdHandler = defineHandler({
  param: z.object({
    inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteInputResponseSchema,
})

export const getProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: z.object({
    inputSecurityGroupId: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeInputSecurityGroupResponseSchema,
})

export const putProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: z.object({
    inputSecurityGroupId: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Placeholder documentation for Tags' })
      .exactOptional(),
    whitelistRules: z
      .array(InputWhitelistRuleCidrSchema)
      .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })
      .exactOptional(),
  }),
  response: UpdateInputSecurityGroupResponseSchema,
})

export const deleteProdInputSecurityGroupsInputSecurityGroupIdHandler = defineHandler({
  param: z.object({
    inputSecurityGroupId: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteInputSecurityGroupResponseSchema,
})

export const getProdMultiplexesMultiplexIdHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeMultiplexResponseSchema,
})

export const putProdMultiplexesMultiplexIdHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    multiplexSettings: z
      .object({
        MaximumVideoBufferDelayMilliseconds: z
          .intersection(
            IntegerMin800Max3000Schema,
            z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
          )
          .exactOptional(),
        TransportStreamBitrate: z
          .intersection(
            IntegerMin1000000Max100000000Schema,
            z.any().meta({ description: 'Transport stream bit rate.' }),
          )
          .exactOptional(),
        TransportStreamId: z
          .intersection(
            IntegerMin0Max65535Schema,
            z.any().meta({ description: 'Transport stream ID.' }),
          )
          .exactOptional(),
        TransportStreamReservedBitrate: z
          .intersection(
            IntegerMin0Max100000000Schema,
            z.any().meta({ description: 'Transport stream reserved bit rate.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains configuration for a Multiplex event' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
  }),
  response: UpdateMultiplexResponseSchema,
})

export const deleteProdMultiplexesMultiplexIdHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteMultiplexResponseSchema,
})

export const getProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeMultiplexProgramResponseSchema,
})

export const putProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    multiplexProgramSettings: z
      .object({
        PreferredChannelPipeline: z
          .intersection(
            PreferredChannelPipelineSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates which pipeline is preferred by the multiplex for program ingest.',
              }),
          )
          .exactOptional(),
        ProgramNumber: z
          .intersection(
            IntegerMin0Max65535Schema,
            z.any().meta({ description: 'Unique program number.' }),
          )
          .exactOptional(),
        ServiceDescriptor: z
          .intersection(
            MultiplexProgramServiceDescriptorSchema,
            z
              .any()
              .meta({
                description:
                  'Transport stream service descriptor configuration for the Multiplex program.',
              }),
          )
          .exactOptional(),
        VideoSettings: z
          .intersection(
            MultiplexVideoSettingsSchema,
            z.any().meta({ description: 'Program video settings configuration.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Multiplex Program settings configuration.' })
      .exactOptional(),
  }),
  response: UpdateMultiplexProgramResponseSchema,
})

export const deleteProdMultiplexesMultiplexIdProgramsProgramNameHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteMultiplexProgramResponseSchema,
})

export const getProdReservationsReservationIdHandler = defineHandler({
  param: z.object({
    reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeReservationResponseSchema,
})

export const putProdReservationsReservationIdHandler = defineHandler({
  param: z.object({
    reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    renewalSettings: z
      .object({
        AutomaticRenewal: z
          .intersection(
            ReservationAutomaticRenewalSchema,
            z.any().meta({ description: 'Automatic renewal status for the reservation' }),
          )
          .exactOptional(),
        RenewalCount: z
          .intersection(
            IntegerMin1Schema,
            z.any().meta({ description: 'Count for the reservation renewal' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The Renewal settings for Reservations' })
      .exactOptional(),
  }),
  response: UpdateReservationResponseSchema,
})

export const deleteProdReservationsReservationIdHandler = defineHandler({
  param: z.object({
    reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteReservationResponseSchema,
})

export const deleteProdTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  query: z.object({
    tagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .meta({ description: 'Placeholder documentation for __listOf__string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getProdInputDevicesInputDeviceIdHandler = defineHandler({
  param: z.object({
    inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeInputDeviceResponseSchema,
})

export const putProdInputDevicesInputDeviceIdHandler = defineHandler({
  param: z.object({
    inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    hdDeviceSettings: z
      .object({
        ConfiguredInput: z
          .intersection(
            InputDeviceConfiguredInputSchema,
            z
              .any()
              .meta({
                description:
                  "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
              }),
          )
          .exactOptional(),
        MaxBitrate: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
              }),
          )
          .exactOptional(),
        LatencyMs: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description: "The Link device's buffer size (latency) in milliseconds (ms).",
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configurable settings for the input device.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    uhdDeviceSettings: z
      .object({
        ConfiguredInput: z
          .intersection(
            InputDeviceConfiguredInputSchema,
            z
              .any()
              .meta({
                description:
                  "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
              }),
          )
          .exactOptional(),
        MaxBitrate: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
              }),
          )
          .exactOptional(),
        LatencyMs: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description: "The Link device's buffer size (latency) in milliseconds (ms).",
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configurable settings for the input device.' })
      .exactOptional(),
  }),
  response: UpdateInputDeviceResponseSchema,
})

export const getProdInputDevicesInputDeviceIdThumbnailDataAcceptHandler = defineHandler({
  param: z.object({
    inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    accept: z
      .literal('image/jpeg')
      .meta({
        description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
      }),
  }),
  response: DescribeInputDeviceThumbnailResponseSchema,
})

export const getProdOfferingsOfferingIdHandler = defineHandler({
  param: z.object({
    offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeOfferingResponseSchema,
})

export const getProdInputDeviceTransfersTransferTypeHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    transferType: z.string().meta({ description: 'Placeholder documentation for __string' }),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListInputDeviceTransfersResponseSchema,
})

export const getProdInputDevicesHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListInputDevicesResponseSchema,
})

export const getProdOfferingsHandler = defineHandler({
  query: z.object({
    channelClass: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    channelConfiguration: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    codec: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    maximumBitrate: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    maximumFramerate: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    resolution: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    specialFeature: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    videoQuality: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListOfferingsResponseSchema,
})

export const getProdReservationsHandler = defineHandler({
  query: z.object({
    channelClass: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    codec: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Placeholder documentation for MaxResults' })
      .exactOptional(),
    maximumBitrate: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    maximumFramerate: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    resolution: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    specialFeature: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    videoQuality: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListReservationsResponseSchema,
})

export const postProdOfferingsOfferingIdPurchaseHandler = defineHandler({
  param: z.object({
    offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    count: z.int().min(1).meta({ description: 'Placeholder documentation for __integerMin1' }),
    name: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    renewalSettings: z
      .object({
        AutomaticRenewal: z
          .intersection(
            ReservationAutomaticRenewalSchema,
            z.any().meta({ description: 'Automatic renewal status for the reservation' }),
          )
          .exactOptional(),
        RenewalCount: z
          .intersection(
            IntegerMin1Schema,
            z.any().meta({ description: 'Count for the reservation renewal' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The Renewal settings for Reservations' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    start: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Placeholder documentation for Tags' })
      .exactOptional(),
  }),
  response: PurchaseOfferingResponseSchema,
})

export const postProdInputDevicesInputDeviceIdRebootHandler = defineHandler({
  param: z.object({
    inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    force: z
      .enum(['NO', 'YES'])
      .meta({ description: 'Whether or not to force reboot the input device.' })
      .exactOptional(),
  }),
  response: RebootInputDeviceResponseSchema,
})

export const postProdInputDevicesInputDeviceIdRejectHandler = defineHandler({
  param: z.object({
    inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RejectInputDeviceTransferResponseSchema,
})

export const postProdChannelsChannelIdStartHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StartChannelResponseSchema,
})

export const postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowHandler =
  defineHandler({
    param: z.object({
      inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: StartInputDeviceMaintenanceWindowResponseSchema,
  })

export const postProdMultiplexesMultiplexIdStartHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StartMultiplexResponseSchema,
})

export const postProdChannelsChannelIdStopHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StopChannelResponseSchema,
})

export const postProdMultiplexesMultiplexIdStopHandler = defineHandler({
  param: z.object({
    multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StopMultiplexResponseSchema,
})

export const postProdInputDevicesInputDeviceIdTransferHandler = defineHandler({
  param: z.object({
    inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    targetCustomerId: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    targetRegion: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
    transferMessage: z
      .string()
      .meta({ description: 'Placeholder documentation for __string' })
      .exactOptional(),
  }),
  response: TransferInputDeviceResponseSchema,
})

export const putProdChannelsChannelIdChannelClassHandler = defineHandler({
  param: z.object({
    channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    channelClass: z
      .enum(['STANDARD', 'SINGLE_PIPELINE'])
      .meta({
        description:
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
      }),
    destinations: z
      .array(OutputDestinationSchema)
      .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
      .exactOptional(),
  }),
  response: UpdateChannelClassResponseSchema,
})
