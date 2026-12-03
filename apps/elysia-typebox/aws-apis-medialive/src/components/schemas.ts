import { t } from 'elysia'

export const AcceptInputDeviceTransferResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for AcceptInputDeviceTransferResponse' },
)

export const BadRequestExceptionSchema = t.Unknown()

export const UnprocessableEntityExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const BadGatewayExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const GatewayTimeoutExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const StringSchema = t.String({ description: 'Placeholder documentation for __string' })

export const BatchFailedResultModelSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details from a failed operation' },
)

export const ListOfBatchFailedResultModelSchema = t.Array(BatchFailedResultModelSchema, {
  description: 'Placeholder documentation for __listOfBatchFailedResultModel',
})

export const BatchSuccessfulResultModelSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details from a successful operation' },
)

export const ListOfBatchSuccessfulResultModelSchema = t.Array(BatchSuccessfulResultModelSchema, {
  description: 'Placeholder documentation for __listOfBatchSuccessfulResultModel',
})

export const BatchDeleteResponseSchema = t.Object(
  {
    Failed: t.Optional(t.Intersect([ListOfBatchFailedResultModelSchema, t.Unknown()])),
    Successful: t.Optional(t.Intersect([ListOfBatchSuccessfulResultModelSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for BatchDeleteResponse' },
)

export const BatchStartResponseSchema = t.Object(
  {
    Failed: t.Optional(t.Intersect([ListOfBatchFailedResultModelSchema, t.Unknown()])),
    Successful: t.Optional(t.Intersect([ListOfBatchSuccessfulResultModelSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for BatchStartResponse' },
)

export const BatchStopResponseSchema = t.Object(
  {
    Failed: t.Optional(t.Intersect([ListOfBatchFailedResultModelSchema, t.Unknown()])),
    Successful: t.Optional(t.Intersect([ListOfBatchSuccessfulResultModelSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for BatchStopResponse' },
)

export const HlsId3SegmentTaggingScheduleActionSettingsSchema = t.Object(
  {
    Tag: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id3: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Settings for the action to insert a user-defined ID3 tag in each HLS segment' },
)

export const HlsTimedMetadataScheduleActionSettingsSchema = t.Object(
  { Id3: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Settings for the action to emit HLS metadata' },
)

export const InputTimecodeSourceSchema = t.UnionEnum(['ZEROBASED', 'EMBEDDED'], {
  description: 'Documentation update needed',
  default: undefined,
})

export const StartTimecodeSchema = t.Object(
  { Timecode: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Settings to identify the start of the clip.' },
)

export const LastFrameClippingBehaviorSchema = t.UnionEnum(
  ['EXCLUDE_LAST_FRAME', 'INCLUDE_LAST_FRAME'],
  {
    description:
      'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
    default: undefined,
  },
)

export const StopTimecodeSchema = t.Object(
  {
    LastFrameClippingBehavior: t.Optional(
      t.Intersect([LastFrameClippingBehaviorSchema, t.Unknown()]),
    ),
    Timecode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Settings to identify the end of the clip.' },
)

export const InputClippingSettingsSchema = t.Object(
  {
    InputTimecodeSource: t.Intersect([InputTimecodeSourceSchema, t.Unknown()]),
    StartTimecode: t.Optional(t.Intersect([StartTimecodeSchema, t.Unknown()])),
    StopTimecode: t.Optional(t.Intersect([StopTimecodeSchema, t.Unknown()])),
  },
  {
    description:
      'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
  },
)

export const ListOfStringSchema = t.Array(StringSchema, {
  description: 'Placeholder documentation for __listOf__string',
})

export const InputPrepareScheduleActionSettingsSchema = t.Object(
  {
    InputAttachmentNameReference: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputClippingSettings: t.Optional(t.Intersect([InputClippingSettingsSchema, t.Unknown()])),
    UrlPath: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: 'Action to prepare an input for a future immediate input switch.' },
)

export const InputSwitchScheduleActionSettingsSchema = t.Object(
  {
    InputAttachmentNameReference: t.Intersect([StringSchema, t.Unknown()]),
    InputClippingSettings: t.Optional(t.Intersect([InputClippingSettingsSchema, t.Unknown()])),
    UrlPath: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Settings for the "switch input" action: to switch from ingesting one input to ingesting another input.',
  },
)

export const LongMin0Max86400000Schema = t.Integer({
  minimum: 0,
  maximum: 86400000,
  description: 'Placeholder documentation for __longMin0Max86400000',
})

export const MotionGraphicsActivateScheduleActionSettingsSchema = t.Object(
  {
    Duration: t.Optional(t.Intersect([LongMin0Max86400000Schema, t.Unknown()])),
    PasswordParam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Settings to specify the rendering of motion graphics into the video stream.' },
)

export const MotionGraphicsDeactivateScheduleActionSettingsSchema = t.Object(
  {},
  {
    description:
      'Settings to specify the ending of rendering motion graphics into the video stream.',
  },
)

export const PipelineIdSchema = t.UnionEnum(['PIPELINE_0', 'PIPELINE_1'], {
  description: 'Pipeline ID',
  default: undefined,
})

export const PipelinePauseStateSettingsSchema = t.Object(
  { PipelineId: t.Intersect([PipelineIdSchema, t.Unknown()]) },
  { description: 'Settings for pausing a pipeline.' },
)

export const ListOfPipelinePauseStateSettingsSchema = t.Array(PipelinePauseStateSettingsSchema, {
  description: 'Placeholder documentation for __listOfPipelinePauseStateSettings',
})

export const PauseStateScheduleActionSettingsSchema = t.Object(
  { Pipelines: t.Optional(t.Intersect([ListOfPipelinePauseStateSettingsSchema, t.Unknown()])) },
  { description: 'Settings for the action to set pause state of a channel.' },
)

export const Scte35InputModeSchema = t.UnionEnum(['FIXED', 'FOLLOW_ACTIVE'], {
  description: 'Whether the SCTE-35 input should be the active input or a fixed input.',
  default: undefined,
})

export const Scte35InputScheduleActionSettingsSchema = t.Object(
  {
    InputAttachmentNameReference: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Mode: t.Intersect([Scte35InputModeSchema, t.Unknown()]),
  },
  { description: 'Scte35Input Schedule Action Settings' },
)

export const LongMin0Max4294967295Schema = t.Integer({
  minimum: 0,
  maximum: 4294967295,
  description: 'Placeholder documentation for __longMin0Max4294967295',
})

export const Scte35ReturnToNetworkScheduleActionSettingsSchema = t.Object(
  { SpliceEventId: t.Intersect([LongMin0Max4294967295Schema, t.Unknown()]) },
  { description: 'Settings for a SCTE-35 return_to_network message.' },
)

export const LongMin0Max8589934591Schema = t.Integer({
  minimum: 0,
  maximum: 8589934591,
  description: 'Placeholder documentation for __longMin0Max8589934591',
})

export const Scte35SpliceInsertScheduleActionSettingsSchema = t.Object(
  {
    Duration: t.Optional(t.Intersect([LongMin0Max8589934591Schema, t.Unknown()])),
    SpliceEventId: t.Intersect([LongMin0Max4294967295Schema, t.Unknown()]),
  },
  { description: 'Settings for a SCTE-35 splice_insert message.' },
)

export const Scte35ArchiveAllowedFlagSchema = t.UnionEnum(
  ['ARCHIVE_NOT_ALLOWED', 'ARCHIVE_ALLOWED'],
  {
    description:
      'Corresponds to the archive_allowed parameter. A value of ARCHIVE_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
    default: undefined,
  },
)

export const Scte35DeviceRestrictionsSchema = t.UnionEnum(
  ['NONE', 'RESTRICT_GROUP0', 'RESTRICT_GROUP1', 'RESTRICT_GROUP2'],
  {
    description:
      'Corresponds to the device_restrictions parameter in a segmentation_descriptor. If you include one of the "restriction" flags then you must include all four of them.',
    default: undefined,
  },
)

export const Scte35NoRegionalBlackoutFlagSchema = t.UnionEnum(
  ['REGIONAL_BLACKOUT', 'NO_REGIONAL_BLACKOUT'],
  {
    description:
      'Corresponds to the no_regional_blackout_flag parameter. A value of REGIONAL_BLACKOUT corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
    default: undefined,
  },
)

export const Scte35WebDeliveryAllowedFlagSchema = t.UnionEnum(
  ['WEB_DELIVERY_NOT_ALLOWED', 'WEB_DELIVERY_ALLOWED'],
  {
    description:
      'Corresponds to the web_delivery_allowed_flag parameter. A value of WEB_DELIVERY_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
    default: undefined,
  },
)

export const Scte35DeliveryRestrictionsSchema = t.Object(
  {
    ArchiveAllowedFlag: t.Intersect([Scte35ArchiveAllowedFlagSchema, t.Unknown()]),
    DeviceRestrictions: t.Intersect([Scte35DeviceRestrictionsSchema, t.Unknown()]),
    NoRegionalBlackoutFlag: t.Intersect([Scte35NoRegionalBlackoutFlagSchema, t.Unknown()]),
    WebDeliveryAllowedFlag: t.Intersect([Scte35WebDeliveryAllowedFlagSchema, t.Unknown()]),
  },
  {
    description:
      'Corresponds to SCTE-35 delivery_not_restricted_flag parameter. To declare delivery restrictions, include this element and its four "restriction" flags. To declare that there are no restrictions, omit this element.',
  },
)

export const IntegerMin0Max255Schema = t.Integer({
  minimum: 0,
  maximum: 255,
  description: 'Placeholder documentation for __integerMin0Max255',
})

export const Scte35SegmentationCancelIndicatorSchema = t.UnionEnum(
  ['SEGMENTATION_EVENT_NOT_CANCELED', 'SEGMENTATION_EVENT_CANCELED'],
  {
    description:
      'Corresponds to SCTE-35 segmentation_event_cancel_indicator. SEGMENTATION_EVENT_NOT_CANCELED corresponds to 0 in the SCTE-35 specification and indicates that this is an insertion request. SEGMENTATION_EVENT_CANCELED corresponds to 1 in the SCTE-35 specification and indicates that this is a cancelation request, in which case complete this field and the existing event ID to cancel.',
    default: undefined,
  },
)

export const LongMin0Max1099511627775Schema = t.Integer({
  minimum: 0,
  maximum: 1099511627775,
  description: 'Placeholder documentation for __longMin0Max1099511627775',
})

export const Scte35SegmentationDescriptorSchema = t.Object(
  {
    DeliveryRestrictions: t.Optional(t.Intersect([Scte35DeliveryRestrictionsSchema, t.Unknown()])),
    SegmentNum: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    SegmentationCancelIndicator: t.Intersect([
      Scte35SegmentationCancelIndicatorSchema,
      t.Unknown(),
    ]),
    SegmentationDuration: t.Optional(t.Intersect([LongMin0Max1099511627775Schema, t.Unknown()])),
    SegmentationEventId: t.Intersect([LongMin0Max4294967295Schema, t.Unknown()]),
    SegmentationTypeId: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    SegmentationUpid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentationUpidType: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    SegmentsExpected: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    SubSegmentNum: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    SubSegmentsExpected: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
  },
  { description: 'Corresponds to SCTE-35 segmentation_descriptor.' },
)

export const Scte35DescriptorSettingsSchema = t.Object(
  {
    SegmentationDescriptorScte35DescriptorSettings: t.Intersect([
      Scte35SegmentationDescriptorSchema,
      t.Unknown(),
    ]),
  },
  { description: 'SCTE-35 Descriptor settings.' },
)

export const Scte35DescriptorSchema = t.Object(
  { Scte35DescriptorSettings: t.Intersect([Scte35DescriptorSettingsSchema, t.Unknown()]) },
  { description: 'Holds one set of SCTE-35 Descriptor Settings.' },
)

export const ListOfScte35DescriptorSchema = t.Array(Scte35DescriptorSchema, {
  description: 'Placeholder documentation for __listOfScte35Descriptor',
})

export const Scte35TimeSignalScheduleActionSettingsSchema = t.Object(
  { Scte35Descriptors: t.Intersect([ListOfScte35DescriptorSchema, t.Unknown()]) },
  { description: 'Settings for a SCTE-35 time_signal.' },
)

export const IntegerMin0Schema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Placeholder documentation for __integerMin0',
})

export const IntegerMin1Schema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  description: 'Placeholder documentation for __integerMin1',
})

export const StringMax2048Schema = t.String({
  maxLength: 2048,
  description: 'Placeholder documentation for __stringMax2048',
})

export const InputLocationSchema = t.Object(
  {
    PasswordParam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Uri: t.Intersect([StringMax2048Schema, t.Unknown()]),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Input Location' },
)

export const IntegerMin0Max7Schema = t.Integer({
  minimum: 0,
  maximum: 7,
  description: 'Placeholder documentation for __integerMin0Max7',
})

export const IntegerMin0Max100Schema = t.Integer({
  minimum: 0,
  maximum: 100,
  description: 'Placeholder documentation for __integerMin0Max100',
})

export const StaticImageActivateScheduleActionSettingsSchema = t.Object(
  {
    Duration: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    FadeIn: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    FadeOut: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    Height: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    Image: t.Intersect([InputLocationSchema, t.Unknown()]),
    ImageX: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    ImageY: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    Layer: t.Optional(t.Intersect([IntegerMin0Max7Schema, t.Unknown()])),
    Opacity: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
  },
  { description: 'Settings for the action to activate a static image.' },
)

export const StaticImageDeactivateScheduleActionSettingsSchema = t.Object(
  {
    FadeOut: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    Layer: t.Optional(t.Intersect([IntegerMin0Max7Schema, t.Unknown()])),
  },
  { description: 'Settings for the action to deactivate the image in a specific layer.' },
)

export const ScheduleActionSettingsSchema = t.Object(
  {
    HlsId3SegmentTaggingSettings: t.Optional(
      t.Intersect([HlsId3SegmentTaggingScheduleActionSettingsSchema, t.Unknown()]),
    ),
    HlsTimedMetadataSettings: t.Optional(
      t.Intersect([HlsTimedMetadataScheduleActionSettingsSchema, t.Unknown()]),
    ),
    InputPrepareSettings: t.Optional(
      t.Intersect([InputPrepareScheduleActionSettingsSchema, t.Unknown()]),
    ),
    InputSwitchSettings: t.Optional(
      t.Intersect([InputSwitchScheduleActionSettingsSchema, t.Unknown()]),
    ),
    MotionGraphicsImageActivateSettings: t.Optional(
      t.Intersect([MotionGraphicsActivateScheduleActionSettingsSchema, t.Unknown()]),
    ),
    MotionGraphicsImageDeactivateSettings: t.Optional(
      t.Intersect([MotionGraphicsDeactivateScheduleActionSettingsSchema, t.Unknown()]),
    ),
    PauseStateSettings: t.Optional(
      t.Intersect([PauseStateScheduleActionSettingsSchema, t.Unknown()]),
    ),
    Scte35InputSettings: t.Optional(
      t.Intersect([Scte35InputScheduleActionSettingsSchema, t.Unknown()]),
    ),
    Scte35ReturnToNetworkSettings: t.Optional(
      t.Intersect([Scte35ReturnToNetworkScheduleActionSettingsSchema, t.Unknown()]),
    ),
    Scte35SpliceInsertSettings: t.Optional(
      t.Intersect([Scte35SpliceInsertScheduleActionSettingsSchema, t.Unknown()]),
    ),
    Scte35TimeSignalSettings: t.Optional(
      t.Intersect([Scte35TimeSignalScheduleActionSettingsSchema, t.Unknown()]),
    ),
    StaticImageActivateSettings: t.Optional(
      t.Intersect([StaticImageActivateScheduleActionSettingsSchema, t.Unknown()]),
    ),
    StaticImageDeactivateSettings: t.Optional(
      t.Intersect([StaticImageDeactivateScheduleActionSettingsSchema, t.Unknown()]),
    ),
  },
  { description: 'Holds the settings for a single schedule action.' },
)

export const FixedModeScheduleActionStartSettingsSchema = t.Object(
  { Time: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Start time for the action.' },
)

export const FollowPointSchema = t.UnionEnum(['END', 'START'], {
  description: 'Follow reference point.',
  default: undefined,
})

export const FollowModeScheduleActionStartSettingsSchema = t.Object(
  {
    FollowPoint: t.Intersect([FollowPointSchema, t.Unknown()]),
    ReferenceActionName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Settings to specify if an action follows another.' },
)

export const ImmediateModeScheduleActionStartSettingsSchema = t.Object(
  {},
  { description: 'Settings to configure an action so that it occurs as soon as possible.' },
)

export const ScheduleActionStartSettingsSchema = t.Object(
  {
    FixedModeScheduleActionStartSettings: t.Optional(
      t.Intersect([FixedModeScheduleActionStartSettingsSchema, t.Unknown()]),
    ),
    FollowModeScheduleActionStartSettings: t.Optional(
      t.Intersect([FollowModeScheduleActionStartSettingsSchema, t.Unknown()]),
    ),
    ImmediateModeScheduleActionStartSettings: t.Optional(
      t.Intersect([ImmediateModeScheduleActionStartSettingsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Settings to specify when an action should occur. Only one of the options must be selected.',
  },
)

export const ScheduleActionSchema = t.Object(
  {
    ActionName: t.Intersect([StringSchema, t.Unknown()]),
    ScheduleActionSettings: t.Intersect([ScheduleActionSettingsSchema, t.Unknown()]),
    ScheduleActionStartSettings: t.Intersect([ScheduleActionStartSettingsSchema, t.Unknown()]),
  },
  { description: 'Contains information on a single schedule action.' },
)

export const ListOfScheduleActionSchema = t.Array(ScheduleActionSchema, {
  description: 'Placeholder documentation for __listOfScheduleAction',
})

export const BatchScheduleActionCreateResultSchema = t.Object(
  { ScheduleActions: t.Intersect([ListOfScheduleActionSchema, t.Unknown()]) },
  { description: 'List of actions that have been created in the schedule.' },
)

export const BatchScheduleActionDeleteResultSchema = t.Object(
  { ScheduleActions: t.Intersect([ListOfScheduleActionSchema, t.Unknown()]) },
  { description: 'List of actions that have been deleted from the schedule.' },
)

export const BatchUpdateScheduleResponseSchema = t.Object(
  {
    Creates: t.Optional(t.Intersect([BatchScheduleActionCreateResultSchema, t.Unknown()])),
    Deletes: t.Optional(t.Intersect([BatchScheduleActionDeleteResultSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for BatchUpdateScheduleResponse' },
)

export const CancelInputDeviceTransferResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for CancelInputDeviceTransferResponse' },
)

export const ClaimDeviceResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for ClaimDeviceResponse' },
)

export const CdiInputResolutionSchema = t.UnionEnum(['SD', 'HD', 'FHD', 'UHD'], {
  description:
    'Maximum CDI input resolution; SD is 480i and 576i up to 30 frames-per-second (fps), HD is 720p up to 60 fps / 1080i up to 30 fps, FHD is 1080p up to 60 fps, UHD is 2160p up to 60 fps\n',
  default: undefined,
})

export const CdiInputSpecificationSchema = t.Object(
  { Resolution: t.Optional(t.Intersect([CdiInputResolutionSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for CdiInputSpecification' },
)

export const ChannelClassSchema = t.UnionEnum(['STANDARD', 'SINGLE_PIPELINE'], {
  description:
    'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
  default: undefined,
})

export const StringMin1Schema = t.String({
  minLength: 1,
  description: 'Placeholder documentation for __stringMin1',
})

export const MediaPackageOutputDestinationSettingsSchema = t.Object(
  { ChannelId: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])) },
  { description: 'MediaPackage Output Destination Settings' },
)

export const ListOfMediaPackageOutputDestinationSettingsSchema = t.Array(
  MediaPackageOutputDestinationSettingsSchema,
  { description: 'Placeholder documentation for __listOfMediaPackageOutputDestinationSettings' },
)

export const MultiplexProgramChannelDestinationSettingsSchema = t.Object(
  {
    MultiplexId: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
    ProgramName: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
  },
  {
    description:
      'Multiplex Program Input Destination Settings for outputting a Channel to a Multiplex',
  },
)

export const OutputDestinationSettingsSchema = t.Object(
  {
    PasswordParam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for OutputDestinationSettings' },
)

export const ListOfOutputDestinationSettingsSchema = t.Array(OutputDestinationSettingsSchema, {
  description: 'Placeholder documentation for __listOfOutputDestinationSettings',
})

export const OutputDestinationSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MediaPackageSettings: t.Optional(
      t.Intersect([ListOfMediaPackageOutputDestinationSettingsSchema, t.Unknown()]),
    ),
    MultiplexSettings: t.Optional(
      t.Intersect([MultiplexProgramChannelDestinationSettingsSchema, t.Unknown()]),
    ),
    Settings: t.Optional(t.Intersect([ListOfOutputDestinationSettingsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for OutputDestination' },
)

export const ListOfOutputDestinationSchema = t.Array(OutputDestinationSchema, {
  description: 'Placeholder documentation for __listOfOutputDestination',
})

export const ChannelEgressEndpointSchema = t.Object(
  { SourceIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for ChannelEgressEndpoint' },
)

export const ListOfChannelEgressEndpointSchema = t.Array(ChannelEgressEndpointSchema, {
  description: 'Placeholder documentation for __listOfChannelEgressEndpoint',
})

export const AudioNormalizationAlgorithmSchema = t.UnionEnum(['ITU_1770_1', 'ITU_1770_2'], {
  description: 'Audio Normalization Algorithm',
  default: undefined,
})

export const AudioNormalizationAlgorithmControlSchema = t.Literal('CORRECT_AUDIO', {
  description: 'Audio Normalization Algorithm Control',
})

export const DoubleMinNegative59Max0Schema = t.Number({
  format: 'double',
  description: 'Placeholder documentation for __doubleMinNegative59Max0',
})

export const AudioNormalizationSettingsSchema = t.Object(
  {
    Algorithm: t.Optional(t.Intersect([AudioNormalizationAlgorithmSchema, t.Unknown()])),
    AlgorithmControl: t.Optional(
      t.Intersect([AudioNormalizationAlgorithmControlSchema, t.Unknown()]),
    ),
    TargetLkfs: t.Optional(t.Intersect([DoubleMinNegative59Max0Schema, t.Unknown()])),
  },
  { description: 'Audio Normalization Settings' },
)

export const AudioTypeSchema = t.UnionEnum(
  ['CLEAN_EFFECTS', 'HEARING_IMPAIRED', 'UNDEFINED', 'VISUAL_IMPAIRED_COMMENTARY'],
  { description: 'Audio Type', default: undefined },
)

export const AudioDescriptionAudioTypeControlSchema = t.UnionEnum(
  ['FOLLOW_INPUT', 'USE_CONFIGURED'],
  { description: 'Audio Description Audio Type Control', default: undefined },
)

export const StringMin2Max2Schema = t.String({
  minLength: 2,
  maxLength: 2,
  description: 'Placeholder documentation for __stringMin2Max2',
})

export const NielsenWatermarksCbetStepasideSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Nielsen Watermarks Cbet Stepaside',
  default: undefined,
})

export const StringMin1Max7Schema = t.String({
  minLength: 1,
  maxLength: 7,
  description: 'Placeholder documentation for __stringMin1Max7',
})

export const NielsenCBETSchema = t.Object(
  {
    CbetCheckDigitString: t.Intersect([StringMin2Max2Schema, t.Unknown()]),
    CbetStepaside: t.Intersect([NielsenWatermarksCbetStepasideSchema, t.Unknown()]),
    Csid: t.Intersect([StringMin1Max7Schema, t.Unknown()]),
  },
  { description: 'Nielsen CBET' },
)

export const NielsenWatermarksDistributionTypesSchema = t.UnionEnum(
  ['FINAL_DISTRIBUTOR', 'PROGRAM_CONTENT'],
  { description: 'Nielsen Watermarks Distribution Types', default: undefined },
)

export const DoubleMin1Max65535Schema = t.Number({
  format: 'double',
  description: 'Placeholder documentation for __doubleMin1Max65535',
})

export const NielsenWatermarkTimezonesSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Nielsen Watermark Timezones', default: undefined },
)

export const NielsenNaesIiNwSchema = t.Object(
  {
    CheckDigitString: t.Intersect([StringMin2Max2Schema, t.Unknown()]),
    Sid: t.Intersect([DoubleMin1Max65535Schema, t.Unknown()]),
    Timezone: t.Optional(t.Intersect([NielsenWatermarkTimezonesSchema, t.Unknown()])),
  },
  { description: 'Nielsen Naes Ii Nw' },
)

export const NielsenWatermarksSettingsSchema = t.Object(
  {
    NielsenCbetSettings: t.Optional(t.Intersect([NielsenCBETSchema, t.Unknown()])),
    NielsenDistributionType: t.Optional(
      t.Intersect([NielsenWatermarksDistributionTypesSchema, t.Unknown()]),
    ),
    NielsenNaesIiNwSettings: t.Optional(t.Intersect([NielsenNaesIiNwSchema, t.Unknown()])),
  },
  { description: 'Nielsen Watermarks Settings' },
)

export const AudioWatermarkSettingsSchema = t.Object(
  {
    NielsenWatermarksSettings: t.Optional(
      t.Intersect([NielsenWatermarksSettingsSchema, t.Unknown()]),
    ),
  },
  { description: 'Audio Watermark Settings' },
)

export const DoubleSchema = t.Number({
  format: 'double',
  description: 'Placeholder documentation for __double',
})

export const AacCodingModeSchema = t.UnionEnum(
  ['AD_RECEIVER_MIX', 'CODING_MODE_1_0', 'CODING_MODE_1_1', 'CODING_MODE_2_0', 'CODING_MODE_5_1'],
  { description: 'Aac Coding Mode', default: undefined },
)

export const AacInputTypeSchema = t.UnionEnum(['BROADCASTER_MIXED_AD', 'NORMAL'], {
  description: 'Aac Input Type',
  default: undefined,
})

export const AacProfileSchema = t.UnionEnum(['HEV1', 'HEV2', 'LC'], {
  description: 'Aac Profile',
  default: undefined,
})

export const AacRateControlModeSchema = t.UnionEnum(['CBR', 'VBR'], {
  description: 'Aac Rate Control Mode',
  default: undefined,
})

export const AacRawFormatSchema = t.UnionEnum(['LATM_LOAS', 'NONE'], {
  description: 'Aac Raw Format',
  default: undefined,
})

export const AacSpecSchema = t.UnionEnum(['MPEG2', 'MPEG4'], {
  description: 'Aac Spec',
  default: undefined,
})

export const AacVbrQualitySchema = t.UnionEnum(['HIGH', 'LOW', 'MEDIUM_HIGH', 'MEDIUM_LOW'], {
  description: 'Aac Vbr Quality',
  default: undefined,
})

export const AacSettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([AacCodingModeSchema, t.Unknown()])),
    InputType: t.Optional(t.Intersect([AacInputTypeSchema, t.Unknown()])),
    Profile: t.Optional(t.Intersect([AacProfileSchema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([AacRateControlModeSchema, t.Unknown()])),
    RawFormat: t.Optional(t.Intersect([AacRawFormatSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Spec: t.Optional(t.Intersect([AacSpecSchema, t.Unknown()])),
    VbrQuality: t.Optional(t.Intersect([AacVbrQualitySchema, t.Unknown()])),
  },
  { description: 'Aac Settings' },
)

export const Ac3BitstreamModeSchema = t.UnionEnum(
  [
    'COMMENTARY',
    'COMPLETE_MAIN',
    'DIALOGUE',
    'EMERGENCY',
    'HEARING_IMPAIRED',
    'MUSIC_AND_EFFECTS',
    'VISUALLY_IMPAIRED',
    'VOICE_OVER',
  ],
  { description: 'Ac3 Bitstream Mode', default: undefined },
)

export const Ac3CodingModeSchema = t.UnionEnum(
  ['CODING_MODE_1_0', 'CODING_MODE_1_1', 'CODING_MODE_2_0', 'CODING_MODE_3_2_LFE'],
  { description: 'Ac3 Coding Mode', default: undefined },
)

export const IntegerMin1Max31Schema = t.Integer({
  minimum: 1,
  maximum: 31,
  description: 'Placeholder documentation for __integerMin1Max31',
})

export const Ac3DrcProfileSchema = t.UnionEnum(['FILM_STANDARD', 'NONE'], {
  description: 'Ac3 Drc Profile',
  default: undefined,
})

export const Ac3LfeFilterSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Ac3 Lfe Filter',
  default: undefined,
})

export const Ac3MetadataControlSchema = t.UnionEnum(['FOLLOW_INPUT', 'USE_CONFIGURED'], {
  description: 'Ac3 Metadata Control',
  default: undefined,
})

export const Ac3SettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    BitstreamMode: t.Optional(t.Intersect([Ac3BitstreamModeSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([Ac3CodingModeSchema, t.Unknown()])),
    Dialnorm: t.Optional(t.Intersect([IntegerMin1Max31Schema, t.Unknown()])),
    DrcProfile: t.Optional(t.Intersect([Ac3DrcProfileSchema, t.Unknown()])),
    LfeFilter: t.Optional(t.Intersect([Ac3LfeFilterSchema, t.Unknown()])),
    MetadataControl: t.Optional(t.Intersect([Ac3MetadataControlSchema, t.Unknown()])),
  },
  { description: 'Ac3 Settings' },
)

export const Eac3AtmosCodingModeSchema = t.UnionEnum(
  ['CODING_MODE_5_1_4', 'CODING_MODE_7_1_4', 'CODING_MODE_9_1_6'],
  { description: 'Eac3 Atmos Coding Mode', default: undefined },
)

export const Eac3AtmosDrcLineSchema = t.UnionEnum(
  ['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH'],
  { description: 'Eac3 Atmos Drc Line', default: undefined },
)

export const Eac3AtmosDrcRfSchema = t.UnionEnum(
  ['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH'],
  { description: 'Eac3 Atmos Drc Rf', default: undefined },
)

export const Eac3AtmosSettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([Eac3AtmosCodingModeSchema, t.Unknown()])),
    Dialnorm: t.Optional(t.Intersect([IntegerMin1Max31Schema, t.Unknown()])),
    DrcLine: t.Optional(t.Intersect([Eac3AtmosDrcLineSchema, t.Unknown()])),
    DrcRf: t.Optional(t.Intersect([Eac3AtmosDrcRfSchema, t.Unknown()])),
    HeightTrim: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    SurroundTrim: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Eac3 Atmos Settings' },
)

export const Eac3AttenuationControlSchema = t.UnionEnum(['ATTENUATE_3_DB', 'NONE'], {
  description: 'Eac3 Attenuation Control',
  default: undefined,
})

export const Eac3BitstreamModeSchema = t.UnionEnum(
  ['COMMENTARY', 'COMPLETE_MAIN', 'EMERGENCY', 'HEARING_IMPAIRED', 'VISUALLY_IMPAIRED'],
  { description: 'Eac3 Bitstream Mode', default: undefined },
)

export const Eac3CodingModeSchema = t.UnionEnum(
  ['CODING_MODE_1_0', 'CODING_MODE_2_0', 'CODING_MODE_3_2'],
  { description: 'Eac3 Coding Mode', default: undefined },
)

export const Eac3DcFilterSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Eac3 Dc Filter',
  default: undefined,
})

export const Eac3DrcLineSchema = t.UnionEnum(
  ['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH'],
  { description: 'Eac3 Drc Line', default: undefined },
)

export const Eac3DrcRfSchema = t.UnionEnum(
  ['FILM_LIGHT', 'FILM_STANDARD', 'MUSIC_LIGHT', 'MUSIC_STANDARD', 'NONE', 'SPEECH'],
  { description: 'Eac3 Drc Rf', default: undefined },
)

export const Eac3LfeControlSchema = t.UnionEnum(['LFE', 'NO_LFE'], {
  description: 'Eac3 Lfe Control',
  default: undefined,
})

export const Eac3LfeFilterSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Eac3 Lfe Filter',
  default: undefined,
})

export const Eac3MetadataControlSchema = t.UnionEnum(['FOLLOW_INPUT', 'USE_CONFIGURED'], {
  description: 'Eac3 Metadata Control',
  default: undefined,
})

export const Eac3PassthroughControlSchema = t.UnionEnum(['NO_PASSTHROUGH', 'WHEN_POSSIBLE'], {
  description: 'Eac3 Passthrough Control',
  default: undefined,
})

export const Eac3PhaseControlSchema = t.UnionEnum(['NO_SHIFT', 'SHIFT_90_DEGREES'], {
  description: 'Eac3 Phase Control',
  default: undefined,
})

export const Eac3StereoDownmixSchema = t.UnionEnum(['DPL2', 'LO_RO', 'LT_RT', 'NOT_INDICATED'], {
  description: 'Eac3 Stereo Downmix',
  default: undefined,
})

export const Eac3SurroundExModeSchema = t.UnionEnum(['DISABLED', 'ENABLED', 'NOT_INDICATED'], {
  description: 'Eac3 Surround Ex Mode',
  default: undefined,
})

export const Eac3SurroundModeSchema = t.UnionEnum(['DISABLED', 'ENABLED', 'NOT_INDICATED'], {
  description: 'Eac3 Surround Mode',
  default: undefined,
})

export const Eac3SettingsSchema = t.Object(
  {
    AttenuationControl: t.Optional(t.Intersect([Eac3AttenuationControlSchema, t.Unknown()])),
    Bitrate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    BitstreamMode: t.Optional(t.Intersect([Eac3BitstreamModeSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([Eac3CodingModeSchema, t.Unknown()])),
    DcFilter: t.Optional(t.Intersect([Eac3DcFilterSchema, t.Unknown()])),
    Dialnorm: t.Optional(t.Intersect([IntegerMin1Max31Schema, t.Unknown()])),
    DrcLine: t.Optional(t.Intersect([Eac3DrcLineSchema, t.Unknown()])),
    DrcRf: t.Optional(t.Intersect([Eac3DrcRfSchema, t.Unknown()])),
    LfeControl: t.Optional(t.Intersect([Eac3LfeControlSchema, t.Unknown()])),
    LfeFilter: t.Optional(t.Intersect([Eac3LfeFilterSchema, t.Unknown()])),
    LoRoCenterMixLevel: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    LoRoSurroundMixLevel: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    LtRtCenterMixLevel: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    LtRtSurroundMixLevel: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    MetadataControl: t.Optional(t.Intersect([Eac3MetadataControlSchema, t.Unknown()])),
    PassthroughControl: t.Optional(t.Intersect([Eac3PassthroughControlSchema, t.Unknown()])),
    PhaseControl: t.Optional(t.Intersect([Eac3PhaseControlSchema, t.Unknown()])),
    StereoDownmix: t.Optional(t.Intersect([Eac3StereoDownmixSchema, t.Unknown()])),
    SurroundExMode: t.Optional(t.Intersect([Eac3SurroundExModeSchema, t.Unknown()])),
    SurroundMode: t.Optional(t.Intersect([Eac3SurroundModeSchema, t.Unknown()])),
  },
  { description: 'Eac3 Settings' },
)

export const Mp2CodingModeSchema = t.UnionEnum(['CODING_MODE_1_0', 'CODING_MODE_2_0'], {
  description: 'Mp2 Coding Mode',
  default: undefined,
})

export const Mp2SettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([Mp2CodingModeSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Mp2 Settings' },
)

export const PassThroughSettingsSchema = t.Object({}, { description: 'Pass Through Settings' })

export const WavCodingModeSchema = t.UnionEnum(
  ['CODING_MODE_1_0', 'CODING_MODE_2_0', 'CODING_MODE_4_0', 'CODING_MODE_8_0'],
  { description: 'Wav Coding Mode', default: undefined },
)

export const WavSettingsSchema = t.Object(
  {
    BitDepth: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([WavCodingModeSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Wav Settings' },
)

export const AudioCodecSettingsSchema = t.Object(
  {
    AacSettings: t.Optional(t.Intersect([AacSettingsSchema, t.Unknown()])),
    Ac3Settings: t.Optional(t.Intersect([Ac3SettingsSchema, t.Unknown()])),
    Eac3AtmosSettings: t.Optional(t.Intersect([Eac3AtmosSettingsSchema, t.Unknown()])),
    Eac3Settings: t.Optional(t.Intersect([Eac3SettingsSchema, t.Unknown()])),
    Mp2Settings: t.Optional(t.Intersect([Mp2SettingsSchema, t.Unknown()])),
    PassThroughSettings: t.Optional(t.Intersect([PassThroughSettingsSchema, t.Unknown()])),
    WavSettings: t.Optional(t.Intersect([WavSettingsSchema, t.Unknown()])),
  },
  { description: 'Audio Codec Settings' },
)

export const StringMin1Max35Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Placeholder documentation for __stringMin1Max35',
})

export const AudioDescriptionLanguageCodeControlSchema = t.UnionEnum(
  ['FOLLOW_INPUT', 'USE_CONFIGURED'],
  { description: 'Audio Description Language Code Control', default: undefined },
)

export const StringMax255Schema = t.String({
  maxLength: 255,
  description: 'Placeholder documentation for __stringMax255',
})

export const IntegerMinNegative60Max6Schema = t.Integer({
  minimum: -60,
  maximum: 6,
  description: 'Placeholder documentation for __integerMinNegative60Max6',
})

export const IntegerMin0Max15Schema = t.Integer({
  minimum: 0,
  maximum: 15,
  description: 'Placeholder documentation for __integerMin0Max15',
})

export const InputChannelLevelSchema = t.Object(
  {
    Gain: t.Intersect([IntegerMinNegative60Max6Schema, t.Unknown()]),
    InputChannel: t.Intersect([IntegerMin0Max15Schema, t.Unknown()]),
  },
  { description: 'Input Channel Level' },
)

export const ListOfInputChannelLevelSchema = t.Array(InputChannelLevelSchema, {
  description: 'Placeholder documentation for __listOfInputChannelLevel',
})

export const AudioChannelMappingSchema = t.Object(
  {
    InputChannelLevels: t.Intersect([ListOfInputChannelLevelSchema, t.Unknown()]),
    OutputChannel: t.Intersect([IntegerMin0Max7Schema, t.Unknown()]),
  },
  { description: 'Audio Channel Mapping' },
)

export const ListOfAudioChannelMappingSchema = t.Array(AudioChannelMappingSchema, {
  description: 'Placeholder documentation for __listOfAudioChannelMapping',
})

export const IntegerMin1Max16Schema = t.Integer({
  minimum: 1,
  maximum: 16,
  description: 'Placeholder documentation for __integerMin1Max16',
})

export const IntegerMin1Max8Schema = t.Integer({
  minimum: 1,
  maximum: 8,
  description: 'Placeholder documentation for __integerMin1Max8',
})

export const RemixSettingsSchema = t.Object(
  {
    ChannelMappings: t.Intersect([ListOfAudioChannelMappingSchema, t.Unknown()]),
    ChannelsIn: t.Optional(t.Intersect([IntegerMin1Max16Schema, t.Unknown()])),
    ChannelsOut: t.Optional(t.Intersect([IntegerMin1Max8Schema, t.Unknown()])),
  },
  { description: 'Remix Settings' },
)

export const AudioDescriptionSchema = t.Object(
  {
    AudioNormalizationSettings: t.Optional(
      t.Intersect([AudioNormalizationSettingsSchema, t.Unknown()]),
    ),
    AudioSelectorName: t.Intersect([StringSchema, t.Unknown()]),
    AudioType: t.Optional(t.Intersect([AudioTypeSchema, t.Unknown()])),
    AudioTypeControl: t.Optional(
      t.Intersect([AudioDescriptionAudioTypeControlSchema, t.Unknown()]),
    ),
    AudioWatermarkingSettings: t.Optional(t.Intersect([AudioWatermarkSettingsSchema, t.Unknown()])),
    CodecSettings: t.Optional(t.Intersect([AudioCodecSettingsSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([StringMin1Max35Schema, t.Unknown()])),
    LanguageCodeControl: t.Optional(
      t.Intersect([AudioDescriptionLanguageCodeControlSchema, t.Unknown()]),
    ),
    Name: t.Intersect([StringMax255Schema, t.Unknown()]),
    RemixSettings: t.Optional(t.Intersect([RemixSettingsSchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Audio Description' },
)

export const ListOfAudioDescriptionSchema = t.Array(AudioDescriptionSchema, {
  description: 'Placeholder documentation for __listOfAudioDescription',
})

export const AvailBlankingStateSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Avail Blanking State',
  default: undefined,
})

export const AvailBlankingSchema = t.Object(
  {
    AvailBlankingImage: t.Optional(t.Intersect([InputLocationSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([AvailBlankingStateSchema, t.Unknown()])),
  },
  { description: 'Avail Blanking' },
)

export const StringMax256Schema = t.String({
  maxLength: 256,
  description: 'Placeholder documentation for __stringMax256',
})

export const IntegerMinNegative1000Max1000Schema = t.Integer({
  minimum: -1000,
  maximum: 1000,
  description: 'Placeholder documentation for __integerMinNegative1000Max1000',
})

export const EsamSchema = t.Object(
  {
    AcquisitionPointId: t.Intersect([StringMax256Schema, t.Unknown()]),
    AdAvailOffset: t.Optional(t.Intersect([IntegerMinNegative1000Max1000Schema, t.Unknown()])),
    PasswordParam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PoisEndpoint: t.Intersect([StringMax2048Schema, t.Unknown()]),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ZoneIdentity: t.Optional(t.Intersect([StringMax256Schema, t.Unknown()])),
  },
  { description: 'Esam' },
)

export const Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema = t.UnionEnum(
  ['FOLLOW', 'IGNORE'],
  { description: 'Scte35 Splice Insert No Regional Blackout Behavior', default: undefined },
)

export const Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema = t.UnionEnum(
  ['FOLLOW', 'IGNORE'],
  { description: 'Scte35 Splice Insert Web Delivery Allowed Behavior', default: undefined },
)

export const Scte35SpliceInsertSchema = t.Object(
  {
    AdAvailOffset: t.Optional(t.Intersect([IntegerMinNegative1000Max1000Schema, t.Unknown()])),
    NoRegionalBlackoutFlag: t.Optional(
      t.Intersect([Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema, t.Unknown()]),
    ),
    WebDeliveryAllowedFlag: t.Optional(
      t.Intersect([Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Typical configuration that applies breaks on splice inserts in addition to time signal placement opportunities, breaks, and advertisements.',
  },
)

export const Scte35AposNoRegionalBlackoutBehaviorSchema = t.UnionEnum(['FOLLOW', 'IGNORE'], {
  description: 'Scte35 Apos No Regional Blackout Behavior',
  default: undefined,
})

export const Scte35AposWebDeliveryAllowedBehaviorSchema = t.UnionEnum(['FOLLOW', 'IGNORE'], {
  description: 'Scte35 Apos Web Delivery Allowed Behavior',
  default: undefined,
})

export const Scte35TimeSignalAposSchema = t.Object(
  {
    AdAvailOffset: t.Optional(t.Intersect([IntegerMinNegative1000Max1000Schema, t.Unknown()])),
    NoRegionalBlackoutFlag: t.Optional(
      t.Intersect([Scte35AposNoRegionalBlackoutBehaviorSchema, t.Unknown()]),
    ),
    WebDeliveryAllowedFlag: t.Optional(
      t.Intersect([Scte35AposWebDeliveryAllowedBehaviorSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Atypical configuration that applies segment breaks only on SCTE-35 time signal placement opportunities and breaks.',
  },
)

export const AvailSettingsSchema = t.Object(
  {
    Esam: t.Optional(t.Intersect([EsamSchema, t.Unknown()])),
    Scte35SpliceInsert: t.Optional(t.Intersect([Scte35SpliceInsertSchema, t.Unknown()])),
    Scte35TimeSignalApos: t.Optional(t.Intersect([Scte35TimeSignalAposSchema, t.Unknown()])),
  },
  { description: 'Avail Settings' },
)

export const AvailConfigurationSchema = t.Object(
  { AvailSettings: t.Optional(t.Intersect([AvailSettingsSchema, t.Unknown()])) },
  { description: 'Avail Configuration' },
)

export const BlackoutSlateNetworkEndBlackoutSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Blackout Slate Network End Blackout',
  default: undefined,
})

export const StringMin34Max34Schema = t.String({
  minLength: 34,
  maxLength: 34,
  description: 'Placeholder documentation for __stringMin34Max34',
})

export const BlackoutSlateStateSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Blackout Slate State',
  default: undefined,
})

export const BlackoutSlateSchema = t.Object(
  {
    BlackoutSlateImage: t.Optional(t.Intersect([InputLocationSchema, t.Unknown()])),
    NetworkEndBlackout: t.Optional(
      t.Intersect([BlackoutSlateNetworkEndBlackoutSchema, t.Unknown()]),
    ),
    NetworkEndBlackoutImage: t.Optional(t.Intersect([InputLocationSchema, t.Unknown()])),
    NetworkId: t.Optional(t.Intersect([StringMin34Max34Schema, t.Unknown()])),
    State: t.Optional(t.Intersect([BlackoutSlateStateSchema, t.Unknown()])),
  },
  { description: 'Blackout Slate' },
)

export const AccessibilityTypeSchema = t.UnionEnum(
  ['DOES_NOT_IMPLEMENT_ACCESSIBILITY_FEATURES', 'IMPLEMENTS_ACCESSIBILITY_FEATURES'],
  { description: 'Accessibility Type', default: undefined },
)

export const AribDestinationSettingsSchema = t.Object(
  {},
  { description: 'Arib Destination Settings' },
)

export const BurnInAlignmentSchema = t.UnionEnum(['CENTERED', 'LEFT', 'SMART'], {
  description: 'Burn In Alignment',
  default: undefined,
})

export const BurnInBackgroundColorSchema = t.UnionEnum(['BLACK', 'NONE', 'WHITE'], {
  description: 'Burn In Background Color',
  default: undefined,
})

export const BurnInFontColorSchema = t.UnionEnum(
  ['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW'],
  { description: 'Burn In Font Color', default: undefined },
)

export const IntegerMin96Max600Schema = t.Integer({
  minimum: 96,
  maximum: 600,
  description: 'Placeholder documentation for __integerMin96Max600',
})

export const BurnInOutlineColorSchema = t.UnionEnum(
  ['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW'],
  { description: 'Burn In Outline Color', default: undefined },
)

export const IntegerMin0Max10Schema = t.Integer({
  minimum: 0,
  maximum: 10,
  description: 'Placeholder documentation for __integerMin0Max10',
})

export const BurnInShadowColorSchema = t.UnionEnum(['BLACK', 'NONE', 'WHITE'], {
  description: 'Burn In Shadow Color',
  default: undefined,
})

export const IntegerSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Placeholder documentation for __integer',
})

export const BurnInTeletextGridControlSchema = t.UnionEnum(['FIXED', 'SCALED'], {
  description: 'Burn In Teletext Grid Control',
  default: undefined,
})

export const BurnInDestinationSettingsSchema = t.Object(
  {
    Alignment: t.Optional(t.Intersect([BurnInAlignmentSchema, t.Unknown()])),
    BackgroundColor: t.Optional(t.Intersect([BurnInBackgroundColorSchema, t.Unknown()])),
    BackgroundOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    Font: t.Optional(t.Intersect([InputLocationSchema, t.Unknown()])),
    FontColor: t.Optional(t.Intersect([BurnInFontColorSchema, t.Unknown()])),
    FontOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    FontResolution: t.Optional(t.Intersect([IntegerMin96Max600Schema, t.Unknown()])),
    FontSize: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutlineColor: t.Optional(t.Intersect([BurnInOutlineColorSchema, t.Unknown()])),
    OutlineSize: t.Optional(t.Intersect([IntegerMin0Max10Schema, t.Unknown()])),
    ShadowColor: t.Optional(t.Intersect([BurnInShadowColorSchema, t.Unknown()])),
    ShadowOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    ShadowXOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ShadowYOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TeletextGridControl: t.Optional(t.Intersect([BurnInTeletextGridControlSchema, t.Unknown()])),
    XPosition: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    YPosition: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
  },
  { description: 'Burn In Destination Settings' },
)

export const DvbSubDestinationAlignmentSchema = t.UnionEnum(['CENTERED', 'LEFT', 'SMART'], {
  description: 'Dvb Sub Destination Alignment',
  default: undefined,
})

export const DvbSubDestinationBackgroundColorSchema = t.UnionEnum(['BLACK', 'NONE', 'WHITE'], {
  description: 'Dvb Sub Destination Background Color',
  default: undefined,
})

export const DvbSubDestinationFontColorSchema = t.UnionEnum(
  ['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW'],
  { description: 'Dvb Sub Destination Font Color', default: undefined },
)

export const DvbSubDestinationOutlineColorSchema = t.UnionEnum(
  ['BLACK', 'BLUE', 'GREEN', 'RED', 'WHITE', 'YELLOW'],
  { description: 'Dvb Sub Destination Outline Color', default: undefined },
)

export const DvbSubDestinationShadowColorSchema = t.UnionEnum(['BLACK', 'NONE', 'WHITE'], {
  description: 'Dvb Sub Destination Shadow Color',
  default: undefined,
})

export const DvbSubDestinationTeletextGridControlSchema = t.UnionEnum(['FIXED', 'SCALED'], {
  description: 'Dvb Sub Destination Teletext Grid Control',
  default: undefined,
})

export const DvbSubDestinationSettingsSchema = t.Object(
  {
    Alignment: t.Optional(t.Intersect([DvbSubDestinationAlignmentSchema, t.Unknown()])),
    BackgroundColor: t.Optional(t.Intersect([DvbSubDestinationBackgroundColorSchema, t.Unknown()])),
    BackgroundOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    Font: t.Optional(t.Intersect([InputLocationSchema, t.Unknown()])),
    FontColor: t.Optional(t.Intersect([DvbSubDestinationFontColorSchema, t.Unknown()])),
    FontOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    FontResolution: t.Optional(t.Intersect([IntegerMin96Max600Schema, t.Unknown()])),
    FontSize: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutlineColor: t.Optional(t.Intersect([DvbSubDestinationOutlineColorSchema, t.Unknown()])),
    OutlineSize: t.Optional(t.Intersect([IntegerMin0Max10Schema, t.Unknown()])),
    ShadowColor: t.Optional(t.Intersect([DvbSubDestinationShadowColorSchema, t.Unknown()])),
    ShadowOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    ShadowXOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ShadowYOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TeletextGridControl: t.Optional(
      t.Intersect([DvbSubDestinationTeletextGridControlSchema, t.Unknown()]),
    ),
    XPosition: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    YPosition: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
  },
  { description: 'Dvb Sub Destination Settings' },
)

export const StringMax1000Schema = t.String({
  maxLength: 1000,
  description: 'Placeholder documentation for __stringMax1000',
})

export const EbuTtDFillLineGapControlSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Ebu Tt DFill Line Gap Control',
  default: undefined,
})

export const EbuTtDDestinationStyleControlSchema = t.UnionEnum(['EXCLUDE', 'INCLUDE'], {
  description: 'Ebu Tt DDestination Style Control',
  default: undefined,
})

export const EbuTtDDestinationSettingsSchema = t.Object(
  {
    CopyrightHolder: t.Optional(t.Intersect([StringMax1000Schema, t.Unknown()])),
    FillLineGap: t.Optional(t.Intersect([EbuTtDFillLineGapControlSchema, t.Unknown()])),
    FontFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StyleControl: t.Optional(t.Intersect([EbuTtDDestinationStyleControlSchema, t.Unknown()])),
  },
  { description: 'Ebu Tt DDestination Settings' },
)

export const EmbeddedDestinationSettingsSchema = t.Object(
  {},
  { description: 'Embedded Destination Settings' },
)

export const EmbeddedPlusScte20DestinationSettingsSchema = t.Object(
  {},
  { description: 'Embedded Plus Scte20 Destination Settings' },
)

export const RtmpCaptionInfoDestinationSettingsSchema = t.Object(
  {},
  { description: 'Rtmp Caption Info Destination Settings' },
)

export const Scte20PlusEmbeddedDestinationSettingsSchema = t.Object(
  {},
  { description: 'Scte20 Plus Embedded Destination Settings' },
)

export const Scte27DestinationSettingsSchema = t.Object(
  {},
  { description: 'Scte27 Destination Settings' },
)

export const SmpteTtDestinationSettingsSchema = t.Object(
  {},
  { description: 'Smpte Tt Destination Settings' },
)

export const TeletextDestinationSettingsSchema = t.Object(
  {},
  { description: 'Teletext Destination Settings' },
)

export const TtmlDestinationStyleControlSchema = t.UnionEnum(['PASSTHROUGH', 'USE_CONFIGURED'], {
  description: 'Ttml Destination Style Control',
  default: undefined,
})

export const TtmlDestinationSettingsSchema = t.Object(
  { StyleControl: t.Optional(t.Intersect([TtmlDestinationStyleControlSchema, t.Unknown()])) },
  { description: 'Ttml Destination Settings' },
)

export const WebvttDestinationStyleControlSchema = t.UnionEnum(['NO_STYLE_DATA', 'PASSTHROUGH'], {
  description: 'Webvtt Destination Style Control',
  default: undefined,
})

export const WebvttDestinationSettingsSchema = t.Object(
  { StyleControl: t.Optional(t.Intersect([WebvttDestinationStyleControlSchema, t.Unknown()])) },
  { description: 'Webvtt Destination Settings' },
)

export const CaptionDestinationSettingsSchema = t.Object(
  {
    AribDestinationSettings: t.Optional(t.Intersect([AribDestinationSettingsSchema, t.Unknown()])),
    BurnInDestinationSettings: t.Optional(
      t.Intersect([BurnInDestinationSettingsSchema, t.Unknown()]),
    ),
    DvbSubDestinationSettings: t.Optional(
      t.Intersect([DvbSubDestinationSettingsSchema, t.Unknown()]),
    ),
    EbuTtDDestinationSettings: t.Optional(
      t.Intersect([EbuTtDDestinationSettingsSchema, t.Unknown()]),
    ),
    EmbeddedDestinationSettings: t.Optional(
      t.Intersect([EmbeddedDestinationSettingsSchema, t.Unknown()]),
    ),
    EmbeddedPlusScte20DestinationSettings: t.Optional(
      t.Intersect([EmbeddedPlusScte20DestinationSettingsSchema, t.Unknown()]),
    ),
    RtmpCaptionInfoDestinationSettings: t.Optional(
      t.Intersect([RtmpCaptionInfoDestinationSettingsSchema, t.Unknown()]),
    ),
    Scte20PlusEmbeddedDestinationSettings: t.Optional(
      t.Intersect([Scte20PlusEmbeddedDestinationSettingsSchema, t.Unknown()]),
    ),
    Scte27DestinationSettings: t.Optional(
      t.Intersect([Scte27DestinationSettingsSchema, t.Unknown()]),
    ),
    SmpteTtDestinationSettings: t.Optional(
      t.Intersect([SmpteTtDestinationSettingsSchema, t.Unknown()]),
    ),
    TeletextDestinationSettings: t.Optional(
      t.Intersect([TeletextDestinationSettingsSchema, t.Unknown()]),
    ),
    TtmlDestinationSettings: t.Optional(t.Intersect([TtmlDestinationSettingsSchema, t.Unknown()])),
    WebvttDestinationSettings: t.Optional(
      t.Intersect([WebvttDestinationSettingsSchema, t.Unknown()]),
    ),
  },
  { description: 'Caption Destination Settings' },
)

export const CaptionDescriptionSchema = t.Object(
  {
    Accessibility: t.Optional(t.Intersect([AccessibilityTypeSchema, t.Unknown()])),
    CaptionSelectorName: t.Intersect([StringSchema, t.Unknown()]),
    DestinationSettings: t.Optional(t.Intersect([CaptionDestinationSettingsSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LanguageDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Caption Description' },
)

export const ListOfCaptionDescriptionSchema = t.Array(CaptionDescriptionSchema, {
  description: 'Placeholder documentation for __listOfCaptionDescription',
})

export const FeatureActivationsInputPrepareScheduleActionsSchema = t.UnionEnum(
  ['DISABLED', 'ENABLED'],
  { description: 'Feature Activations Input Prepare Schedule Actions', default: undefined },
)

export const FeatureActivationsSchema = t.Object(
  {
    InputPrepareScheduleActions: t.Optional(
      t.Intersect([FeatureActivationsInputPrepareScheduleActionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Feature Activations' },
)

export const IntegerMinNegative60Max60Schema = t.Integer({
  minimum: -60,
  maximum: 60,
  description: 'Placeholder documentation for __integerMinNegative60Max60',
})

export const GlobalConfigurationInputEndActionSchema = t.UnionEnum(
  ['NONE', 'SWITCH_AND_LOOP_INPUTS'],
  { description: 'Global Configuration Input End Action', default: undefined },
)

export const IntegerMin0Max1000000Schema = t.Integer({
  minimum: 0,
  maximum: 1000000,
  description: 'Placeholder documentation for __integerMin0Max1000000',
})

export const StringMin6Max6Schema = t.String({
  minLength: 6,
  maxLength: 6,
  description: 'Placeholder documentation for __stringMin6Max6',
})

export const InputLossImageTypeSchema = t.UnionEnum(['COLOR', 'SLATE'], {
  description: 'Input Loss Image Type',
  default: undefined,
})

export const InputLossBehaviorSchema = t.Object(
  {
    BlackFrameMsec: t.Optional(t.Intersect([IntegerMin0Max1000000Schema, t.Unknown()])),
    InputLossImageColor: t.Optional(t.Intersect([StringMin6Max6Schema, t.Unknown()])),
    InputLossImageSlate: t.Optional(t.Intersect([InputLocationSchema, t.Unknown()])),
    InputLossImageType: t.Optional(t.Intersect([InputLossImageTypeSchema, t.Unknown()])),
    RepeatFrameMsec: t.Optional(t.Intersect([IntegerMin0Max1000000Schema, t.Unknown()])),
  },
  { description: 'Input Loss Behavior' },
)

export const GlobalConfigurationOutputLockingModeSchema = t.UnionEnum(
  ['EPOCH_LOCKING', 'PIPELINE_LOCKING'],
  { description: 'Global Configuration Output Locking Mode', default: undefined },
)

export const GlobalConfigurationOutputTimingSourceSchema = t.UnionEnum(
  ['INPUT_CLOCK', 'SYSTEM_CLOCK'],
  { description: 'Global Configuration Output Timing Source', default: undefined },
)

export const GlobalConfigurationLowFramerateInputsSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Global Configuration Low Framerate Inputs',
  default: undefined,
})

export const GlobalConfigurationSchema = t.Object(
  {
    InitialAudioGain: t.Optional(t.Intersect([IntegerMinNegative60Max60Schema, t.Unknown()])),
    InputEndAction: t.Optional(t.Intersect([GlobalConfigurationInputEndActionSchema, t.Unknown()])),
    InputLossBehavior: t.Optional(t.Intersect([InputLossBehaviorSchema, t.Unknown()])),
    OutputLockingMode: t.Optional(
      t.Intersect([GlobalConfigurationOutputLockingModeSchema, t.Unknown()]),
    ),
    OutputTimingSource: t.Optional(
      t.Intersect([GlobalConfigurationOutputTimingSourceSchema, t.Unknown()]),
    ),
    SupportLowFramerateInputs: t.Optional(
      t.Intersect([GlobalConfigurationLowFramerateInputsSchema, t.Unknown()]),
    ),
  },
  { description: 'Global Configuration' },
)

export const MotionGraphicsInsertionSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Motion Graphics Insertion',
  default: undefined,
})

export const HtmlMotionGraphicsSettingsSchema = t.Object(
  {},
  { description: 'Html Motion Graphics Settings' },
)

export const MotionGraphicsSettingsSchema = t.Object(
  {
    HtmlMotionGraphicsSettings: t.Optional(
      t.Intersect([HtmlMotionGraphicsSettingsSchema, t.Unknown()]),
    ),
  },
  { description: 'Motion Graphics Settings' },
)

export const MotionGraphicsConfigurationSchema = t.Object(
  {
    MotionGraphicsInsertion: t.Optional(t.Intersect([MotionGraphicsInsertionSchema, t.Unknown()])),
    MotionGraphicsSettings: t.Intersect([MotionGraphicsSettingsSchema, t.Unknown()]),
  },
  { description: 'Motion Graphics Configuration' },
)

export const NielsenPcmToId3TaggingStateSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'State of Nielsen PCM to ID3 tagging',
  default: undefined,
})

export const NielsenConfigurationSchema = t.Object(
  {
    DistributorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NielsenPcmToId3Tagging: t.Optional(
      t.Intersect([NielsenPcmToId3TaggingStateSchema, t.Unknown()]),
    ),
  },
  { description: 'Nielsen Configuration' },
)

export const StringMax32Schema = t.String({
  maxLength: 32,
  description: 'Placeholder documentation for __stringMax32',
})

export const S3CannedAclSchema = t.UnionEnum(
  ['AUTHENTICATED_READ', 'BUCKET_OWNER_FULL_CONTROL', 'BUCKET_OWNER_READ', 'PUBLIC_READ'],
  { description: 'S3 Canned Acl', default: undefined },
)

export const ArchiveS3SettingsSchema = t.Object(
  { CannedAcl: t.Optional(t.Intersect([S3CannedAclSchema, t.Unknown()])) },
  { description: 'Archive S3 Settings' },
)

export const ArchiveCdnSettingsSchema = t.Object(
  { ArchiveS3Settings: t.Optional(t.Intersect([ArchiveS3SettingsSchema, t.Unknown()])) },
  { description: 'Archive Cdn Settings' },
)

export const OutputLocationRefSchema = t.Object(
  { DestinationRefId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Reference to an OutputDestination ID defined in the channel' },
)

export const ArchiveGroupSettingsSchema = t.Object(
  {
    ArchiveCdnSettings: t.Optional(t.Intersect([ArchiveCdnSettingsSchema, t.Unknown()])),
    Destination: t.Intersect([OutputLocationRefSchema, t.Unknown()]),
    RolloverInterval: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
  },
  { description: 'Archive Group Settings' },
)

export const FrameCaptureS3SettingsSchema = t.Object(
  { CannedAcl: t.Optional(t.Intersect([S3CannedAclSchema, t.Unknown()])) },
  { description: 'Frame Capture S3 Settings' },
)

export const FrameCaptureCdnSettingsSchema = t.Object(
  { FrameCaptureS3Settings: t.Optional(t.Intersect([FrameCaptureS3SettingsSchema, t.Unknown()])) },
  { description: 'Frame Capture Cdn Settings' },
)

export const FrameCaptureGroupSettingsSchema = t.Object(
  {
    Destination: t.Intersect([OutputLocationRefSchema, t.Unknown()]),
    FrameCaptureCdnSettings: t.Optional(t.Intersect([FrameCaptureCdnSettingsSchema, t.Unknown()])),
  },
  { description: 'Frame Capture Group Settings' },
)

export const HlsAdMarkersSchema = t.UnionEnum(['ADOBE', 'ELEMENTAL', 'ELEMENTAL_SCTE35'], {
  description: 'Hls Ad Markers',
  default: undefined,
})

export const ListOfHlsAdMarkersSchema = t.Array(HlsAdMarkersSchema, {
  description: 'Placeholder documentation for __listOfHlsAdMarkers',
})

export const IntegerMin1Max4Schema = t.Integer({
  minimum: 1,
  maximum: 4,
  description: 'Placeholder documentation for __integerMin1Max4',
})

export const StringMin3Max3Schema = t.String({
  minLength: 3,
  maxLength: 3,
  description: 'Placeholder documentation for __stringMin3Max3',
})

export const CaptionLanguageMappingSchema = t.Object(
  {
    CaptionChannel: t.Intersect([IntegerMin1Max4Schema, t.Unknown()]),
    LanguageCode: t.Intersect([StringMin3Max3Schema, t.Unknown()]),
    LanguageDescription: t.Intersect([StringMin1Schema, t.Unknown()]),
  },
  {
    description:
      'Maps a caption channel to an ISO 693-2 language code (http://www.loc.gov/standards/iso639-2), with an optional description.',
  },
)

export const ListOfCaptionLanguageMappingSchema = t.Array(CaptionLanguageMappingSchema, {
  description: 'Placeholder documentation for __listOfCaptionLanguageMapping',
})

export const HlsCaptionLanguageSettingSchema = t.UnionEnum(['INSERT', 'NONE', 'OMIT'], {
  description: 'Hls Caption Language Setting',
  default: undefined,
})

export const HlsClientCacheSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Hls Client Cache',
  default: undefined,
})

export const HlsCodecSpecificationSchema = t.UnionEnum(['RFC_4281', 'RFC_6381'], {
  description: 'Hls Codec Specification',
  default: undefined,
})

export const StringMin32Max32Schema = t.String({
  minLength: 32,
  maxLength: 32,
  description: 'Placeholder documentation for __stringMin32Max32',
})

export const HlsDirectoryStructureSchema = t.UnionEnum(
  ['SINGLE_DIRECTORY', 'SUBDIRECTORY_PER_STREAM'],
  { description: 'Hls Directory Structure', default: undefined },
)

export const HlsDiscontinuityTagsSchema = t.UnionEnum(['INSERT', 'NEVER_INSERT'], {
  description: 'Hls Discontinuity Tags',
  default: undefined,
})

export const HlsEncryptionTypeSchema = t.UnionEnum(['AES128', 'SAMPLE_AES'], {
  description: 'Hls Encryption Type',
  default: undefined,
})

export const IntegerMin0Max600Schema = t.Integer({
  minimum: 0,
  maximum: 600,
  description: 'Placeholder documentation for __integerMin0Max600',
})

export const HlsAkamaiHttpTransferModeSchema = t.UnionEnum(['CHUNKED', 'NON_CHUNKED'], {
  description: 'Hls Akamai Http Transfer Mode',
  default: undefined,
})

export const HlsAkamaiSettingsSchema = t.Object(
  {
    ConnectionRetryInterval: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    FilecacheDuration: t.Optional(t.Intersect([IntegerMin0Max600Schema, t.Unknown()])),
    HttpTransferMode: t.Optional(t.Intersect([HlsAkamaiHttpTransferModeSchema, t.Unknown()])),
    NumRetries: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    RestartDelay: t.Optional(t.Intersect([IntegerMin0Max15Schema, t.Unknown()])),
    Salt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Token: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Hls Akamai Settings' },
)

export const HlsBasicPutSettingsSchema = t.Object(
  {
    ConnectionRetryInterval: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    FilecacheDuration: t.Optional(t.Intersect([IntegerMin0Max600Schema, t.Unknown()])),
    NumRetries: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    RestartDelay: t.Optional(t.Intersect([IntegerMin0Max15Schema, t.Unknown()])),
  },
  { description: 'Hls Basic Put Settings' },
)

export const HlsMediaStoreStorageClassSchema = t.Literal('TEMPORAL', {
  description: 'Hls Media Store Storage Class',
})

export const HlsMediaStoreSettingsSchema = t.Object(
  {
    ConnectionRetryInterval: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    FilecacheDuration: t.Optional(t.Intersect([IntegerMin0Max600Schema, t.Unknown()])),
    MediaStoreStorageClass: t.Optional(t.Intersect([HlsMediaStoreStorageClassSchema, t.Unknown()])),
    NumRetries: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    RestartDelay: t.Optional(t.Intersect([IntegerMin0Max15Schema, t.Unknown()])),
  },
  { description: 'Hls Media Store Settings' },
)

export const HlsS3SettingsSchema = t.Object(
  { CannedAcl: t.Optional(t.Intersect([S3CannedAclSchema, t.Unknown()])) },
  { description: 'Hls S3 Settings' },
)

export const HlsWebdavHttpTransferModeSchema = t.UnionEnum(['CHUNKED', 'NON_CHUNKED'], {
  description: 'Hls Webdav Http Transfer Mode',
  default: undefined,
})

export const HlsWebdavSettingsSchema = t.Object(
  {
    ConnectionRetryInterval: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    FilecacheDuration: t.Optional(t.Intersect([IntegerMin0Max600Schema, t.Unknown()])),
    HttpTransferMode: t.Optional(t.Intersect([HlsWebdavHttpTransferModeSchema, t.Unknown()])),
    NumRetries: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    RestartDelay: t.Optional(t.Intersect([IntegerMin0Max15Schema, t.Unknown()])),
  },
  { description: 'Hls Webdav Settings' },
)

export const HlsCdnSettingsSchema = t.Object(
  {
    HlsAkamaiSettings: t.Optional(t.Intersect([HlsAkamaiSettingsSchema, t.Unknown()])),
    HlsBasicPutSettings: t.Optional(t.Intersect([HlsBasicPutSettingsSchema, t.Unknown()])),
    HlsMediaStoreSettings: t.Optional(t.Intersect([HlsMediaStoreSettingsSchema, t.Unknown()])),
    HlsS3Settings: t.Optional(t.Intersect([HlsS3SettingsSchema, t.Unknown()])),
    HlsWebdavSettings: t.Optional(t.Intersect([HlsWebdavSettingsSchema, t.Unknown()])),
  },
  { description: 'Hls Cdn Settings' },
)

export const HlsId3SegmentTaggingStateSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'State of HLS ID3 Segment Tagging',
  default: undefined,
})

export const IFrameOnlyPlaylistTypeSchema = t.UnionEnum(['DISABLED', 'STANDARD'], {
  description:
    'When set to "standard", an I-Frame only playlist will be written out for each video output in the output group. This I-Frame only playlist will contain byte range offsets pointing to the I-frame(s) in each segment.',
  default: undefined,
})

export const HlsIncompleteSegmentBehaviorSchema = t.UnionEnum(['AUTO', 'SUPPRESS'], {
  description: 'Hls Incomplete Segment Behavior',
  default: undefined,
})

export const IntegerMin3Schema = t.Integer({
  minimum: 3,
  maximum: 9007199254740991,
  description: 'Placeholder documentation for __integerMin3',
})

export const InputLossActionForHlsOutSchema = t.UnionEnum(['EMIT_OUTPUT', 'PAUSE_OUTPUT'], {
  description: 'Input Loss Action For Hls Out',
  default: undefined,
})

export const HlsIvInManifestSchema = t.UnionEnum(['EXCLUDE', 'INCLUDE'], {
  description: 'Hls Iv In Manifest',
  default: undefined,
})

export const HlsIvSourceSchema = t.UnionEnum(['EXPLICIT', 'FOLLOWS_SEGMENT_NUMBER'], {
  description: 'Hls Iv Source',
  default: undefined,
})

export const StaticKeySettingsSchema = t.Object(
  {
    KeyProviderServer: t.Optional(t.Intersect([InputLocationSchema, t.Unknown()])),
    StaticKeyValue: t.Intersect([StringMin32Max32Schema, t.Unknown()]),
  },
  { description: 'Static Key Settings' },
)

export const KeyProviderSettingsSchema = t.Object(
  { StaticKeySettings: t.Optional(t.Intersect([StaticKeySettingsSchema, t.Unknown()])) },
  { description: 'Key Provider Settings' },
)

export const HlsManifestCompressionSchema = t.UnionEnum(['GZIP', 'NONE'], {
  description: 'Hls Manifest Compression',
  default: undefined,
})

export const HlsManifestDurationFormatSchema = t.UnionEnum(['FLOATING_POINT', 'INTEGER'], {
  description: 'Hls Manifest Duration Format',
  default: undefined,
})

export const HlsModeSchema = t.UnionEnum(['LIVE', 'VOD'], {
  description: 'Hls Mode',
  default: undefined,
})

export const HlsOutputSelectionSchema = t.UnionEnum(
  ['MANIFESTS_AND_SEGMENTS', 'SEGMENTS_ONLY', 'VARIANT_MANIFESTS_AND_SEGMENTS'],
  { description: 'Hls Output Selection', default: undefined },
)

export const HlsProgramDateTimeSchema = t.UnionEnum(['EXCLUDE', 'INCLUDE'], {
  description: 'Hls Program Date Time',
  default: undefined,
})

export const HlsProgramDateTimeClockSchema = t.UnionEnum(
  ['INITIALIZE_FROM_OUTPUT_TIMECODE', 'SYSTEM_CLOCK'],
  { description: 'Hls Program Date Time Clock', default: undefined },
)

export const IntegerMin0Max3600Schema = t.Integer({
  minimum: 0,
  maximum: 3600,
  description: 'Placeholder documentation for __integerMin0Max3600',
})

export const HlsRedundantManifestSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Hls Redundant Manifest',
  default: undefined,
})

export const HlsSegmentationModeSchema = t.UnionEnum(
  ['USE_INPUT_SEGMENTATION', 'USE_SEGMENT_DURATION'],
  { description: 'Hls Segmentation Mode', default: undefined },
)

export const HlsStreamInfResolutionSchema = t.UnionEnum(['EXCLUDE', 'INCLUDE'], {
  description: 'Hls Stream Inf Resolution',
  default: undefined,
})

export const HlsTimedMetadataId3FrameSchema = t.UnionEnum(['NONE', 'PRIV', 'TDRL'], {
  description: 'Hls Timed Metadata Id3 Frame',
  default: undefined,
})

export const HlsTsFileModeSchema = t.UnionEnum(['SEGMENTED_FILES', 'SINGLE_FILE'], {
  description: 'Hls Ts File Mode',
  default: undefined,
})

export const HlsGroupSettingsSchema = t.Object(
  {
    AdMarkers: t.Optional(t.Intersect([ListOfHlsAdMarkersSchema, t.Unknown()])),
    BaseUrlContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BaseUrlContent1: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BaseUrlManifest: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BaseUrlManifest1: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CaptionLanguageMappings: t.Optional(
      t.Intersect([ListOfCaptionLanguageMappingSchema, t.Unknown()]),
    ),
    CaptionLanguageSetting: t.Optional(t.Intersect([HlsCaptionLanguageSettingSchema, t.Unknown()])),
    ClientCache: t.Optional(t.Intersect([HlsClientCacheSchema, t.Unknown()])),
    CodecSpecification: t.Optional(t.Intersect([HlsCodecSpecificationSchema, t.Unknown()])),
    ConstantIv: t.Optional(t.Intersect([StringMin32Max32Schema, t.Unknown()])),
    Destination: t.Intersect([OutputLocationRefSchema, t.Unknown()]),
    DirectoryStructure: t.Optional(t.Intersect([HlsDirectoryStructureSchema, t.Unknown()])),
    DiscontinuityTags: t.Optional(t.Intersect([HlsDiscontinuityTagsSchema, t.Unknown()])),
    EncryptionType: t.Optional(t.Intersect([HlsEncryptionTypeSchema, t.Unknown()])),
    HlsCdnSettings: t.Optional(t.Intersect([HlsCdnSettingsSchema, t.Unknown()])),
    HlsId3SegmentTagging: t.Optional(t.Intersect([HlsId3SegmentTaggingStateSchema, t.Unknown()])),
    IFrameOnlyPlaylists: t.Optional(t.Intersect([IFrameOnlyPlaylistTypeSchema, t.Unknown()])),
    IncompleteSegmentBehavior: t.Optional(
      t.Intersect([HlsIncompleteSegmentBehaviorSchema, t.Unknown()]),
    ),
    IndexNSegments: t.Optional(t.Intersect([IntegerMin3Schema, t.Unknown()])),
    InputLossAction: t.Optional(t.Intersect([InputLossActionForHlsOutSchema, t.Unknown()])),
    IvInManifest: t.Optional(t.Intersect([HlsIvInManifestSchema, t.Unknown()])),
    IvSource: t.Optional(t.Intersect([HlsIvSourceSchema, t.Unknown()])),
    KeepSegments: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    KeyFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyFormatVersions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyProviderSettings: t.Optional(t.Intersect([KeyProviderSettingsSchema, t.Unknown()])),
    ManifestCompression: t.Optional(t.Intersect([HlsManifestCompressionSchema, t.Unknown()])),
    ManifestDurationFormat: t.Optional(t.Intersect([HlsManifestDurationFormatSchema, t.Unknown()])),
    MinSegmentLength: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([HlsModeSchema, t.Unknown()])),
    OutputSelection: t.Optional(t.Intersect([HlsOutputSelectionSchema, t.Unknown()])),
    ProgramDateTime: t.Optional(t.Intersect([HlsProgramDateTimeSchema, t.Unknown()])),
    ProgramDateTimeClock: t.Optional(t.Intersect([HlsProgramDateTimeClockSchema, t.Unknown()])),
    ProgramDateTimePeriod: t.Optional(t.Intersect([IntegerMin0Max3600Schema, t.Unknown()])),
    RedundantManifest: t.Optional(t.Intersect([HlsRedundantManifestSchema, t.Unknown()])),
    SegmentLength: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    SegmentationMode: t.Optional(t.Intersect([HlsSegmentationModeSchema, t.Unknown()])),
    SegmentsPerSubdirectory: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    StreamInfResolution: t.Optional(t.Intersect([HlsStreamInfResolutionSchema, t.Unknown()])),
    TimedMetadataId3Frame: t.Optional(t.Intersect([HlsTimedMetadataId3FrameSchema, t.Unknown()])),
    TimedMetadataId3Period: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    TimestampDeltaMilliseconds: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    TsFileMode: t.Optional(t.Intersect([HlsTsFileModeSchema, t.Unknown()])),
  },
  { description: 'Hls Group Settings' },
)

export const MediaPackageGroupSettingsSchema = t.Object(
  { Destination: t.Intersect([OutputLocationRefSchema, t.Unknown()]) },
  { description: 'Media Package Group Settings' },
)

export const SmoothGroupAudioOnlyTimecodeControlSchema = t.UnionEnum(
  ['PASSTHROUGH', 'USE_CONFIGURED_CLOCK'],
  { description: 'Smooth Group Audio Only Timecode Control', default: undefined },
)

export const SmoothGroupCertificateModeSchema = t.UnionEnum(
  ['SELF_SIGNED', 'VERIFY_AUTHENTICITY'],
  { description: 'Smooth Group Certificate Mode', default: undefined },
)

export const SmoothGroupEventIdModeSchema = t.UnionEnum(
  ['NO_EVENT_ID', 'USE_CONFIGURED', 'USE_TIMESTAMP'],
  { description: 'Smooth Group Event Id Mode', default: undefined },
)

export const SmoothGroupEventStopBehaviorSchema = t.UnionEnum(['NONE', 'SEND_EOS'], {
  description: 'Smooth Group Event Stop Behavior',
  default: undefined,
})

export const InputLossActionForMsSmoothOutSchema = t.UnionEnum(['EMIT_OUTPUT', 'PAUSE_OUTPUT'], {
  description: 'Input Loss Action For Ms Smooth Out',
  default: undefined,
})

export const SmoothGroupSegmentationModeSchema = t.UnionEnum(
  ['USE_INPUT_SEGMENTATION', 'USE_SEGMENT_DURATION'],
  { description: 'Smooth Group Segmentation Mode', default: undefined },
)

export const IntegerMin0Max10000Schema = t.Integer({
  minimum: 0,
  maximum: 10000,
  description: 'Placeholder documentation for __integerMin0Max10000',
})

export const SmoothGroupSparseTrackTypeSchema = t.UnionEnum(
  ['NONE', 'SCTE_35', 'SCTE_35_WITHOUT_SEGMENTATION'],
  { description: 'Smooth Group Sparse Track Type', default: undefined },
)

export const SmoothGroupStreamManifestBehaviorSchema = t.UnionEnum(['DO_NOT_SEND', 'SEND'], {
  description: 'Smooth Group Stream Manifest Behavior',
  default: undefined,
})

export const SmoothGroupTimestampOffsetModeSchema = t.UnionEnum(
  ['USE_CONFIGURED_OFFSET', 'USE_EVENT_START_DATE'],
  { description: 'Smooth Group Timestamp Offset Mode', default: undefined },
)

export const MsSmoothGroupSettingsSchema = t.Object(
  {
    AcquisitionPointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AudioOnlyTimecodeControl: t.Optional(
      t.Intersect([SmoothGroupAudioOnlyTimecodeControlSchema, t.Unknown()]),
    ),
    CertificateMode: t.Optional(t.Intersect([SmoothGroupCertificateModeSchema, t.Unknown()])),
    ConnectionRetryInterval: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    Destination: t.Intersect([OutputLocationRefSchema, t.Unknown()]),
    EventId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventIdMode: t.Optional(t.Intersect([SmoothGroupEventIdModeSchema, t.Unknown()])),
    EventStopBehavior: t.Optional(t.Intersect([SmoothGroupEventStopBehaviorSchema, t.Unknown()])),
    FilecacheDuration: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    FragmentLength: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    InputLossAction: t.Optional(t.Intersect([InputLossActionForMsSmoothOutSchema, t.Unknown()])),
    NumRetries: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    RestartDelay: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    SegmentationMode: t.Optional(t.Intersect([SmoothGroupSegmentationModeSchema, t.Unknown()])),
    SendDelayMs: t.Optional(t.Intersect([IntegerMin0Max10000Schema, t.Unknown()])),
    SparseTrackType: t.Optional(t.Intersect([SmoothGroupSparseTrackTypeSchema, t.Unknown()])),
    StreamManifestBehavior: t.Optional(
      t.Intersect([SmoothGroupStreamManifestBehaviorSchema, t.Unknown()]),
    ),
    TimestampOffset: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimestampOffsetMode: t.Optional(
      t.Intersect([SmoothGroupTimestampOffsetModeSchema, t.Unknown()]),
    ),
  },
  { description: 'Ms Smooth Group Settings' },
)

export const MultiplexGroupSettingsSchema = t.Object(
  {},
  { description: 'Multiplex Group Settings' },
)

export const RtmpAdMarkersSchema = t.Literal('ON_CUE_POINT_SCTE35', {
  description: 'Rtmp Ad Markers',
})

export const ListOfRtmpAdMarkersSchema = t.Array(RtmpAdMarkersSchema, {
  description: 'Placeholder documentation for __listOfRtmpAdMarkers',
})

export const AuthenticationSchemeSchema = t.UnionEnum(['AKAMAI', 'COMMON'], {
  description: 'Authentication Scheme',
  default: undefined,
})

export const RtmpCacheFullBehaviorSchema = t.UnionEnum(
  ['DISCONNECT_IMMEDIATELY', 'WAIT_FOR_SERVER'],
  { description: 'Rtmp Cache Full Behavior', default: undefined },
)

export const IntegerMin30Schema = t.Integer({
  minimum: 30,
  maximum: 9007199254740991,
  description: 'Placeholder documentation for __integerMin30',
})

export const RtmpCaptionDataSchema = t.UnionEnum(['ALL', 'FIELD1_608', 'FIELD1_AND_FIELD2_608'], {
  description: 'Rtmp Caption Data',
  default: undefined,
})

export const InputLossActionForRtmpOutSchema = t.UnionEnum(['EMIT_OUTPUT', 'PAUSE_OUTPUT'], {
  description: 'Input Loss Action For Rtmp Out',
  default: undefined,
})

export const RtmpGroupSettingsSchema = t.Object(
  {
    AdMarkers: t.Optional(t.Intersect([ListOfRtmpAdMarkersSchema, t.Unknown()])),
    AuthenticationScheme: t.Optional(t.Intersect([AuthenticationSchemeSchema, t.Unknown()])),
    CacheFullBehavior: t.Optional(t.Intersect([RtmpCacheFullBehaviorSchema, t.Unknown()])),
    CacheLength: t.Optional(t.Intersect([IntegerMin30Schema, t.Unknown()])),
    CaptionData: t.Optional(t.Intersect([RtmpCaptionDataSchema, t.Unknown()])),
    InputLossAction: t.Optional(t.Intersect([InputLossActionForRtmpOutSchema, t.Unknown()])),
    RestartDelay: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
  },
  { description: 'Rtmp Group Settings' },
)

export const InputLossActionForUdpOutSchema = t.UnionEnum(
  ['DROP_PROGRAM', 'DROP_TS', 'EMIT_PROGRAM'],
  { description: 'Input Loss Action For Udp Out', default: undefined },
)

export const UdpTimedMetadataId3FrameSchema = t.UnionEnum(['NONE', 'PRIV', 'TDRL'], {
  description: 'Udp Timed Metadata Id3 Frame',
  default: undefined,
})

export const UdpGroupSettingsSchema = t.Object(
  {
    InputLossAction: t.Optional(t.Intersect([InputLossActionForUdpOutSchema, t.Unknown()])),
    TimedMetadataId3Frame: t.Optional(t.Intersect([UdpTimedMetadataId3FrameSchema, t.Unknown()])),
    TimedMetadataId3Period: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
  },
  { description: 'Udp Group Settings' },
)

export const OutputGroupSettingsSchema = t.Object(
  {
    ArchiveGroupSettings: t.Optional(t.Intersect([ArchiveGroupSettingsSchema, t.Unknown()])),
    FrameCaptureGroupSettings: t.Optional(
      t.Intersect([FrameCaptureGroupSettingsSchema, t.Unknown()]),
    ),
    HlsGroupSettings: t.Optional(t.Intersect([HlsGroupSettingsSchema, t.Unknown()])),
    MediaPackageGroupSettings: t.Optional(
      t.Intersect([MediaPackageGroupSettingsSchema, t.Unknown()]),
    ),
    MsSmoothGroupSettings: t.Optional(t.Intersect([MsSmoothGroupSettingsSchema, t.Unknown()])),
    MultiplexGroupSettings: t.Optional(t.Intersect([MultiplexGroupSettingsSchema, t.Unknown()])),
    RtmpGroupSettings: t.Optional(t.Intersect([RtmpGroupSettingsSchema, t.Unknown()])),
    UdpGroupSettings: t.Optional(t.Intersect([UdpGroupSettingsSchema, t.Unknown()])),
  },
  { description: 'Output Group Settings' },
)

export const StringMin1Max255Schema = t.String({
  minLength: 1,
  maxLength: 255,
  description: 'Placeholder documentation for __stringMin1Max255',
})

export const M2tsAbsentInputAudioBehaviorSchema = t.UnionEnum(['DROP', 'ENCODE_SILENCE'], {
  description: 'M2ts Absent Input Audio Behavior',
  default: undefined,
})

export const M2tsAribSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'M2ts Arib',
  default: undefined,
})

export const M2tsAribCaptionsPidControlSchema = t.UnionEnum(['AUTO', 'USE_CONFIGURED'], {
  description: 'M2ts Arib Captions Pid Control',
  default: undefined,
})

export const M2tsAudioBufferModelSchema = t.UnionEnum(['ATSC', 'DVB'], {
  description: 'M2ts Audio Buffer Model',
  default: undefined,
})

export const M2tsAudioStreamTypeSchema = t.UnionEnum(['ATSC', 'DVB'], {
  description: 'M2ts Audio Stream Type',
  default: undefined,
})

export const M2tsBufferModelSchema = t.UnionEnum(['MULTIPLEX', 'NONE'], {
  description: 'M2ts Buffer Model',
  default: undefined,
})

export const M2tsCcDescriptorSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'M2ts Cc Descriptor',
  default: undefined,
})

export const IntegerMin0Max65536Schema = t.Integer({
  minimum: 0,
  maximum: 65536,
  description: 'Placeholder documentation for __integerMin0Max65536',
})

export const StringMin1Max256Schema = t.String({
  minLength: 1,
  maxLength: 256,
  description: 'Placeholder documentation for __stringMin1Max256',
})

export const IntegerMin25Max10000Schema = t.Integer({
  minimum: 25,
  maximum: 10000,
  description: 'Placeholder documentation for __integerMin25Max10000',
})

export const DvbNitSettingsSchema = t.Object(
  {
    NetworkId: t.Intersect([IntegerMin0Max65536Schema, t.Unknown()]),
    NetworkName: t.Intersect([StringMin1Max256Schema, t.Unknown()]),
    RepInterval: t.Optional(t.Intersect([IntegerMin25Max10000Schema, t.Unknown()])),
  },
  { description: 'DVB Network Information Table (NIT)' },
)

export const DvbSdtOutputSdtSchema = t.UnionEnum(
  ['SDT_FOLLOW', 'SDT_FOLLOW_IF_PRESENT', 'SDT_MANUAL', 'SDT_NONE'],
  { description: 'Dvb Sdt Output Sdt', default: undefined },
)

export const IntegerMin25Max2000Schema = t.Integer({
  minimum: 25,
  maximum: 2000,
  description: 'Placeholder documentation for __integerMin25Max2000',
})

export const DvbSdtSettingsSchema = t.Object(
  {
    OutputSdt: t.Optional(t.Intersect([DvbSdtOutputSdtSchema, t.Unknown()])),
    RepInterval: t.Optional(t.Intersect([IntegerMin25Max2000Schema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([StringMin1Max256Schema, t.Unknown()])),
    ServiceProviderName: t.Optional(t.Intersect([StringMin1Max256Schema, t.Unknown()])),
  },
  { description: 'DVB Service Description Table (SDT)' },
)

export const IntegerMin1000Max30000Schema = t.Integer({
  minimum: 1000,
  maximum: 30000,
  description: 'Placeholder documentation for __integerMin1000Max30000',
})

export const DvbTdtSettingsSchema = t.Object(
  { RepInterval: t.Optional(t.Intersect([IntegerMin1000Max30000Schema, t.Unknown()])) },
  { description: 'DVB Time and Date Table (SDT)' },
)

export const M2tsEbifControlSchema = t.UnionEnum(['NONE', 'PASSTHROUGH'], {
  description: 'M2ts Ebif Control',
  default: undefined,
})

export const M2tsAudioIntervalSchema = t.UnionEnum(
  ['VIDEO_AND_FIXED_INTERVALS', 'VIDEO_INTERVAL'],
  { description: 'M2ts Audio Interval', default: undefined },
)

export const M2tsEbpPlacementSchema = t.UnionEnum(['VIDEO_AND_AUDIO_PIDS', 'VIDEO_PID'], {
  description: 'M2ts Ebp Placement',
  default: undefined,
})

export const M2tsEsRateInPesSchema = t.UnionEnum(['EXCLUDE', 'INCLUDE'], {
  description: 'M2ts Es Rate In Pes',
  default: undefined,
})

export const DoubleMin0Schema = t.Number({
  format: 'double',
  description: 'Placeholder documentation for __doubleMin0',
})

export const M2tsKlvSchema = t.UnionEnum(['NONE', 'PASSTHROUGH'], {
  description: 'M2ts Klv',
  default: undefined,
})

export const M2tsNielsenId3BehaviorSchema = t.UnionEnum(['NO_PASSTHROUGH', 'PASSTHROUGH'], {
  description: 'M2ts Nielsen Id3 Behavior',
  default: undefined,
})

export const IntegerMin0Max1000Schema = t.Integer({
  minimum: 0,
  maximum: 1000,
  description: 'Placeholder documentation for __integerMin0Max1000',
})

export const M2tsPcrControlSchema = t.UnionEnum(['CONFIGURED_PCR_PERIOD', 'PCR_EVERY_PES_PACKET'], {
  description: 'M2ts Pcr Control',
  default: undefined,
})

export const IntegerMin0Max500Schema = t.Integer({
  minimum: 0,
  maximum: 500,
  description: 'Placeholder documentation for __integerMin0Max500',
})

export const IntegerMin0Max65535Schema = t.Integer({
  minimum: 0,
  maximum: 65535,
  description: 'Placeholder documentation for __integerMin0Max65535',
})

export const M2tsRateModeSchema = t.UnionEnum(['CBR', 'VBR'], {
  description: 'M2ts Rate Mode',
  default: undefined,
})

export const M2tsScte35ControlSchema = t.UnionEnum(['NONE', 'PASSTHROUGH'], {
  description: 'M2ts Scte35 Control',
  default: undefined,
})

export const M2tsSegmentationMarkersSchema = t.UnionEnum(
  ['EBP', 'EBP_LEGACY', 'NONE', 'PSI_SEGSTART', 'RAI_ADAPT', 'RAI_SEGSTART'],
  { description: 'M2ts Segmentation Markers', default: undefined },
)

export const M2tsSegmentationStyleSchema = t.UnionEnum(['MAINTAIN_CADENCE', 'RESET_CADENCE'], {
  description: 'M2ts Segmentation Style',
  default: undefined,
})

export const DoubleMin1Schema = t.Number({
  format: 'double',
  description: 'Placeholder documentation for __doubleMin1',
})

export const M2tsTimedMetadataBehaviorSchema = t.UnionEnum(['NO_PASSTHROUGH', 'PASSTHROUGH'], {
  description: 'M2ts Timed Metadata Behavior',
  default: undefined,
})

export const DoubleMin0Max5000Schema = t.Number({
  format: 'double',
  description: 'Placeholder documentation for __doubleMin0Max5000',
})

export const M2tsSettingsSchema = t.Object(
  {
    AbsentInputAudioBehavior: t.Optional(
      t.Intersect([M2tsAbsentInputAudioBehaviorSchema, t.Unknown()]),
    ),
    Arib: t.Optional(t.Intersect([M2tsAribSchema, t.Unknown()])),
    AribCaptionsPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AribCaptionsPidControl: t.Optional(
      t.Intersect([M2tsAribCaptionsPidControlSchema, t.Unknown()]),
    ),
    AudioBufferModel: t.Optional(t.Intersect([M2tsAudioBufferModelSchema, t.Unknown()])),
    AudioFramesPerPes: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    AudioPids: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AudioStreamType: t.Optional(t.Intersect([M2tsAudioStreamTypeSchema, t.Unknown()])),
    Bitrate: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    BufferModel: t.Optional(t.Intersect([M2tsBufferModelSchema, t.Unknown()])),
    CcDescriptor: t.Optional(t.Intersect([M2tsCcDescriptorSchema, t.Unknown()])),
    DvbNitSettings: t.Optional(t.Intersect([DvbNitSettingsSchema, t.Unknown()])),
    DvbSdtSettings: t.Optional(t.Intersect([DvbSdtSettingsSchema, t.Unknown()])),
    DvbSubPids: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DvbTdtSettings: t.Optional(t.Intersect([DvbTdtSettingsSchema, t.Unknown()])),
    DvbTeletextPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ebif: t.Optional(t.Intersect([M2tsEbifControlSchema, t.Unknown()])),
    EbpAudioInterval: t.Optional(t.Intersect([M2tsAudioIntervalSchema, t.Unknown()])),
    EbpLookaheadMs: t.Optional(t.Intersect([IntegerMin0Max10000Schema, t.Unknown()])),
    EbpPlacement: t.Optional(t.Intersect([M2tsEbpPlacementSchema, t.Unknown()])),
    EcmPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EsRateInPes: t.Optional(t.Intersect([M2tsEsRateInPesSchema, t.Unknown()])),
    EtvPlatformPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EtvSignalPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FragmentTime: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    Klv: t.Optional(t.Intersect([M2tsKlvSchema, t.Unknown()])),
    KlvDataPids: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NielsenId3Behavior: t.Optional(t.Intersect([M2tsNielsenId3BehaviorSchema, t.Unknown()])),
    NullPacketBitrate: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    PatInterval: t.Optional(t.Intersect([IntegerMin0Max1000Schema, t.Unknown()])),
    PcrControl: t.Optional(t.Intersect([M2tsPcrControlSchema, t.Unknown()])),
    PcrPeriod: t.Optional(t.Intersect([IntegerMin0Max500Schema, t.Unknown()])),
    PcrPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PmtInterval: t.Optional(t.Intersect([IntegerMin0Max1000Schema, t.Unknown()])),
    PmtPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProgramNum: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    RateMode: t.Optional(t.Intersect([M2tsRateModeSchema, t.Unknown()])),
    Scte27Pids: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Scte35Control: t.Optional(t.Intersect([M2tsScte35ControlSchema, t.Unknown()])),
    Scte35Pid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentationMarkers: t.Optional(t.Intersect([M2tsSegmentationMarkersSchema, t.Unknown()])),
    SegmentationStyle: t.Optional(t.Intersect([M2tsSegmentationStyleSchema, t.Unknown()])),
    SegmentationTime: t.Optional(t.Intersect([DoubleMin1Schema, t.Unknown()])),
    TimedMetadataBehavior: t.Optional(t.Intersect([M2tsTimedMetadataBehaviorSchema, t.Unknown()])),
    TimedMetadataPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransportStreamId: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    VideoPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Scte35PrerollPullupMilliseconds: t.Optional(
      t.Intersect([DoubleMin0Max5000Schema, t.Unknown()]),
    ),
  },
  { description: 'M2ts Settings' },
)

export const RawSettingsSchema = t.Object({}, { description: 'Raw Settings' })

export const ArchiveContainerSettingsSchema = t.Object(
  {
    M2tsSettings: t.Optional(t.Intersect([M2tsSettingsSchema, t.Unknown()])),
    RawSettings: t.Optional(t.Intersect([RawSettingsSchema, t.Unknown()])),
  },
  { description: 'Archive Container Settings' },
)

export const ArchiveOutputSettingsSchema = t.Object(
  {
    ContainerSettings: t.Intersect([ArchiveContainerSettingsSchema, t.Unknown()]),
    Extension: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NameModifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Archive Output Settings' },
)

export const FrameCaptureOutputSettingsSchema = t.Object(
  { NameModifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Frame Capture Output Settings' },
)

export const HlsH265PackagingTypeSchema = t.UnionEnum(['HEV1', 'HVC1'], {
  description: 'Hls H265 Packaging Type',
  default: undefined,
})

export const AudioOnlyHlsTrackTypeSchema = t.UnionEnum(
  [
    'ALTERNATE_AUDIO_AUTO_SELECT',
    'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT',
    'ALTERNATE_AUDIO_NOT_AUTO_SELECT',
    'AUDIO_ONLY_VARIANT_STREAM',
  ],
  { description: 'Audio Only Hls Track Type', default: undefined },
)

export const AudioOnlyHlsSegmentTypeSchema = t.UnionEnum(['AAC', 'FMP4'], {
  description: 'Audio Only Hls Segment Type',
  default: undefined,
})

export const AudioOnlyHlsSettingsSchema = t.Object(
  {
    AudioGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AudioOnlyImage: t.Optional(t.Intersect([InputLocationSchema, t.Unknown()])),
    AudioTrackType: t.Optional(t.Intersect([AudioOnlyHlsTrackTypeSchema, t.Unknown()])),
    SegmentType: t.Optional(t.Intersect([AudioOnlyHlsSegmentTypeSchema, t.Unknown()])),
  },
  { description: 'Audio Only Hls Settings' },
)

export const Fmp4NielsenId3BehaviorSchema = t.UnionEnum(['NO_PASSTHROUGH', 'PASSTHROUGH'], {
  description: 'Fmp4 Nielsen Id3 Behavior',
  default: undefined,
})

export const Fmp4TimedMetadataBehaviorSchema = t.UnionEnum(['NO_PASSTHROUGH', 'PASSTHROUGH'], {
  description: 'Fmp4 Timed Metadata Behavior',
  default: undefined,
})

export const Fmp4HlsSettingsSchema = t.Object(
  {
    AudioRenditionSets: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NielsenId3Behavior: t.Optional(t.Intersect([Fmp4NielsenId3BehaviorSchema, t.Unknown()])),
    TimedMetadataBehavior: t.Optional(t.Intersect([Fmp4TimedMetadataBehaviorSchema, t.Unknown()])),
  },
  { description: 'Fmp4 Hls Settings' },
)

export const FrameCaptureHlsSettingsSchema = t.Object(
  {},
  { description: 'Frame Capture Hls Settings' },
)

export const M3u8NielsenId3BehaviorSchema = t.UnionEnum(['NO_PASSTHROUGH', 'PASSTHROUGH'], {
  description: 'M3u8 Nielsen Id3 Behavior',
  default: undefined,
})

export const M3u8PcrControlSchema = t.UnionEnum(['CONFIGURED_PCR_PERIOD', 'PCR_EVERY_PES_PACKET'], {
  description: 'M3u8 Pcr Control',
  default: undefined,
})

export const M3u8Scte35BehaviorSchema = t.UnionEnum(['NO_PASSTHROUGH', 'PASSTHROUGH'], {
  description: 'M3u8 Scte35 Behavior',
  default: undefined,
})

export const M3u8TimedMetadataBehaviorSchema = t.UnionEnum(['NO_PASSTHROUGH', 'PASSTHROUGH'], {
  description: 'M3u8 Timed Metadata Behavior',
  default: undefined,
})

export const M3u8SettingsSchema = t.Object(
  {
    AudioFramesPerPes: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    AudioPids: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EcmPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NielsenId3Behavior: t.Optional(t.Intersect([M3u8NielsenId3BehaviorSchema, t.Unknown()])),
    PatInterval: t.Optional(t.Intersect([IntegerMin0Max1000Schema, t.Unknown()])),
    PcrControl: t.Optional(t.Intersect([M3u8PcrControlSchema, t.Unknown()])),
    PcrPeriod: t.Optional(t.Intersect([IntegerMin0Max500Schema, t.Unknown()])),
    PcrPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PmtInterval: t.Optional(t.Intersect([IntegerMin0Max1000Schema, t.Unknown()])),
    PmtPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProgramNum: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    Scte35Behavior: t.Optional(t.Intersect([M3u8Scte35BehaviorSchema, t.Unknown()])),
    Scte35Pid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimedMetadataBehavior: t.Optional(t.Intersect([M3u8TimedMetadataBehaviorSchema, t.Unknown()])),
    TimedMetadataPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransportStreamId: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    VideoPid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Settings information for the .m3u8 container' },
)

export const StandardHlsSettingsSchema = t.Object(
  {
    AudioRenditionSets: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    M3u8Settings: t.Intersect([M3u8SettingsSchema, t.Unknown()]),
  },
  { description: 'Standard Hls Settings' },
)

export const HlsSettingsSchema = t.Object(
  {
    AudioOnlyHlsSettings: t.Optional(t.Intersect([AudioOnlyHlsSettingsSchema, t.Unknown()])),
    Fmp4HlsSettings: t.Optional(t.Intersect([Fmp4HlsSettingsSchema, t.Unknown()])),
    FrameCaptureHlsSettings: t.Optional(t.Intersect([FrameCaptureHlsSettingsSchema, t.Unknown()])),
    StandardHlsSettings: t.Optional(t.Intersect([StandardHlsSettingsSchema, t.Unknown()])),
  },
  { description: 'Hls Settings' },
)

export const HlsOutputSettingsSchema = t.Object(
  {
    H265PackagingType: t.Optional(t.Intersect([HlsH265PackagingTypeSchema, t.Unknown()])),
    HlsSettings: t.Intersect([HlsSettingsSchema, t.Unknown()]),
    NameModifier: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
    SegmentModifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Hls Output Settings' },
)

export const MediaPackageOutputSettingsSchema = t.Object(
  {},
  { description: 'Media Package Output Settings' },
)

export const MsSmoothH265PackagingTypeSchema = t.UnionEnum(['HEV1', 'HVC1'], {
  description: 'Ms Smooth H265 Packaging Type',
  default: undefined,
})

export const MsSmoothOutputSettingsSchema = t.Object(
  {
    H265PackagingType: t.Optional(t.Intersect([MsSmoothH265PackagingTypeSchema, t.Unknown()])),
    NameModifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Ms Smooth Output Settings' },
)

export const MultiplexOutputSettingsSchema = t.Object(
  { Destination: t.Intersect([OutputLocationRefSchema, t.Unknown()]) },
  { description: 'Multiplex Output Settings' },
)

export const RtmpOutputCertificateModeSchema = t.UnionEnum(['SELF_SIGNED', 'VERIFY_AUTHENTICITY'], {
  description: 'Rtmp Output Certificate Mode',
  default: undefined,
})

export const RtmpOutputSettingsSchema = t.Object(
  {
    CertificateMode: t.Optional(t.Intersect([RtmpOutputCertificateModeSchema, t.Unknown()])),
    ConnectionRetryInterval: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    Destination: t.Intersect([OutputLocationRefSchema, t.Unknown()]),
    NumRetries: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
  },
  { description: 'Rtmp Output Settings' },
)

export const UdpContainerSettingsSchema = t.Object(
  { M2tsSettings: t.Optional(t.Intersect([M2tsSettingsSchema, t.Unknown()])) },
  { description: 'Udp Container Settings' },
)

export const IntegerMin4Max20Schema = t.Integer({
  minimum: 4,
  maximum: 20,
  description: 'Placeholder documentation for __integerMin4Max20',
})

export const FecOutputIncludeFecSchema = t.UnionEnum(['COLUMN', 'COLUMN_AND_ROW'], {
  description: 'Fec Output Include Fec',
  default: undefined,
})

export const IntegerMin1Max20Schema = t.Integer({
  minimum: 1,
  maximum: 20,
  description: 'Placeholder documentation for __integerMin1Max20',
})

export const FecOutputSettingsSchema = t.Object(
  {
    ColumnDepth: t.Optional(t.Intersect([IntegerMin4Max20Schema, t.Unknown()])),
    IncludeFec: t.Optional(t.Intersect([FecOutputIncludeFecSchema, t.Unknown()])),
    RowLength: t.Optional(t.Intersect([IntegerMin1Max20Schema, t.Unknown()])),
  },
  { description: 'Fec Output Settings' },
)

export const UdpOutputSettingsSchema = t.Object(
  {
    BufferMsec: t.Optional(t.Intersect([IntegerMin0Max10000Schema, t.Unknown()])),
    ContainerSettings: t.Intersect([UdpContainerSettingsSchema, t.Unknown()]),
    Destination: t.Intersect([OutputLocationRefSchema, t.Unknown()]),
    FecOutputSettings: t.Optional(t.Intersect([FecOutputSettingsSchema, t.Unknown()])),
  },
  { description: 'Udp Output Settings' },
)

export const OutputSettingsSchema = t.Object(
  {
    ArchiveOutputSettings: t.Optional(t.Intersect([ArchiveOutputSettingsSchema, t.Unknown()])),
    FrameCaptureOutputSettings: t.Optional(
      t.Intersect([FrameCaptureOutputSettingsSchema, t.Unknown()]),
    ),
    HlsOutputSettings: t.Optional(t.Intersect([HlsOutputSettingsSchema, t.Unknown()])),
    MediaPackageOutputSettings: t.Optional(
      t.Intersect([MediaPackageOutputSettingsSchema, t.Unknown()]),
    ),
    MsSmoothOutputSettings: t.Optional(t.Intersect([MsSmoothOutputSettingsSchema, t.Unknown()])),
    MultiplexOutputSettings: t.Optional(t.Intersect([MultiplexOutputSettingsSchema, t.Unknown()])),
    RtmpOutputSettings: t.Optional(t.Intersect([RtmpOutputSettingsSchema, t.Unknown()])),
    UdpOutputSettings: t.Optional(t.Intersect([UdpOutputSettingsSchema, t.Unknown()])),
  },
  { description: 'Output Settings' },
)

export const OutputSchema = t.Object(
  {
    AudioDescriptionNames: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    CaptionDescriptionNames: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    OutputName: t.Optional(t.Intersect([StringMin1Max255Schema, t.Unknown()])),
    OutputSettings: t.Intersect([OutputSettingsSchema, t.Unknown()]),
    VideoDescriptionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Output settings. There can be multiple outputs within a group.' },
)

export const ListOfOutputSchema = t.Array(OutputSchema, {
  description: 'Placeholder documentation for __listOfOutput',
})

export const OutputGroupSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringMax32Schema, t.Unknown()])),
    OutputGroupSettings: t.Intersect([OutputGroupSettingsSchema, t.Unknown()]),
    Outputs: t.Intersect([ListOfOutputSchema, t.Unknown()]),
  },
  {
    description:
      'Output groups for this Live Event. Output groups contain information about where streams should be distributed.',
  },
)

export const ListOfOutputGroupSchema = t.Array(OutputGroupSchema, {
  description: 'Placeholder documentation for __listOfOutputGroup',
})

export const TimecodeConfigSourceSchema = t.UnionEnum(['EMBEDDED', 'SYSTEMCLOCK', 'ZEROBASED'], {
  description: 'Timecode Config Source',
  default: undefined,
})

export const IntegerMin1Max1000000Schema = t.Integer({
  minimum: 1,
  maximum: 1000000,
  description: 'Placeholder documentation for __integerMin1Max1000000',
})

export const TimecodeConfigSchema = t.Object(
  {
    Source: t.Intersect([TimecodeConfigSourceSchema, t.Unknown()]),
    SyncThreshold: t.Optional(t.Intersect([IntegerMin1Max1000000Schema, t.Unknown()])),
  },
  { description: 'Timecode Config' },
)

export const IntegerMin1Max3600000Schema = t.Integer({
  minimum: 1,
  maximum: 3600000,
  description: 'Placeholder documentation for __integerMin1Max3600000',
})

export const FrameCaptureIntervalUnitSchema = t.UnionEnum(['MILLISECONDS', 'SECONDS'], {
  description: 'Frame Capture Interval Unit',
  default: undefined,
})

export const TimecodeBurninFontSizeSchema = t.UnionEnum(
  ['EXTRA_SMALL_10', 'LARGE_48', 'MEDIUM_32', 'SMALL_16'],
  { description: 'Timecode Burnin Font Size', default: undefined },
)

export const TimecodeBurninPositionSchema = t.UnionEnum(
  [
    'BOTTOM_CENTER',
    'BOTTOM_LEFT',
    'BOTTOM_RIGHT',
    'MIDDLE_CENTER',
    'MIDDLE_LEFT',
    'MIDDLE_RIGHT',
    'TOP_CENTER',
    'TOP_LEFT',
    'TOP_RIGHT',
  ],
  { description: 'Timecode Burnin Position', default: undefined },
)

export const TimecodeBurninSettingsSchema = t.Object(
  {
    FontSize: t.Intersect([TimecodeBurninFontSizeSchema, t.Unknown()]),
    Position: t.Intersect([TimecodeBurninPositionSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([StringMax255Schema, t.Unknown()])),
  },
  { description: 'Timecode Burnin Settings' },
)

export const FrameCaptureSettingsSchema = t.Object(
  {
    CaptureInterval: t.Optional(t.Intersect([IntegerMin1Max3600000Schema, t.Unknown()])),
    CaptureIntervalUnits: t.Optional(t.Intersect([FrameCaptureIntervalUnitSchema, t.Unknown()])),
    TimecodeBurninSettings: t.Optional(t.Intersect([TimecodeBurninSettingsSchema, t.Unknown()])),
  },
  { description: 'Frame Capture Settings' },
)

export const H264AdaptiveQuantizationSchema = t.UnionEnum(
  ['AUTO', 'HIGH', 'HIGHER', 'LOW', 'MAX', 'MEDIUM', 'OFF'],
  { description: 'H264 Adaptive Quantization', default: undefined },
)

export const AfdSignalingSchema = t.UnionEnum(['AUTO', 'FIXED', 'NONE'], {
  description: 'Afd Signaling',
  default: undefined,
})

export const IntegerMin1000Schema = t.Integer({
  minimum: 1000,
  maximum: 9007199254740991,
  description: 'Placeholder documentation for __integerMin1000',
})

export const H264ColorMetadataSchema = t.UnionEnum(['IGNORE', 'INSERT'], {
  description: 'H264 Color Metadata',
  default: undefined,
})

export const ColorSpacePassthroughSettingsSchema = t.Object(
  {},
  { description: 'Passthrough applies no color space conversion to the output' },
)

export const Rec601SettingsSchema = t.Object({}, { description: 'Rec601 Settings' })

export const Rec709SettingsSchema = t.Object({}, { description: 'Rec709 Settings' })

export const H264ColorSpaceSettingsSchema = t.Object(
  {
    ColorSpacePassthroughSettings: t.Optional(
      t.Intersect([ColorSpacePassthroughSettingsSchema, t.Unknown()]),
    ),
    Rec601Settings: t.Optional(t.Intersect([Rec601SettingsSchema, t.Unknown()])),
    Rec709Settings: t.Optional(t.Intersect([Rec709SettingsSchema, t.Unknown()])),
  },
  { description: 'H264 Color Space Settings' },
)

export const H264EntropyEncodingSchema = t.UnionEnum(['CABAC', 'CAVLC'], {
  description: 'H264 Entropy Encoding',
  default: undefined,
})

export const TemporalFilterPostFilterSharpeningSchema = t.UnionEnum(
  ['AUTO', 'DISABLED', 'ENABLED'],
  { description: 'Temporal Filter Post Filter Sharpening', default: undefined },
)

export const TemporalFilterStrengthSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Temporal Filter Strength', default: undefined },
)

export const TemporalFilterSettingsSchema = t.Object(
  {
    PostFilterSharpening: t.Optional(
      t.Intersect([TemporalFilterPostFilterSharpeningSchema, t.Unknown()]),
    ),
    Strength: t.Optional(t.Intersect([TemporalFilterStrengthSchema, t.Unknown()])),
  },
  { description: 'Temporal Filter Settings' },
)

export const H264FilterSettingsSchema = t.Object(
  { TemporalFilterSettings: t.Optional(t.Intersect([TemporalFilterSettingsSchema, t.Unknown()])) },
  { description: 'H264 Filter Settings' },
)

export const FixedAfdSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Fixed Afd', default: undefined },
)

export const H264FlickerAqSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'H264 Flicker Aq',
  default: undefined,
})

export const H264ForceFieldPicturesSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'H264 Force Field Pictures',
  default: undefined,
})

export const H264FramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description: 'H264 Framerate Control',
  default: undefined,
})

export const H264GopBReferenceSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'H264 Gop BReference',
  default: undefined,
})

export const H264GopSizeUnitsSchema = t.UnionEnum(['FRAMES', 'SECONDS'], {
  description: 'H264 Gop Size Units',
  default: undefined,
})

export const H264LevelSchema = t.UnionEnum(
  [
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
  ],
  { description: 'H264 Level', default: undefined },
)

export const H264LookAheadRateControlSchema = t.UnionEnum(['HIGH', 'LOW', 'MEDIUM'], {
  description: 'H264 Look Ahead Rate Control',
  default: undefined,
})

export const IntegerMin0Max30Schema = t.Integer({
  minimum: 0,
  maximum: 30,
  description: 'Placeholder documentation for __integerMin0Max30',
})

export const IntegerMin1Max6Schema = t.Integer({
  minimum: 1,
  maximum: 6,
  description: 'Placeholder documentation for __integerMin1Max6',
})

export const H264ParControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description: 'H264 Par Control',
  default: undefined,
})

export const H264ProfileSchema = t.UnionEnum(
  ['BASELINE', 'HIGH', 'HIGH_10BIT', 'HIGH_422', 'HIGH_422_10BIT', 'MAIN'],
  { description: 'H264 Profile', default: undefined },
)

export const H264QualityLevelSchema = t.UnionEnum(['ENHANCED_QUALITY', 'STANDARD_QUALITY'], {
  description: 'H264 Quality Level',
  default: undefined,
})

export const IntegerMin1Max10Schema = t.Integer({
  minimum: 1,
  maximum: 10,
  description: 'Placeholder documentation for __integerMin1Max10',
})

export const H264RateControlModeSchema = t.UnionEnum(['CBR', 'MULTIPLEX', 'QVBR', 'VBR'], {
  description: 'H264 Rate Control Mode',
  default: undefined,
})

export const H264ScanTypeSchema = t.UnionEnum(['INTERLACED', 'PROGRESSIVE'], {
  description: 'H264 Scan Type',
  default: undefined,
})

export const H264SceneChangeDetectSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'H264 Scene Change Detect',
  default: undefined,
})

export const IntegerMin1Max32Schema = t.Integer({
  minimum: 1,
  maximum: 32,
  description: 'Placeholder documentation for __integerMin1Max32',
})

export const IntegerMin0Max128Schema = t.Integer({
  minimum: 0,
  maximum: 128,
  description: 'Placeholder documentation for __integerMin0Max128',
})

export const H264SpatialAqSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'H264 Spatial Aq',
  default: undefined,
})

export const H264SubGopLengthSchema = t.UnionEnum(['DYNAMIC', 'FIXED'], {
  description: 'H264 Sub Gop Length',
  default: undefined,
})

export const H264SyntaxSchema = t.UnionEnum(['DEFAULT', 'RP2027'], {
  description: 'H264 Syntax',
  default: undefined,
})

export const H264TemporalAqSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'H264 Temporal Aq',
  default: undefined,
})

export const H264TimecodeInsertionBehaviorSchema = t.UnionEnum(['DISABLED', 'PIC_TIMING_SEI'], {
  description: 'H264 Timecode Insertion Behavior',
  default: undefined,
})

export const H264SettingsSchema = t.Object(
  {
    AdaptiveQuantization: t.Optional(t.Intersect([H264AdaptiveQuantizationSchema, t.Unknown()])),
    AfdSignaling: t.Optional(t.Intersect([AfdSignalingSchema, t.Unknown()])),
    Bitrate: t.Optional(t.Intersect([IntegerMin1000Schema, t.Unknown()])),
    BufFillPct: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    BufSize: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    ColorMetadata: t.Optional(t.Intersect([H264ColorMetadataSchema, t.Unknown()])),
    ColorSpaceSettings: t.Optional(t.Intersect([H264ColorSpaceSettingsSchema, t.Unknown()])),
    EntropyEncoding: t.Optional(t.Intersect([H264EntropyEncodingSchema, t.Unknown()])),
    FilterSettings: t.Optional(t.Intersect([H264FilterSettingsSchema, t.Unknown()])),
    FixedAfd: t.Optional(t.Intersect([FixedAfdSchema, t.Unknown()])),
    FlickerAq: t.Optional(t.Intersect([H264FlickerAqSchema, t.Unknown()])),
    ForceFieldPictures: t.Optional(t.Intersect([H264ForceFieldPicturesSchema, t.Unknown()])),
    FramerateControl: t.Optional(t.Intersect([H264FramerateControlSchema, t.Unknown()])),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    GopBReference: t.Optional(t.Intersect([H264GopBReferenceSchema, t.Unknown()])),
    GopClosedCadence: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    GopNumBFrames: t.Optional(t.Intersect([IntegerMin0Max7Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    GopSizeUnits: t.Optional(t.Intersect([H264GopSizeUnitsSchema, t.Unknown()])),
    Level: t.Optional(t.Intersect([H264LevelSchema, t.Unknown()])),
    LookAheadRateControl: t.Optional(t.Intersect([H264LookAheadRateControlSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerMin1000Schema, t.Unknown()])),
    MinIInterval: t.Optional(t.Intersect([IntegerMin0Max30Schema, t.Unknown()])),
    NumRefFrames: t.Optional(t.Intersect([IntegerMin1Max6Schema, t.Unknown()])),
    ParControl: t.Optional(t.Intersect([H264ParControlSchema, t.Unknown()])),
    ParDenominator: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    ParNumerator: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    Profile: t.Optional(t.Intersect([H264ProfileSchema, t.Unknown()])),
    QualityLevel: t.Optional(t.Intersect([H264QualityLevelSchema, t.Unknown()])),
    QvbrQualityLevel: t.Optional(t.Intersect([IntegerMin1Max10Schema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([H264RateControlModeSchema, t.Unknown()])),
    ScanType: t.Optional(t.Intersect([H264ScanTypeSchema, t.Unknown()])),
    SceneChangeDetect: t.Optional(t.Intersect([H264SceneChangeDetectSchema, t.Unknown()])),
    Slices: t.Optional(t.Intersect([IntegerMin1Max32Schema, t.Unknown()])),
    Softness: t.Optional(t.Intersect([IntegerMin0Max128Schema, t.Unknown()])),
    SpatialAq: t.Optional(t.Intersect([H264SpatialAqSchema, t.Unknown()])),
    SubgopLength: t.Optional(t.Intersect([H264SubGopLengthSchema, t.Unknown()])),
    Syntax: t.Optional(t.Intersect([H264SyntaxSchema, t.Unknown()])),
    TemporalAq: t.Optional(t.Intersect([H264TemporalAqSchema, t.Unknown()])),
    TimecodeInsertion: t.Optional(t.Intersect([H264TimecodeInsertionBehaviorSchema, t.Unknown()])),
    TimecodeBurninSettings: t.Optional(t.Intersect([TimecodeBurninSettingsSchema, t.Unknown()])),
  },
  { description: 'H264 Settings' },
)

export const H265AdaptiveQuantizationSchema = t.UnionEnum(
  ['AUTO', 'HIGH', 'HIGHER', 'LOW', 'MAX', 'MEDIUM', 'OFF'],
  { description: 'H265 Adaptive Quantization', default: undefined },
)

export const H265AlternativeTransferFunctionSchema = t.UnionEnum(['INSERT', 'OMIT'], {
  description: 'H265 Alternative Transfer Function',
  default: undefined,
})

export const IntegerMin100000Max40000000Schema = t.Integer({
  minimum: 100000,
  maximum: 40000000,
  description: 'Placeholder documentation for __integerMin100000Max40000000',
})

export const IntegerMin100000Max80000000Schema = t.Integer({
  minimum: 100000,
  maximum: 80000000,
  description: 'Placeholder documentation for __integerMin100000Max80000000',
})

export const H265ColorMetadataSchema = t.UnionEnum(['IGNORE', 'INSERT'], {
  description: 'H265 Color Metadata',
  default: undefined,
})

export const DolbyVision81SettingsSchema = t.Object({}, { description: 'Dolby Vision81 Settings' })

export const IntegerMin0Max32768Schema = t.Integer({
  minimum: 0,
  maximum: 32768,
  description: 'Placeholder documentation for __integerMin0Max32768',
})

export const Hdr10SettingsSchema = t.Object(
  {
    MaxCll: t.Optional(t.Intersect([IntegerMin0Max32768Schema, t.Unknown()])),
    MaxFall: t.Optional(t.Intersect([IntegerMin0Max32768Schema, t.Unknown()])),
  },
  { description: 'Hdr10 Settings' },
)

export const H265ColorSpaceSettingsSchema = t.Object(
  {
    ColorSpacePassthroughSettings: t.Optional(
      t.Intersect([ColorSpacePassthroughSettingsSchema, t.Unknown()]),
    ),
    DolbyVision81Settings: t.Optional(t.Intersect([DolbyVision81SettingsSchema, t.Unknown()])),
    Hdr10Settings: t.Optional(t.Intersect([Hdr10SettingsSchema, t.Unknown()])),
    Rec601Settings: t.Optional(t.Intersect([Rec601SettingsSchema, t.Unknown()])),
    Rec709Settings: t.Optional(t.Intersect([Rec709SettingsSchema, t.Unknown()])),
  },
  { description: 'H265 Color Space Settings' },
)

export const H265FilterSettingsSchema = t.Object(
  { TemporalFilterSettings: t.Optional(t.Intersect([TemporalFilterSettingsSchema, t.Unknown()])) },
  { description: 'H265 Filter Settings' },
)

export const H265FlickerAqSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'H265 Flicker Aq',
  default: undefined,
})

export const IntegerMin1Max3003Schema = t.Integer({
  minimum: 1,
  maximum: 3003,
  description: 'Placeholder documentation for __integerMin1Max3003',
})

export const H265GopSizeUnitsSchema = t.UnionEnum(['FRAMES', 'SECONDS'], {
  description: 'H265 Gop Size Units',
  default: undefined,
})

export const H265LevelSchema = t.UnionEnum(
  [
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
  ],
  { description: 'H265 Level', default: undefined },
)

export const H265LookAheadRateControlSchema = t.UnionEnum(['HIGH', 'LOW', 'MEDIUM'], {
  description: 'H265 Look Ahead Rate Control',
  default: undefined,
})

export const H265ProfileSchema = t.UnionEnum(['MAIN', 'MAIN_10BIT'], {
  description: 'H265 Profile',
  default: undefined,
})

export const H265RateControlModeSchema = t.UnionEnum(['CBR', 'MULTIPLEX', 'QVBR'], {
  description: 'H265 Rate Control Mode',
  default: undefined,
})

export const H265ScanTypeSchema = t.UnionEnum(['INTERLACED', 'PROGRESSIVE'], {
  description: 'H265 Scan Type',
  default: undefined,
})

export const H265SceneChangeDetectSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'H265 Scene Change Detect',
  default: undefined,
})

export const H265TierSchema = t.UnionEnum(['HIGH', 'MAIN'], {
  description: 'H265 Tier',
  default: undefined,
})

export const H265TimecodeInsertionBehaviorSchema = t.UnionEnum(['DISABLED', 'PIC_TIMING_SEI'], {
  description: 'H265 Timecode Insertion Behavior',
  default: undefined,
})

export const H265SettingsSchema = t.Object(
  {
    AdaptiveQuantization: t.Optional(t.Intersect([H265AdaptiveQuantizationSchema, t.Unknown()])),
    AfdSignaling: t.Optional(t.Intersect([AfdSignalingSchema, t.Unknown()])),
    AlternativeTransferFunction: t.Optional(
      t.Intersect([H265AlternativeTransferFunctionSchema, t.Unknown()]),
    ),
    Bitrate: t.Optional(t.Intersect([IntegerMin100000Max40000000Schema, t.Unknown()])),
    BufSize: t.Optional(t.Intersect([IntegerMin100000Max80000000Schema, t.Unknown()])),
    ColorMetadata: t.Optional(t.Intersect([H265ColorMetadataSchema, t.Unknown()])),
    ColorSpaceSettings: t.Optional(t.Intersect([H265ColorSpaceSettingsSchema, t.Unknown()])),
    FilterSettings: t.Optional(t.Intersect([H265FilterSettingsSchema, t.Unknown()])),
    FixedAfd: t.Optional(t.Intersect([FixedAfdSchema, t.Unknown()])),
    FlickerAq: t.Optional(t.Intersect([H265FlickerAqSchema, t.Unknown()])),
    FramerateDenominator: t.Intersect([IntegerMin1Max3003Schema, t.Unknown()]),
    FramerateNumerator: t.Intersect([IntegerMin1Schema, t.Unknown()]),
    GopClosedCadence: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    GopSizeUnits: t.Optional(t.Intersect([H265GopSizeUnitsSchema, t.Unknown()])),
    Level: t.Optional(t.Intersect([H265LevelSchema, t.Unknown()])),
    LookAheadRateControl: t.Optional(t.Intersect([H265LookAheadRateControlSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerMin100000Max40000000Schema, t.Unknown()])),
    MinIInterval: t.Optional(t.Intersect([IntegerMin0Max30Schema, t.Unknown()])),
    ParDenominator: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    ParNumerator: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    Profile: t.Optional(t.Intersect([H265ProfileSchema, t.Unknown()])),
    QvbrQualityLevel: t.Optional(t.Intersect([IntegerMin1Max10Schema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([H265RateControlModeSchema, t.Unknown()])),
    ScanType: t.Optional(t.Intersect([H265ScanTypeSchema, t.Unknown()])),
    SceneChangeDetect: t.Optional(t.Intersect([H265SceneChangeDetectSchema, t.Unknown()])),
    Slices: t.Optional(t.Intersect([IntegerMin1Max16Schema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([H265TierSchema, t.Unknown()])),
    TimecodeInsertion: t.Optional(t.Intersect([H265TimecodeInsertionBehaviorSchema, t.Unknown()])),
    TimecodeBurninSettings: t.Optional(t.Intersect([TimecodeBurninSettingsSchema, t.Unknown()])),
  },
  { description: 'H265 Settings' },
)

export const Mpeg2AdaptiveQuantizationSchema = t.UnionEnum(
  ['AUTO', 'HIGH', 'LOW', 'MEDIUM', 'OFF'],
  { description: 'Mpeg2 Adaptive Quantization', default: undefined },
)

export const Mpeg2ColorMetadataSchema = t.UnionEnum(['IGNORE', 'INSERT'], {
  description: 'Mpeg2 Color Metadata',
  default: undefined,
})

export const Mpeg2ColorSpaceSchema = t.UnionEnum(['AUTO', 'PASSTHROUGH'], {
  description: 'Mpeg2 Color Space',
  default: undefined,
})

export const Mpeg2DisplayRatioSchema = t.UnionEnum(['DISPLAYRATIO16X9', 'DISPLAYRATIO4X3'], {
  description: 'Mpeg2 Display Ratio',
  default: undefined,
})

export const Mpeg2FilterSettingsSchema = t.Object(
  { TemporalFilterSettings: t.Optional(t.Intersect([TemporalFilterSettingsSchema, t.Unknown()])) },
  { description: 'Mpeg2 Filter Settings' },
)

export const Mpeg2GopSizeUnitsSchema = t.UnionEnum(['FRAMES', 'SECONDS'], {
  description: 'Mpeg2 Gop Size Units',
  default: undefined,
})

export const Mpeg2ScanTypeSchema = t.UnionEnum(['INTERLACED', 'PROGRESSIVE'], {
  description: 'Mpeg2 Scan Type',
  default: undefined,
})

export const Mpeg2SubGopLengthSchema = t.UnionEnum(['DYNAMIC', 'FIXED'], {
  description: 'Mpeg2 Sub Gop Length',
  default: undefined,
})

export const Mpeg2TimecodeInsertionBehaviorSchema = t.UnionEnum(['DISABLED', 'GOP_TIMECODE'], {
  description: 'Mpeg2 Timecode Insertion Behavior',
  default: undefined,
})

export const Mpeg2SettingsSchema = t.Object(
  {
    AdaptiveQuantization: t.Optional(t.Intersect([Mpeg2AdaptiveQuantizationSchema, t.Unknown()])),
    AfdSignaling: t.Optional(t.Intersect([AfdSignalingSchema, t.Unknown()])),
    ColorMetadata: t.Optional(t.Intersect([Mpeg2ColorMetadataSchema, t.Unknown()])),
    ColorSpace: t.Optional(t.Intersect([Mpeg2ColorSpaceSchema, t.Unknown()])),
    DisplayAspectRatio: t.Optional(t.Intersect([Mpeg2DisplayRatioSchema, t.Unknown()])),
    FilterSettings: t.Optional(t.Intersect([Mpeg2FilterSettingsSchema, t.Unknown()])),
    FixedAfd: t.Optional(t.Intersect([FixedAfdSchema, t.Unknown()])),
    FramerateDenominator: t.Intersect([IntegerMin1Schema, t.Unknown()]),
    FramerateNumerator: t.Intersect([IntegerMin1Schema, t.Unknown()]),
    GopClosedCadence: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    GopNumBFrames: t.Optional(t.Intersect([IntegerMin0Max7Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    GopSizeUnits: t.Optional(t.Intersect([Mpeg2GopSizeUnitsSchema, t.Unknown()])),
    ScanType: t.Optional(t.Intersect([Mpeg2ScanTypeSchema, t.Unknown()])),
    SubgopLength: t.Optional(t.Intersect([Mpeg2SubGopLengthSchema, t.Unknown()])),
    TimecodeInsertion: t.Optional(t.Intersect([Mpeg2TimecodeInsertionBehaviorSchema, t.Unknown()])),
    TimecodeBurninSettings: t.Optional(t.Intersect([TimecodeBurninSettingsSchema, t.Unknown()])),
  },
  { description: 'Mpeg2 Settings' },
)

export const VideoCodecSettingsSchema = t.Object(
  {
    FrameCaptureSettings: t.Optional(t.Intersect([FrameCaptureSettingsSchema, t.Unknown()])),
    H264Settings: t.Optional(t.Intersect([H264SettingsSchema, t.Unknown()])),
    H265Settings: t.Optional(t.Intersect([H265SettingsSchema, t.Unknown()])),
    Mpeg2Settings: t.Optional(t.Intersect([Mpeg2SettingsSchema, t.Unknown()])),
  },
  { description: 'Video Codec Settings' },
)

export const VideoDescriptionRespondToAfdSchema = t.UnionEnum(['NONE', 'PASSTHROUGH', 'RESPOND'], {
  description: 'Video Description Respond To Afd',
  default: undefined,
})

export const VideoDescriptionScalingBehaviorSchema = t.UnionEnum(['DEFAULT', 'STRETCH_TO_OUTPUT'], {
  description: 'Video Description Scaling Behavior',
  default: undefined,
})

export const VideoDescriptionSchema = t.Object(
  {
    CodecSettings: t.Optional(t.Intersect([VideoCodecSettingsSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    RespondToAfd: t.Optional(t.Intersect([VideoDescriptionRespondToAfdSchema, t.Unknown()])),
    ScalingBehavior: t.Optional(t.Intersect([VideoDescriptionScalingBehaviorSchema, t.Unknown()])),
    Sharpness: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Video settings for this stream.' },
)

export const ListOfVideoDescriptionSchema = t.Array(VideoDescriptionSchema, {
  description: 'Placeholder documentation for __listOfVideoDescription',
})

export const EncoderSettingsSchema = t.Object(
  {
    AudioDescriptions: t.Intersect([ListOfAudioDescriptionSchema, t.Unknown()]),
    AvailBlanking: t.Optional(t.Intersect([AvailBlankingSchema, t.Unknown()])),
    AvailConfiguration: t.Optional(t.Intersect([AvailConfigurationSchema, t.Unknown()])),
    BlackoutSlate: t.Optional(t.Intersect([BlackoutSlateSchema, t.Unknown()])),
    CaptionDescriptions: t.Optional(t.Intersect([ListOfCaptionDescriptionSchema, t.Unknown()])),
    FeatureActivations: t.Optional(t.Intersect([FeatureActivationsSchema, t.Unknown()])),
    GlobalConfiguration: t.Optional(t.Intersect([GlobalConfigurationSchema, t.Unknown()])),
    MotionGraphicsConfiguration: t.Optional(
      t.Intersect([MotionGraphicsConfigurationSchema, t.Unknown()]),
    ),
    NielsenConfiguration: t.Optional(t.Intersect([NielsenConfigurationSchema, t.Unknown()])),
    OutputGroups: t.Intersect([ListOfOutputGroupSchema, t.Unknown()]),
    TimecodeConfig: t.Intersect([TimecodeConfigSchema, t.Unknown()]),
    VideoDescriptions: t.Intersect([ListOfVideoDescriptionSchema, t.Unknown()]),
  },
  { description: 'Encoder Settings' },
)

export const AudioSilenceFailoverSettingsSchema = t.Object(
  {
    AudioSelectorName: t.Intersect([StringSchema, t.Unknown()]),
    AudioSilenceThresholdMsec: t.Optional(t.Intersect([IntegerMin1000Schema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for AudioSilenceFailoverSettings' },
)

export const IntegerMin100Schema = t.Integer({
  minimum: 100,
  maximum: 9007199254740991,
  description: 'Placeholder documentation for __integerMin100',
})

export const InputLossFailoverSettingsSchema = t.Object(
  { InputLossThresholdMsec: t.Optional(t.Intersect([IntegerMin100Schema, t.Unknown()])) },
  {
    description:
      'MediaLive will perform a failover if content is not detected in this input for the specified period.',
  },
)

export const DoubleMin0Max1Schema = t.Number({
  format: 'double',
  description: 'Placeholder documentation for __doubleMin0Max1',
})

export const VideoBlackFailoverSettingsSchema = t.Object(
  {
    BlackDetectThreshold: t.Optional(t.Intersect([DoubleMin0Max1Schema, t.Unknown()])),
    VideoBlackThresholdMsec: t.Optional(t.Intersect([IntegerMin1000Schema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for VideoBlackFailoverSettings' },
)

export const FailoverConditionSettingsSchema = t.Object(
  {
    AudioSilenceSettings: t.Optional(
      t.Intersect([AudioSilenceFailoverSettingsSchema, t.Unknown()]),
    ),
    InputLossSettings: t.Optional(t.Intersect([InputLossFailoverSettingsSchema, t.Unknown()])),
    VideoBlackSettings: t.Optional(t.Intersect([VideoBlackFailoverSettingsSchema, t.Unknown()])),
  },
  { description: 'Settings for one failover condition.' },
)

export const FailoverConditionSchema = t.Object(
  {
    FailoverConditionSettings: t.Optional(
      t.Intersect([FailoverConditionSettingsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Failover Condition settings. There can be multiple failover conditions inside AutomaticInputFailoverSettings.',
  },
)

export const ListOfFailoverConditionSchema = t.Array(FailoverConditionSchema, {
  description: 'Placeholder documentation for __listOfFailoverCondition',
})

export const InputPreferenceSchema = t.UnionEnum(
  ['EQUAL_INPUT_PREFERENCE', 'PRIMARY_INPUT_PREFERRED'],
  {
    description:
      'Input preference when deciding which input to make active when a previously failed input has recovered.\nIf \\"EQUAL_INPUT_PREFERENCE\\", then the active input will stay active as long as it is healthy.\nIf \\"PRIMARY_INPUT_PREFERRED\\", then always switch back to the primary input when it is healthy.\n',
    default: undefined,
  },
)

export const AutomaticInputFailoverSettingsSchema = t.Object(
  {
    ErrorClearTimeMsec: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    FailoverConditions: t.Optional(t.Intersect([ListOfFailoverConditionSchema, t.Unknown()])),
    InputPreference: t.Optional(t.Intersect([InputPreferenceSchema, t.Unknown()])),
    SecondaryInputId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The settings for Automatic Input Failover.' },
)

export const AudioHlsRenditionSelectionSchema = t.Object(
  {
    GroupId: t.Intersect([StringMin1Schema, t.Unknown()]),
    Name: t.Intersect([StringMin1Schema, t.Unknown()]),
  },
  { description: 'Audio Hls Rendition Selection' },
)

export const AudioLanguageSelectionPolicySchema = t.UnionEnum(['LOOSE', 'STRICT'], {
  description: 'Audio Language Selection Policy',
  default: undefined,
})

export const AudioLanguageSelectionSchema = t.Object(
  {
    LanguageCode: t.Intersect([StringSchema, t.Unknown()]),
    LanguageSelectionPolicy: t.Optional(
      t.Intersect([AudioLanguageSelectionPolicySchema, t.Unknown()]),
    ),
  },
  { description: 'Audio Language Selection' },
)

export const IntegerMin0Max8191Schema = t.Integer({
  minimum: 0,
  maximum: 8191,
  description: 'Placeholder documentation for __integerMin0Max8191',
})

export const AudioPidSelectionSchema = t.Object(
  { Pid: t.Intersect([IntegerMin0Max8191Schema, t.Unknown()]) },
  { description: 'Audio Pid Selection' },
)

export const AudioTrackSchema = t.Object(
  { Track: t.Intersect([IntegerMin1Schema, t.Unknown()]) },
  { description: 'Audio Track' },
)

export const ListOfAudioTrackSchema = t.Array(AudioTrackSchema, {
  description: 'Placeholder documentation for __listOfAudioTrack',
})

export const DolbyEProgramSelectionSchema = t.UnionEnum(
  [
    'ALL_CHANNELS',
    'PROGRAM_1',
    'PROGRAM_2',
    'PROGRAM_3',
    'PROGRAM_4',
    'PROGRAM_5',
    'PROGRAM_6',
    'PROGRAM_7',
    'PROGRAM_8',
  ],
  { description: 'Dolby EProgram Selection', default: undefined },
)

export const AudioDolbyEDecodeSchema = t.Object(
  { ProgramSelection: t.Intersect([DolbyEProgramSelectionSchema, t.Unknown()]) },
  { description: 'Audio Dolby EDecode' },
)

export const AudioTrackSelectionSchema = t.Object(
  {
    Tracks: t.Intersect([ListOfAudioTrackSchema, t.Unknown()]),
    DolbyEDecode: t.Optional(t.Intersect([AudioDolbyEDecodeSchema, t.Unknown()])),
  },
  { description: 'Audio Track Selection' },
)

export const AudioSelectorSettingsSchema = t.Object(
  {
    AudioHlsRenditionSelection: t.Optional(
      t.Intersect([AudioHlsRenditionSelectionSchema, t.Unknown()]),
    ),
    AudioLanguageSelection: t.Optional(t.Intersect([AudioLanguageSelectionSchema, t.Unknown()])),
    AudioPidSelection: t.Optional(t.Intersect([AudioPidSelectionSchema, t.Unknown()])),
    AudioTrackSelection: t.Optional(t.Intersect([AudioTrackSelectionSchema, t.Unknown()])),
  },
  { description: 'Audio Selector Settings' },
)

export const AudioSelectorSchema = t.Object(
  {
    Name: t.Intersect([StringMin1Schema, t.Unknown()]),
    SelectorSettings: t.Optional(t.Intersect([AudioSelectorSettingsSchema, t.Unknown()])),
  },
  { description: 'Audio Selector' },
)

export const ListOfAudioSelectorSchema = t.Array(AudioSelectorSchema, {
  description: 'Placeholder documentation for __listOfAudioSelector',
})

export const AncillarySourceSettingsSchema = t.Object(
  { SourceAncillaryChannelNumber: t.Optional(t.Intersect([IntegerMin1Max4Schema, t.Unknown()])) },
  { description: 'Ancillary Source Settings' },
)

export const AribSourceSettingsSchema = t.Object({}, { description: 'Arib Source Settings' })

export const DvbSubOcrLanguageSchema = t.UnionEnum(['DEU', 'ENG', 'FRA', 'NLD', 'POR', 'SPA'], {
  description: 'Dvb Sub Ocr Language',
  default: undefined,
})

export const DvbSubSourceSettingsSchema = t.Object(
  {
    OcrLanguage: t.Optional(t.Intersect([DvbSubOcrLanguageSchema, t.Unknown()])),
    Pid: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
  },
  { description: 'Dvb Sub Source Settings' },
)

export const EmbeddedConvert608To708Schema = t.UnionEnum(['DISABLED', 'UPCONVERT'], {
  description: 'Embedded Convert608 To708',
  default: undefined,
})

export const EmbeddedScte20DetectionSchema = t.UnionEnum(['AUTO', 'OFF'], {
  description: 'Embedded Scte20 Detection',
  default: undefined,
})

export const IntegerMin1Max5Schema = t.Integer({
  minimum: 1,
  maximum: 5,
  description: 'Placeholder documentation for __integerMin1Max5',
})

export const EmbeddedSourceSettingsSchema = t.Object(
  {
    Convert608To708: t.Optional(t.Intersect([EmbeddedConvert608To708Schema, t.Unknown()])),
    Scte20Detection: t.Optional(t.Intersect([EmbeddedScte20DetectionSchema, t.Unknown()])),
    Source608ChannelNumber: t.Optional(t.Intersect([IntegerMin1Max4Schema, t.Unknown()])),
    Source608TrackNumber: t.Optional(t.Intersect([IntegerMin1Max5Schema, t.Unknown()])),
  },
  { description: 'Embedded Source Settings' },
)

export const Scte20Convert608To708Schema = t.UnionEnum(['DISABLED', 'UPCONVERT'], {
  description: 'Scte20 Convert608 To708',
  default: undefined,
})

export const Scte20SourceSettingsSchema = t.Object(
  {
    Convert608To708: t.Optional(t.Intersect([Scte20Convert608To708Schema, t.Unknown()])),
    Source608ChannelNumber: t.Optional(t.Intersect([IntegerMin1Max4Schema, t.Unknown()])),
  },
  { description: 'Scte20 Source Settings' },
)

export const Scte27OcrLanguageSchema = t.UnionEnum(['DEU', 'ENG', 'FRA', 'NLD', 'POR', 'SPA'], {
  description: 'Scte27 Ocr Language',
  default: undefined,
})

export const Scte27SourceSettingsSchema = t.Object(
  {
    OcrLanguage: t.Optional(t.Intersect([Scte27OcrLanguageSchema, t.Unknown()])),
    Pid: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
  },
  { description: 'Scte27 Source Settings' },
)

export const DoubleMin0Max100Schema = t.Number({
  format: 'double',
  description: 'Placeholder documentation for __doubleMin0Max100',
})

export const CaptionRectangleSchema = t.Object(
  {
    Height: t.Intersect([DoubleMin0Max100Schema, t.Unknown()]),
    LeftOffset: t.Intersect([DoubleMin0Max100Schema, t.Unknown()]),
    TopOffset: t.Intersect([DoubleMin0Max100Schema, t.Unknown()]),
    Width: t.Intersect([DoubleMin0Max100Schema, t.Unknown()]),
  },
  { description: 'Caption Rectangle' },
)

export const TeletextSourceSettingsSchema = t.Object(
  {
    OutputRectangle: t.Optional(t.Intersect([CaptionRectangleSchema, t.Unknown()])),
    PageNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Teletext Source Settings' },
)

export const CaptionSelectorSettingsSchema = t.Object(
  {
    AncillarySourceSettings: t.Optional(t.Intersect([AncillarySourceSettingsSchema, t.Unknown()])),
    AribSourceSettings: t.Optional(t.Intersect([AribSourceSettingsSchema, t.Unknown()])),
    DvbSubSourceSettings: t.Optional(t.Intersect([DvbSubSourceSettingsSchema, t.Unknown()])),
    EmbeddedSourceSettings: t.Optional(t.Intersect([EmbeddedSourceSettingsSchema, t.Unknown()])),
    Scte20SourceSettings: t.Optional(t.Intersect([Scte20SourceSettingsSchema, t.Unknown()])),
    Scte27SourceSettings: t.Optional(t.Intersect([Scte27SourceSettingsSchema, t.Unknown()])),
    TeletextSourceSettings: t.Optional(t.Intersect([TeletextSourceSettingsSchema, t.Unknown()])),
  },
  { description: 'Caption Selector Settings' },
)

export const CaptionSelectorSchema = t.Object(
  {
    LanguageCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringMin1Schema, t.Unknown()]),
    SelectorSettings: t.Optional(t.Intersect([CaptionSelectorSettingsSchema, t.Unknown()])),
  },
  { description: 'Caption Selector' },
)

export const ListOfCaptionSelectorSchema = t.Array(CaptionSelectorSchema, {
  description: 'Placeholder documentation for __listOfCaptionSelector',
})

export const InputDeblockFilterSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Input Deblock Filter',
  default: undefined,
})

export const InputDenoiseFilterSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Input Denoise Filter',
  default: undefined,
})

export const InputFilterSchema = t.UnionEnum(['AUTO', 'DISABLED', 'FORCED'], {
  description: 'Input Filter',
  default: undefined,
})

export const HlsScte35SourceTypeSchema = t.UnionEnum(['MANIFEST', 'SEGMENTS'], {
  description: 'Hls Scte35 Source Type',
  default: undefined,
})

export const HlsInputSettingsSchema = t.Object(
  {
    Bandwidth: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    BufferSegments: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    Retries: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    RetryInterval: t.Optional(t.Intersect([IntegerMin0Schema, t.Unknown()])),
    Scte35Source: t.Optional(t.Intersect([HlsScte35SourceTypeSchema, t.Unknown()])),
  },
  { description: 'Hls Input Settings' },
)

export const NetworkInputServerValidationSchema = t.UnionEnum(
  ['CHECK_CRYPTOGRAPHY_AND_VALIDATE_NAME', 'CHECK_CRYPTOGRAPHY_ONLY'],
  { description: 'Network Input Server Validation', default: undefined },
)

export const NetworkInputSettingsSchema = t.Object(
  {
    HlsInputSettings: t.Optional(t.Intersect([HlsInputSettingsSchema, t.Unknown()])),
    ServerValidation: t.Optional(t.Intersect([NetworkInputServerValidationSchema, t.Unknown()])),
  },
  {
    description:
      'Network source to transcode. Must be accessible to the Elemental Live node that is running the live event through a network connection.',
  },
)

export const IntegerMin32Max8191Schema = t.Integer({
  minimum: 32,
  maximum: 8191,
  description: 'Placeholder documentation for __integerMin32Max8191',
})

export const Smpte2038DataPreferenceSchema = t.UnionEnum(['IGNORE', 'PREFER'], {
  description: 'Smpte2038 Data Preference',
  default: undefined,
})

export const InputSourceEndBehaviorSchema = t.UnionEnum(['CONTINUE', 'LOOP'], {
  description: 'Input Source End Behavior',
  default: undefined,
})

export const VideoSelectorColorSpaceSchema = t.UnionEnum(
  ['FOLLOW', 'HDR10', 'HLG_2020', 'REC_601', 'REC_709'],
  { description: 'Video Selector Color Space', default: undefined },
)

export const VideoSelectorColorSpaceSettingsSchema = t.Object(
  { Hdr10Settings: t.Optional(t.Intersect([Hdr10SettingsSchema, t.Unknown()])) },
  { description: 'Video Selector Color Space Settings' },
)

export const VideoSelectorColorSpaceUsageSchema = t.UnionEnum(['FALLBACK', 'FORCE'], {
  description: 'Video Selector Color Space Usage',
  default: undefined,
})

export const VideoSelectorPidSchema = t.Object(
  { Pid: t.Optional(t.Intersect([IntegerMin0Max8191Schema, t.Unknown()])) },
  { description: 'Video Selector Pid' },
)

export const VideoSelectorProgramIdSchema = t.Object(
  { ProgramId: t.Optional(t.Intersect([IntegerMin0Max65536Schema, t.Unknown()])) },
  { description: 'Video Selector Program Id' },
)

export const VideoSelectorSettingsSchema = t.Object(
  {
    VideoSelectorPid: t.Optional(t.Intersect([VideoSelectorPidSchema, t.Unknown()])),
    VideoSelectorProgramId: t.Optional(t.Intersect([VideoSelectorProgramIdSchema, t.Unknown()])),
  },
  { description: 'Video Selector Settings' },
)

export const VideoSelectorSchema = t.Object(
  {
    ColorSpace: t.Optional(t.Intersect([VideoSelectorColorSpaceSchema, t.Unknown()])),
    ColorSpaceSettings: t.Optional(
      t.Intersect([VideoSelectorColorSpaceSettingsSchema, t.Unknown()]),
    ),
    ColorSpaceUsage: t.Optional(t.Intersect([VideoSelectorColorSpaceUsageSchema, t.Unknown()])),
    SelectorSettings: t.Optional(t.Intersect([VideoSelectorSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a particular video stream within an input source. An input may have only a single video selector.',
  },
)

export const InputSettingsSchema = t.Object(
  {
    AudioSelectors: t.Optional(t.Intersect([ListOfAudioSelectorSchema, t.Unknown()])),
    CaptionSelectors: t.Optional(t.Intersect([ListOfCaptionSelectorSchema, t.Unknown()])),
    DeblockFilter: t.Optional(t.Intersect([InputDeblockFilterSchema, t.Unknown()])),
    DenoiseFilter: t.Optional(t.Intersect([InputDenoiseFilterSchema, t.Unknown()])),
    FilterStrength: t.Optional(t.Intersect([IntegerMin1Max5Schema, t.Unknown()])),
    InputFilter: t.Optional(t.Intersect([InputFilterSchema, t.Unknown()])),
    NetworkInputSettings: t.Optional(t.Intersect([NetworkInputSettingsSchema, t.Unknown()])),
    Scte35Pid: t.Optional(t.Intersect([IntegerMin32Max8191Schema, t.Unknown()])),
    Smpte2038DataPreference: t.Optional(t.Intersect([Smpte2038DataPreferenceSchema, t.Unknown()])),
    SourceEndBehavior: t.Optional(t.Intersect([InputSourceEndBehaviorSchema, t.Unknown()])),
    VideoSelector: t.Optional(t.Intersect([VideoSelectorSchema, t.Unknown()])),
  },
  {
    description:
      'Live Event input parameters. There can be multiple inputs in a single Live Event.',
  },
)

export const InputAttachmentSchema = t.Object(
  {
    AutomaticInputFailoverSettings: t.Optional(
      t.Intersect([AutomaticInputFailoverSettingsSchema, t.Unknown()]),
    ),
    InputAttachmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputSettings: t.Optional(t.Intersect([InputSettingsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for InputAttachment' },
)

export const ListOfInputAttachmentSchema = t.Array(InputAttachmentSchema, {
  description: 'Placeholder documentation for __listOfInputAttachment',
})

export const InputCodecSchema = t.UnionEnum(['MPEG2', 'AVC', 'HEVC'], {
  description: 'codec in increasing order of complexity',
  default: undefined,
})

export const InputMaximumBitrateSchema = t.UnionEnum(
  ['MAX_10_MBPS', 'MAX_20_MBPS', 'MAX_50_MBPS'],
  {
    description:
      'Maximum input bitrate in megabits per second. Bitrates up to 50 Mbps are supported currently.',
    default: undefined,
  },
)

export const InputResolutionSchema = t.UnionEnum(['SD', 'HD', 'UHD'], {
  description:
    'Input resolution based on lines of vertical resolution in the input; SD is less than 720 lines, HD is 720 to 1080 lines, UHD is greater than 1080 lines\n',
  default: undefined,
})

export const InputSpecificationSchema = t.Object(
  {
    Codec: t.Optional(t.Intersect([InputCodecSchema, t.Unknown()])),
    MaximumBitrate: t.Optional(t.Intersect([InputMaximumBitrateSchema, t.Unknown()])),
    Resolution: t.Optional(t.Intersect([InputResolutionSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for InputSpecification' },
)

export const LogLevelSchema = t.UnionEnum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'], {
  description: 'The log level the user wants for their channel.',
  default: undefined,
})

export const MaintenanceDaySchema = t.UnionEnum(
  ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
  { description: 'The currently selected maintenance day.', default: undefined },
)

export const MaintenanceStatusSchema = t.Object(
  {
    MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
    MaintenanceDeadline: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceScheduledDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceStartTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for MaintenanceStatus' },
)

export const PipelineDetailSchema = t.Object(
  {
    ActiveInputAttachmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActiveInputSwitchActionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActiveMotionGraphicsActionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActiveMotionGraphicsUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelineId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Runtime details of a pipeline when a channel is running.' },
)

export const ListOfPipelineDetailSchema = t.Array(PipelineDetailSchema, {
  description: 'Placeholder documentation for __listOfPipelineDetail',
})

export const ChannelStateSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Placeholder documentation for ChannelState', default: undefined },
)

export const TagsSchema = t.Record(t.String(), StringSchema, {
  description: 'Placeholder documentation for Tags',
})

export const VpcOutputSettingsDescriptionSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    NetworkInterfaceIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: 'The properties for a private VPC Output\n' },
)

export const ChannelSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdiInputSpecification: t.Optional(t.Intersect([CdiInputSpecificationSchema, t.Unknown()])),
    ChannelClass: t.Optional(t.Intersect([ChannelClassSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
    EgressEndpoints: t.Optional(t.Intersect([ListOfChannelEgressEndpointSchema, t.Unknown()])),
    EncoderSettings: t.Optional(t.Intersect([EncoderSettingsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputAttachments: t.Optional(t.Intersect([ListOfInputAttachmentSchema, t.Unknown()])),
    InputSpecification: t.Optional(t.Intersect([InputSpecificationSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelineDetails: t.Optional(t.Intersect([ListOfPipelineDetailSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([VpcOutputSettingsDescriptionSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for Channel' },
)

export const CreateChannelResponseSchema = t.Object(
  { Channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for CreateChannelResponse' },
)

export const StringPattern010920300Schema = t.String({
  pattern: '^([0,1]?[0-9]|2[0-3]):00$',
  description: 'Placeholder documentation for __stringPattern010920300',
})

export const InputDestinationVpcSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The properties for a VPC type input destination.' },
)

export const InputDestinationSchema = t.Object(
  {
    Ip: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([InputDestinationVpcSchema, t.Unknown()])),
  },
  { description: 'The settings for a PUSH type input.' },
)

export const ListOfInputDestinationSchema = t.Array(InputDestinationSchema, {
  description: 'Placeholder documentation for __listOfInputDestination',
})

export const InputClassSchema = t.UnionEnum(['STANDARD', 'SINGLE_PIPELINE'], {
  description: 'A standard input has two sources and a single pipeline input only has one.',
  default: undefined,
})

export const InputDeviceSettingsSchema = t.Object(
  { Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Settings for an input device.' },
)

export const ListOfInputDeviceSettingsSchema = t.Array(InputDeviceSettingsSchema, {
  description: 'Placeholder documentation for __listOfInputDeviceSettings',
})

export const InputSourceTypeSchema = t.UnionEnum(['STATIC', 'DYNAMIC'], {
  description:
    'There are two types of input sources, static and dynamic. If an input source is dynamic you can\nchange the source url of the input dynamically using an input switch action. Currently, two input types\nsupport a dynamic url at this time, MP4_FILE and TS_FILE. By default all input sources are static.\n',
  default: undefined,
})

export const MediaConnectFlowSchema = t.Object(
  { FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The settings for a MediaConnect Flow.' },
)

export const ListOfMediaConnectFlowSchema = t.Array(MediaConnectFlowSchema, {
  description: 'Placeholder documentation for __listOfMediaConnectFlow',
})

export const InputSourceSchema = t.Object(
  {
    PasswordParam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The settings for a PULL type input.' },
)

export const ListOfInputSourceSchema = t.Array(InputSourceSchema, {
  description: 'Placeholder documentation for __listOfInputSource',
})

export const InputStateSchema = t.UnionEnum(
  ['CREATING', 'DETACHED', 'ATTACHED', 'DELETING', 'DELETED'],
  { description: 'Placeholder documentation for InputState', default: undefined },
)

export const InputTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'The different types of inputs that AWS Elemental MediaLive supports.',
    default: undefined,
  },
)

export const InputSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttachedChannels: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfInputDestinationSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputClass: t.Optional(t.Intersect([InputClassSchema, t.Unknown()])),
    InputDevices: t.Optional(t.Intersect([ListOfInputDeviceSettingsSchema, t.Unknown()])),
    InputPartnerIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    InputSourceType: t.Optional(t.Intersect([InputSourceTypeSchema, t.Unknown()])),
    MediaConnectFlows: t.Optional(t.Intersect([ListOfMediaConnectFlowSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ListOfInputSourceSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([InputStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([InputTypeSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for Input' },
)

export const CreateInputResponseSchema = t.Object(
  { Input: t.Optional(t.Intersect([InputSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for CreateInputResponse' },
)

export const InputDestinationRequestSchema = t.Object(
  { StreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Endpoint settings for a PUSH type input.' },
)

export const MediaConnectFlowRequestSchema = t.Object(
  { FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The settings for a MediaConnect Flow.' },
)

export const InputSourceRequestSchema = t.Object(
  {
    PasswordParam: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Settings for for a PULL type input.' },
)

export const InputSecurityGroupStateSchema = t.UnionEnum(
  ['IDLE', 'IN_USE', 'UPDATING', 'DELETED'],
  { description: 'Placeholder documentation for InputSecurityGroupState', default: undefined },
)

export const InputWhitelistRuleSchema = t.Object(
  { Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Whitelist rule' },
)

export const ListOfInputWhitelistRuleSchema = t.Array(InputWhitelistRuleSchema, {
  description: 'Placeholder documentation for __listOfInputWhitelistRule',
})

export const InputSecurityGroupSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([InputSecurityGroupStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    WhitelistRules: t.Optional(t.Intersect([ListOfInputWhitelistRuleSchema, t.Unknown()])),
  },
  { description: 'An Input Security Group' },
)

export const CreateInputSecurityGroupResponseSchema = t.Object(
  { SecurityGroup: t.Optional(t.Intersect([InputSecurityGroupSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for CreateInputSecurityGroupResponse' },
)

export const InputWhitelistRuleCidrSchema = t.Object(
  { Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'An IPv4 CIDR to whitelist.' },
)

export const MultiplexMediaConnectOutputDestinationSettingsSchema = t.Object(
  { EntitlementArn: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])) },
  { description: 'Multiplex MediaConnect output destination settings.' },
)

export const MultiplexOutputDestinationSchema = t.Object(
  {
    MediaConnectSettings: t.Optional(
      t.Intersect([MultiplexMediaConnectOutputDestinationSettingsSchema, t.Unknown()]),
    ),
  },
  { description: 'Multiplex output destination settings' },
)

export const ListOfMultiplexOutputDestinationSchema = t.Array(MultiplexOutputDestinationSchema, {
  description: 'Placeholder documentation for __listOfMultiplexOutputDestination',
})

export const IntegerMin800Max3000Schema = t.Integer({
  minimum: 800,
  maximum: 3000,
  description: 'Placeholder documentation for __integerMin800Max3000',
})

export const IntegerMin1000000Max100000000Schema = t.Integer({
  minimum: 1000000,
  maximum: 100000000,
  description: 'Placeholder documentation for __integerMin1000000Max100000000',
})

export const IntegerMin0Max100000000Schema = t.Integer({
  minimum: 0,
  maximum: 100000000,
  description: 'Placeholder documentation for __integerMin0Max100000000',
})

export const MultiplexSettingsSchema = t.Object(
  {
    MaximumVideoBufferDelayMilliseconds: t.Optional(
      t.Intersect([IntegerMin800Max3000Schema, t.Unknown()]),
    ),
    TransportStreamBitrate: t.Intersect([IntegerMin1000000Max100000000Schema, t.Unknown()]),
    TransportStreamId: t.Intersect([IntegerMin0Max65535Schema, t.Unknown()]),
    TransportStreamReservedBitrate: t.Optional(
      t.Intersect([IntegerMin0Max100000000Schema, t.Unknown()]),
    ),
  },
  { description: 'Contains configuration for a Multiplex event' },
)

export const MultiplexStateSchema = t.UnionEnum(
  [
    'CREATING',
    'CREATE_FAILED',
    'IDLE',
    'STARTING',
    'RUNNING',
    'RECOVERING',
    'STOPPING',
    'DELETING',
    'DELETED',
  ],
  { description: 'The current state of the multiplex.', default: undefined },
)

export const MultiplexSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfMultiplexOutputDestinationSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexSettings: t.Optional(t.Intersect([MultiplexSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MultiplexStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'The multiplex object.' },
)

export const CreateMultiplexResponseSchema = t.Object(
  { Multiplex: t.Optional(t.Intersect([MultiplexSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for CreateMultiplexResponse' },
)

export const PreferredChannelPipelineSchema = t.UnionEnum(
  ['CURRENTLY_ACTIVE', 'PIPELINE_0', 'PIPELINE_1'],
  {
    description:
      'Indicates which pipeline is preferred by the multiplex for program ingest.\nIf set to \\"PIPELINE_0\\" or \\"PIPELINE_1\\" and an unhealthy ingest causes the multiplex to switch to the non-preferred pipeline,\nit will switch back once that ingest is healthy again. If set to \\"CURRENTLY_ACTIVE\\",\nit will not switch back to the other pipeline based on it recovering to a healthy state,\nit will only switch if the active pipeline becomes unhealthy.\n',
    default: undefined,
  },
)

export const MultiplexProgramServiceDescriptorSchema = t.Object(
  {
    ProviderName: t.Intersect([StringMax256Schema, t.Unknown()]),
    ServiceName: t.Intersect([StringMax256Schema, t.Unknown()]),
  },
  { description: 'Transport stream service descriptor configuration for the Multiplex program.' },
)

export const IntegerMin100000Max100000000Schema = t.Integer({
  minimum: 100000,
  maximum: 100000000,
  description: 'Placeholder documentation for __integerMin100000Max100000000',
})

export const IntegerMinNegative5Max5Schema = t.Integer({
  minimum: -5,
  maximum: 5,
  description: 'Placeholder documentation for __integerMinNegative5Max5',
})

export const MultiplexStatmuxVideoSettingsSchema = t.Object(
  {
    MaximumBitrate: t.Optional(t.Intersect([IntegerMin100000Max100000000Schema, t.Unknown()])),
    MinimumBitrate: t.Optional(t.Intersect([IntegerMin100000Max100000000Schema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerMinNegative5Max5Schema, t.Unknown()])),
  },
  { description: 'Statmux rate control settings' },
)

export const MultiplexVideoSettingsSchema = t.Object(
  {
    ConstantBitrate: t.Optional(t.Intersect([IntegerMin100000Max100000000Schema, t.Unknown()])),
    StatmuxSettings: t.Optional(t.Intersect([MultiplexStatmuxVideoSettingsSchema, t.Unknown()])),
  },
  { description: 'The video configuration for each program in a multiplex.' },
)

export const MultiplexProgramSettingsSchema = t.Object(
  {
    PreferredChannelPipeline: t.Optional(
      t.Intersect([PreferredChannelPipelineSchema, t.Unknown()]),
    ),
    ProgramNumber: t.Intersect([IntegerMin0Max65535Schema, t.Unknown()]),
    ServiceDescriptor: t.Optional(
      t.Intersect([MultiplexProgramServiceDescriptorSchema, t.Unknown()]),
    ),
    VideoSettings: t.Optional(t.Intersect([MultiplexVideoSettingsSchema, t.Unknown()])),
  },
  { description: 'Multiplex Program settings configuration.' },
)

export const ListOfIntegerSchema = t.Array(IntegerSchema, {
  description: 'Placeholder documentation for __listOf__integer',
})

export const MultiplexProgramPacketIdentifiersMapSchema = t.Object(
  {
    AudioPids: t.Optional(t.Intersect([ListOfIntegerSchema, t.Unknown()])),
    DvbSubPids: t.Optional(t.Intersect([ListOfIntegerSchema, t.Unknown()])),
    DvbTeletextPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EtvPlatformPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EtvSignalPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KlvDataPids: t.Optional(t.Intersect([ListOfIntegerSchema, t.Unknown()])),
    PcrPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PmtPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PrivateMetadataPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Scte27Pids: t.Optional(t.Intersect([ListOfIntegerSchema, t.Unknown()])),
    Scte35Pid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TimedMetadataPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VideoPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Packet identifiers map for a given Multiplex program.' },
)

export const MultiplexProgramPipelineDetailSchema = t.Object(
  {
    ActiveChannelPipeline: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelineId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The current source for one of the pipelines in the multiplex.' },
)

export const ListOfMultiplexProgramPipelineDetailSchema = t.Array(
  MultiplexProgramPipelineDetailSchema,
  { description: 'Placeholder documentation for __listOfMultiplexProgramPipelineDetail' },
)

export const MultiplexProgramSchema = t.Object(
  {
    ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexProgramSettings: t.Optional(
      t.Intersect([MultiplexProgramSettingsSchema, t.Unknown()]),
    ),
    PacketIdentifiersMap: t.Optional(
      t.Intersect([MultiplexProgramPacketIdentifiersMapSchema, t.Unknown()]),
    ),
    PipelineDetails: t.Optional(
      t.Intersect([ListOfMultiplexProgramPipelineDetailSchema, t.Unknown()]),
    ),
    ProgramName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The multiplex program object.' },
)

export const CreateMultiplexProgramResponseSchema = t.Object(
  { MultiplexProgram: t.Optional(t.Intersect([MultiplexProgramSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for CreateMultiplexProgramResponse' },
)

export const CreatePartnerInputResponseSchema = t.Object(
  { Input: t.Optional(t.Intersect([InputSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for CreatePartnerInputResponse' },
)

export const DeleteChannelResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdiInputSpecification: t.Optional(t.Intersect([CdiInputSpecificationSchema, t.Unknown()])),
    ChannelClass: t.Optional(t.Intersect([ChannelClassSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
    EgressEndpoints: t.Optional(t.Intersect([ListOfChannelEgressEndpointSchema, t.Unknown()])),
    EncoderSettings: t.Optional(t.Intersect([EncoderSettingsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputAttachments: t.Optional(t.Intersect([ListOfInputAttachmentSchema, t.Unknown()])),
    InputSpecification: t.Optional(t.Intersect([InputSpecificationSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelineDetails: t.Optional(t.Intersect([ListOfPipelineDetailSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([VpcOutputSettingsDescriptionSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DeleteChannelResponse' },
)

export const DeleteInputResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for DeleteInputResponse' },
)

export const DeleteInputSecurityGroupResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for DeleteInputSecurityGroupResponse' },
)

export const DeleteMultiplexResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfMultiplexOutputDestinationSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexSettings: t.Optional(t.Intersect([MultiplexSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MultiplexStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DeleteMultiplexResponse' },
)

export const DeleteMultiplexProgramResponseSchema = t.Object(
  {
    ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexProgramSettings: t.Optional(
      t.Intersect([MultiplexProgramSettingsSchema, t.Unknown()]),
    ),
    PacketIdentifiersMap: t.Optional(
      t.Intersect([MultiplexProgramPacketIdentifiersMapSchema, t.Unknown()]),
    ),
    PipelineDetails: t.Optional(
      t.Intersect([ListOfMultiplexProgramPipelineDetailSchema, t.Unknown()]),
    ),
    ProgramName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DeleteMultiplexProgramResponse' },
)

export const OfferingDurationUnitsSchema = t.Literal('MONTHS', {
  description: "Units for duration, e.g. 'MONTHS'",
})

export const OfferingTypeSchema = t.Literal('NO_UPFRONT', {
  description: "Offering type, e.g. 'NO_UPFRONT'",
})

export const ReservationAutomaticRenewalSchema = t.UnionEnum(
  ['DISABLED', 'ENABLED', 'UNAVAILABLE'],
  { description: 'Automatic Renewal Status for Reservation', default: undefined },
)

export const RenewalSettingsSchema = t.Object(
  {
    AutomaticRenewal: t.Optional(t.Intersect([ReservationAutomaticRenewalSchema, t.Unknown()])),
    RenewalCount: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
  },
  { description: 'The Renewal settings for Reservations' },
)

export const ReservationCodecSchema = t.UnionEnum(['MPEG2', 'AVC', 'HEVC', 'AUDIO', 'LINK'], {
  description: "Codec, 'MPEG2', 'AVC', 'HEVC', or 'AUDIO'",
  default: undefined,
})

export const ReservationMaximumBitrateSchema = t.UnionEnum(
  ['MAX_10_MBPS', 'MAX_20_MBPS', 'MAX_50_MBPS'],
  { description: 'Maximum bitrate in megabits per second', default: undefined },
)

export const ReservationMaximumFramerateSchema = t.UnionEnum(['MAX_30_FPS', 'MAX_60_FPS'], {
  description: 'Maximum framerate in frames per second (Outputs only)',
  default: undefined,
})

export const ReservationResolutionSchema = t.UnionEnum(['SD', 'HD', 'FHD', 'UHD'], {
  description:
    'Resolution based on lines of vertical resolution; SD is less than 720 lines, HD is 720 to 1080 lines, FHD is 1080 lines, UHD is greater than 1080 lines\n',
  default: undefined,
})

export const ReservationResourceTypeSchema = t.UnionEnum(
  ['INPUT', 'OUTPUT', 'MULTIPLEX', 'CHANNEL'],
  {
    description: "Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'",
    default: undefined,
  },
)

export const ReservationSpecialFeatureSchema = t.UnionEnum(
  ['ADVANCED_AUDIO', 'AUDIO_NORMALIZATION', 'MGHD', 'MGUHD'],
  {
    description: "Special features, 'ADVANCED_AUDIO' 'AUDIO_NORMALIZATION' 'MGHD' or 'MGUHD'",
    default: undefined,
  },
)

export const ReservationVideoQualitySchema = t.UnionEnum(['STANDARD', 'ENHANCED', 'PREMIUM'], {
  description: "Video quality, e.g. 'STANDARD' (Outputs only)",
  default: undefined,
})

export const ReservationResourceSpecificationSchema = t.Object(
  {
    ChannelClass: t.Optional(t.Intersect([ChannelClassSchema, t.Unknown()])),
    Codec: t.Optional(t.Intersect([ReservationCodecSchema, t.Unknown()])),
    MaximumBitrate: t.Optional(t.Intersect([ReservationMaximumBitrateSchema, t.Unknown()])),
    MaximumFramerate: t.Optional(t.Intersect([ReservationMaximumFramerateSchema, t.Unknown()])),
    Resolution: t.Optional(t.Intersect([ReservationResolutionSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ReservationResourceTypeSchema, t.Unknown()])),
    SpecialFeature: t.Optional(t.Intersect([ReservationSpecialFeatureSchema, t.Unknown()])),
    VideoQuality: t.Optional(t.Intersect([ReservationVideoQualitySchema, t.Unknown()])),
  },
  { description: 'Resource configuration (codec, resolution, bitrate, ...)' },
)

export const ReservationStateSchema = t.UnionEnum(['ACTIVE', 'EXPIRED', 'CANCELED', 'DELETED'], {
  description: 'Current reservation state',
  default: undefined,
})

export const DeleteReservationResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DurationUnits: t.Optional(t.Intersect([OfferingDurationUnitsSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RenewalSettings: t.Optional(t.Intersect([RenewalSettingsSchema, t.Unknown()])),
    ReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceSpecification: t.Optional(
      t.Intersect([ReservationResourceSpecificationSchema, t.Unknown()]),
    ),
    Start: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ReservationStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DeleteReservationResponse' },
)

export const DeleteScheduleResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for DeleteScheduleResponse' },
)

export const DescribeChannelResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdiInputSpecification: t.Optional(t.Intersect([CdiInputSpecificationSchema, t.Unknown()])),
    ChannelClass: t.Optional(t.Intersect([ChannelClassSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
    EgressEndpoints: t.Optional(t.Intersect([ListOfChannelEgressEndpointSchema, t.Unknown()])),
    EncoderSettings: t.Optional(t.Intersect([EncoderSettingsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputAttachments: t.Optional(t.Intersect([ListOfInputAttachmentSchema, t.Unknown()])),
    InputSpecification: t.Optional(t.Intersect([InputSpecificationSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelineDetails: t.Optional(t.Intersect([ListOfPipelineDetailSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([VpcOutputSettingsDescriptionSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeChannelResponse' },
)

export const DescribeInputResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AttachedChannels: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfInputDestinationSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputClass: t.Optional(t.Intersect([InputClassSchema, t.Unknown()])),
    InputDevices: t.Optional(t.Intersect([ListOfInputDeviceSettingsSchema, t.Unknown()])),
    InputPartnerIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    InputSourceType: t.Optional(t.Intersect([InputSourceTypeSchema, t.Unknown()])),
    MediaConnectFlows: t.Optional(t.Intersect([ListOfMediaConnectFlowSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ListOfInputSourceSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([InputStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([InputTypeSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeInputResponse' },
)

export const InputDeviceConnectionStateSchema = t.UnionEnum(['DISCONNECTED', 'CONNECTED'], {
  description: 'The state of the connection between the input device and AWS.',
  default: undefined,
})

export const DeviceSettingsSyncStateSchema = t.UnionEnum(['SYNCED', 'SYNCING'], {
  description:
    'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
  default: undefined,
})

export const DeviceUpdateStatusSchema = t.UnionEnum(['UP_TO_DATE', 'NOT_UP_TO_DATE', 'UPDATING'], {
  description: 'The status of software on the input device.',
  default: undefined,
})

export const InputDeviceActiveInputSchema = t.UnionEnum(['HDMI', 'SDI'], {
  description: 'The source at the input device that is currently active.',
  default: undefined,
})

export const InputDeviceConfiguredInputSchema = t.UnionEnum(['AUTO', 'HDMI', 'SDI'], {
  description: 'The source to activate (use) from the input device.',
  default: undefined,
})

export const InputDeviceStateSchema = t.UnionEnum(['IDLE', 'STREAMING'], {
  description: 'The state of the input device.',
  default: undefined,
})

export const InputDeviceScanTypeSchema = t.UnionEnum(['INTERLACED', 'PROGRESSIVE'], {
  description: 'The scan type of the video source.',
  default: undefined,
})

export const InputDeviceHdSettingsSchema = t.Object(
  {
    ActiveInput: t.Optional(t.Intersect([InputDeviceActiveInputSchema, t.Unknown()])),
    ConfiguredInput: t.Optional(t.Intersect([InputDeviceConfiguredInputSchema, t.Unknown()])),
    DeviceState: t.Optional(t.Intersect([InputDeviceStateSchema, t.Unknown()])),
    Framerate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ScanType: t.Optional(t.Intersect([InputDeviceScanTypeSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LatencyMs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Settings that describe the active source from the input device, and the video characteristics of that source.',
  },
)

export const InputDeviceIpSchemeSchema = t.UnionEnum(['STATIC', 'DHCP'], {
  description:
    'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
  default: undefined,
})

export const InputDeviceNetworkSettingsSchema = t.Object(
  {
    DnsAddresses: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Gateway: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpScheme: t.Optional(t.Intersect([InputDeviceIpSchemeSchema, t.Unknown()])),
    SubnetMask: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The network settings for the input device.' },
)

export const InputDeviceTypeSchema = t.UnionEnum(['HD', 'UHD'], {
  description:
    'The type of the input device. For an AWS Elemental Link device that outputs resolutions up to 1080, choose "HD".',
  default: undefined,
})

export const InputDeviceUhdSettingsSchema = t.Object(
  {
    ActiveInput: t.Optional(t.Intersect([InputDeviceActiveInputSchema, t.Unknown()])),
    ConfiguredInput: t.Optional(t.Intersect([InputDeviceConfiguredInputSchema, t.Unknown()])),
    DeviceState: t.Optional(t.Intersect([InputDeviceStateSchema, t.Unknown()])),
    Framerate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ScanType: t.Optional(t.Intersect([InputDeviceScanTypeSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LatencyMs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Settings that describe the active source from the input device, and the video characteristics of that source.',
  },
)

export const DescribeInputDeviceResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionState: t.Optional(t.Intersect([InputDeviceConnectionStateSchema, t.Unknown()])),
    DeviceSettingsSyncState: t.Optional(t.Intersect([DeviceSettingsSyncStateSchema, t.Unknown()])),
    DeviceUpdateStatus: t.Optional(t.Intersect([DeviceUpdateStatusSchema, t.Unknown()])),
    HdDeviceSettings: t.Optional(t.Intersect([InputDeviceHdSettingsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MacAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkSettings: t.Optional(t.Intersect([InputDeviceNetworkSettingsSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([InputDeviceTypeSchema, t.Unknown()])),
    UhdDeviceSettings: t.Optional(t.Intersect([InputDeviceUhdSettingsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeInputDeviceResponse' },
)

export const InputDeviceThumbnailSchema = t.String({
  description:
    'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
})

export const DescribeInputDeviceThumbnailResponseSchema = t.Object(
  { Body: t.Optional(t.Intersect([InputDeviceThumbnailSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for DescribeInputDeviceThumbnailResponse' },
)

export const DescribeInputSecurityGroupResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([InputSecurityGroupStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    WhitelistRules: t.Optional(t.Intersect([ListOfInputWhitelistRuleSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeInputSecurityGroupResponse' },
)

export const DescribeMultiplexResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfMultiplexOutputDestinationSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexSettings: t.Optional(t.Intersect([MultiplexSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MultiplexStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeMultiplexResponse' },
)

export const DescribeMultiplexProgramResponseSchema = t.Object(
  {
    ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexProgramSettings: t.Optional(
      t.Intersect([MultiplexProgramSettingsSchema, t.Unknown()]),
    ),
    PacketIdentifiersMap: t.Optional(
      t.Intersect([MultiplexProgramPacketIdentifiersMapSchema, t.Unknown()]),
    ),
    PipelineDetails: t.Optional(
      t.Intersect([ListOfMultiplexProgramPipelineDetailSchema, t.Unknown()]),
    ),
    ProgramName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeMultiplexProgramResponse' },
)

export const DescribeOfferingResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DurationUnits: t.Optional(t.Intersect([OfferingDurationUnitsSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    OfferingDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceSpecification: t.Optional(
      t.Intersect([ReservationResourceSpecificationSchema, t.Unknown()]),
    ),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeOfferingResponse' },
)

export const DescribeReservationResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DurationUnits: t.Optional(t.Intersect([OfferingDurationUnitsSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RenewalSettings: t.Optional(t.Intersect([RenewalSettingsSchema, t.Unknown()])),
    ReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceSpecification: t.Optional(
      t.Intersect([ReservationResourceSpecificationSchema, t.Unknown()]),
    ),
    Start: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ReservationStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeReservationResponse' },
)

export const DescribeScheduleResponseSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduleActions: t.Optional(t.Intersect([ListOfScheduleActionSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for DescribeScheduleResponse' },
)

export const ChannelSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdiInputSpecification: t.Optional(t.Intersect([CdiInputSpecificationSchema, t.Unknown()])),
    ChannelClass: t.Optional(t.Intersect([ChannelClassSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
    EgressEndpoints: t.Optional(t.Intersect([ListOfChannelEgressEndpointSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputAttachments: t.Optional(t.Intersect([ListOfInputAttachmentSchema, t.Unknown()])),
    InputSpecification: t.Optional(t.Intersect([InputSpecificationSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([VpcOutputSettingsDescriptionSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ChannelSummary' },
)

export const ListOfChannelSummarySchema = t.Array(ChannelSummarySchema, {
  description: 'Placeholder documentation for __listOfChannelSummary',
})

export const ListChannelsResponseSchema = t.Object(
  {
    Channels: t.Optional(t.Intersect([ListOfChannelSummarySchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListChannelsResponse' },
)

export const InputDeviceTransferTypeSchema = t.UnionEnum(['OUTGOING', 'INCOMING'], {
  description:
    'The type of device transfer. INCOMING for an input device that is being transferred to you, OUTGOING for an input device that you are transferring to another AWS account.',
  default: undefined,
})

export const TransferringInputDeviceSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetCustomerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransferType: t.Optional(t.Intersect([InputDeviceTransferTypeSchema, t.Unknown()])),
  },
  { description: 'Details about the input device that is being transferred.' },
)

export const ListOfTransferringInputDeviceSummarySchema = t.Array(
  TransferringInputDeviceSummarySchema,
  { description: 'Placeholder documentation for __listOfTransferringInputDeviceSummary' },
)

export const ListInputDeviceTransfersResponseSchema = t.Object(
  {
    InputDeviceTransfers: t.Optional(
      t.Intersect([ListOfTransferringInputDeviceSummarySchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListInputDeviceTransfersResponse' },
)

export const InputDeviceSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionState: t.Optional(t.Intersect([InputDeviceConnectionStateSchema, t.Unknown()])),
    DeviceSettingsSyncState: t.Optional(t.Intersect([DeviceSettingsSyncStateSchema, t.Unknown()])),
    DeviceUpdateStatus: t.Optional(t.Intersect([DeviceUpdateStatusSchema, t.Unknown()])),
    HdDeviceSettings: t.Optional(t.Intersect([InputDeviceHdSettingsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MacAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkSettings: t.Optional(t.Intersect([InputDeviceNetworkSettingsSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([InputDeviceTypeSchema, t.Unknown()])),
    UhdDeviceSettings: t.Optional(t.Intersect([InputDeviceUhdSettingsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Details of the input device.' },
)

export const ListOfInputDeviceSummarySchema = t.Array(InputDeviceSummarySchema, {
  description: 'Placeholder documentation for __listOfInputDeviceSummary',
})

export const ListInputDevicesResponseSchema = t.Object(
  {
    InputDevices: t.Optional(t.Intersect([ListOfInputDeviceSummarySchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListInputDevicesResponse' },
)

export const ListOfInputSecurityGroupSchema = t.Array(InputSecurityGroupSchema, {
  description: 'Placeholder documentation for __listOfInputSecurityGroup',
})

export const ListInputSecurityGroupsResponseSchema = t.Object(
  {
    InputSecurityGroups: t.Optional(t.Intersect([ListOfInputSecurityGroupSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListInputSecurityGroupsResponse' },
)

export const ListOfInputSchema = t.Array(InputSchema, {
  description: 'Placeholder documentation for __listOfInput',
})

export const ListInputsResponseSchema = t.Object(
  {
    Inputs: t.Optional(t.Intersect([ListOfInputSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListInputsResponse' },
)

export const MultiplexProgramSummarySchema = t.Object(
  {
    ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProgramName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for MultiplexProgramSummary' },
)

export const ListOfMultiplexProgramSummarySchema = t.Array(MultiplexProgramSummarySchema, {
  description: 'Placeholder documentation for __listOfMultiplexProgramSummary',
})

export const ListMultiplexProgramsResponseSchema = t.Object(
  {
    MultiplexPrograms: t.Optional(t.Intersect([ListOfMultiplexProgramSummarySchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListMultiplexProgramsResponse' },
)

export const MultiplexSettingsSummarySchema = t.Object(
  {
    TransportStreamBitrate: t.Optional(
      t.Intersect([IntegerMin1000000Max100000000Schema, t.Unknown()]),
    ),
  },
  { description: 'Contains summary configuration for a Multiplex event.' },
)

export const MultiplexSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexSettings: t.Optional(t.Intersect([MultiplexSettingsSummarySchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MultiplexStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for MultiplexSummary' },
)

export const ListOfMultiplexSummarySchema = t.Array(MultiplexSummarySchema, {
  description: 'Placeholder documentation for __listOfMultiplexSummary',
})

export const ListMultiplexesResponseSchema = t.Object(
  {
    Multiplexes: t.Optional(t.Intersect([ListOfMultiplexSummarySchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListMultiplexesResponse' },
)

export const OfferingSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DurationUnits: t.Optional(t.Intersect([OfferingDurationUnitsSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    OfferingDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceSpecification: t.Optional(
      t.Intersect([ReservationResourceSpecificationSchema, t.Unknown()]),
    ),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Reserved resources available for purchase' },
)

export const ListOfOfferingSchema = t.Array(OfferingSchema, {
  description: 'Placeholder documentation for __listOfOffering',
})

export const ListOfferingsResponseSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Offerings: t.Optional(t.Intersect([ListOfOfferingSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListOfferingsResponse' },
)

export const ReservationSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DurationUnits: t.Optional(t.Intersect([OfferingDurationUnitsSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OfferingType: t.Optional(t.Intersect([OfferingTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RenewalSettings: t.Optional(t.Intersect([RenewalSettingsSchema, t.Unknown()])),
    ReservationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceSpecification: t.Optional(
      t.Intersect([ReservationResourceSpecificationSchema, t.Unknown()]),
    ),
    Start: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ReservationStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Reserved resources available to use' },
)

export const ListOfReservationSchema = t.Array(ReservationSchema, {
  description: 'Placeholder documentation for __listOfReservation',
})

export const ListReservationsResponseSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Reservations: t.Optional(t.Intersect([ListOfReservationSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for ListReservationsResponse' },
)

export const ListTagsForResourceResponseSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for ListTagsForResourceResponse' },
)

export const PurchaseOfferingResponseSchema = t.Object(
  { Reservation: t.Optional(t.Intersect([ReservationSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for PurchaseOfferingResponse' },
)

export const RebootInputDeviceResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for RebootInputDeviceResponse' },
)

export const RejectInputDeviceTransferResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for RejectInputDeviceTransferResponse' },
)

export const StartChannelResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdiInputSpecification: t.Optional(t.Intersect([CdiInputSpecificationSchema, t.Unknown()])),
    ChannelClass: t.Optional(t.Intersect([ChannelClassSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
    EgressEndpoints: t.Optional(t.Intersect([ListOfChannelEgressEndpointSchema, t.Unknown()])),
    EncoderSettings: t.Optional(t.Intersect([EncoderSettingsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputAttachments: t.Optional(t.Intersect([ListOfInputAttachmentSchema, t.Unknown()])),
    InputSpecification: t.Optional(t.Intersect([InputSpecificationSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelineDetails: t.Optional(t.Intersect([ListOfPipelineDetailSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([VpcOutputSettingsDescriptionSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for StartChannelResponse' },
)

export const StartInputDeviceMaintenanceWindowResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for StartInputDeviceMaintenanceWindowResponse' },
)

export const StartMultiplexResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfMultiplexOutputDestinationSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexSettings: t.Optional(t.Intersect([MultiplexSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MultiplexStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for StartMultiplexResponse' },
)

export const StopChannelResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdiInputSpecification: t.Optional(t.Intersect([CdiInputSpecificationSchema, t.Unknown()])),
    ChannelClass: t.Optional(t.Intersect([ChannelClassSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
    EgressEndpoints: t.Optional(t.Intersect([ListOfChannelEgressEndpointSchema, t.Unknown()])),
    EncoderSettings: t.Optional(t.Intersect([EncoderSettingsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InputAttachments: t.Optional(t.Intersect([ListOfInputAttachmentSchema, t.Unknown()])),
    InputSpecification: t.Optional(t.Intersect([InputSpecificationSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelineDetails: t.Optional(t.Intersect([ListOfPipelineDetailSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([VpcOutputSettingsDescriptionSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for StopChannelResponse' },
)

export const StopMultiplexResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfMultiplexOutputDestinationSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiplexSettings: t.Optional(t.Intersect([MultiplexSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelinesRunningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MultiplexStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for StopMultiplexResponse' },
)

export const TransferInputDeviceResponseSchema = t.Object(
  {},
  { description: 'Placeholder documentation for TransferInputDeviceResponse' },
)

export const UpdateChannelResponseSchema = t.Object(
  { Channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for UpdateChannelResponse' },
)

export const UpdateChannelClassResponseSchema = t.Object(
  { Channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for UpdateChannelClassResponse' },
)

export const UpdateInputResponseSchema = t.Object(
  { Input: t.Optional(t.Intersect([InputSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for UpdateInputResponse' },
)

export const InputDeviceRequestSchema = t.Object(
  { Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Settings for an input device.' },
)

export const UpdateInputDeviceResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectionState: t.Optional(t.Intersect([InputDeviceConnectionStateSchema, t.Unknown()])),
    DeviceSettingsSyncState: t.Optional(t.Intersect([DeviceSettingsSyncStateSchema, t.Unknown()])),
    DeviceUpdateStatus: t.Optional(t.Intersect([DeviceUpdateStatusSchema, t.Unknown()])),
    HdDeviceSettings: t.Optional(t.Intersect([InputDeviceHdSettingsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MacAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkSettings: t.Optional(t.Intersect([InputDeviceNetworkSettingsSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([InputDeviceTypeSchema, t.Unknown()])),
    UhdDeviceSettings: t.Optional(t.Intersect([InputDeviceUhdSettingsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for UpdateInputDeviceResponse' },
)

export const UpdateInputSecurityGroupResponseSchema = t.Object(
  { SecurityGroup: t.Optional(t.Intersect([InputSecurityGroupSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for UpdateInputSecurityGroupResponse' },
)

export const UpdateMultiplexResponseSchema = t.Object(
  { Multiplex: t.Optional(t.Intersect([MultiplexSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for UpdateMultiplexResponse' },
)

export const UpdateMultiplexProgramResponseSchema = t.Object(
  { MultiplexProgram: t.Optional(t.Intersect([MultiplexProgramSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for UpdateMultiplexProgramResponse' },
)

export const UpdateReservationResponseSchema = t.Object(
  { Reservation: t.Optional(t.Intersect([ReservationSchema, t.Unknown()])) },
  { description: 'Placeholder documentation for UpdateReservationResponse' },
)

export const AcceptInputDeviceTransferRequestSchema = t.Object(
  {},
  {
    title: 'AcceptInputDeviceTransferRequest',
    description: 'Placeholder documentation for AcceptInputDeviceTransferRequest',
  },
)

export const BatchDeleteRequestSchema = t.Object(
  {
    ChannelIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    InputIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    InputSecurityGroupIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    MultiplexIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { title: 'BatchDeleteRequest', description: 'A request to delete resources' },
)

export const BatchScheduleActionCreateRequestSchema = t.Object(
  { ScheduleActions: t.Intersect([ListOfScheduleActionSchema, t.Unknown()]) },
  {
    description:
      'A list of schedule actions to create (in a request) or that have been created (in a response).',
  },
)

export const BatchScheduleActionDeleteRequestSchema = t.Object(
  { ActionNames: t.Intersect([ListOfStringSchema, t.Unknown()]) },
  { description: 'A list of schedule actions to delete.' },
)

export const BatchStartRequestSchema = t.Object(
  {
    ChannelIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    MultiplexIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { title: 'BatchStartRequest', description: 'A request to start resources' },
)

export const BatchStopRequestSchema = t.Object(
  {
    ChannelIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    MultiplexIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { title: 'BatchStopRequest', description: 'A request to stop resources' },
)

export const BatchUpdateScheduleRequestSchema = t.Object(
  {
    Creates: t.Optional(t.Intersect([BatchScheduleActionCreateRequestSchema, t.Unknown()])),
    Deletes: t.Optional(t.Intersect([BatchScheduleActionDeleteRequestSchema, t.Unknown()])),
  },
  {
    title: 'BatchUpdateScheduleRequest',
    description: 'List of actions to create and list of actions to delete.',
  },
)

export const CancelInputDeviceTransferRequestSchema = t.Object(
  {},
  {
    title: 'CancelInputDeviceTransferRequest',
    description: 'Placeholder documentation for CancelInputDeviceTransferRequest',
  },
)

export const ClaimDeviceRequestSchema = t.Object(
  { Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    title: 'ClaimDeviceRequest',
    description:
      'A request to claim an AWS Elemental device that you have purchased from a third-party vendor.',
  },
)

export const MaintenanceCreateSettingsSchema = t.Object(
  {
    MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
    MaintenanceStartTime: t.Optional(t.Intersect([StringPattern010920300Schema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for MaintenanceCreateSettings' },
)

export const VpcOutputSettingsSchema = t.Object(
  {
    PublicAddressAllocationIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    SubnetIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
  },
  {
    description:
      'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
  },
)

export const CreateChannelRequestSchema = t.Object(
  {
    CdiInputSpecification: t.Optional(t.Intersect([CdiInputSpecificationSchema, t.Unknown()])),
    ChannelClass: t.Optional(t.Intersect([ChannelClassSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
    EncoderSettings: t.Optional(t.Intersect([EncoderSettingsSchema, t.Unknown()])),
    InputAttachments: t.Optional(t.Intersect([ListOfInputAttachmentSchema, t.Unknown()])),
    InputSpecification: t.Optional(t.Intersect([InputSpecificationSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceCreateSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Reserved: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([VpcOutputSettingsSchema, t.Unknown()])),
  },
  { title: 'CreateChannelRequest', description: 'A request to create a channel' },
)

export const ListOfInputDestinationRequestSchema = t.Array(InputDestinationRequestSchema, {
  description: 'Placeholder documentation for __listOfInputDestinationRequest',
})

export const ListOfMediaConnectFlowRequestSchema = t.Array(MediaConnectFlowRequestSchema, {
  description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
})

export const ListOfInputSourceRequestSchema = t.Array(InputSourceRequestSchema, {
  description: 'Placeholder documentation for __listOfInputSourceRequest',
})

export const InputVpcRequestSchema = t.Object(
  {
    SecurityGroupIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    SubnetIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
  },
  {
    description:
      'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
  },
)

export const CreateInputRequestSchema = t.Object(
  {
    Destinations: t.Optional(t.Intersect([ListOfInputDestinationRequestSchema, t.Unknown()])),
    InputDevices: t.Optional(t.Intersect([ListOfInputDeviceSettingsSchema, t.Unknown()])),
    InputSecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    MediaConnectFlows: t.Optional(t.Intersect([ListOfMediaConnectFlowRequestSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ListOfInputSourceRequestSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([InputTypeSchema, t.Unknown()])),
    Vpc: t.Optional(t.Intersect([InputVpcRequestSchema, t.Unknown()])),
  },
  { title: 'CreateInputRequest', description: 'The name of the input' },
)

export const ListOfInputWhitelistRuleCidrSchema = t.Array(InputWhitelistRuleCidrSchema, {
  description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
})

export const CreateInputSecurityGroupRequestSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    WhitelistRules: t.Optional(t.Intersect([ListOfInputWhitelistRuleCidrSchema, t.Unknown()])),
  },
  {
    title: 'CreateInputSecurityGroupRequest',
    description: 'The IPv4 CIDRs to whitelist for this Input Security Group',
  },
)

export const CreateMultiplexProgramRequestSchema = t.Object(
  {
    MultiplexProgramSettings: t.Intersect([MultiplexProgramSettingsSchema, t.Unknown()]),
    ProgramName: t.Intersect([StringSchema, t.Unknown()]),
    RequestId: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'CreateMultiplexProgramRequest',
    description: 'A request to create a program in a multiplex.',
  },
)

export const CreateMultiplexRequestSchema = t.Object(
  {
    AvailabilityZones: t.Intersect([ListOfStringSchema, t.Unknown()]),
    MultiplexSettings: t.Intersect([MultiplexSettingsSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    RequestId: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateMultiplexRequest', description: 'A request to create a multiplex.' },
)

export const CreatePartnerInputRequestSchema = t.Object(
  {
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreatePartnerInputRequest', description: 'A request to create a partner input' },
)

export const CreateTagsRequestSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])) },
  { title: 'CreateTagsRequest', description: 'Placeholder documentation for CreateTagsRequest' },
)

export const DeleteChannelRequestSchema = t.Object(
  {},
  {
    title: 'DeleteChannelRequest',
    description: 'Placeholder documentation for DeleteChannelRequest',
  },
)

export const DeleteInputRequestSchema = t.Object(
  {},
  { title: 'DeleteInputRequest', description: 'Placeholder documentation for DeleteInputRequest' },
)

export const DeleteInputSecurityGroupRequestSchema = t.Object(
  {},
  {
    title: 'DeleteInputSecurityGroupRequest',
    description: 'Placeholder documentation for DeleteInputSecurityGroupRequest',
  },
)

export const DeleteMultiplexProgramRequestSchema = t.Object(
  {},
  {
    title: 'DeleteMultiplexProgramRequest',
    description: 'Placeholder documentation for DeleteMultiplexProgramRequest',
  },
)

export const DeleteMultiplexRequestSchema = t.Object(
  {},
  {
    title: 'DeleteMultiplexRequest',
    description: 'Placeholder documentation for DeleteMultiplexRequest',
  },
)

export const DeleteReservationRequestSchema = t.Object(
  {},
  {
    title: 'DeleteReservationRequest',
    description: 'Placeholder documentation for DeleteReservationRequest',
  },
)

export const DeleteScheduleRequestSchema = t.Object(
  {},
  {
    title: 'DeleteScheduleRequest',
    description: 'Placeholder documentation for DeleteScheduleRequest',
  },
)

export const DeleteTagsRequestSchema = t.Object(
  {},
  { title: 'DeleteTagsRequest', description: 'Placeholder documentation for DeleteTagsRequest' },
)

export const DescribeChannelRequestSchema = t.Object(
  {},
  {
    title: 'DescribeChannelRequest',
    description: 'Placeholder documentation for DescribeChannelRequest',
  },
)

export const DescribeInputDeviceRequestSchema = t.Object(
  {},
  {
    title: 'DescribeInputDeviceRequest',
    description: 'Placeholder documentation for DescribeInputDeviceRequest',
  },
)

export const AcceptHeaderSchema = t.Literal('image/jpeg', {
  description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
})

export const DescribeInputDeviceThumbnailRequestSchema = t.Object(
  {},
  {
    title: 'DescribeInputDeviceThumbnailRequest',
    description: 'Placeholder documentation for DescribeInputDeviceThumbnailRequest',
  },
)

export const ContentTypeSchema = t.Literal('image/jpeg', {
  description: 'Specifies the media type of the thumbnail.',
})

export const LongSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Placeholder documentation for __long',
})

export const TimestampSchema = t.Date({ description: 'Placeholder documentation for __timestamp' })

export const DescribeInputRequestSchema = t.Object(
  {},
  {
    title: 'DescribeInputRequest',
    description: 'Placeholder documentation for DescribeInputRequest',
  },
)

export const DescribeInputSecurityGroupRequestSchema = t.Object(
  {},
  {
    title: 'DescribeInputSecurityGroupRequest',
    description: 'Placeholder documentation for DescribeInputSecurityGroupRequest',
  },
)

export const DescribeMultiplexProgramRequestSchema = t.Object(
  {},
  {
    title: 'DescribeMultiplexProgramRequest',
    description: 'Placeholder documentation for DescribeMultiplexProgramRequest',
  },
)

export const DescribeMultiplexRequestSchema = t.Object(
  {},
  {
    title: 'DescribeMultiplexRequest',
    description: 'Placeholder documentation for DescribeMultiplexRequest',
  },
)

export const DescribeOfferingRequestSchema = t.Object(
  {},
  {
    title: 'DescribeOfferingRequest',
    description: 'Placeholder documentation for DescribeOfferingRequest',
  },
)

export const DescribeReservationRequestSchema = t.Object(
  {},
  {
    title: 'DescribeReservationRequest',
    description: 'Placeholder documentation for DescribeReservationRequest',
  },
)

export const MaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  description: 'Placeholder documentation for MaxResults',
})

export const DescribeScheduleRequestSchema = t.Object(
  {},
  {
    title: 'DescribeScheduleRequest',
    description: 'Placeholder documentation for DescribeScheduleRequest',
  },
)

export const InputDeviceConfigurableSettingsSchema = t.Object(
  {
    ConfiguredInput: t.Optional(t.Intersect([InputDeviceConfiguredInputSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LatencyMs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Configurable settings for the input device.' },
)

export const ListChannelsRequestSchema = t.Object(
  {},
  {
    title: 'ListChannelsRequest',
    description: 'Placeholder documentation for ListChannelsRequest',
  },
)

export const ListInputDeviceTransfersRequestSchema = t.Object(
  {},
  {
    title: 'ListInputDeviceTransfersRequest',
    description: 'Placeholder documentation for ListInputDeviceTransfersRequest',
  },
)

export const ListInputDevicesRequestSchema = t.Object(
  {},
  {
    title: 'ListInputDevicesRequest',
    description: 'Placeholder documentation for ListInputDevicesRequest',
  },
)

export const ListInputSecurityGroupsRequestSchema = t.Object(
  {},
  {
    title: 'ListInputSecurityGroupsRequest',
    description: 'Placeholder documentation for ListInputSecurityGroupsRequest',
  },
)

export const ListInputsRequestSchema = t.Object(
  {},
  { title: 'ListInputsRequest', description: 'Placeholder documentation for ListInputsRequest' },
)

export const ListMultiplexProgramsRequestSchema = t.Object(
  {},
  {
    title: 'ListMultiplexProgramsRequest',
    description: 'Placeholder documentation for ListMultiplexProgramsRequest',
  },
)

export const ListMultiplexesRequestSchema = t.Object(
  {},
  {
    title: 'ListMultiplexesRequest',
    description: 'Placeholder documentation for ListMultiplexesRequest',
  },
)

export const ListOfferingsRequestSchema = t.Object(
  {},
  {
    title: 'ListOfferingsRequest',
    description: 'Placeholder documentation for ListOfferingsRequest',
  },
)

export const ListReservationsRequestSchema = t.Object(
  {},
  {
    title: 'ListReservationsRequest',
    description: 'Placeholder documentation for ListReservationsRequest',
  },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  {
    title: 'ListTagsForResourceRequest',
    description: 'Placeholder documentation for ListTagsForResourceRequest',
  },
)

export const MaintenanceUpdateSettingsSchema = t.Object(
  {
    MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
    MaintenanceScheduledDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceStartTime: t.Optional(t.Intersect([StringPattern010920300Schema, t.Unknown()])),
  },
  { description: 'Placeholder documentation for MaintenanceUpdateSettings' },
)

export const PurchaseOfferingRequestSchema = t.Object(
  {
    Count: t.Intersect([IntegerMin1Schema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RenewalSettings: t.Optional(t.Intersect([RenewalSettingsSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Start: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'PurchaseOfferingRequest',
    description: 'Placeholder documentation for PurchaseOfferingRequest',
  },
)

export const RebootInputDeviceForceSchema = t.UnionEnum(['NO', 'YES'], {
  description: 'Whether or not to force reboot the input device.',
  default: undefined,
})

export const RebootInputDeviceRequestSchema = t.Object(
  { Force: t.Optional(t.Intersect([RebootInputDeviceForceSchema, t.Unknown()])) },
  {
    title: 'RebootInputDeviceRequest',
    description: 'A request to reboot an AWS Elemental device.',
  },
)

export const RejectInputDeviceTransferRequestSchema = t.Object(
  {},
  {
    title: 'RejectInputDeviceTransferRequest',
    description: 'Placeholder documentation for RejectInputDeviceTransferRequest',
  },
)

export const StartChannelRequestSchema = t.Object(
  {},
  {
    title: 'StartChannelRequest',
    description: 'Placeholder documentation for StartChannelRequest',
  },
)

export const StartInputDeviceMaintenanceWindowRequestSchema = t.Object(
  {},
  {
    title: 'StartInputDeviceMaintenanceWindowRequest',
    description: 'Placeholder documentation for StartInputDeviceMaintenanceWindowRequest',
  },
)

export const StartMultiplexRequestSchema = t.Object(
  {},
  {
    title: 'StartMultiplexRequest',
    description: 'Placeholder documentation for StartMultiplexRequest',
  },
)

export const StopChannelRequestSchema = t.Object(
  {},
  { title: 'StopChannelRequest', description: 'Placeholder documentation for StopChannelRequest' },
)

export const StopMultiplexRequestSchema = t.Object(
  {},
  {
    title: 'StopMultiplexRequest',
    description: 'Placeholder documentation for StopMultiplexRequest',
  },
)

export const TransferInputDeviceRequestSchema = t.Object(
  {
    TargetCustomerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransferMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'TransferInputDeviceRequest', description: 'A request to transfer an input device.' },
)

export const UpdateChannelClassRequestSchema = t.Object(
  {
    ChannelClass: t.Intersect([ChannelClassSchema, t.Unknown()]),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
  },
  {
    title: 'UpdateChannelClassRequest',
    description: 'Channel class that the channel should be updated to.',
  },
)

export const UpdateChannelRequestSchema = t.Object(
  {
    CdiInputSpecification: t.Optional(t.Intersect([CdiInputSpecificationSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([ListOfOutputDestinationSchema, t.Unknown()])),
    EncoderSettings: t.Optional(t.Intersect([EncoderSettingsSchema, t.Unknown()])),
    InputAttachments: t.Optional(t.Intersect([ListOfInputAttachmentSchema, t.Unknown()])),
    InputSpecification: t.Optional(t.Intersect([InputSpecificationSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceUpdateSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateChannelRequest', description: 'A request to update a channel.' },
)

export const UpdateInputDeviceRequestSchema = t.Object(
  {
    HdDeviceSettings: t.Optional(t.Intersect([InputDeviceConfigurableSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UhdDeviceSettings: t.Optional(
      t.Intersect([InputDeviceConfigurableSettingsSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateInputDeviceRequest', description: 'A request to update an input device.' },
)

export const ListOfInputDeviceRequestSchema = t.Array(InputDeviceRequestSchema, {
  description: 'Placeholder documentation for __listOfInputDeviceRequest',
})

export const UpdateInputRequestSchema = t.Object(
  {
    Destinations: t.Optional(t.Intersect([ListOfInputDestinationRequestSchema, t.Unknown()])),
    InputDevices: t.Optional(t.Intersect([ListOfInputDeviceRequestSchema, t.Unknown()])),
    InputSecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    MediaConnectFlows: t.Optional(t.Intersect([ListOfMediaConnectFlowRequestSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ListOfInputSourceRequestSchema, t.Unknown()])),
  },
  { title: 'UpdateInputRequest', description: 'A request to update an input.' },
)

export const UpdateInputSecurityGroupRequestSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    WhitelistRules: t.Optional(t.Intersect([ListOfInputWhitelistRuleCidrSchema, t.Unknown()])),
  },
  {
    title: 'UpdateInputSecurityGroupRequest',
    description:
      'The request to update some combination of the Input Security Group name and the IPv4 CIDRs the Input Security Group should allow.',
  },
)

export const UpdateMultiplexProgramRequestSchema = t.Object(
  {
    MultiplexProgramSettings: t.Optional(
      t.Intersect([MultiplexProgramSettingsSchema, t.Unknown()]),
    ),
  },
  {
    title: 'UpdateMultiplexProgramRequest',
    description: 'A request to update a program in a multiplex.',
  },
)

export const UpdateMultiplexRequestSchema = t.Object(
  {
    MultiplexSettings: t.Optional(t.Intersect([MultiplexSettingsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateMultiplexRequest', description: 'A request to update a multiplex.' },
)

export const UpdateReservationRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RenewalSettings: t.Optional(t.Intersect([RenewalSettingsSchema, t.Unknown()])),
  },
  { title: 'UpdateReservationRequest', description: 'Request to update a reservation' },
)
