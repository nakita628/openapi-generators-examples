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

export const AssociateCertificateResponseSchema = Type.Object(
  {},
  { ref: 'AssociateCertificateResponse' },
)

export type AssociateCertificateResponse = Static<typeof AssociateCertificateResponseSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const CancelJobResponseSchema = Type.Object({}, { ref: 'CancelJobResponse' })

export type CancelJobResponse = Static<typeof CancelJobResponseSchema>

export const AccelerationModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED'), Type.Literal('PREFERRED')],
  {
    ref: 'AccelerationMode',
    description:
      "Specify whether the service runs your job with accelerated transcoding. Choose DISABLED if you don't want accelerated transcoding. Choose ENABLED if you want your job to run with accelerated transcoding and to fail if your input files or your job settings aren't compatible with accelerated transcoding. Choose PREFERRED if you want your job to run with accelerated transcoding if the job is compatible with the feature and to run at standard speed if it's not.",
  },
)

export type AccelerationMode = Static<typeof AccelerationModeSchema>

export const AccelerationSettingsSchema = Type.Object(
  {
    Mode: Type.Intersect([
      AccelerationModeSchema,
      Type.Any({
        description:
          'Specify the conditions when the service will run your job with accelerated transcoding.',
      }),
    ]),
  },
  {
    ref: 'AccelerationSettings',
    description:
      'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
  },
)

export type AccelerationSettings = Static<typeof AccelerationSettingsSchema>

export const AccelerationStatusSchema = Type.Union(
  [
    Type.Literal('NOT_APPLICABLE'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('ACCELERATED'),
    Type.Literal('NOT_ACCELERATED'),
  ],
  {
    ref: 'AccelerationStatus',
    description:
      "Describes whether the current job is running with accelerated transcoding. For jobs that have Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE. For jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED, AccelerationStatus is one of the other states. AccelerationStatus is IN_PROGRESS initially, while the service determines whether the input files and job settings are compatible with accelerated transcoding. If they are, AcclerationStatus is ACCELERATED. If your input files and job settings aren't compatible with accelerated transcoding, the service either fails your job or runs it without accelerated transcoding, depending on how you set Acceleration (AccelerationMode). When the service runs your job without accelerated transcoding, AccelerationStatus is NOT_ACCELERATED.",
  },
)

export type AccelerationStatus = Static<typeof AccelerationStatusSchema>

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const BillingTagsSourceSchema = Type.Union(
  [
    Type.Literal('QUEUE'),
    Type.Literal('PRESET'),
    Type.Literal('JOB_TEMPLATE'),
    Type.Literal('JOB'),
  ],
  {
    ref: 'BillingTagsSource',
    description:
      'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
  },
)

export type BillingTagsSource = Static<typeof BillingTagsSourceSchema>

export const TimestampUnixSchema = Type.String({ ref: '__timestampUnix', format: 'date-time' })

export type TimestampUnix = Static<typeof TimestampUnixSchema>

export const JobPhaseSchema = Type.Union(
  [Type.Literal('PROBING'), Type.Literal('TRANSCODING'), Type.Literal('UPLOADING')],
  { ref: 'JobPhase', description: "A job's phase can be PROBING, TRANSCODING OR UPLOADING" },
)

export type JobPhase = Static<typeof JobPhaseSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

export const IntegerMinNegative50Max50Schema = Type.Integer({
  ref: '__integerMinNegative50Max50',
  minimum: -50,
  maximum: 50,
})

export type IntegerMinNegative50Max50 = Static<typeof IntegerMinNegative50Max50Schema>

export const HopDestinationSchema = Type.Object(
  {
    Priority: Type.Optional(
      Type.Intersect([
        IntegerMinNegative50Max50Schema,
        Type.Any({
          description:
            "Optional. When you set up a job to use queue hopping, you can specify a different relative priority for the job in the destination queue. If you don't specify, the relative priority will remain the same as in the previous queue.",
        }),
      ]),
    ),
    Queue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Optional unless the job is submitted on the default queue. When you set up a job to use queue hopping, you can specify a destination queue. This queue cannot be the original queue to which the job is submitted. If the original queue isn't the default queue and you don't specify the destination queue, the job will move to the default queue.",
        }),
      ]),
    ),
    WaitMinutes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Required for setting up a job to use queue hopping. Minimum wait time in minutes until the job can hop to the destination queue. Valid range is 1 to 4320 minutes, inclusive.',
        }),
      ]),
    ),
  },
  {
    ref: 'HopDestination',
    description:
      'Optional. Configuration for a destination queue to which the job can hop once a customer-defined minimum wait time has passed.',
  },
)

export type HopDestination = Static<typeof HopDestinationSchema>

export const ListOfHopDestinationSchema = Type.Array(HopDestinationSchema, {
  ref: '__listOfHopDestination',
})

export type ListOfHopDestination = Static<typeof ListOfHopDestinationSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: '__listOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const JobMessagesSchema = Type.Object(
  {
    Info: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "List of messages that are informational only and don't indicate a problem with your job.",
        }),
      ]),
    ),
    Warning: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'List of messages that warn about conditions that might cause your job not to run or to fail.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobMessages',
    description:
      'Provides messages from the service about jobs that you have already successfully submitted.',
  },
)

export type JobMessages = Static<typeof JobMessagesSchema>

export const VideoDetailSchema = Type.Object(
  {
    HeightInPx: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Height in pixels for the output' })]),
    ),
    WidthInPx: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Width in pixels for the output' })]),
    ),
  },
  { ref: 'VideoDetail', description: "Contains details about the output's video stream" },
)

export type VideoDetail = Static<typeof VideoDetailSchema>

export const OutputDetailSchema = Type.Object(
  {
    DurationInMs: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Duration in milliseconds' })]),
    ),
    VideoDetails: Type.Optional(
      Type.Intersect([
        VideoDetailSchema,
        Type.Any({ description: "Contains details about the output's video stream" }),
      ]),
    ),
  },
  { ref: 'OutputDetail', description: 'Details regarding output' },
)

export type OutputDetail = Static<typeof OutputDetailSchema>

export const ListOfOutputDetailSchema = Type.Array(OutputDetailSchema, {
  ref: '__listOfOutputDetail',
})

export type ListOfOutputDetail = Static<typeof ListOfOutputDetailSchema>

export const OutputGroupDetailSchema = Type.Object(
  {
    OutputDetails: Type.Optional(
      Type.Intersect([
        ListOfOutputDetailSchema,
        Type.Any({ description: 'Details about the output' }),
      ]),
    ),
  },
  {
    ref: 'OutputGroupDetail',
    description: 'Contains details about the output groups specified in the job settings.',
  },
)

export type OutputGroupDetail = Static<typeof OutputGroupDetailSchema>

export const ListOfOutputGroupDetailSchema = Type.Array(OutputGroupDetailSchema, {
  ref: '__listOfOutputGroupDetail',
})

export type ListOfOutputGroupDetail = Static<typeof ListOfOutputGroupDetailSchema>

export const QueueTransitionSchema = Type.Object(
  {
    DestinationQueue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The queue that the job was on after the transition.' }),
      ]),
    ),
    SourceQueue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The queue that the job was on before the transition.' }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description:
            'The time, in Unix epoch format, that the job moved from the source queue to the destination queue.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueueTransition',
    description:
      'Description of the source and destination queues between which the job has moved, along with the timestamp of the move',
  },
)

export type QueueTransition = Static<typeof QueueTransitionSchema>

export const ListOfQueueTransitionSchema = Type.Array(QueueTransitionSchema, {
  ref: '__listOfQueueTransition',
})

export type ListOfQueueTransition = Static<typeof ListOfQueueTransitionSchema>

export const IntegerMinNegative1000Max1000Schema = Type.Integer({
  ref: '__integerMinNegative1000Max1000',
  minimum: -1000,
  maximum: 1000,
})

export type IntegerMinNegative1000Max1000 = Static<typeof IntegerMinNegative1000Max1000Schema>

export const StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema = Type.String({
  ref: '__stringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNG',
  pattern:
    '^((s3://(.*?)\\.(bmp|BMP|png|PNG))|(https?://(.*?)\\.(bmp|BMP|png|PNG)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
  minLength: 14,
})

export type StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNG = Static<
  typeof StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema
>

export const AvailBlankingSchema = Type.Object(
  {
    AvailBlankingImage: Type.Optional(
      Type.Intersect([
        StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema,
        Type.Any({
          description:
            'Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.',
        }),
      ]),
    ),
  },
  {
    ref: 'AvailBlanking',
    description:
      'Use ad avail blanking settings to specify your output content during SCTE-35 triggered ad avails. You can blank your video or overlay it with an image. MediaConvert also removes any audio and embedded captions during the ad avail. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ad-avail-blanking.html.',
  },
)

export type AvailBlanking = Static<typeof AvailBlankingSchema>

export const StringPatternSNManifestConfirmConditionNotificationNSSchema = Type.String({
  ref: '__stringPatternSNManifestConfirmConditionNotificationNS',
  pattern: '^\\s*<(.|\\n)*ManifestConfirmConditionNotification(.|\\n)*>\\s*$',
})

export type StringPatternSNManifestConfirmConditionNotificationNS = Static<
  typeof StringPatternSNManifestConfirmConditionNotificationNSSchema
>

export const EsamManifestConfirmConditionNotificationSchema = Type.Object(
  {
    MccXml: Type.Optional(
      Type.Intersect([
        StringPatternSNManifestConfirmConditionNotificationNSSchema,
        Type.Any({
          description:
            'Provide your ESAM ManifestConfirmConditionNotification XML document inside your JSON job settings. Form the XML document as per OC-SP-ESAM-API-I03-131025. The transcoder will use the Manifest Conditioning instructions in the message that you supply.',
        }),
      ]),
    ),
  },
  {
    ref: 'EsamManifestConfirmConditionNotification',
    description: 'ESAM ManifestConfirmConditionNotification defined by OC-SP-ESAM-API-I03-131025.',
  },
)

export type EsamManifestConfirmConditionNotification = Static<
  typeof EsamManifestConfirmConditionNotificationSchema
>

export const IntegerMin0Max30000Schema = Type.Integer({
  ref: '__integerMin0Max30000',
  minimum: 0,
  maximum: 30000,
})

export type IntegerMin0Max30000 = Static<typeof IntegerMin0Max30000Schema>

export const StringPatternSNSignalProcessingNotificationNSSchema = Type.String({
  ref: '__stringPatternSNSignalProcessingNotificationNS',
  pattern: '^\\s*<(.|\\n)*SignalProcessingNotification(.|\\n)*>\\s*$',
})

export type StringPatternSNSignalProcessingNotificationNS = Static<
  typeof StringPatternSNSignalProcessingNotificationNSSchema
>

export const EsamSignalProcessingNotificationSchema = Type.Object(
  {
    SccXml: Type.Optional(
      Type.Intersect([
        StringPatternSNSignalProcessingNotificationNSSchema,
        Type.Any({
          description:
            "Provide your ESAM SignalProcessingNotification XML document inside your JSON job settings. Form the XML document as per OC-SP-ESAM-API-I03-131025. The transcoder will use the signal processing instructions in the message that you supply. Provide your ESAM SignalProcessingNotification XML document inside your JSON job settings. For your MPEG2-TS file outputs, if you want the service to place SCTE-35 markers at the insertion points you specify in the XML document, you must also enable SCTE-35 ESAM (scte35Esam). Note that you can either specify an ESAM XML document or enable SCTE-35 passthrough. You can't do both.",
        }),
      ]),
    ),
  },
  {
    ref: 'EsamSignalProcessingNotification',
    description: 'ESAM SignalProcessingNotification data defined by OC-SP-ESAM-API-I03-131025.',
  },
)

export type EsamSignalProcessingNotification = Static<typeof EsamSignalProcessingNotificationSchema>

export const EsamSettingsSchema = Type.Object(
  {
    ManifestConfirmConditionNotification: Type.Optional(
      Type.Intersect([
        EsamManifestConfirmConditionNotificationSchema,
        Type.Any({
          description:
            'Specifies an ESAM ManifestConfirmConditionNotification XML as per OC-SP-ESAM-API-I03-131025. The transcoder uses the manifest conditioning instructions that you provide in the setting MCC XML (mccXml).',
        }),
      ]),
    ),
    ResponseSignalPreroll: Type.Optional(
      Type.Intersect([
        IntegerMin0Max30000Schema,
        Type.Any({
          description:
            'Specifies the stream distance, in milliseconds, between the SCTE 35 messages that the transcoder places and the splice points that they refer to. If the time between the start of the asset and the SCTE-35 message is less than this value, then the transcoder places the SCTE-35 marker at the beginning of the stream.',
        }),
      ]),
    ),
    SignalProcessingNotification: Type.Optional(
      Type.Intersect([
        EsamSignalProcessingNotificationSchema,
        Type.Any({
          description:
            'Specifies an ESAM SignalProcessingNotification XML as per OC-SP-ESAM-API-I03-131025. The transcoder uses the signal processing instructions that you provide in the setting SCC XML (sccXml).',
        }),
      ]),
    ),
  },
  {
    ref: 'EsamSettings',
    description:
      "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
  },
)

export type EsamSettings = Static<typeof EsamSettingsSchema>

export const CopyProtectionActionSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('STRIP')],
  {
    ref: 'CopyProtectionAction',
    description:
      'The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
  },
)

export type CopyProtectionAction = Static<typeof CopyProtectionActionSchema>

export const VchipActionSchema = Type.Union([Type.Literal('PASSTHROUGH'), Type.Literal('STRIP')], {
  ref: 'VchipAction',
  description:
    'The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
})

export type VchipAction = Static<typeof VchipActionSchema>

export const ExtendedDataServicesSchema = Type.Object(
  {
    CopyProtectionAction: Type.Optional(
      Type.Intersect([
        CopyProtectionActionSchema,
        Type.Any({
          description:
            'The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
        }),
      ]),
    ),
    VchipAction: Type.Optional(
      Type.Intersect([
        VchipActionSchema,
        Type.Any({
          description:
            'The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExtendedDataServices',
    description:
      'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
  },
)

export type ExtendedDataServices = Static<typeof ExtendedDataServicesSchema>

export const StringMin1Schema = Type.String({ ref: '__stringMin1', minLength: 1 })

export type StringMin1 = Static<typeof StringMin1Schema>

export const ListOfStringMin1Schema = Type.Array(StringMin1Schema, { ref: '__listOf__stringMin1' })

export type ListOfStringMin1 = Static<typeof ListOfStringMin1Schema>

export const AudioSelectorGroupSchema = Type.Object(
  {
    AudioSelectorNames: Type.Optional(
      Type.Intersect([
        ListOfStringMin1Schema,
        Type.Any({
          description:
            'Name of an Audio Selector within the same input to include in the group. Audio selector names are standardized, based on their order within the input (e.g., "Audio Selector 1"). The audio selector name parameter can be repeated to add any number of audio selectors to the group.',
        }),
      ]),
    ),
  },
  {
    ref: 'AudioSelectorGroup',
    description:
      "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
  },
)

export type AudioSelectorGroup = Static<typeof AudioSelectorGroupSchema>

export const MapOfAudioSelectorGroupSchema = Type.Record(Type.String(), AudioSelectorGroupSchema, {
  ref: '__mapOfAudioSelectorGroup',
})

export type MapOfAudioSelectorGroup = Static<typeof MapOfAudioSelectorGroupSchema>

export const AudioDurationCorrectionSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('AUTO'), Type.Literal('TRACK'), Type.Literal('FRAME')],
  {
    ref: 'AudioDurationCorrection',
    description:
      'Apply audio timing corrections to help synchronize audio and video in your output. To apply timing corrections, your input must meet the following requirements: * Container: MP4, or MOV, with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following audio timing correction settings: * Disabled (Default): Apply no correction. * Auto: Recommended for most inputs. MediaConvert analyzes the audio timing in your input and determines which correction setting to use, if needed. * Track: Adjust the duration of each audio frame by a constant amount to align the audio track length with STTS duration. Track-level correction does not affect pitch, and is recommended for tonal audio content such as music. * Frame: Adjust the duration of each audio frame by a variable amount to align audio frames with STTS timestamps. No corrections are made to already-aligned frames. Frame-level correction may affect the pitch of corrected frames, and is recommended for atonal audio content such as speech or percussion.',
  },
)

export type AudioDurationCorrection = Static<typeof AudioDurationCorrectionSchema>

export const StringMin3Max3PatternAZaZ3Schema = Type.String({
  ref: '__stringMin3Max3PatternAZaZ3',
  pattern: '^[A-Za-z]{3}$',
  minLength: 3,
  maxLength: 3,
})

export type StringMin3Max3PatternAZaZ3 = Static<typeof StringMin3Max3PatternAZaZ3Schema>

export const AudioDefaultSelectionSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('NOT_DEFAULT')],
  {
    ref: 'AudioDefaultSelection',
    description:
      "Enable this setting on one audio selector to set it as the default for the job. The service uses this default for outputs where it can't find the specified input audio. If you don't set a default, those outputs have no audio.",
  },
)

export type AudioDefaultSelection = Static<typeof AudioDefaultSelectionSchema>

export const StringPatternS3HttpsSchema = Type.String({
  ref: '__stringPatternS3Https',
  pattern: '^s3://([^\\/]+\\/+)+((([^\\/]*)))|^https?://[^\\/].*[^&]$',
})

export type StringPatternS3Https = Static<typeof StringPatternS3HttpsSchema>

export const LanguageCodeSchema = Type.Union(
  [
    Type.Literal('ENG'),
    Type.Literal('SPA'),
    Type.Literal('FRA'),
    Type.Literal('DEU'),
    Type.Literal('GER'),
    Type.Literal('ZHO'),
    Type.Literal('ARA'),
    Type.Literal('HIN'),
    Type.Literal('JPN'),
    Type.Literal('RUS'),
    Type.Literal('POR'),
    Type.Literal('ITA'),
    Type.Literal('URD'),
    Type.Literal('VIE'),
    Type.Literal('KOR'),
    Type.Literal('PAN'),
    Type.Literal('ABK'),
    Type.Literal('AAR'),
    Type.Literal('AFR'),
    Type.Literal('AKA'),
    Type.Literal('SQI'),
    Type.Literal('AMH'),
    Type.Literal('ARG'),
    Type.Literal('HYE'),
    Type.Literal('ASM'),
    Type.Literal('AVA'),
    Type.Literal('AVE'),
    Type.Literal('AYM'),
    Type.Literal('AZE'),
    Type.Literal('BAM'),
    Type.Literal('BAK'),
    Type.Literal('EUS'),
    Type.Literal('BEL'),
    Type.Literal('BEN'),
    Type.Literal('BIH'),
    Type.Literal('BIS'),
    Type.Literal('BOS'),
    Type.Literal('BRE'),
    Type.Literal('BUL'),
    Type.Literal('MYA'),
    Type.Literal('CAT'),
    Type.Literal('KHM'),
    Type.Literal('CHA'),
    Type.Literal('CHE'),
    Type.Literal('NYA'),
    Type.Literal('CHU'),
    Type.Literal('CHV'),
    Type.Literal('COR'),
    Type.Literal('COS'),
    Type.Literal('CRE'),
    Type.Literal('HRV'),
    Type.Literal('CES'),
    Type.Literal('DAN'),
    Type.Literal('DIV'),
    Type.Literal('NLD'),
    Type.Literal('DZO'),
    Type.Literal('ENM'),
    Type.Literal('EPO'),
    Type.Literal('EST'),
    Type.Literal('EWE'),
    Type.Literal('FAO'),
    Type.Literal('FIJ'),
    Type.Literal('FIN'),
    Type.Literal('FRM'),
    Type.Literal('FUL'),
    Type.Literal('GLA'),
    Type.Literal('GLG'),
    Type.Literal('LUG'),
    Type.Literal('KAT'),
    Type.Literal('ELL'),
    Type.Literal('GRN'),
    Type.Literal('GUJ'),
    Type.Literal('HAT'),
    Type.Literal('HAU'),
    Type.Literal('HEB'),
    Type.Literal('HER'),
    Type.Literal('HMO'),
    Type.Literal('HUN'),
    Type.Literal('ISL'),
    Type.Literal('IDO'),
    Type.Literal('IBO'),
    Type.Literal('IND'),
    Type.Literal('INA'),
    Type.Literal('ILE'),
    Type.Literal('IKU'),
    Type.Literal('IPK'),
    Type.Literal('GLE'),
    Type.Literal('JAV'),
    Type.Literal('KAL'),
    Type.Literal('KAN'),
    Type.Literal('KAU'),
    Type.Literal('KAS'),
    Type.Literal('KAZ'),
    Type.Literal('KIK'),
    Type.Literal('KIN'),
    Type.Literal('KIR'),
    Type.Literal('KOM'),
    Type.Literal('KON'),
    Type.Literal('KUA'),
    Type.Literal('KUR'),
    Type.Literal('LAO'),
    Type.Literal('LAT'),
    Type.Literal('LAV'),
    Type.Literal('LIM'),
    Type.Literal('LIN'),
    Type.Literal('LIT'),
    Type.Literal('LUB'),
    Type.Literal('LTZ'),
    Type.Literal('MKD'),
    Type.Literal('MLG'),
    Type.Literal('MSA'),
    Type.Literal('MAL'),
    Type.Literal('MLT'),
    Type.Literal('GLV'),
    Type.Literal('MRI'),
    Type.Literal('MAR'),
    Type.Literal('MAH'),
    Type.Literal('MON'),
    Type.Literal('NAU'),
    Type.Literal('NAV'),
    Type.Literal('NDE'),
    Type.Literal('NBL'),
    Type.Literal('NDO'),
    Type.Literal('NEP'),
    Type.Literal('SME'),
    Type.Literal('NOR'),
    Type.Literal('NOB'),
    Type.Literal('NNO'),
    Type.Literal('OCI'),
    Type.Literal('OJI'),
    Type.Literal('ORI'),
    Type.Literal('ORM'),
    Type.Literal('OSS'),
    Type.Literal('PLI'),
    Type.Literal('FAS'),
    Type.Literal('POL'),
    Type.Literal('PUS'),
    Type.Literal('QUE'),
    Type.Literal('QAA'),
    Type.Literal('RON'),
    Type.Literal('ROH'),
    Type.Literal('RUN'),
    Type.Literal('SMO'),
    Type.Literal('SAG'),
    Type.Literal('SAN'),
    Type.Literal('SRD'),
    Type.Literal('SRB'),
    Type.Literal('SNA'),
    Type.Literal('III'),
    Type.Literal('SND'),
    Type.Literal('SIN'),
    Type.Literal('SLK'),
    Type.Literal('SLV'),
    Type.Literal('SOM'),
    Type.Literal('SOT'),
    Type.Literal('SUN'),
    Type.Literal('SWA'),
    Type.Literal('SSW'),
    Type.Literal('SWE'),
    Type.Literal('TGL'),
    Type.Literal('TAH'),
    Type.Literal('TGK'),
    Type.Literal('TAM'),
    Type.Literal('TAT'),
    Type.Literal('TEL'),
    Type.Literal('THA'),
    Type.Literal('BOD'),
    Type.Literal('TIR'),
    Type.Literal('TON'),
    Type.Literal('TSO'),
    Type.Literal('TSN'),
    Type.Literal('TUR'),
    Type.Literal('TUK'),
    Type.Literal('TWI'),
    Type.Literal('UIG'),
    Type.Literal('UKR'),
    Type.Literal('UZB'),
    Type.Literal('VEN'),
    Type.Literal('VOL'),
    Type.Literal('WLN'),
    Type.Literal('CYM'),
    Type.Literal('FRY'),
    Type.Literal('WOL'),
    Type.Literal('XHO'),
    Type.Literal('YID'),
    Type.Literal('YOR'),
    Type.Literal('ZHA'),
    Type.Literal('ZUL'),
    Type.Literal('ORJ'),
    Type.Literal('QPC'),
    Type.Literal('TNG'),
    Type.Literal('SRP'),
  ],
  {
    ref: 'LanguageCode',
    description:
      'Specify the language, using the ISO 639-2 three-letter code listed at https://www.loc.gov/standards/iso639-2/php/code_list.php.',
  },
)

export type LanguageCode = Static<typeof LanguageCodeSchema>

export const HlsRenditionGroupSettingsSchema = Type.Object(
  {
    RenditionGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Optional. Specify alternative group ID' }),
      ]),
    ),
    RenditionLanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description: 'Optional. Specify ISO 639-2 or ISO 639-3 code in the language property',
        }),
      ]),
    ),
    RenditionName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Optional. Specify media name' })]),
    ),
  },
  {
    ref: 'HlsRenditionGroupSettings',
    description:
      'Settings specific to audio sources in an HLS alternate rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique audio track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the properties provided, the job fails. If no properties in hlsRenditionGroupSettings are specified, the default audio track within the video segment is chosen. If there is no audio within video segment, the alternative audio with DEFAULT=YES is chosen instead.',
  },
)

export type HlsRenditionGroupSettings = Static<typeof HlsRenditionGroupSettingsSchema>

export const IntegerMinNegative2147483648Max2147483647Schema = Type.Integer({
  ref: '__integerMinNegative2147483648Max2147483647',
  minimum: -2147483648,
  maximum: 2147483647,
})

export type IntegerMinNegative2147483648Max2147483647 = Static<
  typeof IntegerMinNegative2147483648Max2147483647Schema
>

export const IntegerMin1Max2147483647Schema = Type.Integer({
  ref: '__integerMin1Max2147483647',
  minimum: 1,
  maximum: 2147483647,
})

export type IntegerMin1Max2147483647 = Static<typeof IntegerMin1Max2147483647Schema>

export const ListOfIntegerMin1Max2147483647Schema = Type.Array(IntegerMin1Max2147483647Schema, {
  ref: '__listOf__integerMin1Max2147483647',
})

export type ListOfIntegerMin1Max2147483647 = Static<typeof ListOfIntegerMin1Max2147483647Schema>

export const IntegerMin0Max8Schema = Type.Integer({
  ref: '__integerMin0Max8',
  minimum: 0,
  maximum: 8,
})

export type IntegerMin0Max8 = Static<typeof IntegerMin0Max8Schema>

export const IntegerMinNegative60Max6Schema = Type.Integer({
  ref: '__integerMinNegative60Max6',
  minimum: -60,
  maximum: 6,
})

export type IntegerMinNegative60Max6 = Static<typeof IntegerMinNegative60Max6Schema>

export const ListOfIntegerMinNegative60Max6Schema = Type.Array(IntegerMinNegative60Max6Schema, {
  ref: '__listOf__integerMinNegative60Max6',
})

export type ListOfIntegerMinNegative60Max6 = Static<typeof ListOfIntegerMinNegative60Max6Schema>

export const DoubleMinNegative60Max6Schema = Type.Number({ ref: '__doubleMinNegative60Max6' })

export type DoubleMinNegative60Max6 = Static<typeof DoubleMinNegative60Max6Schema>

export const ListOfDoubleMinNegative60Max6Schema = Type.Array(DoubleMinNegative60Max6Schema, {
  ref: '__listOf__doubleMinNegative60Max6',
})

export type ListOfDoubleMinNegative60Max6 = Static<typeof ListOfDoubleMinNegative60Max6Schema>

export const OutputChannelMappingSchema = Type.Object(
  {
    InputChannels: Type.Optional(
      Type.Intersect([
        ListOfIntegerMinNegative60Max6Schema,
        Type.Any({
          description:
            'Use this setting to specify your remix values when they are integers, such as -10, 0, or 4.',
        }),
      ]),
    ),
    InputChannelsFineTune: Type.Optional(
      Type.Intersect([
        ListOfDoubleMinNegative60Max6Schema,
        Type.Any({
          description:
            'Use this setting to specify your remix values when they have a decimal component, such as -10.312, 0.08, or 4.9. MediaConvert rounds your remixing values to the nearest thousandth.',
        }),
      ]),
    ),
  },
  { ref: 'OutputChannelMapping', description: 'OutputChannel mapping settings.' },
)

export type OutputChannelMapping = Static<typeof OutputChannelMappingSchema>

export const ListOfOutputChannelMappingSchema = Type.Array(OutputChannelMappingSchema, {
  ref: '__listOfOutputChannelMapping',
})

export type ListOfOutputChannelMapping = Static<typeof ListOfOutputChannelMappingSchema>

export const ChannelMappingSchema = Type.Object(
  {
    OutputChannels: Type.Optional(
      Type.Intersect([
        ListOfOutputChannelMappingSchema,
        Type.Any({
          description:
            'In your JSON job specification, include one child of OutputChannels for each audio channel that you want in your output. Each child should contain one instance of InputChannels or InputChannelsFineTune.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChannelMapping',
    description:
      "Channel mapping (ChannelMapping) contains the group of fields that hold the remixing value for each channel, in dB. Specify remix values to indicate how much of the content from your input audio channel you want in your output audio channels. Each instance of the InputChannels or InputChannelsFineTune array specifies these values for one output channel. Use one instance of this array for each output channel. In the console, each array corresponds to a column in the graphical depiction of the mapping matrix. The rows of the graphical matrix correspond to input channels. Valid values are within the range from -60 (mute) through 6. A setting of 0 passes the input channel unchanged to the output channel (no attenuation or amplification). Use InputChannels or InputChannelsFineTune to specify your remix values. Don't use both.",
  },
)

export type ChannelMapping = Static<typeof ChannelMappingSchema>

export const IntegerMin1Max64Schema = Type.Integer({
  ref: '__integerMin1Max64',
  minimum: 1,
  maximum: 64,
})

export type IntegerMin1Max64 = Static<typeof IntegerMin1Max64Schema>

export const RemixSettingsSchema = Type.Object(
  {
    ChannelMapping: Type.Optional(
      Type.Intersect([
        ChannelMappingSchema,
        Type.Any({
          description:
            "Channel mapping (ChannelMapping) contains the group of fields that hold the remixing value for each channel, in dB. Specify remix values to indicate how much of the content from your input audio channel you want in your output audio channels. Each instance of the InputChannels or InputChannelsFineTune array specifies these values for one output channel. Use one instance of this array for each output channel. In the console, each array corresponds to a column in the graphical depiction of the mapping matrix. The rows of the graphical matrix correspond to input channels. Valid values are within the range from -60 (mute) through 6. A setting of 0 passes the input channel unchanged to the output channel (no attenuation or amplification). Use InputChannels or InputChannelsFineTune to specify your remix values. Don't use both.",
        }),
      ]),
    ),
    ChannelsIn: Type.Optional(
      Type.Intersect([
        IntegerMin1Max64Schema,
        Type.Any({
          description:
            'Specify the number of audio channels from your input that you want to use in your output. With remixing, you might combine or split the data in these channels, so the number of channels in your final output might be different. If you are doing both input channel mapping and output channel mapping, the number of output channels in your input mapping must be the same as the number of input channels in your output mapping.',
        }),
      ]),
    ),
    ChannelsOut: Type.Optional(
      Type.Intersect([
        IntegerMin1Max64Schema,
        Type.Any({
          description:
            'Specify the number of channels in this output after remixing. Valid values: 1, 2, 4, 6, 8... 64. (1 and even numbers to 64.) If you are doing both input channel mapping and output channel mapping, the number of output channels in your input mapping must be the same as the number of input channels in your output mapping.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemixSettings',
    description:
      'Use Manual audio remixing (RemixSettings) to adjust audio levels for each audio channel in each output of your job. With audio remixing, you can output more or fewer audio channels than your input audio source provides.',
  },
)

export type RemixSettings = Static<typeof RemixSettingsSchema>

export const AudioSelectorTypeSchema = Type.Union(
  [
    Type.Literal('PID'),
    Type.Literal('TRACK'),
    Type.Literal('LANGUAGE_CODE'),
    Type.Literal('HLS_RENDITION_GROUP'),
  ],
  { ref: 'AudioSelectorType', description: 'Specifies the type of the audio selector.' },
)

export type AudioSelectorType = Static<typeof AudioSelectorTypeSchema>

export const AudioSelectorSchema = Type.Object(
  {
    AudioDurationCorrection: Type.Optional(
      Type.Intersect([
        AudioDurationCorrectionSchema,
        Type.Any({
          description:
            'Apply audio timing corrections to help synchronize audio and video in your output. To apply timing corrections, your input must meet the following requirements: * Container: MP4, or MOV, with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following audio timing correction settings: * Disabled (Default): Apply no correction. * Auto: Recommended for most inputs. MediaConvert analyzes the audio timing in your input and determines which correction setting to use, if needed. * Track: Adjust the duration of each audio frame by a constant amount to align the audio track length with STTS duration. Track-level correction does not affect pitch, and is recommended for tonal audio content such as music. * Frame: Adjust the duration of each audio frame by a variable amount to align audio frames with STTS timestamps. No corrections are made to already-aligned frames. Frame-level correction may affect the pitch of corrected frames, and is recommended for atonal audio content such as speech or percussion.',
        }),
      ]),
    ),
    CustomLanguageCode: Type.Optional(
      Type.Intersect([
        StringMin3Max3PatternAZaZ3Schema,
        Type.Any({
          description:
            'Selects a specific language code from within an audio source, using the ISO 639-2 or ISO 639-3 three-letter language code',
        }),
      ]),
    ),
    DefaultSelection: Type.Optional(
      Type.Intersect([
        AudioDefaultSelectionSchema,
        Type.Any({
          description:
            "Enable this setting on one audio selector to set it as the default for the job. The service uses this default for outputs where it can't find the specified input audio. If you don't set a default, those outputs have no audio.",
        }),
      ]),
    ),
    ExternalAudioFileInput: Type.Optional(
      Type.Intersect([
        StringPatternS3HttpsSchema,
        Type.Any({ description: 'Specifies audio data from an external file source.' }),
      ]),
    ),
    HlsRenditionGroupSettings: Type.Optional(
      Type.Intersect([
        HlsRenditionGroupSettingsSchema,
        Type.Any({
          description:
            'Settings specific to audio sources in an HLS alternate rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique audio track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the properties provided, the job fails. If no properties in hlsRenditionGroupSettings are specified, the default audio track within the video segment is chosen. If there is no audio within video segment, the alternative audio with DEFAULT=YES is chosen instead.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'Selects a specific language code from within an audio source.' }),
      ]),
    ),
    Offset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description:
            'Specifies a time delta in milliseconds to offset the audio from the input video.',
        }),
      ]),
    ),
    Pids: Type.Optional(
      Type.Intersect([
        ListOfIntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Selects a specific PID from within an audio source (e.g. 257 selects PID 0x101).',
        }),
      ]),
    ),
    ProgramSelection: Type.Optional(
      Type.Intersect([
        IntegerMin0Max8Schema,
        Type.Any({
          description:
            'Use this setting for input streams that contain Dolby E, to have the service extract specific program data from the track. To select multiple programs, create multiple selectors with the same Track and different Program numbers. In the console, this setting is visible when you set Selector type to Track. Choose the program number from the dropdown list. If you are sending a JSON file, provide the program ID, which is part of the audio metadata. If your input file has incorrect metadata, you can choose All channels instead of a program number to have the service ignore the program IDs and include all the programs in the track.',
        }),
      ]),
    ),
    RemixSettings: Type.Optional(
      Type.Intersect([
        RemixSettingsSchema,
        Type.Any({
          description:
            'Use these settings to reorder the audio channels of one input to match those of another input. This allows you to combine the two files into a single output, one after the other.',
        }),
      ]),
    ),
    SelectorType: Type.Optional(
      Type.Intersect([
        AudioSelectorTypeSchema,
        Type.Any({ description: 'Specifies the type of the audio selector.' }),
      ]),
    ),
    Tracks: Type.Optional(
      Type.Intersect([
        ListOfIntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Identify a track from the input audio to include in this selector by entering the track index number. To include several tracks in a single audio selector, specify multiple tracks as follows. Using the console, enter a comma-separated list. For examle, type "1,2,3" to include tracks 1 through 3. Specifying directly in your JSON job file, provide the track numbers in an array. For example, "tracks": [1,2,3].',
        }),
      ]),
    ),
  },
  {
    ref: 'AudioSelector',
    description:
      'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
  },
)

export type AudioSelector = Static<typeof AudioSelectorSchema>

export const MapOfAudioSelectorSchema = Type.Record(Type.String(), AudioSelectorSchema, {
  ref: '__mapOfAudioSelector',
})

export type MapOfAudioSelector = Static<typeof MapOfAudioSelectorSchema>

export const AncillaryConvert608To708Schema = Type.Union(
  [Type.Literal('UPCONVERT'), Type.Literal('DISABLED')],
  {
    ref: 'AncillaryConvert608To708',
    description:
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  },
)

export type AncillaryConvert608To708 = Static<typeof AncillaryConvert608To708Schema>

export const IntegerMin1Max4Schema = Type.Integer({
  ref: '__integerMin1Max4',
  minimum: 1,
  maximum: 4,
})

export type IntegerMin1Max4 = Static<typeof IntegerMin1Max4Schema>

export const AncillaryTerminateCaptionsSchema = Type.Union(
  [Type.Literal('END_OF_INPUT'), Type.Literal('DISABLED')],
  {
    ref: 'AncillaryTerminateCaptions',
    description:
      'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
  },
)

export type AncillaryTerminateCaptions = Static<typeof AncillaryTerminateCaptionsSchema>

export const AncillarySourceSettingsSchema = Type.Object(
  {
    Convert608To708: Type.Optional(
      Type.Intersect([
        AncillaryConvert608To708Schema,
        Type.Any({
          description:
            'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
        }),
      ]),
    ),
    SourceAncillaryChannelNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max4Schema,
        Type.Any({
          description:
            'Specifies the 608 channel number in the ancillary data track from which to extract captions. Unused for passthrough.',
        }),
      ]),
    ),
    TerminateCaptions: Type.Optional(
      Type.Intersect([
        AncillaryTerminateCaptionsSchema,
        Type.Any({
          description:
            'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
        }),
      ]),
    ),
  },
  { ref: 'AncillarySourceSettings', description: 'Settings for ancillary captions source.' },
)

export type AncillarySourceSettings = Static<typeof AncillarySourceSettingsSchema>

export const DvbSubSourceSettingsSchema = Type.Object(
  {
    Pid: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When using DVB-Sub with Burn-In or SMPTE-TT, use this PID for the source content. Unused for DVB-Sub passthrough. All DVB-Sub content is passed through, regardless of selectors.',
        }),
      ]),
    ),
  },
  { ref: 'DvbSubSourceSettings', description: 'DVB Sub Source Settings' },
)

export type DvbSubSourceSettings = Static<typeof DvbSubSourceSettingsSchema>

export const EmbeddedConvert608To708Schema = Type.Union(
  [Type.Literal('UPCONVERT'), Type.Literal('DISABLED')],
  {
    ref: 'EmbeddedConvert608To708',
    description:
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  },
)

export type EmbeddedConvert608To708 = Static<typeof EmbeddedConvert608To708Schema>

export const IntegerMin1Max1Schema = Type.Integer({
  ref: '__integerMin1Max1',
  minimum: 1,
  maximum: 1,
})

export type IntegerMin1Max1 = Static<typeof IntegerMin1Max1Schema>

export const EmbeddedTerminateCaptionsSchema = Type.Union(
  [Type.Literal('END_OF_INPUT'), Type.Literal('DISABLED')],
  {
    ref: 'EmbeddedTerminateCaptions',
    description:
      'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
  },
)

export type EmbeddedTerminateCaptions = Static<typeof EmbeddedTerminateCaptionsSchema>

export const EmbeddedSourceSettingsSchema = Type.Object(
  {
    Convert608To708: Type.Optional(
      Type.Intersect([
        EmbeddedConvert608To708Schema,
        Type.Any({
          description:
            'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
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
        IntegerMin1Max1Schema,
        Type.Any({
          description:
            "Specifies the video track index used for extracting captions. The system only supports one input video track, so this should always be set to '1'.",
        }),
      ]),
    ),
    TerminateCaptions: Type.Optional(
      Type.Intersect([
        EmbeddedTerminateCaptionsSchema,
        Type.Any({
          description:
            'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
        }),
      ]),
    ),
  },
  { ref: 'EmbeddedSourceSettings', description: 'Settings for embedded captions Source' },
)

export type EmbeddedSourceSettings = Static<typeof EmbeddedSourceSettingsSchema>

export const FileSourceConvert608To708Schema = Type.Union(
  [Type.Literal('UPCONVERT'), Type.Literal('DISABLED')],
  {
    ref: 'FileSourceConvert608To708',
    description:
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  },
)

export type FileSourceConvert608To708 = Static<typeof FileSourceConvert608To708Schema>

export const IntegerMin1Max1001Schema = Type.Integer({
  ref: '__integerMin1Max1001',
  minimum: 1,
  maximum: 1001,
})

export type IntegerMin1Max1001 = Static<typeof IntegerMin1Max1001Schema>

export const IntegerMin1Max60000Schema = Type.Integer({
  ref: '__integerMin1Max60000',
  minimum: 1,
  maximum: 60000,
})

export type IntegerMin1Max60000 = Static<typeof IntegerMin1Max60000Schema>

export const CaptionSourceFramerateSchema = Type.Object(
  {
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max1001Schema,
        Type.Any({
          description:
            'Specify the denominator of the fraction that represents the frame rate for the setting Caption source frame rate (CaptionSourceFramerate). Use this setting along with the setting Framerate numerator (framerateNumerator).',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max60000Schema,
        Type.Any({
          description:
            'Specify the numerator of the fraction that represents the frame rate for the setting Caption source frame rate (CaptionSourceFramerate). Use this setting along with the setting Framerate denominator (framerateDenominator).',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptionSourceFramerate',
    description:
      'Ignore this setting unless your input captions format is SCC. To have the service compensate for differing frame rates between your input captions and input video, specify the frame rate of the captions file. Specify this value as a fraction. When you work directly in your JSON job specification, use the settings framerateNumerator and framerateDenominator. For example, you might specify 24 / 1 for 24 fps, 25 / 1 for 25 fps, 24000 / 1001 for 23.976 fps, or 30000 / 1001 for 29.97 fps.',
  },
)

export type CaptionSourceFramerate = Static<typeof CaptionSourceFramerateSchema>

export const StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema =
  Type.String({
    ref: '__stringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTT',
    pattern:
      '^((s3://(.*?)\\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT))|(https?://(.*?)\\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
    minLength: 14,
  })

export type StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTT =
  Static<
    typeof StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema
  >

export const FileSourceTimeDeltaUnitsSchema = Type.Union(
  [Type.Literal('SECONDS'), Type.Literal('MILLISECONDS')],
  {
    ref: 'FileSourceTimeDeltaUnits',
    description:
      "When you use the setting Time delta (TimeDelta) to adjust the sync between your sidecar captions and your video, use this setting to specify the units for the delta that you specify. When you don't specify a value for Time delta units (TimeDeltaUnits), MediaConvert uses seconds by default.",
  },
)

export type FileSourceTimeDeltaUnits = Static<typeof FileSourceTimeDeltaUnitsSchema>

export const FileSourceSettingsSchema = Type.Object(
  {
    Convert608To708: Type.Optional(
      Type.Intersect([
        FileSourceConvert608To708Schema,
        Type.Any({
          description:
            'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
        }),
      ]),
    ),
    Framerate: Type.Optional(
      Type.Intersect([
        CaptionSourceFramerateSchema,
        Type.Any({
          description:
            'Ignore this setting unless your input captions format is SCC. To have the service compensate for differing frame rates between your input captions and input video, specify the frame rate of the captions file. Specify this value as a fraction. When you work directly in your JSON job specification, use the settings framerateNumerator and framerateDenominator. For example, you might specify 24 / 1 for 24 fps, 25 / 1 for 25 fps, 24000 / 1001 for 23.976 fps, or 30000 / 1001 for 29.97 fps.',
        }),
      ]),
    ),
    SourceFile: Type.Optional(
      Type.Intersect([
        StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema,
        Type.Any({
          description:
            "External caption file used for loading captions. Accepted file extensions are 'scc', 'ttml', 'dfxp', 'stl', 'srt', 'xml', 'smi', 'webvtt', and 'vtt'.",
        }),
      ]),
    ),
    TimeDelta: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description:
            "Optional. Use this setting when you need to adjust the sync between your sidecar captions and your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/time-delta-use-cases.html. Enter a positive or negative number to modify the times in the captions file. For example, type 15 to add 15 seconds to all the times in the captions file. Type -5 to subtract 5 seconds from the times in the captions file. You can optionally specify your time delta in milliseconds instead of seconds. When you do so, set the related setting, Time delta units (TimeDeltaUnits) to Milliseconds (MILLISECONDS). Note that, when you specify a time delta for timecode-based caption sources, such as SCC and STL, and your time delta isn't a multiple of the input frame rate, MediaConvert snaps the captions to the nearest frame. For example, when your input video frame rate is 25 fps and you specify 1010ms for time delta, MediaConvert delays your captions by 1000 ms.",
        }),
      ]),
    ),
    TimeDeltaUnits: Type.Optional(
      Type.Intersect([
        FileSourceTimeDeltaUnitsSchema,
        Type.Any({
          description:
            "When you use the setting Time delta (TimeDelta) to adjust the sync between your sidecar captions and your video, use this setting to specify the units for the delta that you specify. When you don't specify a value for Time delta units (TimeDeltaUnits), MediaConvert uses seconds by default.",
        }),
      ]),
    ),
  },
  {
    ref: 'FileSourceSettings',
    description:
      'If your input captions are SCC, SMI, SRT, STL, TTML, WebVTT, or IMSC 1.1 in an xml file, specify the URI of the input caption source file. If your caption source is IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
  },
)

export type FileSourceSettings = Static<typeof FileSourceSettingsSchema>

export const CaptionSourceTypeSchema = Type.Union(
  [
    Type.Literal('ANCILLARY'),
    Type.Literal('DVB_SUB'),
    Type.Literal('EMBEDDED'),
    Type.Literal('SCTE20'),
    Type.Literal('SCC'),
    Type.Literal('TTML'),
    Type.Literal('STL'),
    Type.Literal('SRT'),
    Type.Literal('SMI'),
    Type.Literal('SMPTE_TT'),
    Type.Literal('TELETEXT'),
    Type.Literal('NULL_SOURCE'),
    Type.Literal('IMSC'),
    Type.Literal('WEBVTT'),
  ],
  {
    ref: 'CaptionSourceType',
    description:
      'Use Source (SourceType) to identify the format of your input captions. The service cannot auto-detect caption format.',
  },
)

export type CaptionSourceType = Static<typeof CaptionSourceTypeSchema>

export const StringMin3Max3Pattern1809aFAF09aEAESchema = Type.String({
  ref: '__stringMin3Max3Pattern1809aFAF09aEAE',
  pattern: '^[1-8][0-9a-fA-F][0-9a-eA-E]$',
  minLength: 3,
  maxLength: 3,
})

export type StringMin3Max3Pattern1809aFAF09aEAE = Static<
  typeof StringMin3Max3Pattern1809aFAF09aEAESchema
>

export const TeletextSourceSettingsSchema = Type.Object(
  {
    PageNumber: Type.Optional(
      Type.Intersect([
        StringMin3Max3Pattern1809aFAF09aEAESchema,
        Type.Any({
          description:
            'Use Page Number (PageNumber) to specify the three-digit hexadecimal page number that will be used for Teletext captions. Do not use this setting if you are passing through teletext from the input source to output.',
        }),
      ]),
    ),
  },
  {
    ref: 'TeletextSourceSettings',
    description: 'Settings specific to Teletext caption sources, including Page number.',
  },
)

export type TeletextSourceSettings = Static<typeof TeletextSourceSettingsSchema>

export const TrackSourceSettingsSchema = Type.Object(
  {
    TrackNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Use this setting to select a single captions track from a source. Track numbers correspond to the order in the captions source file. For IMF sources, track numbering is based on the order that the captions appear in the CPL. For example, use 1 to select the captions asset that is listed first in the CPL. To include more than one captions track in your job outputs, create multiple input captions selectors. Specify one track per selector.',
        }),
      ]),
    ),
  },
  {
    ref: 'TrackSourceSettings',
    description:
      'Settings specific to caption sources that are specified by track number. Currently, this is only IMSC captions in an IMF package. If your caption source is IMSC 1.1 in a separate xml file, use FileSourceSettings instead of TrackSourceSettings.',
  },
)

export type TrackSourceSettings = Static<typeof TrackSourceSettingsSchema>

export const WebvttHlsSourceSettingsSchema = Type.Object(
  {
    RenditionGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Optional. Specify alternative group ID' }),
      ]),
    ),
    RenditionLanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description: 'Optional. Specify ISO 639-2 or ISO 639-3 code in the language property',
        }),
      ]),
    ),
    RenditionName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Optional. Specify media name' })]),
    ),
  },
  {
    ref: 'WebvttHlsSourceSettings',
    description:
      'Settings specific to WebVTT sources in HLS alternative rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique subtitle track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the specified properties, the job fails. If there is only one subtitle track in the rendition group, the settings can be left empty and the default subtitle track will be chosen. If your caption source is a sidecar file, use FileSourceSettings instead of WebvttHlsSourceSettings.',
  },
)

export type WebvttHlsSourceSettings = Static<typeof WebvttHlsSourceSettingsSchema>

export const CaptionSourceSettingsSchema = Type.Object(
  {
    AncillarySourceSettings: Type.Optional(
      Type.Intersect([
        AncillarySourceSettingsSchema,
        Type.Any({ description: 'Settings for ancillary captions source.' }),
      ]),
    ),
    DvbSubSourceSettings: Type.Optional(
      Type.Intersect([
        DvbSubSourceSettingsSchema,
        Type.Any({ description: 'DVB Sub Source Settings' }),
      ]),
    ),
    EmbeddedSourceSettings: Type.Optional(
      Type.Intersect([
        EmbeddedSourceSettingsSchema,
        Type.Any({ description: 'Settings for embedded captions Source' }),
      ]),
    ),
    FileSourceSettings: Type.Optional(
      Type.Intersect([
        FileSourceSettingsSchema,
        Type.Any({
          description:
            'If your input captions are SCC, SMI, SRT, STL, TTML, WebVTT, or IMSC 1.1 in an xml file, specify the URI of the input caption source file. If your caption source is IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        CaptionSourceTypeSchema,
        Type.Any({
          description:
            'Use Source (SourceType) to identify the format of your input captions. The service cannot auto-detect caption format.',
        }),
      ]),
    ),
    TeletextSourceSettings: Type.Optional(
      Type.Intersect([
        TeletextSourceSettingsSchema,
        Type.Any({
          description: 'Settings specific to Teletext caption sources, including Page number.',
        }),
      ]),
    ),
    TrackSourceSettings: Type.Optional(
      Type.Intersect([
        TrackSourceSettingsSchema,
        Type.Any({
          description:
            'Settings specific to caption sources that are specified by track number. Currently, this is only IMSC captions in an IMF package. If your caption source is IMSC 1.1 in a separate xml file, use FileSourceSettings instead of TrackSourceSettings.',
        }),
      ]),
    ),
    WebvttHlsSourceSettings: Type.Optional(
      Type.Intersect([
        WebvttHlsSourceSettingsSchema,
        Type.Any({
          description:
            'Settings specific to WebVTT sources in HLS alternative rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique subtitle track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the specified properties, the job fails. If there is only one subtitle track in the rendition group, the settings can be left empty and the default subtitle track will be chosen. If your caption source is a sidecar file, use FileSourceSettings instead of WebvttHlsSourceSettings.',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptionSourceSettings',
    description:
      'If your input captions are SCC, TTML, STL, SMI, SRT, or IMSC in an xml file, specify the URI of the input captions source file. If your input captions are IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
  },
)

export type CaptionSourceSettings = Static<typeof CaptionSourceSettingsSchema>

export const CaptionSelectorSchema = Type.Object(
  {
    CustomLanguageCode: Type.Optional(
      Type.Intersect([
        StringMin3Max3PatternAZaZ3Schema,
        Type.Any({
          description:
            'The specific language to extract from source, using the ISO 639-2 or ISO 639-3 three-letter language code. If input is SCTE-27, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub and output is Burn-in or SMPTE-TT, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub that is being passed through, omit this field (and PID field); there is no way to extract a specific language with pass-through captions.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The specific language to extract from source. If input is SCTE-27, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub and output is Burn-in or SMPTE-TT, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub that is being passed through, omit this field (and PID field); there is no way to extract a specific language with pass-through captions.',
        }),
      ]),
    ),
    SourceSettings: Type.Optional(
      Type.Intersect([
        CaptionSourceSettingsSchema,
        Type.Any({
          description:
            'If your input captions are SCC, TTML, STL, SMI, SRT, or IMSC in an xml file, specify the URI of the input captions source file. If your input captions are IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptionSelector',
    description:
      'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
  },
)

export type CaptionSelector = Static<typeof CaptionSelectorSchema>

export const MapOfCaptionSelectorSchema = Type.Record(Type.String(), CaptionSelectorSchema, {
  ref: '__mapOfCaptionSelector',
})

export type MapOfCaptionSelector = Static<typeof MapOfCaptionSelectorSchema>

export const IntegerMin2Max2147483647Schema = Type.Integer({
  ref: '__integerMin2Max2147483647',
  minimum: 2,
  maximum: 2147483647,
})

export type IntegerMin2Max2147483647 = Static<typeof IntegerMin2Max2147483647Schema>

export const IntegerMin0Max2147483647Schema = Type.Integer({
  ref: '__integerMin0Max2147483647',
  minimum: 0,
  maximum: 2147483647,
})

export type IntegerMin0Max2147483647 = Static<typeof IntegerMin0Max2147483647Schema>

export const RectangleSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin2Max2147483647Schema,
        Type.Any({ description: 'Height of rectangle in pixels. Specify only even numbers.' }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin2Max2147483647Schema,
        Type.Any({ description: 'Width of rectangle in pixels. Specify only even numbers.' }),
      ]),
    ),
    X: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'The distance, in pixels, between the rectangle and the left edge of the video frame. Specify only even numbers.',
        }),
      ]),
    ),
    Y: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'The distance, in pixels, between the rectangle and the top edge of the video frame. Specify only even numbers.',
        }),
      ]),
    ),
  },
  {
    ref: 'Rectangle',
    description: 'Use Rectangle to identify a specific area of the video frame.',
  },
)

export type Rectangle = Static<typeof RectangleSchema>

export const InputDeblockFilterSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'InputDeblockFilter',
    description:
      'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
  },
)

export type InputDeblockFilter = Static<typeof InputDeblockFilterSchema>

export const DecryptionModeSchema = Type.Union(
  [Type.Literal('AES_CTR'), Type.Literal('AES_CBC'), Type.Literal('AES_GCM')],
  {
    ref: 'DecryptionMode',
    description: 'Specify the encryption mode that you used to encrypt your input files.',
  },
)

export type DecryptionMode = Static<typeof DecryptionModeSchema>

export const StringMin24Max512PatternAZaZ0902Schema = Type.String({
  ref: '__stringMin24Max512PatternAZaZ0902',
  pattern: '^[A-Za-z0-9+\\/]+={0,2}$',
  minLength: 24,
  maxLength: 512,
})

export type StringMin24Max512PatternAZaZ0902 = Static<typeof StringMin24Max512PatternAZaZ0902Schema>

export const StringMin16Max24PatternAZaZ0922AZaZ0916Schema = Type.String({
  ref: '__stringMin16Max24PatternAZaZ0922AZaZ0916',
  pattern: '^[A-Za-z0-9+\\/]{22}==$|^[A-Za-z0-9+\\/]{16}$',
  minLength: 16,
  maxLength: 24,
})

export type StringMin16Max24PatternAZaZ0922AZaZ0916 = Static<
  typeof StringMin16Max24PatternAZaZ0922AZaZ0916Schema
>

export const StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema = Type.String({
  ref: '__stringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912',
  pattern: '^[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}$',
  minLength: 9,
  maxLength: 19,
})

export type StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912 = Static<
  typeof StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema
>

export const InputDecryptionSettingsSchema = Type.Object(
  {
    DecryptionMode: Type.Optional(
      Type.Intersect([
        DecryptionModeSchema,
        Type.Any({
          description: 'Specify the encryption mode that you used to encrypt your input files.',
        }),
      ]),
    ),
    EncryptedDecryptionKey: Type.Optional(
      Type.Intersect([
        StringMin24Max512PatternAZaZ0902Schema,
        Type.Any({
          description:
            "Warning! Don't provide your encryption key in plaintext. Your job settings could be intercepted, making your encrypted content vulnerable. Specify the encrypted version of the data key that you used to encrypt your content. The data key must be encrypted by AWS Key Management Service (KMS). The key can be 128, 192, or 256 bits.",
        }),
      ]),
    ),
    InitializationVector: Type.Optional(
      Type.Intersect([
        StringMin16Max24PatternAZaZ0922AZaZ0916Schema,
        Type.Any({
          description:
            'Specify the initialization vector that you used when you encrypted your content before uploading it to Amazon S3. You can use a 16-byte initialization vector with any encryption mode. Or, you can use a 12-byte initialization vector with GCM or CTR. MediaConvert accepts only initialization vectors that are base64-encoded.',
        }),
      ]),
    ),
    KmsKeyRegion: Type.Optional(
      Type.Intersect([
        StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema,
        Type.Any({
          description:
            'Specify the AWS Region for AWS Key Management Service (KMS) that you used to encrypt your data key, if that Region is different from the one you are using for AWS Elemental MediaConvert.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputDecryptionSettings',
    description:
      'Settings for decrypting any input files that you encrypt before you upload them to Amazon S3. MediaConvert can decrypt files only when you use AWS Key Management Service (KMS) to encrypt the data key that you use to encrypt your content.',
  },
)

export type InputDecryptionSettings = Static<typeof InputDecryptionSettingsSchema>

export const InputDenoiseFilterSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'InputDenoiseFilter',
    description:
      'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
  },
)

export type InputDenoiseFilter = Static<typeof InputDenoiseFilterSchema>

export const StringMin14PatternS3XmlXMLHttpsXmlXMLSchema = Type.String({
  ref: '__stringMin14PatternS3XmlXMLHttpsXmlXML',
  pattern:
    '^((s3://(.*?)\\.(xml|XML))|(https?://(.*?)\\.(xml|XML)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
  minLength: 14,
})

export type StringMin14PatternS3XmlXMLHttpsXmlXML = Static<
  typeof StringMin14PatternS3XmlXMLHttpsXmlXMLSchema
>

export const InputFilterEnableSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('DISABLE'), Type.Literal('FORCE')],
  {
    ref: 'InputFilterEnable',
    description:
      'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
  },
)

export type InputFilterEnable = Static<typeof InputFilterEnableSchema>

export const IntegerMin0Max5Schema = Type.Integer({
  ref: '__integerMin0Max5',
  minimum: 0,
  maximum: 5,
})

export type IntegerMin0Max5 = Static<typeof IntegerMin0Max5Schema>

export const StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema = Type.String({
  ref: '__stringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGA',
  pattern:
    '^((s3://(.*?)\\.(bmp|BMP|png|PNG|tga|TGA))|(https?://(.*?)\\.(bmp|BMP|png|PNG|tga|TGA)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
  minLength: 14,
})

export type StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGA = Static<
  typeof StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema
>

export const IntegerMin0Max99Schema = Type.Integer({
  ref: '__integerMin0Max99',
  minimum: 0,
  maximum: 99,
})

export type IntegerMin0Max99 = Static<typeof IntegerMin0Max99Schema>

export const IntegerMin0Max100Schema = Type.Integer({
  ref: '__integerMin0Max100',
  minimum: 0,
  maximum: 100,
})

export type IntegerMin0Max100 = Static<typeof IntegerMin0Max100Schema>

export const StringPattern01D20305D205DSchema = Type.String({
  ref: '__stringPattern01D20305D205D',
  pattern: '^((([0-1]\\d)|(2[0-3]))(:[0-5]\\d){2}([:;][0-5]\\d))$',
})

export type StringPattern01D20305D205D = Static<typeof StringPattern01D20305D205DSchema>

export const InsertableImageSchema = Type.Object(
  {
    Duration: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify the time, in milliseconds, for the image to remain on the output video. This duration includes fade-in time but not fade-out time.',
        }),
      ]),
    ),
    FadeIn: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            "Specify the length of time, in milliseconds, between the Start time that you specify for the image insertion and the time that the image appears at full opacity. Full opacity is the level that you specify for the opacity setting. If you don't specify a value for Fade-in, the image will appear abruptly at the overlay start time.",
        }),
      ]),
    ),
    FadeOut: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            "Specify the length of time, in milliseconds, between the end of the time that you have specified for the image overlay Duration and when the overlaid image has faded to total transparency. If you don't specify a value for Fade-out, the image will disappear abruptly at the end of the inserted image duration.",
        }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            "Specify the height of the inserted image in pixels. If you specify a value that's larger than the video resolution height, the service will crop your overlaid image to fit. To use the native height of the image, keep this setting blank.",
        }),
      ]),
    ),
    ImageInserterInput: Type.Optional(
      Type.Intersect([
        StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema,
        Type.Any({
          description:
            'Specify the HTTP, HTTPS, or Amazon S3 location of the image that you want to overlay on the video. Use a PNG or TGA file.',
        }),
      ]),
    ),
    ImageX: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify the distance, in pixels, between the inserted image and the left edge of the video frame. Required for any image overlay that you specify.',
        }),
      ]),
    ),
    ImageY: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify the distance, in pixels, between the overlaid image and the top edge of the video frame. Required for any image overlay that you specify.',
        }),
      ]),
    ),
    Layer: Type.Optional(
      Type.Intersect([
        IntegerMin0Max99Schema,
        Type.Any({
          description:
            'Specify how overlapping inserted images appear. Images with higher values for Layer appear on top of images with lower values for Layer.',
        }),
      ]),
    ),
    Opacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Use Opacity (Opacity) to specify how much of the underlying video shows through the inserted image. 0 is transparent and 100 is fully opaque. Default is 50.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        StringPattern01D20305D205DSchema,
        Type.Any({
          description:
            'Specify the timecode of the frame that you want the overlay to first appear on. This must be in timecode (HH:MM:SS:FF or HH:MM:SS;FF) format. Remember to take into account your timecode source settings.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            "Specify the width of the inserted image in pixels. If you specify a value that's larger than the video resolution width, the service will crop your overlaid image to fit. To use the native width of the image, keep this setting blank.",
        }),
      ]),
    ),
  },
  {
    ref: 'InsertableImage',
    description:
      'These settings apply to a specific graphic overlay. You can include multiple overlays in your job.',
  },
)

export type InsertableImage = Static<typeof InsertableImageSchema>

export const ListOfInsertableImageSchema = Type.Array(InsertableImageSchema, {
  ref: '__listOfInsertableImage',
})

export type ListOfInsertableImage = Static<typeof ListOfInsertableImageSchema>

export const IntegerMin100Max1000Schema = Type.Integer({
  ref: '__integerMin100Max1000',
  minimum: 100,
  maximum: 1000,
})

export type IntegerMin100Max1000 = Static<typeof IntegerMin100Max1000Schema>

export const ImageInserterSchema = Type.Object(
  {
    InsertableImages: Type.Optional(
      Type.Intersect([
        ListOfInsertableImageSchema,
        Type.Any({
          description:
            'Specify the images that you want to overlay on your video. The images must be PNG or TGA files.',
        }),
      ]),
    ),
    SdrReferenceWhiteLevel: Type.Optional(
      Type.Intersect([
        IntegerMin100Max1000Schema,
        Type.Any({
          description:
            'Specify the reference white level, in nits, for all of your image inserter images. Use to correct brightness levels within HDR10 outputs. For 1,000 nit peak brightness displays, we recommend that you set SDR reference white level to 203 (according to ITU-R BT.2408). Leave blank to use the default value of 100, or specify an integer from 100 to 1000.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImageInserter',
    description:
      'Use the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input or output individually. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/graphic-overlay.html. This setting is disabled by default.',
  },
)

export type ImageInserter = Static<typeof ImageInserterSchema>

export const StringPattern010920405090509092Schema = Type.String({
  ref: '__stringPattern010920405090509092',
  pattern: '^([01][0-9]|2[0-4]):[0-5][0-9]:[0-5][0-9][:;][0-9]{2}$',
})

export type StringPattern010920405090509092 = Static<typeof StringPattern010920405090509092Schema>

export const InputClippingSchema = Type.Object(
  {
    EndTimecode: Type.Optional(
      Type.Intersect([
        StringPattern010920405090509092Schema,
        Type.Any({
          description:
            'Set End timecode (EndTimecode) to the end of the portion of the input you are clipping. The frame corresponding to the End timecode value is included in the clip. Start timecode or End timecode may be left blank, but not both. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is the frame number. When choosing this value, take into account your setting for timecode source under input settings (InputTimecodeSource). For example, if you have embedded timecodes that start at 01:00:00:00 and you want your clip to end six minutes into the video, use 01:06:00:00.',
        }),
      ]),
    ),
    StartTimecode: Type.Optional(
      Type.Intersect([
        StringPattern010920405090509092Schema,
        Type.Any({
          description:
            'Set Start timecode (StartTimecode) to the beginning of the portion of the input you are clipping. The frame corresponding to the Start timecode value is included in the clip. Start timecode or End timecode may be left blank, but not both. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is the frame number. When choosing this value, take into account your setting for Input timecode source. For example, if you have embedded timecodes that start at 01:00:00:00 and you want your clip to begin five minutes into the video, use 01:05:00:00.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputClipping',
    description:
      'To transcode only portions of your input, include one input clip for each part of your input that you want in your output. All input clips that you specify will be included in every output of the job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/assembling-multiple-inputs-and-input-clips.html.',
  },
)

export type InputClipping = Static<typeof InputClippingSchema>

export const ListOfInputClippingSchema = Type.Array(InputClippingSchema, {
  ref: '__listOfInputClipping',
})

export type ListOfInputClipping = Static<typeof ListOfInputClippingSchema>

export const InputScanTypeSchema = Type.Union([Type.Literal('AUTO'), Type.Literal('PSF')], {
  ref: 'InputScanType',
  description:
    "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
})

export type InputScanType = Static<typeof InputScanTypeSchema>

export const InputPsiControlSchema = Type.Union(
  [Type.Literal('IGNORE_PSI'), Type.Literal('USE_PSI')],
  {
    ref: 'InputPsiControl',
    description:
      'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
  },
)

export type InputPsiControl = Static<typeof InputPsiControlSchema>

export const StringPatternS3ASSETMAPXmlSchema = Type.String({
  ref: '__stringPatternS3ASSETMAPXml',
  pattern: '^s3:\\/\\/.*\\/(ASSETMAP.xml)?$',
})

export type StringPatternS3ASSETMAPXml = Static<typeof StringPatternS3ASSETMAPXmlSchema>

export const ListOfStringPatternS3ASSETMAPXmlSchema = Type.Array(StringPatternS3ASSETMAPXmlSchema, {
  ref: '__listOf__stringPatternS3ASSETMAPXml',
})

export type ListOfStringPatternS3ASSETMAPXml = Static<typeof ListOfStringPatternS3ASSETMAPXmlSchema>

export const InputTimecodeSourceSchema = Type.Union(
  [Type.Literal('EMBEDDED'), Type.Literal('ZEROBASED'), Type.Literal('SPECIFIEDSTART')],
  {
    ref: 'InputTimecodeSource',
    description:
      "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
  },
)

export type InputTimecodeSource = Static<typeof InputTimecodeSourceSchema>

export const StringMin11Max11Pattern01D20305D205DSchema = Type.String({
  ref: '__stringMin11Max11Pattern01D20305D205D',
  pattern: '^((([0-1]\\d)|(2[0-3]))(:[0-5]\\d){2}([:;][0-5]\\d))$',
  minLength: 11,
  maxLength: 11,
})

export type StringMin11Max11Pattern01D20305D205D = Static<
  typeof StringMin11Max11Pattern01D20305D205DSchema
>

export const IntegerMin50Max86400000Schema = Type.Integer({
  ref: '__integerMin50Max86400000',
  minimum: 50,
  maximum: 86400000,
})

export type IntegerMin50Max86400000 = Static<typeof IntegerMin50Max86400000Schema>

export const InputVideoGeneratorSchema = Type.Object(
  {
    Duration: Type.Optional(
      Type.Intersect([
        IntegerMin50Max86400000Schema,
        Type.Any({
          description:
            'Specify an integer value for Black video duration from 50 to 86400000 to generate a black video input for that many milliseconds. Required when you include Video generator.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputVideoGenerator',
    description:
      'When you include Video generator, MediaConvert creates a video input with black frames. Use this setting if you do not have a video input or if you want to add black video frames before, or after, other inputs. You can specify Video generator, or you can specify an Input file, but you cannot specify both. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-generator.html',
  },
)

export type InputVideoGenerator = Static<typeof InputVideoGeneratorSchema>

export const AlphaBehaviorSchema = Type.Union(
  [Type.Literal('DISCARD'), Type.Literal('REMAP_TO_LUMA')],
  {
    ref: 'AlphaBehavior',
    description:
      'Ignore this setting unless this input is a QuickTime animation with an alpha channel. Use this setting to create separate Key and Fill outputs. In each output, specify which part of the input MediaConvert uses. Leave this setting at the default value DISCARD to delete the alpha channel and preserve the video. Set it to REMAP_TO_LUMA to delete the video and map the alpha channel to the luma channel of your outputs.',
  },
)

export type AlphaBehavior = Static<typeof AlphaBehaviorSchema>

export const ColorSpaceSchema = Type.Union(
  [
    Type.Literal('FOLLOW'),
    Type.Literal('REC_601'),
    Type.Literal('REC_709'),
    Type.Literal('HDR10'),
    Type.Literal('HLG_2020'),
    Type.Literal('P3DCI'),
    Type.Literal('P3D65_SDR'),
    Type.Literal('P3D65_HDR'),
  ],
  {
    ref: 'ColorSpace',
    description:
      "If your input video has accurate color space metadata, or if you don't know about color space: Keep the default value, Follow. MediaConvert will automatically detect your input color space. If your input video has metadata indicating the wrong color space, or has missing metadata: Specify the accurate color space here. If your input video is HDR 10 and the SMPTE ST 2086 Mastering Display Color Volume static metadata isn't present in your video stream, or if that metadata is present but not accurate: Choose Force HDR 10. Specify correct values in the input HDR 10 metadata settings. For more information about HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr. When you specify an input color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n * HDR 10: BT.2020, PQ, BT.2020 non-constant\n * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n * P3D65 (SDR): Display P3, sRGB, BT.709\n * P3D65 (HDR): Display P3, PQ, BT.709",
  },
)

export type ColorSpace = Static<typeof ColorSpaceSchema>

export const ColorSpaceUsageSchema = Type.Union([Type.Literal('FORCE'), Type.Literal('FALLBACK')], {
  ref: 'ColorSpaceUsage',
  description:
    "There are two sources for color metadata, the input file and the job input settings Color space (ColorSpace) and HDR master display information settings(Hdr10Metadata). The Color space usage setting determines which takes precedence. Choose Force (FORCE) to use color metadata from the input job settings. If you don't specify values for those settings, the service defaults to using metadata from your input. FALLBACK - Choose Fallback (FALLBACK) to use color metadata from the source when it is present. If there's no color metadata in your input file, the service defaults to using values you specify in the input settings.",
})

export type ColorSpaceUsage = Static<typeof ColorSpaceUsageSchema>

export const EmbeddedTimecodeOverrideSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('USE_MDPM')],
  {
    ref: 'EmbeddedTimecodeOverride',
    description:
      'Set Embedded timecode override (embeddedTimecodeOverride) to Use MDPM (USE_MDPM) when your AVCHD input contains timecode tag data in the Modified Digital Video Pack Metadata (MDPM). When you do, we recommend you also set Timecode source (inputTimecodeSource) to Embedded (EMBEDDED). Leave Embedded timecode override blank, or set to None (NONE), when your input does not contain MDPM timecode.',
  },
)

export type EmbeddedTimecodeOverride = Static<typeof EmbeddedTimecodeOverrideSchema>

export const IntegerMin0Max50000Schema = Type.Integer({
  ref: '__integerMin0Max50000',
  minimum: 0,
  maximum: 50000,
})

export type IntegerMin0Max50000 = Static<typeof IntegerMin0Max50000Schema>

export const IntegerMin0Max65535Schema = Type.Integer({
  ref: '__integerMin0Max65535',
  minimum: 0,
  maximum: 65535,
})

export type IntegerMin0Max65535 = Static<typeof IntegerMin0Max65535Schema>

export const Hdr10MetadataSchema = Type.Object(
  {
    BluePrimaryX: Type.Optional(
      Type.Intersect([
        IntegerMin0Max50000Schema,
        Type.Any({
          description:
            'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
        }),
      ]),
    ),
    BluePrimaryY: Type.Optional(
      Type.Intersect([
        IntegerMin0Max50000Schema,
        Type.Any({
          description:
            'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
        }),
      ]),
    ),
    GreenPrimaryX: Type.Optional(
      Type.Intersect([
        IntegerMin0Max50000Schema,
        Type.Any({
          description:
            'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
        }),
      ]),
    ),
    GreenPrimaryY: Type.Optional(
      Type.Intersect([
        IntegerMin0Max50000Schema,
        Type.Any({
          description:
            'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
        }),
      ]),
    ),
    MaxContentLightLevel: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description:
            "Maximum light level among all samples in the coded video sequence, in units of candelas per square meter. This setting doesn't have a default value; you must specify a value that is suitable for the content.",
        }),
      ]),
    ),
    MaxFrameAverageLightLevel: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description:
            "Maximum average light level of any frame in the coded video sequence, in units of candelas per square meter. This setting doesn't have a default value; you must specify a value that is suitable for the content.",
        }),
      ]),
    ),
    MaxLuminance: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Nominal maximum mastering display luminance in units of of 0.0001 candelas per square meter.',
        }),
      ]),
    ),
    MinLuminance: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Nominal minimum mastering display luminance in units of of 0.0001 candelas per square meter',
        }),
      ]),
    ),
    RedPrimaryX: Type.Optional(
      Type.Intersect([
        IntegerMin0Max50000Schema,
        Type.Any({
          description:
            'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
        }),
      ]),
    ),
    RedPrimaryY: Type.Optional(
      Type.Intersect([
        IntegerMin0Max50000Schema,
        Type.Any({
          description:
            'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
        }),
      ]),
    ),
    WhitePointX: Type.Optional(
      Type.Intersect([
        IntegerMin0Max50000Schema,
        Type.Any({
          description:
            'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
        }),
      ]),
    ),
    WhitePointY: Type.Optional(
      Type.Intersect([
        IntegerMin0Max50000Schema,
        Type.Any({
          description:
            'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
        }),
      ]),
    ),
  },
  {
    ref: 'Hdr10Metadata',
    description:
      "Use these settings to specify static color calibration metadata, as defined by SMPTE ST 2086. These values don't affect the pixel values that are encoded in the video stream. They are intended to help the downstream video player display content in a way that reflects the intentions of the the content creator.",
  },
)

export type Hdr10Metadata = Static<typeof Hdr10MetadataSchema>

export const PadVideoSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('BLACK')], {
  ref: 'PadVideo',
  description:
    "Use this setting if your input has video and audio durations that don't align, and your output or player has strict alignment requirements. Examples: Input audio track has a delayed start. Input video track ends before audio ends. When you set Pad video (padVideo) to Black (BLACK), MediaConvert generates black video frames so that output video and audio durations match. Black video frames are added at the beginning or end, depending on your input. To keep the default behavior and not generate black video, set Pad video to Disabled (DISABLED) or leave blank.",
})

export type PadVideo = Static<typeof PadVideoSchema>

export const InputRotateSchema = Type.Union(
  [
    Type.Literal('DEGREE_0'),
    Type.Literal('DEGREES_90'),
    Type.Literal('DEGREES_180'),
    Type.Literal('DEGREES_270'),
    Type.Literal('AUTO'),
  ],
  {
    ref: 'InputRotate',
    description:
      "Use Rotate (InputRotate) to specify how the service rotates your video. You can choose automatic rotation or specify a rotation. You can specify a clockwise rotation of 0, 90, 180, or 270 degrees. If your input video container is .mov or .mp4 and your input has rotation metadata, you can choose Automatic to have the service rotate your video according to the rotation specified in the metadata. The rotation must be within one degree of 90, 180, or 270 degrees. If the rotation metadata specifies any other rotation, the service will default to no rotation. By default, the service does no rotation, even if your input video has rotation metadata. The service doesn't pass through rotation metadata.",
  },
)

export type InputRotate = Static<typeof InputRotateSchema>

export const InputSampleRangeSchema = Type.Union(
  [Type.Literal('FOLLOW'), Type.Literal('FULL_RANGE'), Type.Literal('LIMITED_RANGE')],
  {
    ref: 'InputSampleRange',
    description:
      "If the sample range metadata in your input video is accurate, or if you don't know about sample range, keep the default value, Follow (FOLLOW), for this setting. When you do, the service automatically detects your input sample range. If your input video has metadata indicating the wrong sample range, specify the accurate sample range here. When you do, MediaConvert ignores any sample range information in the input metadata. Regardless of whether MediaConvert uses the input sample range or the sample range that you specify, MediaConvert uses the sample range for transcoding and also writes it to the output metadata.",
  },
)

export type InputSampleRange = Static<typeof InputSampleRangeSchema>

export const VideoSelectorSchema = Type.Object(
  {
    AlphaBehavior: Type.Optional(
      Type.Intersect([
        AlphaBehaviorSchema,
        Type.Any({
          description:
            'Ignore this setting unless this input is a QuickTime animation with an alpha channel. Use this setting to create separate Key and Fill outputs. In each output, specify which part of the input MediaConvert uses. Leave this setting at the default value DISCARD to delete the alpha channel and preserve the video. Set it to REMAP_TO_LUMA to delete the video and map the alpha channel to the luma channel of your outputs.',
        }),
      ]),
    ),
    ColorSpace: Type.Optional(
      Type.Intersect([
        ColorSpaceSchema,
        Type.Any({
          description:
            "If your input video has accurate color space metadata, or if you don't know about color space: Keep the default value, Follow. MediaConvert will automatically detect your input color space. If your input video has metadata indicating the wrong color space, or has missing metadata: Specify the accurate color space here. If your input video is HDR 10 and the SMPTE ST 2086 Mastering Display Color Volume static metadata isn't present in your video stream, or if that metadata is present but not accurate: Choose Force HDR 10. Specify correct values in the input HDR 10 metadata settings. For more information about HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr. When you specify an input color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n * HDR 10: BT.2020, PQ, BT.2020 non-constant\n * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n * P3D65 (SDR): Display P3, sRGB, BT.709\n * P3D65 (HDR): Display P3, PQ, BT.709",
        }),
      ]),
    ),
    ColorSpaceUsage: Type.Optional(
      Type.Intersect([
        ColorSpaceUsageSchema,
        Type.Any({
          description:
            "There are two sources for color metadata, the input file and the job input settings Color space (ColorSpace) and HDR master display information settings(Hdr10Metadata). The Color space usage setting determines which takes precedence. Choose Force (FORCE) to use color metadata from the input job settings. If you don't specify values for those settings, the service defaults to using metadata from your input. FALLBACK - Choose Fallback (FALLBACK) to use color metadata from the source when it is present. If there's no color metadata in your input file, the service defaults to using values you specify in the input settings.",
        }),
      ]),
    ),
    EmbeddedTimecodeOverride: Type.Optional(
      Type.Intersect([
        EmbeddedTimecodeOverrideSchema,
        Type.Any({
          description:
            'Set Embedded timecode override (embeddedTimecodeOverride) to Use MDPM (USE_MDPM) when your AVCHD input contains timecode tag data in the Modified Digital Video Pack Metadata (MDPM). When you do, we recommend you also set Timecode source (inputTimecodeSource) to Embedded (EMBEDDED). Leave Embedded timecode override blank, or set to None (NONE), when your input does not contain MDPM timecode.',
        }),
      ]),
    ),
    Hdr10Metadata: Type.Optional(
      Type.Intersect([
        Hdr10MetadataSchema,
        Type.Any({
          description:
            'Use these settings to provide HDR 10 metadata that is missing or inaccurate in your input video. Appropriate values vary depending on the input video and must be provided by a color grader. The color grader generates these values during the HDR 10 mastering process. The valid range for each of these settings is 0 to 50,000. Each increment represents 0.00002 in CIE1931 color coordinate. Related settings - When you specify these values, you must also set Color space (ColorSpace) to HDR 10 (HDR10). To specify whether the the values you specify here take precedence over the values in the metadata of your input file, set Color space usage (ColorSpaceUsage). To specify whether color metadata is included in an output, set Color metadata (ColorMetadata). For more information about MediaConvert HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr.',
        }),
      ]),
    ),
    PadVideo: Type.Optional(
      Type.Intersect([
        PadVideoSchema,
        Type.Any({
          description:
            "Use this setting if your input has video and audio durations that don't align, and your output or player has strict alignment requirements. Examples: Input audio track has a delayed start. Input video track ends before audio ends. When you set Pad video (padVideo) to Black (BLACK), MediaConvert generates black video frames so that output video and audio durations match. Black video frames are added at the beginning or end, depending on your input. To keep the default behavior and not generate black video, set Pad video to Disabled (DISABLED) or leave blank.",
        }),
      ]),
    ),
    Pid: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Use PID (Pid) to select specific video data from an input file. Specify this value as an integer; the system automatically converts it to the hexidecimal value. For example, 257 selects PID 0x101. A PID, or packet identifier, is an identifier for a set of data in an MPEG-2 transport stream container.',
        }),
      ]),
    ),
    ProgramNumber: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description:
            'Selects a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported.',
        }),
      ]),
    ),
    Rotate: Type.Optional(
      Type.Intersect([
        InputRotateSchema,
        Type.Any({
          description:
            "Use Rotate (InputRotate) to specify how the service rotates your video. You can choose automatic rotation or specify a rotation. You can specify a clockwise rotation of 0, 90, 180, or 270 degrees. If your input video container is .mov or .mp4 and your input has rotation metadata, you can choose Automatic to have the service rotate your video according to the rotation specified in the metadata. The rotation must be within one degree of 90, 180, or 270 degrees. If the rotation metadata specifies any other rotation, the service will default to no rotation. By default, the service does no rotation, even if your input video has rotation metadata. The service doesn't pass through rotation metadata.",
        }),
      ]),
    ),
    SampleRange: Type.Optional(
      Type.Intersect([
        InputSampleRangeSchema,
        Type.Any({
          description:
            "If the sample range metadata in your input video is accurate, or if you don't know about sample range, keep the default value, Follow (FOLLOW), for this setting. When you do, the service automatically detects your input sample range. If your input video has metadata indicating the wrong sample range, specify the accurate sample range here. When you do, MediaConvert ignores any sample range information in the input metadata. Regardless of whether MediaConvert uses the input sample range or the sample range that you specify, MediaConvert uses the sample range for transcoding and also writes it to the output metadata.",
        }),
      ]),
    ),
  },
  {
    ref: 'VideoSelector',
    description:
      'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
  },
)

export type VideoSelector = Static<typeof VideoSelectorSchema>

export const InputSchema = Type.Object(
  {
    AudioSelectorGroups: Type.Optional(
      Type.Intersect([
        MapOfAudioSelectorGroupSchema,
        Type.Any({
          description:
            "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
        }),
      ]),
    ),
    AudioSelectors: Type.Optional(
      Type.Intersect([
        MapOfAudioSelectorSchema,
        Type.Any({
          description:
            'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
        }),
      ]),
    ),
    CaptionSelectors: Type.Optional(
      Type.Intersect([
        MapOfCaptionSelectorSchema,
        Type.Any({
          description:
            'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
        }),
      ]),
    ),
    Crop: Type.Optional(
      Type.Intersect([
        RectangleSchema,
        Type.Any({
          description:
            'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame. If you specify a value here, it will override any value that you specify in the output setting Cropping selection (crop).',
        }),
      ]),
    ),
    DeblockFilter: Type.Optional(
      Type.Intersect([
        InputDeblockFilterSchema,
        Type.Any({
          description:
            'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
        }),
      ]),
    ),
    DecryptionSettings: Type.Optional(
      Type.Intersect([
        InputDecryptionSettingsSchema,
        Type.Any({
          description:
            'Settings for decrypting any input files that you encrypt before you upload them to Amazon S3. MediaConvert can decrypt files only when you use AWS Key Management Service (KMS) to encrypt the data key that you use to encrypt your content.',
        }),
      ]),
    ),
    DenoiseFilter: Type.Optional(
      Type.Intersect([
        InputDenoiseFilterSchema,
        Type.Any({
          description:
            'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
        }),
      ]),
    ),
    DolbyVisionMetadataXml: Type.Optional(
      Type.Intersect([
        StringMin14PatternS3XmlXMLHttpsXmlXMLSchema,
        Type.Any({
          description:
            'Use this setting only when your video source has Dolby Vision studio mastering metadata that is carried in a separate XML file. Specify the Amazon S3 location for the metadata XML file. MediaConvert uses this file to provide global and frame-level metadata for Dolby Vision preprocessing. When you specify a file here and your input also has interleaved global and frame level metadata, MediaConvert ignores the interleaved metadata and uses only the the metadata from this external XML file. Note that your IAM service role must grant MediaConvert read permissions to this file. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
        }),
      ]),
    ),
    FileInput: Type.Optional(
      Type.Intersect([
        StringPatternS3HttpsSchema,
        Type.Any({
          description:
            'Specify the source file for your transcoding job. You can use multiple inputs in a single job. The service concatenates these inputs, in the order that you specify them in the job, to create the outputs. If your input format is IMF, specify your input by providing the path to your CPL. For example, "s3://bucket/vf/cpl.xml". If the CPL is in an incomplete IMP, make sure to use *Supplemental IMPs* (SupplementalImps) to specify any supplemental IMPs that contain assets referenced by the CPL.',
        }),
      ]),
    ),
    FilterEnable: Type.Optional(
      Type.Intersect([
        InputFilterEnableSchema,
        Type.Any({
          description:
            'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
        }),
      ]),
    ),
    FilterStrength: Type.Optional(
      Type.Intersect([
        IntegerMin0Max5Schema,
        Type.Any({
          description:
            'Use Filter strength (FilterStrength) to adjust the magnitude the input filter settings (Deblock and Denoise). The range is 0 to 5. Default is 0.',
        }),
      ]),
    ),
    ImageInserter: Type.Optional(
      Type.Intersect([
        ImageInserterSchema,
        Type.Any({
          description:
            'Enable the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input individually. This setting is disabled by default.',
        }),
      ]),
    ),
    InputClippings: Type.Optional(
      Type.Intersect([
        ListOfInputClippingSchema,
        Type.Any({
          description:
            '(InputClippings) contains sets of start and end times that together specify a portion of the input to be used in the outputs. If you provide only a start time, the clip will be the entire input from that point to the end. If you provide only an end time, it will be the entire input up to that point. When you specify more than one input clip, the transcoding service creates the job outputs by stringing the clips together in the order you specify them.',
        }),
      ]),
    ),
    InputScanType: Type.Optional(
      Type.Intersect([
        InputScanTypeSchema,
        Type.Any({
          description:
            "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
        }),
      ]),
    ),
    Position: Type.Optional(
      Type.Intersect([
        RectangleSchema,
        Type.Any({
          description:
            'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black. If you specify a value here, it will override any value that you specify in the output setting Selection placement (position). If you specify a value here, this will override any AFD values in your input, even if you set Respond to AFD (RespondToAfd) to Respond (RESPOND). If you specify a value here, this will ignore anything that you specify for the setting Scaling Behavior (scalingBehavior).',
        }),
      ]),
    ),
    ProgramNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            "Use Program (programNumber) to select a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported. Default is the first program within the transport stream. If the program you specify doesn't exist, the transcoding service will use this default.",
        }),
      ]),
    ),
    PsiControl: Type.Optional(
      Type.Intersect([
        InputPsiControlSchema,
        Type.Any({
          description:
            'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
        }),
      ]),
    ),
    SupplementalImps: Type.Optional(
      Type.Intersect([
        ListOfStringPatternS3ASSETMAPXmlSchema,
        Type.Any({
          description:
            'Provide a list of any necessary supplemental IMPs. You need supplemental IMPs if the CPL that you\'re using for your input is in an incomplete IMP. Specify either the supplemental IMP directories with a trailing slash or the ASSETMAP.xml files. For example ["s3://bucket/ov/", "s3://bucket/vf2/ASSETMAP.xml"]. You don\'t need to specify the IMP that contains your input CPL, because the service automatically detects it.',
        }),
      ]),
    ),
    TimecodeSource: Type.Optional(
      Type.Intersect([
        InputTimecodeSourceSchema,
        Type.Any({
          description:
            "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
        }),
      ]),
    ),
    TimecodeStart: Type.Optional(
      Type.Intersect([
        StringMin11Max11Pattern01D20305D205DSchema,
        Type.Any({
          description:
            "Specify the timecode that you want the service to use for this input's initial frame. To use this setting, you must set the Timecode source setting, located under the input settings (InputTimecodeSource), to Specified start (SPECIFIEDSTART). For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
        }),
      ]),
    ),
    VideoGenerator: Type.Optional(
      Type.Intersect([
        InputVideoGeneratorSchema,
        Type.Any({
          description:
            'When you include Video generator, MediaConvert creates a video input with black frames. Use this setting if you do not have a video input or if you want to add black video frames before, or after, other inputs. You can specify Video generator, or you can specify an Input file, but you cannot specify both. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-generator.html',
        }),
      ]),
    ),
    VideoSelector: Type.Optional(
      Type.Intersect([
        VideoSelectorSchema,
        Type.Any({
          description:
            'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
        }),
      ]),
    ),
  },
  {
    ref: 'Input',
    description:
      'Use inputs to define the source files used in your transcoding job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/specify-input-settings.html. You can use multiple video inputs to do input stitching. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/assembling-multiple-inputs-and-input-clips.html',
  },
)

export type Input = Static<typeof InputSchema>

export const ListOfInputSchema = Type.Array(InputSchema, { ref: '__listOfInput' })

export type ListOfInput = Static<typeof ListOfInputSchema>

export const StringMin1Max20Schema = Type.String({
  ref: '__stringMin1Max20',
  minLength: 1,
  maxLength: 20,
})

export type StringMin1Max20 = Static<typeof StringMin1Max20Schema>

export const StringMin1Max50PatternAZAZ09Schema = Type.String({
  ref: '__stringMin1Max50PatternAZAZ09',
  pattern: '^[a-zA-Z0-9_\\/_+=.@-]*$',
  minLength: 1,
  maxLength: 50,
})

export type StringMin1Max50PatternAZAZ09 = Static<typeof StringMin1Max50PatternAZAZ09Schema>

export const StringMin1Max512PatternAZAZ09Schema = Type.String({
  ref: '__stringMin1Max512PatternAZAZ09',
  pattern: '^[a-zA-Z0-9_\\/_+=.@-]*$',
  minLength: 1,
  maxLength: 512,
})

export type StringMin1Max512PatternAZAZ09 = Static<typeof StringMin1Max512PatternAZAZ09Schema>

export const DoubleMin0Schema = Type.Number({ ref: '__doubleMin0' })

export type DoubleMin0 = Static<typeof DoubleMin0Schema>

export const StringPatternHttpsKantarmediaComSchema = Type.String({
  ref: '__stringPatternHttpsKantarmediaCom',
  pattern: '^https:\\/\\/.*.kantarmedia.com$',
})

export type StringPatternHttpsKantarmediaCom = Static<typeof StringPatternHttpsKantarmediaComSchema>

export const StringPatternS3Schema = Type.String({
  ref: '__stringPatternS3',
  pattern: '^s3:\\/\\/',
})

export type StringPatternS3 = Static<typeof StringPatternS3Schema>

export const StringMin1Max50Schema = Type.String({
  ref: '__stringMin1Max50',
  minLength: 1,
  maxLength: 50,
})

export type StringMin1Max50 = Static<typeof StringMin1Max50Schema>

export const KantarWatermarkSettingsSchema = Type.Object(
  {
    ChannelName: Type.Optional(
      Type.Intersect([
        StringMin1Max20Schema,
        Type.Any({ description: 'Provide an audio channel name from your Kantar audio license.' }),
      ]),
    ),
    ContentReference: Type.Optional(
      Type.Intersect([
        StringMin1Max50PatternAZAZ09Schema,
        Type.Any({
          description: 'Specify a unique identifier for Kantar to use for this piece of content.',
        }),
      ]),
    ),
    CredentialsSecretName: Type.Optional(
      Type.Intersect([
        StringMin1Max512PatternAZAZ09Schema,
        Type.Any({
          description:
            'Provide the name of the AWS Secrets Manager secret where your Kantar credentials are stored. Note that your MediaConvert service role must provide access to this secret. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/granting-permissions-for-mediaconvert-to-access-secrets-manager-secret.html. For instructions on creating a secret, see https://docs.aws.amazon.com/secretsmanager/latest/userguide/tutorials_basic.html, in the AWS Secrets Manager User Guide.',
        }),
      ]),
    ),
    FileOffset: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description:
            "Optional. Specify an offset, in whole seconds, from the start of your output and the beginning of the watermarking. When you don't specify an offset, Kantar defaults to zero.",
        }),
      ]),
    ),
    KantarLicenseId: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Provide your Kantar license ID number. You should get this number from Kantar.',
        }),
      ]),
    ),
    KantarServerUrl: Type.Optional(
      Type.Intersect([
        StringPatternHttpsKantarmediaComSchema,
        Type.Any({
          description:
            'Provide the HTTPS endpoint to the Kantar server. You should get this endpoint from Kantar.',
        }),
      ]),
    ),
    LogDestination: Type.Optional(
      Type.Intersect([
        StringPatternS3Schema,
        Type.Any({
          description:
            "Optional. Specify the Amazon S3 bucket where you want MediaConvert to store your Kantar watermark XML logs. When you don't specify a bucket, MediaConvert doesn't save these logs. Note that your MediaConvert service role must provide access to this location. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html",
        }),
      ]),
    ),
    Metadata3: Type.Optional(
      Type.Intersect([
        StringMin1Max50Schema,
        Type.Any({
          description:
            'You can optionally use this field to specify the first timestamp that Kantar embeds during watermarking. Kantar suggests that you be very cautious when using this Kantar feature, and that you use it only on channels that are managed specifically for use with this feature by your Audience Measurement Operator. For more information about this feature, contact Kantar technical support.',
        }),
      ]),
    ),
    Metadata4: Type.Optional(
      Type.Intersect([
        StringMin1Max50Schema,
        Type.Any({
          description:
            'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
        }),
      ]),
    ),
    Metadata5: Type.Optional(
      Type.Intersect([
        StringMin1Max50Schema,
        Type.Any({
          description:
            'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
        }),
      ]),
    ),
    Metadata6: Type.Optional(
      Type.Intersect([
        StringMin1Max50Schema,
        Type.Any({
          description:
            'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
        }),
      ]),
    ),
    Metadata7: Type.Optional(
      Type.Intersect([
        StringMin1Max50Schema,
        Type.Any({
          description:
            'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
        }),
      ]),
    ),
    Metadata8: Type.Optional(
      Type.Intersect([
        StringMin1Max50Schema,
        Type.Any({
          description:
            'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'KantarWatermarkSettings',
    description:
      'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
  },
)

export type KantarWatermarkSettings = Static<typeof KantarWatermarkSettingsSchema>

export const IntegerMin1Max17895697Schema = Type.Integer({
  ref: '__integerMin1Max17895697',
  minimum: 1,
  maximum: 17895697,
})

export type IntegerMin1Max17895697 = Static<typeof IntegerMin1Max17895697Schema>

export const IntegerMin1Max2147483640Schema = Type.Integer({
  ref: '__integerMin1Max2147483640',
  minimum: 1,
  maximum: 2147483640,
})

export type IntegerMin1Max2147483640 = Static<typeof IntegerMin1Max2147483640Schema>

export const MotionImageInsertionFramerateSchema = Type.Object(
  {
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max17895697Schema,
        Type.Any({
          description:
            'The bottom of the fraction that expresses your overlay frame rate. For example, if your frame rate is 24 fps, set this value to 1.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483640Schema,
        Type.Any({
          description:
            'The top of the fraction that expresses your overlay frame rate. For example, if your frame rate is 24 fps, set this value to 24.',
        }),
      ]),
    ),
  },
  {
    ref: 'MotionImageInsertionFramerate',
    description:
      "For motion overlays that don't have a built-in frame rate, specify the frame rate of the overlay in frames per second, as a fraction. For example, specify 24 fps as 24/1. The overlay frame rate doesn't need to match the frame rate of the underlying video.",
  },
)

export type MotionImageInsertionFramerate = Static<typeof MotionImageInsertionFramerateSchema>

export const StringMin14PatternS3Mov09PngHttpsMov09PngSchema = Type.String({
  ref: '__stringMin14PatternS3Mov09PngHttpsMov09Png',
  pattern:
    '^((s3://(.*)(\\.mov|[0-9]+\\.png))|(https?://(.*)(\\.mov|[0-9]+\\.png)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
  minLength: 14,
})

export type StringMin14PatternS3Mov09PngHttpsMov09Png = Static<
  typeof StringMin14PatternS3Mov09PngHttpsMov09PngSchema
>

export const MotionImageInsertionModeSchema = Type.Union(
  [Type.Literal('MOV'), Type.Literal('PNG')],
  {
    ref: 'MotionImageInsertionMode',
    description:
      'Choose the type of motion graphic asset that you are providing for your overlay. You can choose either a .mov file or a series of .png files.',
  },
)

export type MotionImageInsertionMode = Static<typeof MotionImageInsertionModeSchema>

export const MotionImageInsertionOffsetSchema = Type.Object(
  {
    ImageX: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Set the distance, in pixels, between the overlay and the left edge of the video frame.',
        }),
      ]),
    ),
    ImageY: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Set the distance, in pixels, between the overlay and the top edge of the video frame.',
        }),
      ]),
    ),
  },
  {
    ref: 'MotionImageInsertionOffset',
    description:
      'Specify the offset between the upper-left corner of the video frame and the top left corner of the overlay.',
  },
)

export type MotionImageInsertionOffset = Static<typeof MotionImageInsertionOffsetSchema>

export const MotionImagePlaybackSchema = Type.Union(
  [Type.Literal('ONCE'), Type.Literal('REPEAT')],
  {
    ref: 'MotionImagePlayback',
    description:
      'Specify whether your motion graphic overlay repeats on a loop or plays only once.',
  },
)

export type MotionImagePlayback = Static<typeof MotionImagePlaybackSchema>

export const MotionImageInserterSchema = Type.Object(
  {
    Framerate: Type.Optional(
      Type.Intersect([
        MotionImageInsertionFramerateSchema,
        Type.Any({
          description:
            "If your motion graphic asset is a .mov file, keep this setting unspecified. If your motion graphic asset is a series of .png files, specify the frame rate of the overlay in frames per second, as a fraction. For example, specify 24 fps as 24/1. Make sure that the number of images in your series matches the frame rate and your intended overlay duration. For example, if you want a 30-second overlay at 30 fps, you should have 900 .png images. This overlay frame rate doesn't need to match the frame rate of the underlying video.",
        }),
      ]),
    ),
    Input: Type.Optional(
      Type.Intersect([
        StringMin14PatternS3Mov09PngHttpsMov09PngSchema,
        Type.Any({
          description:
            'Specify the .mov file or series of .png files that you want to overlay on your video. For .png files, provide the file name of the first file in the series. Make sure that the names of the .png files end with sequential numbers that specify the order that they are played in. For example, overlay_000.png, overlay_001.png, overlay_002.png, and so on. The sequence must start at zero, and each image file name must have the same number of digits. Pad your initial file names with enough zeros to complete the sequence. For example, if the first image is overlay_0.png, there can be only 10 images in the sequence, with the last image being overlay_9.png. But if the first image is overlay_00.png, there can be 100 images in the sequence.',
        }),
      ]),
    ),
    InsertionMode: Type.Optional(
      Type.Intersect([
        MotionImageInsertionModeSchema,
        Type.Any({
          description:
            'Choose the type of motion graphic asset that you are providing for your overlay. You can choose either a .mov file or a series of .png files.',
        }),
      ]),
    ),
    Offset: Type.Optional(
      Type.Intersect([
        MotionImageInsertionOffsetSchema,
        Type.Any({
          description:
            "Use Offset to specify the placement of your motion graphic overlay on the video frame. Specify in pixels, from the upper-left corner of the frame. If you don't specify an offset, the service scales your overlay to the full size of the frame. Otherwise, the service inserts the overlay at its native resolution and scales the size up or down with any video scaling.",
        }),
      ]),
    ),
    Playback: Type.Optional(
      Type.Intersect([
        MotionImagePlaybackSchema,
        Type.Any({
          description:
            'Specify whether your motion graphic overlay repeats on a loop or plays only once.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        StringMin11Max11Pattern01D20305D205DSchema,
        Type.Any({
          description:
            "Specify when the motion overlay begins. Use timecode format (HH:MM:SS:FF or HH:MM:SS;FF). Make sure that the timecode you provide here takes into account how you have set up your timecode configuration under both job settings and input settings. The simplest way to do that is to set both to start at 0. If you need to set up your job to follow timecodes embedded in your source that don't start at zero, make sure that you specify a start time that is after the first embedded timecode. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/setting-up-timecode.html Find job-wide and input timecode configuration settings in your JSON job settings specification at settings>timecodeConfig>source and settings>inputs>timecodeSource.",
        }),
      ]),
    ),
  },
  {
    ref: 'MotionImageInserter',
    description:
      'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
  },
)

export type MotionImageInserter = Static<typeof MotionImageInserterSchema>

export const IntegerMin0Max0Schema = Type.Integer({
  ref: '__integerMin0Max0',
  minimum: 0,
  maximum: 0,
})

export type IntegerMin0Max0 = Static<typeof IntegerMin0Max0Schema>

export const NielsenConfigurationSchema = Type.Object(
  {
    BreakoutCode: Type.Optional(
      Type.Intersect([
        IntegerMin0Max0Schema,
        Type.Any({
          description:
            'Nielsen has discontinued the use of breakout code functionality. If you must include this property, set the value to zero.',
        }),
      ]),
    ),
    DistributorId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Use Distributor ID (DistributorID) to specify the distributor ID that is assigned to your organization by Neilsen.',
        }),
      ]),
    ),
  },
  {
    ref: 'NielsenConfiguration',
    description:
      "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
  },
)

export type NielsenConfiguration = Static<typeof NielsenConfigurationSchema>

export const NielsenActiveWatermarkProcessTypeSchema = Type.Union(
  [Type.Literal('NAES2_AND_NW'), Type.Literal('CBET'), Type.Literal('NAES2_AND_NW_AND_CBET')],
  {
    ref: 'NielsenActiveWatermarkProcessType',
    description:
      'Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and NW (NAES2_AND_NW), you must provide a value for the setting SID (sourceId). When you choose CBET (CBET), you must provide a value for the setting CSID (cbetSourceId). When you choose NAES 2, NW, and CBET (NAES2_AND_NW_AND_CBET), you must provide values for both of these settings.',
  },
)

export type NielsenActiveWatermarkProcessType = Static<
  typeof NielsenActiveWatermarkProcessTypeSchema
>

export const StringPattern0xAFaF0908190908Schema = Type.String({
  ref: '__stringPattern0xAFaF0908190908',
  pattern: '(^0x[A-Fa-f0-9]{0,8}$|^[1-9][0-9]{0,8}$)',
})

export type StringPattern0xAFaF0908190908 = Static<typeof StringPattern0xAFaF0908190908Schema>

export const IntegerMin0Max65534Schema = Type.Integer({
  ref: '__integerMin0Max65534',
  minimum: 0,
  maximum: 65534,
})

export type IntegerMin0Max65534 = Static<typeof IntegerMin0Max65534Schema>

export const NielsenSourceWatermarkStatusTypeSchema = Type.Union(
  [Type.Literal('CLEAN'), Type.Literal('WATERMARKED')],
  {
    ref: 'NielsenSourceWatermarkStatusType',
    description:
      "Required. Specify whether your source content already contains Nielsen non-linear watermarks. When you set this value to Watermarked (WATERMARKED), the service fails the job. Nielsen requires that you add non-linear watermarking to only clean content that doesn't already have non-linear Nielsen watermarks.",
  },
)

export type NielsenSourceWatermarkStatusType = Static<typeof NielsenSourceWatermarkStatusTypeSchema>

export const StringPatternHttpsSchema = Type.String({
  ref: '__stringPatternHttps',
  pattern: '^https:\\/\\/',
})

export type StringPatternHttps = Static<typeof StringPatternHttpsSchema>

export const NielsenUniqueTicPerAudioTrackTypeSchema = Type.Union(
  [Type.Literal('RESERVE_UNIQUE_TICS_PER_TRACK'), Type.Literal('SAME_TICS_PER_TRACK')],
  {
    ref: 'NielsenUniqueTicPerAudioTrackType',
    description:
      'To create assets that have the same TIC values in each audio track, keep the default value Share TICs (SAME_TICS_PER_TRACK). To create assets that have unique TIC values for each audio track, choose Use unique TICs (RESERVE_UNIQUE_TICS_PER_TRACK).',
  },
)

export type NielsenUniqueTicPerAudioTrackType = Static<
  typeof NielsenUniqueTicPerAudioTrackTypeSchema
>

export const NielsenNonLinearWatermarkSettingsSchema = Type.Object(
  {
    ActiveWatermarkProcess: Type.Optional(
      Type.Intersect([
        NielsenActiveWatermarkProcessTypeSchema,
        Type.Any({
          description:
            'Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and NW (NAES2_AND_NW), you must provide a value for the setting SID (sourceId). When you choose CBET (CBET), you must provide a value for the setting CSID (cbetSourceId). When you choose NAES 2, NW, and CBET (NAES2_AND_NW_AND_CBET), you must provide values for both of these settings.',
        }),
      ]),
    ),
    AdiFilename: Type.Optional(
      Type.Intersect([
        StringPatternS3Schema,
        Type.Any({
          description:
            'Optional. Use this setting when you want the service to include an ADI file in the Nielsen metadata .zip file. To provide an ADI file, store it in Amazon S3 and provide a URL to it here. The URL should be in the following format: S3://bucket/path/ADI-file. For more information about the metadata .zip file, see the setting Metadata destination (metadataDestination).',
        }),
      ]),
    ),
    AssetId: Type.Optional(
      Type.Intersect([
        StringMin1Max20Schema,
        Type.Any({
          description:
            'Use the asset ID that you provide to Nielsen to uniquely identify this asset. Required for all Nielsen non-linear watermarking.',
        }),
      ]),
    ),
    AssetName: Type.Optional(
      Type.Intersect([
        StringMin1Max50Schema,
        Type.Any({
          description:
            'Use the asset name that you provide to Nielsen for this asset. Required for all Nielsen non-linear watermarking.',
        }),
      ]),
    ),
    CbetSourceId: Type.Optional(
      Type.Intersect([
        StringPattern0xAFaF0908190908Schema,
        Type.Any({
          description:
            'Use the CSID that Nielsen provides to you. This CBET source ID should be unique to your Nielsen account but common to all of your output assets that have CBET watermarking. Required when you choose a value for the setting Watermark types (ActiveWatermarkProcess) that includes CBET.',
        }),
      ]),
    ),
    EpisodeId: Type.Optional(
      Type.Intersect([
        StringMin1Max20Schema,
        Type.Any({
          description: 'Optional. If this asset uses an episode ID with Nielsen, provide it here.',
        }),
      ]),
    ),
    MetadataDestination: Type.Optional(
      Type.Intersect([
        StringPatternS3Schema,
        Type.Any({
          description:
            "Specify the Amazon S3 location where you want MediaConvert to save your Nielsen non-linear metadata .zip file. This Amazon S3 bucket must be in the same Region as the one where you do your MediaConvert transcoding. If you want to include an ADI file in this .zip file, use the setting ADI file (adiFilename) to specify it. MediaConvert delivers the Nielsen metadata .zip files only to your metadata destination Amazon S3 bucket. It doesn't deliver the .zip files to Nielsen. You are responsible for delivering the metadata .zip files to Nielsen.",
        }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65534Schema,
        Type.Any({
          description:
            'Use the SID that Nielsen provides to you. This source ID should be unique to your Nielsen account but common to all of your output assets. Required for all Nielsen non-linear watermarking. This ID should be unique to your Nielsen account but common to all of your output assets. Required for all Nielsen non-linear watermarking.',
        }),
      ]),
    ),
    SourceWatermarkStatus: Type.Optional(
      Type.Intersect([
        NielsenSourceWatermarkStatusTypeSchema,
        Type.Any({
          description:
            "Required. Specify whether your source content already contains Nielsen non-linear watermarks. When you set this value to Watermarked (WATERMARKED), the service fails the job. Nielsen requires that you add non-linear watermarking to only clean content that doesn't already have non-linear Nielsen watermarks.",
        }),
      ]),
    ),
    TicServerUrl: Type.Optional(
      Type.Intersect([
        StringPatternHttpsSchema,
        Type.Any({
          description:
            "Specify the endpoint for the TIC server that you have deployed and configured in the AWS Cloud. Required for all Nielsen non-linear watermarking. MediaConvert can't connect directly to a TIC server. Instead, you must use API Gateway to provide a RESTful interface between MediaConvert and a TIC server that you deploy in your AWS account. For more information on deploying a TIC server in your AWS account and the required API Gateway, contact Nielsen support.",
        }),
      ]),
    ),
    UniqueTicPerAudioTrack: Type.Optional(
      Type.Intersect([
        NielsenUniqueTicPerAudioTrackTypeSchema,
        Type.Any({
          description:
            'To create assets that have the same TIC values in each audio track, keep the default value Share TICs (SAME_TICS_PER_TRACK). To create assets that have unique TIC values for each audio track, choose Use unique TICs (RESERVE_UNIQUE_TICS_PER_TRACK).',
        }),
      ]),
    ),
  },
  {
    ref: 'NielsenNonLinearWatermarkSettings',
    description:
      'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
  },
)

export type NielsenNonLinearWatermarkSettings = Static<
  typeof NielsenNonLinearWatermarkSettingsSchema
>

export const IntegerMin100000Max100000000Schema = Type.Integer({
  ref: '__integerMin100000Max100000000',
  minimum: 100000,
  maximum: 100000000,
})

export type IntegerMin100000Max100000000 = Static<typeof IntegerMin100000Max100000000Schema>

export const IntegerMin3Max15Schema = Type.Integer({
  ref: '__integerMin3Max15',
  minimum: 3,
  maximum: 15,
})

export type IntegerMin3Max15 = Static<typeof IntegerMin3Max15Schema>

export const IntegerMin32Max8192Schema = Type.Integer({
  ref: '__integerMin32Max8192',
  minimum: 32,
  maximum: 8192,
})

export type IntegerMin32Max8192 = Static<typeof IntegerMin32Max8192Schema>

export const RequiredFlagSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'RequiredFlag',
  description: 'Set to ENABLED to force a rendition to be included.',
})

export type RequiredFlag = Static<typeof RequiredFlagSchema>

export const AllowedRenditionSizeSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description:
            'Use Height to define the video resolution height, in pixels, for this rule.',
        }),
      ]),
    ),
    Required: Type.Optional(
      Type.Intersect([
        RequiredFlagSchema,
        Type.Any({ description: 'Set to ENABLED to force a rendition to be included.' }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description: 'Use Width to define the video resolution width, in pixels, for this rule.',
        }),
      ]),
    ),
  },
  {
    ref: 'AllowedRenditionSize',
    description:
      'Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
  },
)

export type AllowedRenditionSize = Static<typeof AllowedRenditionSizeSchema>

export const ListOfAllowedRenditionSizeSchema = Type.Array(AllowedRenditionSizeSchema, {
  ref: '__listOfAllowedRenditionSize',
})

export type ListOfAllowedRenditionSize = Static<typeof ListOfAllowedRenditionSizeSchema>

export const ForceIncludeRenditionSizeSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description:
            'Use Height to define the video resolution height, in pixels, for this rule.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description: 'Use Width to define the video resolution width, in pixels, for this rule.',
        }),
      ]),
    ),
  },
  {
    ref: 'ForceIncludeRenditionSize',
    description:
      'Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting.',
  },
)

export type ForceIncludeRenditionSize = Static<typeof ForceIncludeRenditionSizeSchema>

export const ListOfForceIncludeRenditionSizeSchema = Type.Array(ForceIncludeRenditionSizeSchema, {
  ref: '__listOfForceIncludeRenditionSize',
})

export type ListOfForceIncludeRenditionSize = Static<typeof ListOfForceIncludeRenditionSizeSchema>

export const MinBottomRenditionSizeSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description:
            'Use Height to define the video resolution height, in pixels, for this rule.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description: 'Use Width to define the video resolution width, in pixels, for this rule.',
        }),
      ]),
    ),
  },
  {
    ref: 'MinBottomRenditionSize',
    description:
      'Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size.',
  },
)

export type MinBottomRenditionSize = Static<typeof MinBottomRenditionSizeSchema>

export const MinTopRenditionSizeSchema = Type.Object(
  {
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description:
            'Use Height to define the video resolution height, in pixels, for this rule.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description: 'Use Width to define the video resolution width, in pixels, for this rule.',
        }),
      ]),
    ),
  },
  {
    ref: 'MinTopRenditionSize',
    description:
      'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution.',
  },
)

export type MinTopRenditionSize = Static<typeof MinTopRenditionSizeSchema>

export const RuleTypeSchema = Type.Union(
  [
    Type.Literal('MIN_TOP_RENDITION_SIZE'),
    Type.Literal('MIN_BOTTOM_RENDITION_SIZE'),
    Type.Literal('FORCE_INCLUDE_RENDITIONS'),
    Type.Literal('ALLOWED_RENDITIONS'),
  ],
  {
    ref: 'RuleType',
    description:
      'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution. Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size. Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting. Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * (Required) The number of resolutions that you specify must be equal to, or greater than, the Max renditions setting. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
  },
)

export type RuleType = Static<typeof RuleTypeSchema>

export const AutomatedAbrRuleSchema = Type.Object(
  {
    AllowedRenditions: Type.Optional(
      Type.Intersect([
        ListOfAllowedRenditionSizeSchema,
        Type.Any({
          description:
            'When customer adds the allowed renditions rule for auto ABR ladder, they are required to add at leat one rendition to allowedRenditions list',
        }),
      ]),
    ),
    ForceIncludeRenditions: Type.Optional(
      Type.Intersect([
        ListOfForceIncludeRenditionSizeSchema,
        Type.Any({
          description:
            'When customer adds the force include renditions rule for auto ABR ladder, they are required to add at leat one rendition to forceIncludeRenditions list',
        }),
      ]),
    ),
    MinBottomRenditionSize: Type.Optional(
      Type.Intersect([
        MinBottomRenditionSizeSchema,
        Type.Any({
          description:
            'Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size.',
        }),
      ]),
    ),
    MinTopRenditionSize: Type.Optional(
      Type.Intersect([
        MinTopRenditionSizeSchema,
        Type.Any({
          description:
            'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RuleTypeSchema,
        Type.Any({
          description:
            'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution. Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size. Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting. Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * (Required) The number of resolutions that you specify must be equal to, or greater than, the Max renditions setting. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutomatedAbrRule',
    description:
      'Specify one or more Automated ABR rule types. Note: Force include and Allowed renditions are mutually exclusive.',
  },
)

export type AutomatedAbrRule = Static<typeof AutomatedAbrRuleSchema>

export const ListOfAutomatedAbrRuleSchema = Type.Array(AutomatedAbrRuleSchema, {
  ref: '__listOfAutomatedAbrRule',
})

export type ListOfAutomatedAbrRule = Static<typeof ListOfAutomatedAbrRuleSchema>

export const AutomatedAbrSettingsSchema = Type.Object(
  {
    MaxAbrBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin100000Max100000000Schema,
        Type.Any({
          description:
            "Optional. The maximum target bit rate used in your automated ABR stack. Use this value to set an upper limit on the bandwidth consumed by the highest-quality rendition. This is the rendition that is delivered to viewers with the fastest internet connections. If you don't specify a value, MediaConvert uses 8,000,000 (8 mb/s) by default.",
        }),
      ]),
    ),
    MaxRenditions: Type.Optional(
      Type.Intersect([
        IntegerMin3Max15Schema,
        Type.Any({
          description:
            'Optional. The maximum number of renditions that MediaConvert will create in your automated ABR stack. The number of renditions is determined automatically, based on analysis of each job, but will never exceed this limit. When you set this to Auto in the console, which is equivalent to excluding it from your JSON job specification, MediaConvert defaults to a limit of 15.',
        }),
      ]),
    ),
    MinAbrBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin100000Max100000000Schema,
        Type.Any({
          description:
            "Optional. The minimum target bitrate used in your automated ABR stack. Use this value to set a lower limit on the bitrate of video delivered to viewers with slow internet connections. If you don't specify a value, MediaConvert uses 600,000 (600 kb/s) by default.",
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        ListOfAutomatedAbrRuleSchema,
        Type.Any({
          description:
            'Optional. Use Automated ABR rules to specify restrictions for the rendition sizes MediaConvert will create in your ABR stack. You can use these rules if your ABR workflow has specific rendition size requirements, but you still want MediaConvert to optimize for video quality and overall file size.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutomatedAbrSettings',
    description:
      'Use automated ABR to have MediaConvert set up the renditions in your ABR package for you automatically, based on characteristics of your input video. This feature optimizes video quality while minimizing the overall size of your ABR package.',
  },
)

export type AutomatedAbrSettings = Static<typeof AutomatedAbrSettingsSchema>

export const AutomatedEncodingSettingsSchema = Type.Object(
  {
    AbrSettings: Type.Optional(
      Type.Intersect([
        AutomatedAbrSettingsSchema,
        Type.Any({
          description:
            'Use automated ABR to have MediaConvert set up the renditions in your ABR package for you automatically, based on characteristics of your input video. This feature optimizes video quality while minimizing the overall size of your ABR package.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutomatedEncodingSettings',
    description:
      'Use automated encoding to have MediaConvert choose your encoding settings for you, based on characteristics of your input video.',
  },
)

export type AutomatedEncodingSettings = Static<typeof AutomatedEncodingSettingsSchema>

export const CmafAdditionalManifestSchema = Type.Object(
  {
    ManifestNameModifier: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your HLS group is film-name.m3u8. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.m3u8. For HLS output groups, specify a manifestNameModifier that is different from the nameModifier of the output. The service uses the output name modifier to create unique names for the individual variant manifests.',
        }),
      ]),
    ),
    SelectedOutputs: Type.Optional(
      Type.Intersect([
        ListOfStringMin1Schema,
        Type.Any({
          description:
            'Specify the outputs that you want this additional top-level manifest to reference.',
        }),
      ]),
    ),
  },
  {
    ref: 'CmafAdditionalManifest',
    description:
      'Specify the details for each pair of HLS and DASH additional manifests that you want the service to generate for this CMAF output group. Each pair of manifests can reference a different subset of outputs in the group.',
  },
)

export type CmafAdditionalManifest = Static<typeof CmafAdditionalManifestSchema>

export const ListOfCmafAdditionalManifestSchema = Type.Array(CmafAdditionalManifestSchema, {
  ref: '__listOfCmafAdditionalManifest',
})

export type ListOfCmafAdditionalManifest = Static<typeof ListOfCmafAdditionalManifestSchema>

export const CmafClientCacheSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'CmafClientCache',
    description:
      'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
  },
)

export type CmafClientCache = Static<typeof CmafClientCacheSchema>

export const CmafCodecSpecificationSchema = Type.Union(
  [Type.Literal('RFC_6381'), Type.Literal('RFC_4281')],
  {
    ref: 'CmafCodecSpecification',
    description:
      'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
  },
)

export type CmafCodecSpecification = Static<typeof CmafCodecSpecificationSchema>

export const DashManifestStyleSchema = Type.Union(
  [Type.Literal('BASIC'), Type.Literal('COMPACT'), Type.Literal('DISTINCT')],
  {
    ref: 'DashManifestStyle',
    description:
      'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
  },
)

export type DashManifestStyle = Static<typeof DashManifestStyleSchema>

export const S3ObjectCannedAclSchema = Type.Union(
  [
    Type.Literal('PUBLIC_READ'),
    Type.Literal('AUTHENTICATED_READ'),
    Type.Literal('BUCKET_OWNER_READ'),
    Type.Literal('BUCKET_OWNER_FULL_CONTROL'),
  ],
  {
    ref: 'S3ObjectCannedAcl',
    description: 'Choose an Amazon S3 canned ACL for MediaConvert to apply to this output.',
  },
)

export type S3ObjectCannedAcl = Static<typeof S3ObjectCannedAclSchema>

export const S3DestinationAccessControlSchema = Type.Object(
  {
    CannedAcl: Type.Optional(
      Type.Intersect([
        S3ObjectCannedAclSchema,
        Type.Any({
          description: 'Choose an Amazon S3 canned ACL for MediaConvert to apply to this output.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3DestinationAccessControl',
    description:
      "Optional. Have MediaConvert automatically apply Amazon S3 access control for the outputs in this output group. When you don't use this setting, S3 automatically applies the default access control list PRIVATE.",
  },
)

export type S3DestinationAccessControl = Static<typeof S3DestinationAccessControlSchema>

export const S3ServerSideEncryptionTypeSchema = Type.Union(
  [Type.Literal('SERVER_SIDE_ENCRYPTION_S3'), Type.Literal('SERVER_SIDE_ENCRYPTION_KMS')],
  {
    ref: 'S3ServerSideEncryptionType',
    description:
      'Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS also encrypts the data keys themselves, using a customer master key (CMK), and then stores the encrypted data keys alongside your encrypted content. Use this setting to specify which AWS service manages the CMK. For simplest set up, choose Amazon S3 (SERVER_SIDE_ENCRYPTION_S3). If you want your master key to be managed by AWS Key Management Service (KMS), choose AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). By default, when you choose AWS KMS, KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt your data keys. You can optionally choose to specify a different, customer managed CMK. Do so by specifying the Amazon Resource Name (ARN) of the key for the setting KMS ARN (kmsKeyArn).',
  },
)

export type S3ServerSideEncryptionType = Static<typeof S3ServerSideEncryptionTypeSchema>

export const StringPatternAZaZ0902Schema = Type.String({
  ref: '__stringPatternAZaZ0902',
  pattern: '^[A-Za-z0-9+\\/]+={0,2}$',
})

export type StringPatternAZaZ0902 = Static<typeof StringPatternAZaZ0902Schema>

export const StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema =
  Type.String({
    ref: '__stringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932',
    pattern:
      '^arn:aws(-us-gov|-cn)?:kms:[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}:\\d{12}:key/([a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|mrk-[a-fA-F0-9]{32})$',
  })

export type StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932 =
  Static<
    typeof StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema
  >

export const S3EncryptionSettingsSchema = Type.Object(
  {
    EncryptionType: Type.Optional(
      Type.Intersect([
        S3ServerSideEncryptionTypeSchema,
        Type.Any({
          description:
            'Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS also encrypts the data keys themselves, using a customer master key (CMK), and then stores the encrypted data keys alongside your encrypted content. Use this setting to specify which AWS service manages the CMK. For simplest set up, choose Amazon S3 (SERVER_SIDE_ENCRYPTION_S3). If you want your master key to be managed by AWS Key Management Service (KMS), choose AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). By default, when you choose AWS KMS, KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt your data keys. You can optionally choose to specify a different, customer managed CMK. Do so by specifying the Amazon Resource Name (ARN) of the key for the setting KMS ARN (kmsKeyArn).',
        }),
      ]),
    ),
    KmsEncryptionContext: Type.Optional(
      Type.Intersect([
        StringPatternAZaZ0902Schema,
        Type.Any({
          description:
            'Optionally, specify the encryption context that you want to use alongside your KMS key. AWS KMS uses this encryption context as additional authenticated data (AAD) to support authenticated encryption. This value must be a base64-encoded UTF-8 string holding JSON which represents a string-string map. To use this setting, you must also set Server-side encryption (S3ServerSideEncryptionType) to AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). For more information about encryption context, see: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context.',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema,
        Type.Any({
          description:
            "Optionally, specify the customer master key (CMK) that you want to use to encrypt the data key that AWS uses to encrypt your output content. Enter the Amazon Resource Name (ARN) of the CMK. To use this setting, you must also set Server-side encryption (S3ServerSideEncryptionType) to AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). If you set Server-side encryption to AWS KMS but don't specify a CMK here, AWS uses the AWS managed CMK associated with Amazon S3.",
        }),
      ]),
    ),
  },
  {
    ref: 'S3EncryptionSettings',
    description:
      'Settings for how your job outputs are encrypted as they are uploaded to Amazon S3.',
  },
)

export type S3EncryptionSettings = Static<typeof S3EncryptionSettingsSchema>

export const S3DestinationSettingsSchema = Type.Object(
  {
    AccessControl: Type.Optional(
      Type.Intersect([
        S3DestinationAccessControlSchema,
        Type.Any({
          description:
            "Optional. Have MediaConvert automatically apply Amazon S3 access control for the outputs in this output group. When you don't use this setting, S3 automatically applies the default access control list PRIVATE.",
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        S3EncryptionSettingsSchema,
        Type.Any({
          description:
            'Settings for how your job outputs are encrypted as they are uploaded to Amazon S3.',
        }),
      ]),
    ),
  },
  { ref: 'S3DestinationSettings', description: 'Settings associated with S3 destination' },
)

export type S3DestinationSettings = Static<typeof S3DestinationSettingsSchema>

export const DestinationSettingsSchema = Type.Object(
  {
    S3Settings: Type.Optional(
      Type.Intersect([
        S3DestinationSettingsSchema,
        Type.Any({ description: 'Settings associated with S3 destination' }),
      ]),
    ),
  },
  {
    ref: 'DestinationSettings',
    description:
      'Settings associated with the destination. Will vary based on the type of destination',
  },
)

export type DestinationSettings = Static<typeof DestinationSettingsSchema>

export const StringMin32Max32Pattern09aFAF32Schema = Type.String({
  ref: '__stringMin32Max32Pattern09aFAF32',
  pattern: '^[0-9a-fA-F]{32}$',
  minLength: 32,
  maxLength: 32,
})

export type StringMin32Max32Pattern09aFAF32 = Static<typeof StringMin32Max32Pattern09aFAF32Schema>

export const CmafEncryptionTypeSchema = Type.Union(
  [Type.Literal('SAMPLE_AES'), Type.Literal('AES_CTR')],
  {
    ref: 'CmafEncryptionType',
    description:
      'Specify the encryption scheme that you want the service to use when encrypting your CMAF segments. Choose AES-CBC subsample (SAMPLE-AES) or AES_CTR (AES-CTR).',
  },
)

export type CmafEncryptionType = Static<typeof CmafEncryptionTypeSchema>

export const CmafInitializationVectorInManifestSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'CmafInitializationVectorInManifest',
    description:
      'When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption initialization vector in the HLS and DASH manifests.',
  },
)

export type CmafInitializationVectorInManifest = Static<
  typeof CmafInitializationVectorInManifestSchema
>

export const StringPatternArnAwsUsGovAcmSchema = Type.String({
  ref: '__stringPatternArnAwsUsGovAcm',
  pattern: '^arn:aws(-us-gov)?:acm:',
})

export type StringPatternArnAwsUsGovAcm = Static<typeof StringPatternArnAwsUsGovAcmSchema>

export const StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = Type.String({
  ref: '__stringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12',
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12 = Static<
  typeof StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema
>

export const ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = Type.Array(
  StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
  { ref: '__listOf__stringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12' },
)

export type ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12 = Static<
  typeof ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema
>

export const StringPatternWSchema = Type.String({ ref: '__stringPatternW', pattern: '^[\\w-]+$' })

export type StringPatternW = Static<typeof StringPatternWSchema>

export const SpekeKeyProviderCmafSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        StringPatternArnAwsUsGovAcmSchema,
        Type.Any({
          description:
            "If you want your key provider to encrypt the content keys that it provides to MediaConvert, set up a certificate with a master key using AWS Certificate Manager. Specify the certificate's Amazon Resource Name (ARN) here.",
        }),
      ]),
    ),
    DashSignaledSystemIds: Type.Optional(
      Type.Intersect([
        ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
        Type.Any({
          description:
            'Specify the DRM system IDs that you want signaled in the DASH manifest that MediaConvert creates as part of this CMAF package. The DASH manifest can currently signal up to three system IDs. For more information, see https://dashif.org/identifiers/content_protection/.',
        }),
      ]),
    ),
    HlsSignaledSystemIds: Type.Optional(
      Type.Intersect([
        ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
        Type.Any({
          description:
            'Specify the DRM system ID that you want signaled in the HLS manifest that MediaConvert creates as part of this CMAF package. The HLS manifest can currently signal only one system ID. For more information, see https://dashif.org/identifiers/content_protection/.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringPatternWSchema,
        Type.Any({
          description:
            'Specify the resource ID that your SPEKE-compliant key provider uses to identify this content.',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringPatternHttpsSchema,
        Type.Any({
          description:
            'Specify the URL to the key server that your SPEKE-compliant DRM key provider uses to provide keys for encrypting your content.',
        }),
      ]),
    ),
  },
  {
    ref: 'SpekeKeyProviderCmaf',
    description:
      'If your output group type is CMAF, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is HLS, DASH, or Microsoft Smooth, use the SpekeKeyProvider settings instead.',
  },
)

export type SpekeKeyProviderCmaf = Static<typeof SpekeKeyProviderCmafSchema>

export const StringPatternIdentityAZaZ26AZaZ09163Schema = Type.String({
  ref: '__stringPatternIdentityAZaZ26AZaZ09163',
  pattern: '^(identity|[A-Za-z]{2,6}(\\.[A-Za-z0-9-]{1,63})+)$',
})

export type StringPatternIdentityAZaZ26AZaZ09163 = Static<
  typeof StringPatternIdentityAZaZ26AZaZ09163Schema
>

export const StringPatternDDSchema = Type.String({
  ref: '__stringPatternDD',
  pattern: '^(\\d+(\\/\\d+)*)$',
})

export type StringPatternDD = Static<typeof StringPatternDDSchema>

export const StringPatternAZaZ0932Schema = Type.String({
  ref: '__stringPatternAZaZ0932',
  pattern: '^[A-Za-z0-9]{32}$',
})

export type StringPatternAZaZ0932 = Static<typeof StringPatternAZaZ0932Schema>

export const StaticKeyProviderSchema = Type.Object(
  {
    KeyFormat: Type.Optional(
      Type.Intersect([
        StringPatternIdentityAZaZ26AZaZ09163Schema,
        Type.Any({
          description:
            "Relates to DRM implementation. Sets the value of the KEYFORMAT attribute. Must be 'identity' or a reverse DNS string. May be omitted to indicate an implicit value of 'identity'.",
        }),
      ]),
    ),
    KeyFormatVersions: Type.Optional(
      Type.Intersect([
        StringPatternDDSchema,
        Type.Any({
          description:
            'Relates to DRM implementation. Either a single positive integer version value or a slash delimited list of version values (1/2/3).',
        }),
      ]),
    ),
    StaticKeyValue: Type.Optional(
      Type.Intersect([
        StringPatternAZaZ0932Schema,
        Type.Any({
          description:
            'Relates to DRM implementation. Use a 32-character hexidecimal string to specify Key Value (StaticKeyValue).',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Relates to DRM implementation. The location of the license server used for protecting content.',
        }),
      ]),
    ),
  },
  {
    ref: 'StaticKeyProvider',
    description: 'Use these settings to set up encryption with a static key provider.',
  },
)

export type StaticKeyProvider = Static<typeof StaticKeyProviderSchema>

export const CmafKeyProviderTypeSchema = Type.Union(
  [Type.Literal('SPEKE'), Type.Literal('STATIC_KEY')],
  {
    ref: 'CmafKeyProviderType',
    description:
      'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
  },
)

export type CmafKeyProviderType = Static<typeof CmafKeyProviderTypeSchema>

export const CmafEncryptionSettingsSchema = Type.Object(
  {
    ConstantInitializationVector: Type.Optional(
      Type.Intersect([
        StringMin32Max32Pattern09aFAF32Schema,
        Type.Any({
          description:
            'This is a 128-bit, 16-byte hex value represented by a 32-character text string. If this parameter is not set then the Initialization Vector will follow the segment number by default.',
        }),
      ]),
    ),
    EncryptionMethod: Type.Optional(
      Type.Intersect([
        CmafEncryptionTypeSchema,
        Type.Any({
          description:
            'Specify the encryption scheme that you want the service to use when encrypting your CMAF segments. Choose AES-CBC subsample (SAMPLE-AES) or AES_CTR (AES-CTR).',
        }),
      ]),
    ),
    InitializationVectorInManifest: Type.Optional(
      Type.Intersect([
        CmafInitializationVectorInManifestSchema,
        Type.Any({
          description:
            'When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption initialization vector in the HLS and DASH manifests.',
        }),
      ]),
    ),
    SpekeKeyProvider: Type.Optional(
      Type.Intersect([
        SpekeKeyProviderCmafSchema,
        Type.Any({
          description:
            'If your output group type is CMAF, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is HLS, DASH, or Microsoft Smooth, use the SpekeKeyProvider settings instead.',
        }),
      ]),
    ),
    StaticKeyProvider: Type.Optional(
      Type.Intersect([
        StaticKeyProviderSchema,
        Type.Any({
          description: 'Use these settings to set up encryption with a static key provider.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CmafKeyProviderTypeSchema,
        Type.Any({
          description:
            'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
        }),
      ]),
    ),
  },
  { ref: 'CmafEncryptionSettings', description: 'Settings for CMAF encryption' },
)

export type CmafEncryptionSettings = Static<typeof CmafEncryptionSettingsSchema>

export const CmafImageBasedTrickPlaySchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('THUMBNAIL'),
    Type.Literal('THUMBNAIL_AND_FULLFRAME'),
    Type.Literal('ADVANCED'),
  ],
  {
    ref: 'CmafImageBasedTrickPlay',
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. When you enable Write HLS manifest (WriteHlsManifest), MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. When you enable Write DASH manifest (WriteDashManifest), MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
  },
)

export type CmafImageBasedTrickPlay = Static<typeof CmafImageBasedTrickPlaySchema>

export const CmafIntervalCadenceSchema = Type.Union(
  [Type.Literal('FOLLOW_IFRAME'), Type.Literal('FOLLOW_CUSTOM')],
  {
    ref: 'CmafIntervalCadence',
    description:
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  },
)

export type CmafIntervalCadence = Static<typeof CmafIntervalCadenceSchema>

export const IntegerMin2Max4096Schema = Type.Integer({
  ref: '__integerMin2Max4096',
  minimum: 2,
  maximum: 4096,
})

export type IntegerMin2Max4096 = Static<typeof IntegerMin2Max4096Schema>

export const DoubleMin0Max2147483647Schema = Type.Number({ ref: '__doubleMin0Max2147483647' })

export type DoubleMin0Max2147483647 = Static<typeof DoubleMin0Max2147483647Schema>

export const IntegerMin8Max4096Schema = Type.Integer({
  ref: '__integerMin8Max4096',
  minimum: 8,
  maximum: 4096,
})

export type IntegerMin8Max4096 = Static<typeof IntegerMin8Max4096Schema>

export const IntegerMin1Max2048Schema = Type.Integer({
  ref: '__integerMin1Max2048',
  minimum: 1,
  maximum: 2048,
})

export type IntegerMin1Max2048 = Static<typeof IntegerMin1Max2048Schema>

export const IntegerMin1Max512Schema = Type.Integer({
  ref: '__integerMin1Max512',
  minimum: 1,
  maximum: 512,
})

export type IntegerMin1Max512 = Static<typeof IntegerMin1Max512Schema>

export const CmafImageBasedTrickPlaySettingsSchema = Type.Object(
  {
    IntervalCadence: Type.Optional(
      Type.Intersect([
        CmafIntervalCadenceSchema,
        Type.Any({
          description:
            'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
        }),
      ]),
    ),
    ThumbnailHeight: Type.Optional(
      Type.Intersect([
        IntegerMin2Max4096Schema,
        Type.Any({
          description:
            'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
        }),
      ]),
    ),
    ThumbnailInterval: Type.Optional(
      Type.Intersect([
        DoubleMin0Max2147483647Schema,
        Type.Any({
          description:
            "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
        }),
      ]),
    ),
    ThumbnailWidth: Type.Optional(
      Type.Intersect([
        IntegerMin8Max4096Schema,
        Type.Any({
          description:
            'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
        }),
      ]),
    ),
    TileHeight: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2048Schema,
        Type.Any({
          description:
            'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
        }),
      ]),
    ),
    TileWidth: Type.Optional(
      Type.Intersect([
        IntegerMin1Max512Schema,
        Type.Any({
          description:
            'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
        }),
      ]),
    ),
  },
  {
    ref: 'CmafImageBasedTrickPlaySettings',
    description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
  },
)

export type CmafImageBasedTrickPlaySettings = Static<typeof CmafImageBasedTrickPlaySettingsSchema>

export const CmafManifestCompressionSchema = Type.Union(
  [Type.Literal('GZIP'), Type.Literal('NONE')],
  { ref: 'CmafManifestCompression', description: 'When set to GZIP, compresses HLS playlist.' },
)

export type CmafManifestCompression = Static<typeof CmafManifestCompressionSchema>

export const CmafManifestDurationFormatSchema = Type.Union(
  [Type.Literal('FLOATING_POINT'), Type.Literal('INTEGER')],
  {
    ref: 'CmafManifestDurationFormat',
    description:
      'Indicates whether the output manifest should use floating point values for segment duration.',
  },
)

export type CmafManifestDurationFormat = Static<typeof CmafManifestDurationFormatSchema>

export const CmafMpdManifestBandwidthTypeSchema = Type.Union(
  [Type.Literal('AVERAGE'), Type.Literal('MAX')],
  {
    ref: 'CmafMpdManifestBandwidthType',
    description:
      'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
  },
)

export type CmafMpdManifestBandwidthType = Static<typeof CmafMpdManifestBandwidthTypeSchema>

export const CmafMpdProfileSchema = Type.Union(
  [Type.Literal('MAIN_PROFILE'), Type.Literal('ON_DEMAND_PROFILE')],
  {
    ref: 'CmafMpdProfile',
    description:
      'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
  },
)

export type CmafMpdProfile = Static<typeof CmafMpdProfileSchema>

export const CmafPtsOffsetHandlingForBFramesSchema = Type.Union(
  [Type.Literal('ZERO_BASED'), Type.Literal('MATCH_INITIAL_PTS')],
  {
    ref: 'CmafPtsOffsetHandlingForBFrames',
    description:
      "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
  },
)

export type CmafPtsOffsetHandlingForBFrames = Static<typeof CmafPtsOffsetHandlingForBFramesSchema>

export const CmafSegmentControlSchema = Type.Union(
  [Type.Literal('SINGLE_FILE'), Type.Literal('SEGMENTED_FILES')],
  {
    ref: 'CmafSegmentControl',
    description:
      'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
  },
)

export type CmafSegmentControl = Static<typeof CmafSegmentControlSchema>

export const CmafSegmentLengthControlSchema = Type.Union(
  [Type.Literal('EXACT'), Type.Literal('GOP_MULTIPLE')],
  {
    ref: 'CmafSegmentLengthControl',
    description:
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  },
)

export type CmafSegmentLengthControl = Static<typeof CmafSegmentLengthControlSchema>

export const CmafStreamInfResolutionSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'CmafStreamInfResolution',
    description:
      'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
  },
)

export type CmafStreamInfResolution = Static<typeof CmafStreamInfResolutionSchema>

export const CmafTargetDurationCompatibilityModeSchema = Type.Union(
  [Type.Literal('LEGACY'), Type.Literal('SPEC_COMPLIANT')],
  {
    ref: 'CmafTargetDurationCompatibilityMode',
    description:
      'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
  },
)

export type CmafTargetDurationCompatibilityMode = Static<
  typeof CmafTargetDurationCompatibilityModeSchema
>

export const CmafVideoCompositionOffsetsSchema = Type.Union(
  [Type.Literal('SIGNED'), Type.Literal('UNSIGNED')],
  {
    ref: 'CmafVideoCompositionOffsets',
    description:
      'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
  },
)

export type CmafVideoCompositionOffsets = Static<typeof CmafVideoCompositionOffsetsSchema>

export const CmafWriteDASHManifestSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'CmafWriteDASHManifest',
    description: 'When set to ENABLED, a DASH MPD manifest will be generated for this output.',
  },
)

export type CmafWriteDASHManifest = Static<typeof CmafWriteDASHManifestSchema>

export const CmafWriteHLSManifestSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'CmafWriteHLSManifest',
    description: 'When set to ENABLED, an Apple HLS manifest will be generated for this output.',
  },
)

export type CmafWriteHLSManifest = Static<typeof CmafWriteHLSManifestSchema>

export const CmafWriteSegmentTimelineInRepresentationSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'CmafWriteSegmentTimelineInRepresentation',
    description:
      "When you enable Precise segment duration in DASH manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
  },
)

export type CmafWriteSegmentTimelineInRepresentation = Static<
  typeof CmafWriteSegmentTimelineInRepresentationSchema
>

export const CmafGroupSettingsSchema = Type.Object(
  {
    AdditionalManifests: Type.Optional(
      Type.Intersect([
        ListOfCmafAdditionalManifestSchema,
        Type.Any({
          description:
            'By default, the service creates one top-level .m3u8 HLS manifest and one top -level .mpd DASH manifest for each CMAF output group in your job. These default manifests reference every output in the output group. To create additional top-level manifests that reference a subset of the outputs in the output group, specify a list of them here. For each additional manifest that you specify, the service creates one HLS manifest and one DASH manifest.',
        }),
      ]),
    ),
    BaseUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A partial URI prefix that will be put in the manifest file at the top level BaseURL element. Can be used if streams are delivered from a different URL than the manifest file.',
        }),
      ]),
    ),
    ClientCache: Type.Optional(
      Type.Intersect([
        CmafClientCacheSchema,
        Type.Any({
          description:
            'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
        }),
      ]),
    ),
    CodecSpecification: Type.Optional(
      Type.Intersect([
        CmafCodecSpecificationSchema,
        Type.Any({
          description:
            'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
        }),
      ]),
    ),
    DashManifestStyle: Type.Optional(
      Type.Intersect([
        DashManifestStyleSchema,
        Type.Any({
          description:
            'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
        }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        StringPatternS3Schema,
        Type.Any({
          description:
            'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
        }),
      ]),
    ),
    DestinationSettings: Type.Optional(
      Type.Intersect([
        DestinationSettingsSchema,
        Type.Any({
          description:
            'Settings associated with the destination. Will vary based on the type of destination',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([CmafEncryptionSettingsSchema, Type.Any({ description: 'DRM settings.' })]),
    ),
    FragmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            "Specify the length, in whole seconds, of the mp4 fragments. When you don't specify a value, MediaConvert defaults to 2. Related setting: Use Fragment length control (FragmentLengthControl) to specify whether the encoder enforces this value strictly.",
        }),
      ]),
    ),
    ImageBasedTrickPlay: Type.Optional(
      Type.Intersect([
        CmafImageBasedTrickPlaySchema,
        Type.Any({
          description:
            'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. When you enable Write HLS manifest (WriteHlsManifest), MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. When you enable Write DASH manifest (WriteDashManifest), MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
        }),
      ]),
    ),
    ImageBasedTrickPlaySettings: Type.Optional(
      Type.Intersect([
        CmafImageBasedTrickPlaySettingsSchema,
        Type.Any({
          description:
            'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
        }),
      ]),
    ),
    ManifestCompression: Type.Optional(
      Type.Intersect([
        CmafManifestCompressionSchema,
        Type.Any({ description: 'When set to GZIP, compresses HLS playlist.' }),
      ]),
    ),
    ManifestDurationFormat: Type.Optional(
      Type.Intersect([
        CmafManifestDurationFormatSchema,
        Type.Any({
          description:
            'Indicates whether the output manifest should use floating point values for segment duration.',
        }),
      ]),
    ),
    MinBufferTime: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Minimum time of initially buffered media that is needed to ensure smooth playout.',
        }),
      ]),
    ),
    MinFinalSegmentLength: Type.Optional(
      Type.Intersect([
        DoubleMin0Max2147483647Schema,
        Type.Any({
          description:
            'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
        }),
      ]),
    ),
    MpdManifestBandwidthType: Type.Optional(
      Type.Intersect([
        CmafMpdManifestBandwidthTypeSchema,
        Type.Any({
          description:
            'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
        }),
      ]),
    ),
    MpdProfile: Type.Optional(
      Type.Intersect([
        CmafMpdProfileSchema,
        Type.Any({
          description:
            'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
        }),
      ]),
    ),
    PtsOffsetHandlingForBFrames: Type.Optional(
      Type.Intersect([
        CmafPtsOffsetHandlingForBFramesSchema,
        Type.Any({
          description:
            "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
        }),
      ]),
    ),
    SegmentControl: Type.Optional(
      Type.Intersect([
        CmafSegmentControlSchema,
        Type.Any({
          description:
            'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
        }),
      ]),
    ),
    SegmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 10. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (CmafSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
        }),
      ]),
    ),
    SegmentLengthControl: Type.Optional(
      Type.Intersect([
        CmafSegmentLengthControlSchema,
        Type.Any({
          description:
            'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
        }),
      ]),
    ),
    StreamInfResolution: Type.Optional(
      Type.Intersect([
        CmafStreamInfResolutionSchema,
        Type.Any({
          description:
            'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
        }),
      ]),
    ),
    TargetDurationCompatibilityMode: Type.Optional(
      Type.Intersect([
        CmafTargetDurationCompatibilityModeSchema,
        Type.Any({
          description:
            'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
        }),
      ]),
    ),
    VideoCompositionOffsets: Type.Optional(
      Type.Intersect([
        CmafVideoCompositionOffsetsSchema,
        Type.Any({
          description:
            'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
        }),
      ]),
    ),
    WriteDashManifest: Type.Optional(
      Type.Intersect([
        CmafWriteDASHManifestSchema,
        Type.Any({
          description:
            'When set to ENABLED, a DASH MPD manifest will be generated for this output.',
        }),
      ]),
    ),
    WriteHlsManifest: Type.Optional(
      Type.Intersect([
        CmafWriteHLSManifestSchema,
        Type.Any({
          description:
            'When set to ENABLED, an Apple HLS manifest will be generated for this output.',
        }),
      ]),
    ),
    WriteSegmentTimelineInRepresentation: Type.Optional(
      Type.Intersect([
        CmafWriteSegmentTimelineInRepresentationSchema,
        Type.Any({
          description:
            "When you enable Precise segment duration in DASH manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
        }),
      ]),
    ),
  },
  {
    ref: 'CmafGroupSettings',
    description:
      'Settings related to your CMAF output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to CMAF_GROUP_SETTINGS.',
  },
)

export type CmafGroupSettings = Static<typeof CmafGroupSettingsSchema>

export const DashAdditionalManifestSchema = Type.Object(
  {
    ManifestNameModifier: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your DASH group is film-name.mpd. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.mpd.',
        }),
      ]),
    ),
    SelectedOutputs: Type.Optional(
      Type.Intersect([
        ListOfStringMin1Schema,
        Type.Any({
          description:
            'Specify the outputs that you want this additional top-level manifest to reference.',
        }),
      ]),
    ),
  },
  {
    ref: 'DashAdditionalManifest',
    description:
      'Specify the details for each additional DASH manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  },
)

export type DashAdditionalManifest = Static<typeof DashAdditionalManifestSchema>

export const ListOfDashAdditionalManifestSchema = Type.Array(DashAdditionalManifestSchema, {
  ref: '__listOfDashAdditionalManifest',
})

export type ListOfDashAdditionalManifest = Static<typeof ListOfDashAdditionalManifestSchema>

export const DashIsoGroupAudioChannelConfigSchemeIdUriSchema = Type.Union(
  [Type.Literal('MPEG_CHANNEL_CONFIGURATION'), Type.Literal('DOLBY_CHANNEL_CONFIGURATION')],
  {
    ref: 'DashIsoGroupAudioChannelConfigSchemeIdUri',
    description:
      'Use this setting only when your audio codec is a Dolby one (AC3, EAC3, or Atmos) and your downstream workflow requires that your DASH manifest use the Dolby channel configuration tag, rather than the MPEG one. For example, you might need to use this to make dynamic ad insertion work. Specify which audio channel configuration scheme ID URI MediaConvert writes in your DASH manifest. Keep the default value, MPEG channel configuration (MPEG_CHANNEL_CONFIGURATION), to have MediaConvert write this: urn:mpeg:mpegB:cicp:ChannelConfiguration. Choose Dolby channel configuration (DOLBY_CHANNEL_CONFIGURATION) to have MediaConvert write this instead: tag:dolby.com,2014:dash:audio_channel_configuration:2011.',
  },
)

export type DashIsoGroupAudioChannelConfigSchemeIdUri = Static<
  typeof DashIsoGroupAudioChannelConfigSchemeIdUriSchema
>

export const DashIsoPlaybackDeviceCompatibilitySchema = Type.Union(
  [Type.Literal('CENC_V1'), Type.Literal('UNENCRYPTED_SEI')],
  {
    ref: 'DashIsoPlaybackDeviceCompatibility',
    description:
      'This setting can improve the compatibility of your output with video players on obsolete devices. It applies only to DASH H.264 outputs with DRM encryption. Choose Unencrypted SEI (UNENCRYPTED_SEI) only to correct problems with playback on older devices. Otherwise, keep the default setting CENC v1 (CENC_V1). If you choose Unencrypted SEI, for that output, the service will exclude the access unit delimiter and will leave the SEI NAL units unencrypted.',
  },
)

export type DashIsoPlaybackDeviceCompatibility = Static<
  typeof DashIsoPlaybackDeviceCompatibilitySchema
>

export const StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = Type.String({
  ref: '__stringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12',
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export type StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12 = Static<
  typeof StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema
>

export const ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = Type.Array(
  StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
  { ref: '__listOf__stringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12' },
)

export type ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12 = Static<
  typeof ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema
>

export const SpekeKeyProviderSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        StringPatternArnAwsUsGovAcmSchema,
        Type.Any({
          description:
            "If you want your key provider to encrypt the content keys that it provides to MediaConvert, set up a certificate with a master key using AWS Certificate Manager. Specify the certificate's Amazon Resource Name (ARN) here.",
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specify the resource ID that your SPEKE-compliant key provider uses to identify this content.',
        }),
      ]),
    ),
    SystemIds: Type.Optional(
      Type.Intersect([
        ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
        Type.Any({
          description:
            'Relates to SPEKE implementation. DRM system identifiers. DASH output groups support a max of two system ids. Other group types support one system id. See\n https://dashif.org/identifiers/content_protection/ for more details.',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringPatternHttpsSchema,
        Type.Any({
          description:
            'Specify the URL to the key server that your SPEKE-compliant DRM key provider uses to provide keys for encrypting your content.',
        }),
      ]),
    ),
  },
  {
    ref: 'SpekeKeyProvider',
    description:
      'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
  },
)

export type SpekeKeyProvider = Static<typeof SpekeKeyProviderSchema>

export const DashIsoEncryptionSettingsSchema = Type.Object(
  {
    PlaybackDeviceCompatibility: Type.Optional(
      Type.Intersect([
        DashIsoPlaybackDeviceCompatibilitySchema,
        Type.Any({
          description:
            'This setting can improve the compatibility of your output with video players on obsolete devices. It applies only to DASH H.264 outputs with DRM encryption. Choose Unencrypted SEI (UNENCRYPTED_SEI) only to correct problems with playback on older devices. Otherwise, keep the default setting CENC v1 (CENC_V1). If you choose Unencrypted SEI, for that output, the service will exclude the access unit delimiter and will leave the SEI NAL units unencrypted.',
        }),
      ]),
    ),
    SpekeKeyProvider: Type.Optional(
      Type.Intersect([
        SpekeKeyProviderSchema,
        Type.Any({
          description:
            'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
        }),
      ]),
    ),
  },
  { ref: 'DashIsoEncryptionSettings', description: 'Specifies DRM settings for DASH outputs.' },
)

export type DashIsoEncryptionSettings = Static<typeof DashIsoEncryptionSettingsSchema>

export const DashIsoHbbtvComplianceSchema = Type.Union(
  [Type.Literal('HBBTV_1_5'), Type.Literal('NONE')],
  { ref: 'DashIsoHbbtvCompliance', description: 'Supports HbbTV specification as indicated' },
)

export type DashIsoHbbtvCompliance = Static<typeof DashIsoHbbtvComplianceSchema>

export const DashIsoImageBasedTrickPlaySchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('THUMBNAIL'),
    Type.Literal('THUMBNAIL_AND_FULLFRAME'),
    Type.Literal('ADVANCED'),
  ],
  {
    ref: 'DashIsoImageBasedTrickPlay',
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
  },
)

export type DashIsoImageBasedTrickPlay = Static<typeof DashIsoImageBasedTrickPlaySchema>

export const DashIsoIntervalCadenceSchema = Type.Union(
  [Type.Literal('FOLLOW_IFRAME'), Type.Literal('FOLLOW_CUSTOM')],
  {
    ref: 'DashIsoIntervalCadence',
    description:
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  },
)

export type DashIsoIntervalCadence = Static<typeof DashIsoIntervalCadenceSchema>

export const IntegerMin1Max4096Schema = Type.Integer({
  ref: '__integerMin1Max4096',
  minimum: 1,
  maximum: 4096,
})

export type IntegerMin1Max4096 = Static<typeof IntegerMin1Max4096Schema>

export const DashIsoImageBasedTrickPlaySettingsSchema = Type.Object(
  {
    IntervalCadence: Type.Optional(
      Type.Intersect([
        DashIsoIntervalCadenceSchema,
        Type.Any({
          description:
            'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
        }),
      ]),
    ),
    ThumbnailHeight: Type.Optional(
      Type.Intersect([
        IntegerMin1Max4096Schema,
        Type.Any({
          description:
            'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
        }),
      ]),
    ),
    ThumbnailInterval: Type.Optional(
      Type.Intersect([
        DoubleMin0Max2147483647Schema,
        Type.Any({
          description:
            "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
        }),
      ]),
    ),
    ThumbnailWidth: Type.Optional(
      Type.Intersect([
        IntegerMin8Max4096Schema,
        Type.Any({
          description:
            'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
        }),
      ]),
    ),
    TileHeight: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2048Schema,
        Type.Any({
          description:
            'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
        }),
      ]),
    ),
    TileWidth: Type.Optional(
      Type.Intersect([
        IntegerMin1Max512Schema,
        Type.Any({
          description:
            'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
        }),
      ]),
    ),
  },
  {
    ref: 'DashIsoImageBasedTrickPlaySettings',
    description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
  },
)

export type DashIsoImageBasedTrickPlaySettings = Static<
  typeof DashIsoImageBasedTrickPlaySettingsSchema
>

export const DashIsoMpdManifestBandwidthTypeSchema = Type.Union(
  [Type.Literal('AVERAGE'), Type.Literal('MAX')],
  {
    ref: 'DashIsoMpdManifestBandwidthType',
    description:
      'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
  },
)

export type DashIsoMpdManifestBandwidthType = Static<typeof DashIsoMpdManifestBandwidthTypeSchema>

export const DashIsoMpdProfileSchema = Type.Union(
  [Type.Literal('MAIN_PROFILE'), Type.Literal('ON_DEMAND_PROFILE')],
  {
    ref: 'DashIsoMpdProfile',
    description:
      'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
  },
)

export type DashIsoMpdProfile = Static<typeof DashIsoMpdProfileSchema>

export const DashIsoPtsOffsetHandlingForBFramesSchema = Type.Union(
  [Type.Literal('ZERO_BASED'), Type.Literal('MATCH_INITIAL_PTS')],
  {
    ref: 'DashIsoPtsOffsetHandlingForBFrames',
    description:
      "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
  },
)

export type DashIsoPtsOffsetHandlingForBFrames = Static<
  typeof DashIsoPtsOffsetHandlingForBFramesSchema
>

export const DashIsoSegmentControlSchema = Type.Union(
  [Type.Literal('SINGLE_FILE'), Type.Literal('SEGMENTED_FILES')],
  {
    ref: 'DashIsoSegmentControl',
    description:
      'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
  },
)

export type DashIsoSegmentControl = Static<typeof DashIsoSegmentControlSchema>

export const DashIsoSegmentLengthControlSchema = Type.Union(
  [Type.Literal('EXACT'), Type.Literal('GOP_MULTIPLE')],
  {
    ref: 'DashIsoSegmentLengthControl',
    description:
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  },
)

export type DashIsoSegmentLengthControl = Static<typeof DashIsoSegmentLengthControlSchema>

export const DashIsoVideoCompositionOffsetsSchema = Type.Union(
  [Type.Literal('SIGNED'), Type.Literal('UNSIGNED')],
  {
    ref: 'DashIsoVideoCompositionOffsets',
    description:
      'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
  },
)

export type DashIsoVideoCompositionOffsets = Static<typeof DashIsoVideoCompositionOffsetsSchema>

export const DashIsoWriteSegmentTimelineInRepresentationSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'DashIsoWriteSegmentTimelineInRepresentation',
    description:
      "When you enable Precise segment duration in manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
  },
)

export type DashIsoWriteSegmentTimelineInRepresentation = Static<
  typeof DashIsoWriteSegmentTimelineInRepresentationSchema
>

export const DashIsoGroupSettingsSchema = Type.Object(
  {
    AdditionalManifests: Type.Optional(
      Type.Intersect([
        ListOfDashAdditionalManifestSchema,
        Type.Any({
          description:
            'By default, the service creates one .mpd DASH manifest for each DASH ISO output group in your job. This default manifest references every output in the output group. To create additional DASH manifests that reference a subset of the outputs in the output group, specify a list of them here.',
        }),
      ]),
    ),
    AudioChannelConfigSchemeIdUri: Type.Optional(
      Type.Intersect([
        DashIsoGroupAudioChannelConfigSchemeIdUriSchema,
        Type.Any({
          description:
            'Use this setting only when your audio codec is a Dolby one (AC3, EAC3, or Atmos) and your downstream workflow requires that your DASH manifest use the Dolby channel configuration tag, rather than the MPEG one. For example, you might need to use this to make dynamic ad insertion work. Specify which audio channel configuration scheme ID URI MediaConvert writes in your DASH manifest. Keep the default value, MPEG channel configuration (MPEG_CHANNEL_CONFIGURATION), to have MediaConvert write this: urn:mpeg:mpegB:cicp:ChannelConfiguration. Choose Dolby channel configuration (DOLBY_CHANNEL_CONFIGURATION) to have MediaConvert write this instead: tag:dolby.com,2014:dash:audio_channel_configuration:2011.',
        }),
      ]),
    ),
    BaseUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A partial URI prefix that will be put in the manifest (.mpd) file at the top level BaseURL element. Can be used if streams are delivered from a different URL than the manifest file.',
        }),
      ]),
    ),
    DashManifestStyle: Type.Optional(
      Type.Intersect([
        DashManifestStyleSchema,
        Type.Any({
          description:
            'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
        }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        StringPatternS3Schema,
        Type.Any({
          description:
            'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
        }),
      ]),
    ),
    DestinationSettings: Type.Optional(
      Type.Intersect([
        DestinationSettingsSchema,
        Type.Any({
          description:
            'Settings associated with the destination. Will vary based on the type of destination',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([DashIsoEncryptionSettingsSchema, Type.Any({ description: 'DRM settings.' })]),
    ),
    FragmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Length of fragments to generate (in seconds). Fragment length must be compatible with GOP size and Framerate. Note that fragments will end on the next keyframe after this number of seconds, so actual fragment length may be longer. When Emit Single File is checked, the fragmentation is internal to a single output file and it does not cause the creation of many output files as in other output types.',
        }),
      ]),
    ),
    HbbtvCompliance: Type.Optional(
      Type.Intersect([
        DashIsoHbbtvComplianceSchema,
        Type.Any({ description: 'Supports HbbTV specification as indicated' }),
      ]),
    ),
    ImageBasedTrickPlay: Type.Optional(
      Type.Intersect([
        DashIsoImageBasedTrickPlaySchema,
        Type.Any({
          description:
            'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
        }),
      ]),
    ),
    ImageBasedTrickPlaySettings: Type.Optional(
      Type.Intersect([
        DashIsoImageBasedTrickPlaySettingsSchema,
        Type.Any({
          description:
            'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
        }),
      ]),
    ),
    MinBufferTime: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Minimum time of initially buffered media that is needed to ensure smooth playout.',
        }),
      ]),
    ),
    MinFinalSegmentLength: Type.Optional(
      Type.Intersect([
        DoubleMin0Max2147483647Schema,
        Type.Any({
          description:
            'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
        }),
      ]),
    ),
    MpdManifestBandwidthType: Type.Optional(
      Type.Intersect([
        DashIsoMpdManifestBandwidthTypeSchema,
        Type.Any({
          description:
            'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
        }),
      ]),
    ),
    MpdProfile: Type.Optional(
      Type.Intersect([
        DashIsoMpdProfileSchema,
        Type.Any({
          description:
            'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
        }),
      ]),
    ),
    PtsOffsetHandlingForBFrames: Type.Optional(
      Type.Intersect([
        DashIsoPtsOffsetHandlingForBFramesSchema,
        Type.Any({
          description:
            "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
        }),
      ]),
    ),
    SegmentControl: Type.Optional(
      Type.Intersect([
        DashIsoSegmentControlSchema,
        Type.Any({
          description:
            'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
        }),
      ]),
    ),
    SegmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 30. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (DashIsoSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
        }),
      ]),
    ),
    SegmentLengthControl: Type.Optional(
      Type.Intersect([
        DashIsoSegmentLengthControlSchema,
        Type.Any({
          description:
            'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
        }),
      ]),
    ),
    VideoCompositionOffsets: Type.Optional(
      Type.Intersect([
        DashIsoVideoCompositionOffsetsSchema,
        Type.Any({
          description:
            'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
        }),
      ]),
    ),
    WriteSegmentTimelineInRepresentation: Type.Optional(
      Type.Intersect([
        DashIsoWriteSegmentTimelineInRepresentationSchema,
        Type.Any({
          description:
            "If you get an HTTP error in the 400 range when you play back your DASH output, enable this setting and run your transcoding job again. When you enable this setting, the service writes precise segment durations in the DASH manifest. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When you don't enable this setting, the service writes approximate segment durations in your DASH manifest.",
        }),
      ]),
    ),
  },
  {
    ref: 'DashIsoGroupSettings',
    description:
      'Settings related to your DASH output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to DASH_ISO_GROUP_SETTINGS.',
  },
)

export type DashIsoGroupSettings = Static<typeof DashIsoGroupSettingsSchema>

export const FileGroupSettingsSchema = Type.Object(
  {
    Destination: Type.Optional(
      Type.Intersect([
        StringPatternS3Schema,
        Type.Any({
          description:
            'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
        }),
      ]),
    ),
    DestinationSettings: Type.Optional(
      Type.Intersect([
        DestinationSettingsSchema,
        Type.Any({
          description:
            'Settings associated with the destination. Will vary based on the type of destination',
        }),
      ]),
    ),
  },
  {
    ref: 'FileGroupSettings',
    description:
      'Settings related to your File output group. MediaConvert uses this group of settings to generate a single standalone file, rather than a streaming package. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to FILE_GROUP_SETTINGS.',
  },
)

export type FileGroupSettings = Static<typeof FileGroupSettingsSchema>

export const HlsAdMarkersSchema = Type.Union(
  [Type.Literal('ELEMENTAL'), Type.Literal('ELEMENTAL_SCTE35')],
  { ref: 'HlsAdMarkers', description: 'Ad marker for Apple HLS manifest.' },
)

export type HlsAdMarkers = Static<typeof HlsAdMarkersSchema>

export const ListOfHlsAdMarkersSchema = Type.Array(HlsAdMarkersSchema, {
  ref: '__listOfHlsAdMarkers',
})

export type ListOfHlsAdMarkers = Static<typeof ListOfHlsAdMarkersSchema>

export const HlsAdditionalManifestSchema = Type.Object(
  {
    ManifestNameModifier: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your HLS group is film-name.m3u8. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.m3u8. For HLS output groups, specify a manifestNameModifier that is different from the nameModifier of the output. The service uses the output name modifier to create unique names for the individual variant manifests.',
        }),
      ]),
    ),
    SelectedOutputs: Type.Optional(
      Type.Intersect([
        ListOfStringMin1Schema,
        Type.Any({
          description:
            'Specify the outputs that you want this additional top-level manifest to reference.',
        }),
      ]),
    ),
  },
  {
    ref: 'HlsAdditionalManifest',
    description:
      'Specify the details for each additional HLS manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  },
)

export type HlsAdditionalManifest = Static<typeof HlsAdditionalManifestSchema>

export const ListOfHlsAdditionalManifestSchema = Type.Array(HlsAdditionalManifestSchema, {
  ref: '__listOfHlsAdditionalManifest',
})

export type ListOfHlsAdditionalManifest = Static<typeof ListOfHlsAdditionalManifestSchema>

export const HlsAudioOnlyHeaderSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'HlsAudioOnlyHeader',
    description:
      'Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter playback issues. Keep the default value, Include (INCLUDE), to output audio-only headers. Choose Exclude (EXCLUDE) to remove the audio-only headers from your audio segments.',
  },
)

export type HlsAudioOnlyHeader = Static<typeof HlsAudioOnlyHeaderSchema>

export const HlsCaptionLanguageMappingSchema = Type.Object(
  {
    CaptionChannel: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({ description: 'Caption channel.' }),
      ]),
    ),
    CustomLanguageCode: Type.Optional(
      Type.Intersect([
        StringMin3Max3PatternAZaZ3Schema,
        Type.Any({
          description:
            'Specify the language for this captions channel, using the ISO 639-2 or ISO 639-3 three-letter language code',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'Specify the language, using the ISO 639-2 three-letter code listed at https://www.loc.gov/standards/iso639-2/php/code_list.php.',
        }),
      ]),
    ),
    LanguageDescription: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Caption language description.' })]),
    ),
  },
  { ref: 'HlsCaptionLanguageMapping', description: 'Caption Language Mapping' },
)

export type HlsCaptionLanguageMapping = Static<typeof HlsCaptionLanguageMappingSchema>

export const ListOfHlsCaptionLanguageMappingSchema = Type.Array(HlsCaptionLanguageMappingSchema, {
  ref: '__listOfHlsCaptionLanguageMapping',
})

export type ListOfHlsCaptionLanguageMapping = Static<typeof ListOfHlsCaptionLanguageMappingSchema>

export const HlsCaptionLanguageSettingSchema = Type.Union(
  [Type.Literal('INSERT'), Type.Literal('OMIT'), Type.Literal('NONE')],
  {
    ref: 'HlsCaptionLanguageSetting',
    description:
      'Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in the manifest. Omit: Omit any CLOSED-CAPTIONS line from the manifest.',
  },
)

export type HlsCaptionLanguageSetting = Static<typeof HlsCaptionLanguageSettingSchema>

export const HlsCaptionSegmentLengthControlSchema = Type.Union(
  [Type.Literal('LARGE_SEGMENTS'), Type.Literal('MATCH_VIDEO')],
  {
    ref: 'HlsCaptionSegmentLengthControl',
    description:
      'Set Caption segment length control (CaptionSegmentLengthControl) to Match video (MATCH_VIDEO) to create caption segments that align with the video segments from the first video output in this output group. For example, if the video segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default setting, Large segments (LARGE_SEGMENTS) to create caption segments that are 300 seconds long.',
  },
)

export type HlsCaptionSegmentLengthControl = Static<typeof HlsCaptionSegmentLengthControlSchema>

export const HlsClientCacheSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'HlsClientCache',
    description:
      'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
  },
)

export type HlsClientCache = Static<typeof HlsClientCacheSchema>

export const HlsCodecSpecificationSchema = Type.Union(
  [Type.Literal('RFC_6381'), Type.Literal('RFC_4281')],
  {
    ref: 'HlsCodecSpecification',
    description:
      'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
  },
)

export type HlsCodecSpecification = Static<typeof HlsCodecSpecificationSchema>

export const HlsDirectoryStructureSchema = Type.Union(
  [Type.Literal('SINGLE_DIRECTORY'), Type.Literal('SUBDIRECTORY_PER_STREAM')],
  {
    ref: 'HlsDirectoryStructure',
    description: 'Indicates whether segments should be placed in subdirectories.',
  },
)

export type HlsDirectoryStructure = Static<typeof HlsDirectoryStructureSchema>

export const HlsEncryptionTypeSchema = Type.Union(
  [Type.Literal('AES128'), Type.Literal('SAMPLE_AES')],
  {
    ref: 'HlsEncryptionType',
    description:
      "Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting 'Disabled' in the web interface also disables encryption.",
  },
)

export type HlsEncryptionType = Static<typeof HlsEncryptionTypeSchema>

export const HlsInitializationVectorInManifestSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'HlsInitializationVectorInManifest',
    description:
      'The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise Initialization Vector is not in the manifest.',
  },
)

export type HlsInitializationVectorInManifest = Static<
  typeof HlsInitializationVectorInManifestSchema
>

export const HlsOfflineEncryptedSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'HlsOfflineEncrypted',
    description:
      'Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This allows for offline Apple HLS FairPlay content protection.',
  },
)

export type HlsOfflineEncrypted = Static<typeof HlsOfflineEncryptedSchema>

export const HlsKeyProviderTypeSchema = Type.Union(
  [Type.Literal('SPEKE'), Type.Literal('STATIC_KEY')],
  {
    ref: 'HlsKeyProviderType',
    description:
      'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
  },
)

export type HlsKeyProviderType = Static<typeof HlsKeyProviderTypeSchema>

export const HlsEncryptionSettingsSchema = Type.Object(
  {
    ConstantInitializationVector: Type.Optional(
      Type.Intersect([
        StringMin32Max32Pattern09aFAF32Schema,
        Type.Any({
          description:
            'This is a 128-bit, 16-byte hex value represented by a 32-character text string. If this parameter is not set then the Initialization Vector will follow the segment number by default.',
        }),
      ]),
    ),
    EncryptionMethod: Type.Optional(
      Type.Intersect([
        HlsEncryptionTypeSchema,
        Type.Any({
          description:
            "Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting 'Disabled' in the web interface also disables encryption.",
        }),
      ]),
    ),
    InitializationVectorInManifest: Type.Optional(
      Type.Intersect([
        HlsInitializationVectorInManifestSchema,
        Type.Any({
          description:
            'The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise Initialization Vector is not in the manifest.',
        }),
      ]),
    ),
    OfflineEncrypted: Type.Optional(
      Type.Intersect([
        HlsOfflineEncryptedSchema,
        Type.Any({
          description:
            'Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This allows for offline Apple HLS FairPlay content protection.',
        }),
      ]),
    ),
    SpekeKeyProvider: Type.Optional(
      Type.Intersect([
        SpekeKeyProviderSchema,
        Type.Any({
          description:
            'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
        }),
      ]),
    ),
    StaticKeyProvider: Type.Optional(
      Type.Intersect([
        StaticKeyProviderSchema,
        Type.Any({
          description: 'Use these settings to set up encryption with a static key provider.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        HlsKeyProviderTypeSchema,
        Type.Any({
          description:
            'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
        }),
      ]),
    ),
  },
  { ref: 'HlsEncryptionSettings', description: 'Settings for HLS encryption' },
)

export type HlsEncryptionSettings = Static<typeof HlsEncryptionSettingsSchema>

export const HlsImageBasedTrickPlaySchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('THUMBNAIL'),
    Type.Literal('THUMBNAIL_AND_FULLFRAME'),
    Type.Literal('ADVANCED'),
  ],
  {
    ref: 'HlsImageBasedTrickPlay',
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
  },
)

export type HlsImageBasedTrickPlay = Static<typeof HlsImageBasedTrickPlaySchema>

export const HlsIntervalCadenceSchema = Type.Union(
  [Type.Literal('FOLLOW_IFRAME'), Type.Literal('FOLLOW_CUSTOM')],
  {
    ref: 'HlsIntervalCadence',
    description:
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  },
)

export type HlsIntervalCadence = Static<typeof HlsIntervalCadenceSchema>

export const HlsImageBasedTrickPlaySettingsSchema = Type.Object(
  {
    IntervalCadence: Type.Optional(
      Type.Intersect([
        HlsIntervalCadenceSchema,
        Type.Any({
          description:
            'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
        }),
      ]),
    ),
    ThumbnailHeight: Type.Optional(
      Type.Intersect([
        IntegerMin2Max4096Schema,
        Type.Any({
          description:
            'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
        }),
      ]),
    ),
    ThumbnailInterval: Type.Optional(
      Type.Intersect([
        DoubleMin0Max2147483647Schema,
        Type.Any({
          description:
            "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
        }),
      ]),
    ),
    ThumbnailWidth: Type.Optional(
      Type.Intersect([
        IntegerMin8Max4096Schema,
        Type.Any({
          description:
            'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
        }),
      ]),
    ),
    TileHeight: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2048Schema,
        Type.Any({
          description:
            'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
        }),
      ]),
    ),
    TileWidth: Type.Optional(
      Type.Intersect([
        IntegerMin1Max512Schema,
        Type.Any({
          description:
            'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
        }),
      ]),
    ),
  },
  {
    ref: 'HlsImageBasedTrickPlaySettings',
    description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
  },
)

export type HlsImageBasedTrickPlaySettings = Static<typeof HlsImageBasedTrickPlaySettingsSchema>

export const HlsManifestCompressionSchema = Type.Union(
  [Type.Literal('GZIP'), Type.Literal('NONE')],
  { ref: 'HlsManifestCompression', description: 'When set to GZIP, compresses HLS playlist.' },
)

export type HlsManifestCompression = Static<typeof HlsManifestCompressionSchema>

export const HlsManifestDurationFormatSchema = Type.Union(
  [Type.Literal('FLOATING_POINT'), Type.Literal('INTEGER')],
  {
    ref: 'HlsManifestDurationFormat',
    description:
      'Indicates whether the output manifest should use floating point values for segment duration.',
  },
)

export type HlsManifestDurationFormat = Static<typeof HlsManifestDurationFormatSchema>

export const HlsOutputSelectionSchema = Type.Union(
  [Type.Literal('MANIFESTS_AND_SEGMENTS'), Type.Literal('SEGMENTS_ONLY')],
  {
    ref: 'HlsOutputSelection',
    description:
      'Indicates whether the .m3u8 manifest file should be generated for this HLS output group.',
  },
)

export type HlsOutputSelection = Static<typeof HlsOutputSelectionSchema>

export const HlsProgramDateTimeSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'HlsProgramDateTime',
    description:
      'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated as follows: either the program date and time are initialized using the input timecode source, or the time is initialized using the input timecode source and the date is initialized using the timestamp_offset.',
  },
)

export type HlsProgramDateTime = Static<typeof HlsProgramDateTimeSchema>

export const IntegerMin0Max3600Schema = Type.Integer({
  ref: '__integerMin0Max3600',
  minimum: 0,
  maximum: 3600,
})

export type IntegerMin0Max3600 = Static<typeof IntegerMin0Max3600Schema>

export const HlsSegmentControlSchema = Type.Union(
  [Type.Literal('SINGLE_FILE'), Type.Literal('SEGMENTED_FILES')],
  {
    ref: 'HlsSegmentControl',
    description:
      'When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses #EXT-X-BYTERANGE tags to index segment for playback.',
  },
)

export type HlsSegmentControl = Static<typeof HlsSegmentControlSchema>

export const HlsSegmentLengthControlSchema = Type.Union(
  [Type.Literal('EXACT'), Type.Literal('GOP_MULTIPLE')],
  {
    ref: 'HlsSegmentLengthControl',
    description:
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  },
)

export type HlsSegmentLengthControl = Static<typeof HlsSegmentLengthControlSchema>

export const HlsStreamInfResolutionSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'HlsStreamInfResolution',
    description:
      'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
  },
)

export type HlsStreamInfResolution = Static<typeof HlsStreamInfResolutionSchema>

export const HlsTargetDurationCompatibilityModeSchema = Type.Union(
  [Type.Literal('LEGACY'), Type.Literal('SPEC_COMPLIANT')],
  {
    ref: 'HlsTargetDurationCompatibilityMode',
    description:
      'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
  },
)

export type HlsTargetDurationCompatibilityMode = Static<
  typeof HlsTargetDurationCompatibilityModeSchema
>

export const HlsTimedMetadataId3FrameSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('PRIV'), Type.Literal('TDRL')],
  {
    ref: 'HlsTimedMetadataId3Frame',
    description:
      'Specify the type of the ID3 frame (timedMetadataId3Frame) to use for ID3 timestamps (timedMetadataId3Period) in your output. To include ID3 timestamps: Specify PRIV (PRIV) or TDRL (TDRL) and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). To exclude ID3 timestamps: Set ID3 timestamp frame type to None (NONE).',
  },
)

export type HlsTimedMetadataId3Frame = Static<typeof HlsTimedMetadataId3FrameSchema>

export const HlsGroupSettingsSchema = Type.Object(
  {
    AdMarkers: Type.Optional(
      Type.Intersect([
        ListOfHlsAdMarkersSchema,
        Type.Any({
          description:
            'Choose one or more ad marker types to decorate your Apple HLS manifest. This setting does not determine whether SCTE-35 markers appear in the outputs themselves.',
        }),
      ]),
    ),
    AdditionalManifests: Type.Optional(
      Type.Intersect([
        ListOfHlsAdditionalManifestSchema,
        Type.Any({
          description:
            'By default, the service creates one top-level .m3u8 HLS manifest for each HLS output group in your job. This default manifest references every output in the output group. To create additional top-level manifests that reference a subset of the outputs in the output group, specify a list of them here.',
        }),
      ]),
    ),
    AudioOnlyHeader: Type.Optional(
      Type.Intersect([
        HlsAudioOnlyHeaderSchema,
        Type.Any({
          description:
            'Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter playback issues. Keep the default value, Include (INCLUDE), to output audio-only headers. Choose Exclude (EXCLUDE) to remove the audio-only headers from your audio segments.',
        }),
      ]),
    ),
    BaseUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
        }),
      ]),
    ),
    CaptionLanguageMappings: Type.Optional(
      Type.Intersect([
        ListOfHlsCaptionLanguageMappingSchema,
        Type.Any({ description: 'Language to be used on Caption outputs' }),
      ]),
    ),
    CaptionLanguageSetting: Type.Optional(
      Type.Intersect([
        HlsCaptionLanguageSettingSchema,
        Type.Any({
          description:
            'Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in the manifest. Omit: Omit any CLOSED-CAPTIONS line from the manifest.',
        }),
      ]),
    ),
    CaptionSegmentLengthControl: Type.Optional(
      Type.Intersect([
        HlsCaptionSegmentLengthControlSchema,
        Type.Any({
          description:
            'Set Caption segment length control (CaptionSegmentLengthControl) to Match video (MATCH_VIDEO) to create caption segments that align with the video segments from the first video output in this output group. For example, if the video segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default setting, Large segments (LARGE_SEGMENTS) to create caption segments that are 300 seconds long.',
        }),
      ]),
    ),
    ClientCache: Type.Optional(
      Type.Intersect([
        HlsClientCacheSchema,
        Type.Any({
          description:
            'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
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
    Destination: Type.Optional(
      Type.Intersect([
        StringPatternS3Schema,
        Type.Any({
          description:
            'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
        }),
      ]),
    ),
    DestinationSettings: Type.Optional(
      Type.Intersect([
        DestinationSettingsSchema,
        Type.Any({
          description:
            'Settings associated with the destination. Will vary based on the type of destination',
        }),
      ]),
    ),
    DirectoryStructure: Type.Optional(
      Type.Intersect([
        HlsDirectoryStructureSchema,
        Type.Any({ description: 'Indicates whether segments should be placed in subdirectories.' }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([HlsEncryptionSettingsSchema, Type.Any({ description: 'DRM settings.' })]),
    ),
    ImageBasedTrickPlay: Type.Optional(
      Type.Intersect([
        HlsImageBasedTrickPlaySchema,
        Type.Any({
          description:
            'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
        }),
      ]),
    ),
    ImageBasedTrickPlaySettings: Type.Optional(
      Type.Intersect([
        HlsImageBasedTrickPlaySettingsSchema,
        Type.Any({
          description:
            'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
        }),
      ]),
    ),
    ManifestCompression: Type.Optional(
      Type.Intersect([
        HlsManifestCompressionSchema,
        Type.Any({ description: 'When set to GZIP, compresses HLS playlist.' }),
      ]),
    ),
    ManifestDurationFormat: Type.Optional(
      Type.Intersect([
        HlsManifestDurationFormatSchema,
        Type.Any({
          description:
            'Indicates whether the output manifest should use floating point values for segment duration.',
        }),
      ]),
    ),
    MinFinalSegmentLength: Type.Optional(
      Type.Intersect([
        DoubleMin0Max2147483647Schema,
        Type.Any({
          description:
            'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
        }),
      ]),
    ),
    MinSegmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'When set, Minimum Segment Size is enforced by looking ahead and back within the specified range for a nearby avail and extending the segment size if needed.',
        }),
      ]),
    ),
    OutputSelection: Type.Optional(
      Type.Intersect([
        HlsOutputSelectionSchema,
        Type.Any({
          description:
            'Indicates whether the .m3u8 manifest file should be generated for this HLS output group.',
        }),
      ]),
    ),
    ProgramDateTime: Type.Optional(
      Type.Intersect([
        HlsProgramDateTimeSchema,
        Type.Any({
          description:
            'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated as follows: either the program date and time are initialized using the input timecode source, or the time is initialized using the input timecode source and the date is initialized using the timestamp_offset.',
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
    SegmentControl: Type.Optional(
      Type.Intersect([
        HlsSegmentControlSchema,
        Type.Any({
          description:
            'When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses #EXT-X-BYTERANGE tags to index segment for playback.',
        }),
      ]),
    ),
    SegmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 10. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (HlsSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
        }),
      ]),
    ),
    SegmentLengthControl: Type.Optional(
      Type.Intersect([
        HlsSegmentLengthControlSchema,
        Type.Any({
          description:
            'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
        }),
      ]),
    ),
    SegmentsPerSubdirectory: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Number of segments to write to a subdirectory before starting a new one. directoryStructure must be SINGLE_DIRECTORY for this setting to have an effect.',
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
    TargetDurationCompatibilityMode: Type.Optional(
      Type.Intersect([
        HlsTargetDurationCompatibilityModeSchema,
        Type.Any({
          description:
            'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
        }),
      ]),
    ),
    TimedMetadataId3Frame: Type.Optional(
      Type.Intersect([
        HlsTimedMetadataId3FrameSchema,
        Type.Any({
          description:
            'Specify the type of the ID3 frame (timedMetadataId3Frame) to use for ID3 timestamps (timedMetadataId3Period) in your output. To include ID3 timestamps: Specify PRIV (PRIV) or TDRL (TDRL) and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). To exclude ID3 timestamps: Set ID3 timestamp frame type to None (NONE).',
        }),
      ]),
    ),
    TimedMetadataId3Period: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description:
            'Specify the interval in seconds to write ID3 timestamps in your output. The first timestamp starts at the output timecode and date, and increases incrementally with each ID3 timestamp. To use the default interval of 10 seconds: Leave blank. To include this metadata in your output: Set ID3 timestamp frame type (timedMetadataId3Frame) to PRIV (PRIV) or TDRL (TDRL), and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
        }),
      ]),
    ),
    TimestampDeltaMilliseconds: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description: 'Provides an extra millisecond delta offset to fine tune the timestamps.',
        }),
      ]),
    ),
  },
  {
    ref: 'HlsGroupSettings',
    description:
      'Settings related to your HLS output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to HLS_GROUP_SETTINGS.',
  },
)

export type HlsGroupSettings = Static<typeof HlsGroupSettingsSchema>

export const MsSmoothAdditionalManifestSchema = Type.Object(
  {
    ManifestNameModifier: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your Microsoft Smooth group is film-name.ismv. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.ismv.',
        }),
      ]),
    ),
    SelectedOutputs: Type.Optional(
      Type.Intersect([
        ListOfStringMin1Schema,
        Type.Any({
          description:
            'Specify the outputs that you want this additional top-level manifest to reference.',
        }),
      ]),
    ),
  },
  {
    ref: 'MsSmoothAdditionalManifest',
    description:
      'Specify the details for each additional Microsoft Smooth Streaming manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  },
)

export type MsSmoothAdditionalManifest = Static<typeof MsSmoothAdditionalManifestSchema>

export const ListOfMsSmoothAdditionalManifestSchema = Type.Array(MsSmoothAdditionalManifestSchema, {
  ref: '__listOfMsSmoothAdditionalManifest',
})

export type ListOfMsSmoothAdditionalManifest = Static<typeof ListOfMsSmoothAdditionalManifestSchema>

export const MsSmoothAudioDeduplicationSchema = Type.Union(
  [Type.Literal('COMBINE_DUPLICATE_STREAMS'), Type.Literal('NONE')],
  {
    ref: 'MsSmoothAudioDeduplication',
    description:
      'COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth output group into a single audio stream.',
  },
)

export type MsSmoothAudioDeduplication = Static<typeof MsSmoothAudioDeduplicationSchema>

export const MsSmoothEncryptionSettingsSchema = Type.Object(
  {
    SpekeKeyProvider: Type.Optional(
      Type.Intersect([
        SpekeKeyProviderSchema,
        Type.Any({
          description:
            'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
        }),
      ]),
    ),
  },
  {
    ref: 'MsSmoothEncryptionSettings',
    description:
      'If you are using DRM, set DRM System (MsSmoothEncryptionSettings) to specify the value SpekeKeyProvider.',
  },
)

export type MsSmoothEncryptionSettings = Static<typeof MsSmoothEncryptionSettingsSchema>

export const MsSmoothFragmentLengthControlSchema = Type.Union(
  [Type.Literal('EXACT'), Type.Literal('GOP_MULTIPLE')],
  {
    ref: 'MsSmoothFragmentLengthControl',
    description:
      'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  },
)

export type MsSmoothFragmentLengthControl = Static<typeof MsSmoothFragmentLengthControlSchema>

export const MsSmoothManifestEncodingSchema = Type.Union(
  [Type.Literal('UTF8'), Type.Literal('UTF16')],
  {
    ref: 'MsSmoothManifestEncoding',
    description:
      'Use Manifest encoding (MsSmoothManifestEncoding) to specify the encoding format for the server and client manifest. Valid options are utf8 and utf16.',
  },
)

export type MsSmoothManifestEncoding = Static<typeof MsSmoothManifestEncodingSchema>

export const MsSmoothGroupSettingsSchema = Type.Object(
  {
    AdditionalManifests: Type.Optional(
      Type.Intersect([
        ListOfMsSmoothAdditionalManifestSchema,
        Type.Any({
          description:
            'By default, the service creates one .ism Microsoft Smooth Streaming manifest for each Microsoft Smooth Streaming output group in your job. This default manifest references every output in the output group. To create additional manifests that reference a subset of the outputs in the output group, specify a list of them here.',
        }),
      ]),
    ),
    AudioDeduplication: Type.Optional(
      Type.Intersect([
        MsSmoothAudioDeduplicationSchema,
        Type.Any({
          description:
            'COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth output group into a single audio stream.',
        }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        StringPatternS3Schema,
        Type.Any({
          description:
            'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
        }),
      ]),
    ),
    DestinationSettings: Type.Optional(
      Type.Intersect([
        DestinationSettingsSchema,
        Type.Any({
          description:
            'Settings associated with the destination. Will vary based on the type of destination',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        MsSmoothEncryptionSettingsSchema,
        Type.Any({
          description:
            'If you are using DRM, set DRM System (MsSmoothEncryptionSettings) to specify the value SpekeKeyProvider.',
        }),
      ]),
    ),
    FragmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
        }),
      ]),
    ),
    FragmentLengthControl: Type.Optional(
      Type.Intersect([
        MsSmoothFragmentLengthControlSchema,
        Type.Any({
          description:
            'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
        }),
      ]),
    ),
    ManifestEncoding: Type.Optional(
      Type.Intersect([
        MsSmoothManifestEncodingSchema,
        Type.Any({
          description:
            'Use Manifest encoding (MsSmoothManifestEncoding) to specify the encoding format for the server and client manifest. Valid options are utf8 and utf16.',
        }),
      ]),
    ),
  },
  {
    ref: 'MsSmoothGroupSettings',
    description:
      'Settings related to your Microsoft Smooth Streaming output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to MS_SMOOTH_GROUP_SETTINGS.',
  },
)

export type MsSmoothGroupSettings = Static<typeof MsSmoothGroupSettingsSchema>

export const OutputGroupTypeSchema = Type.Union(
  [
    Type.Literal('HLS_GROUP_SETTINGS'),
    Type.Literal('DASH_ISO_GROUP_SETTINGS'),
    Type.Literal('FILE_GROUP_SETTINGS'),
    Type.Literal('MS_SMOOTH_GROUP_SETTINGS'),
    Type.Literal('CMAF_GROUP_SETTINGS'),
  ],
  {
    ref: 'OutputGroupType',
    description:
      'Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF)',
  },
)

export type OutputGroupType = Static<typeof OutputGroupTypeSchema>

export const OutputGroupSettingsSchema = Type.Object(
  {
    CmafGroupSettings: Type.Optional(
      Type.Intersect([
        CmafGroupSettingsSchema,
        Type.Any({
          description:
            'Settings related to your CMAF output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to CMAF_GROUP_SETTINGS.',
        }),
      ]),
    ),
    DashIsoGroupSettings: Type.Optional(
      Type.Intersect([
        DashIsoGroupSettingsSchema,
        Type.Any({
          description:
            'Settings related to your DASH output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to DASH_ISO_GROUP_SETTINGS.',
        }),
      ]),
    ),
    FileGroupSettings: Type.Optional(
      Type.Intersect([
        FileGroupSettingsSchema,
        Type.Any({
          description:
            'Settings related to your File output group. MediaConvert uses this group of settings to generate a single standalone file, rather than a streaming package. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to FILE_GROUP_SETTINGS.',
        }),
      ]),
    ),
    HlsGroupSettings: Type.Optional(
      Type.Intersect([
        HlsGroupSettingsSchema,
        Type.Any({
          description:
            'Settings related to your HLS output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to HLS_GROUP_SETTINGS.',
        }),
      ]),
    ),
    MsSmoothGroupSettings: Type.Optional(
      Type.Intersect([
        MsSmoothGroupSettingsSchema,
        Type.Any({
          description:
            'Settings related to your Microsoft Smooth Streaming output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to MS_SMOOTH_GROUP_SETTINGS.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        OutputGroupTypeSchema,
        Type.Any({
          description:
            'Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF)',
        }),
      ]),
    ),
  },
  { ref: 'OutputGroupSettings', description: 'Output Group settings, including type' },
)

export type OutputGroupSettings = Static<typeof OutputGroupSettingsSchema>

export const AudioChannelTagSchema = Type.Union(
  [
    Type.Literal('L'),
    Type.Literal('R'),
    Type.Literal('C'),
    Type.Literal('LFE'),
    Type.Literal('LS'),
    Type.Literal('RS'),
    Type.Literal('LC'),
    Type.Literal('RC'),
    Type.Literal('CS'),
    Type.Literal('LSD'),
    Type.Literal('RSD'),
    Type.Literal('TCS'),
    Type.Literal('VHL'),
    Type.Literal('VHC'),
    Type.Literal('VHR'),
  ],
  {
    ref: 'AudioChannelTag',
    description:
      'You can add a tag for this mono-channel audio track to mimic its placement in a multi-channel layout. For example, if this track is the left surround channel, choose Left surround (LS).',
  },
)

export type AudioChannelTag = Static<typeof AudioChannelTagSchema>

export const AudioChannelTaggingSettingsSchema = Type.Object(
  {
    ChannelTag: Type.Optional(
      Type.Intersect([
        AudioChannelTagSchema,
        Type.Any({
          description:
            'You can add a tag for this mono-channel audio track to mimic its placement in a multi-channel layout. For example, if this track is the left surround channel, choose Left surround (LS).',
        }),
      ]),
    ),
  },
  {
    ref: 'AudioChannelTaggingSettings',
    description:
      "When you mimic a multi-channel audio layout with multiple mono-channel tracks, you can tag each channel layout manually. For example, you would tag the tracks that contain your left, right, and center audio with Left (L), Right (R), and Center (C), respectively. When you don't specify a value, MediaConvert labels your track as Center (C) by default. To use audio layout tagging, your output must be in a QuickTime (.mov) container; your audio codec must be AAC, WAV, or AIFF; and you must set up your audio track to have only one channel.",
  },
)

export type AudioChannelTaggingSettings = Static<typeof AudioChannelTaggingSettingsSchema>

export const AudioNormalizationAlgorithmSchema = Type.Union(
  [
    Type.Literal('ITU_BS_1770_1'),
    Type.Literal('ITU_BS_1770_2'),
    Type.Literal('ITU_BS_1770_3'),
    Type.Literal('ITU_BS_1770_4'),
  ],
  {
    ref: 'AudioNormalizationAlgorithm',
    description:
      'Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness. A measurement of ungated average loudness for an entire piece of content, suitable for measurement of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio channels. ITU-R BS.1770-2: Gated loudness. A measurement of gated average loudness compliant with the requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified peak. The same loudness measurement algorithm as 1770-2, with an updated true peak measurement. ITU-R BS.1770-4: Higher channel count. Allows for more audio channels than the other algorithms, including configurations such as 7.1.',
  },
)

export type AudioNormalizationAlgorithm = Static<typeof AudioNormalizationAlgorithmSchema>

export const AudioNormalizationAlgorithmControlSchema = Type.Union(
  [Type.Literal('CORRECT_AUDIO'), Type.Literal('MEASURE_ONLY')],
  {
    ref: 'AudioNormalizationAlgorithmControl',
    description:
      'When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio will be measured but not adjusted.',
  },
)

export type AudioNormalizationAlgorithmControl = Static<
  typeof AudioNormalizationAlgorithmControlSchema
>

export const IntegerMinNegative70Max0Schema = Type.Integer({
  ref: '__integerMinNegative70Max0',
  minimum: -70,
  maximum: 0,
})

export type IntegerMinNegative70Max0 = Static<typeof IntegerMinNegative70Max0Schema>

export const AudioNormalizationLoudnessLoggingSchema = Type.Union(
  [Type.Literal('LOG'), Type.Literal('DONT_LOG')],
  {
    ref: 'AudioNormalizationLoudnessLogging',
    description: "If set to LOG, log each output's audio track loudness to a CSV file.",
  },
)

export type AudioNormalizationLoudnessLogging = Static<
  typeof AudioNormalizationLoudnessLoggingSchema
>

export const AudioNormalizationPeakCalculationSchema = Type.Union(
  [Type.Literal('TRUE_PEAK'), Type.Literal('NONE')],
  {
    ref: 'AudioNormalizationPeakCalculation',
    description:
      "If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness.",
  },
)

export type AudioNormalizationPeakCalculation = Static<
  typeof AudioNormalizationPeakCalculationSchema
>

export const DoubleMinNegative59Max0Schema = Type.Number({ ref: '__doubleMinNegative59Max0' })

export type DoubleMinNegative59Max0 = Static<typeof DoubleMinNegative59Max0Schema>

export const DoubleMinNegative20Max0Schema = Type.Number({ ref: '__doubleMinNegative20Max0' })

export type DoubleMinNegative20Max0 = Static<typeof DoubleMinNegative20Max0Schema>

export const AudioNormalizationSettingsSchema = Type.Object(
  {
    Algorithm: Type.Optional(
      Type.Intersect([
        AudioNormalizationAlgorithmSchema,
        Type.Any({
          description:
            'Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness. A measurement of ungated average loudness for an entire piece of content, suitable for measurement of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio channels. ITU-R BS.1770-2: Gated loudness. A measurement of gated average loudness compliant with the requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified peak. The same loudness measurement algorithm as 1770-2, with an updated true peak measurement. ITU-R BS.1770-4: Higher channel count. Allows for more audio channels than the other algorithms, including configurations such as 7.1.',
        }),
      ]),
    ),
    AlgorithmControl: Type.Optional(
      Type.Intersect([
        AudioNormalizationAlgorithmControlSchema,
        Type.Any({
          description:
            'When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio will be measured but not adjusted.',
        }),
      ]),
    ),
    CorrectionGateLevel: Type.Optional(
      Type.Intersect([
        IntegerMinNegative70Max0Schema,
        Type.Any({
          description:
            'Content measuring above this level will be corrected to the target level. Content measuring below this level will not be corrected.',
        }),
      ]),
    ),
    LoudnessLogging: Type.Optional(
      Type.Intersect([
        AudioNormalizationLoudnessLoggingSchema,
        Type.Any({
          description: "If set to LOG, log each output's audio track loudness to a CSV file.",
        }),
      ]),
    ),
    PeakCalculation: Type.Optional(
      Type.Intersect([
        AudioNormalizationPeakCalculationSchema,
        Type.Any({
          description:
            "If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness.",
        }),
      ]),
    ),
    TargetLkfs: Type.Optional(
      Type.Intersect([
        DoubleMinNegative59Max0Schema,
        Type.Any({
          description:
            "When you use Audio normalization (AudioNormalizationSettings), optionally use this setting to specify a target loudness. If you don't specify a value here, the encoder chooses a value for you, based on the algorithm that you choose for Algorithm (algorithm). If you choose algorithm 1770-1, the encoder will choose -24 LKFS; otherwise, the encoder will choose -23 LKFS.",
        }),
      ]),
    ),
    TruePeakLimiterThreshold: Type.Optional(
      Type.Intersect([
        DoubleMinNegative20Max0Schema,
        Type.Any({
          description:
            'Specify the True-peak limiter threshold in decibels relative to full scale (dBFS). The peak inter-audio sample loudness in your output will be limited to the value that you specify, without affecting the overall target LKFS. Enter a value from 0 to -20. Leave blank to use the default value 0.',
        }),
      ]),
    ),
  },
  {
    ref: 'AudioNormalizationSettings',
    description:
      'Advanced audio normalization settings. Ignore these settings unless you need to comply with a loudness standard.',
  },
)

export type AudioNormalizationSettings = Static<typeof AudioNormalizationSettingsSchema>

export const IntegerMin0Max255Schema = Type.Integer({
  ref: '__integerMin0Max255',
  minimum: 0,
  maximum: 255,
})

export type IntegerMin0Max255 = Static<typeof IntegerMin0Max255Schema>

export const AudioTypeControlSchema = Type.Union(
  [Type.Literal('FOLLOW_INPUT'), Type.Literal('USE_CONFIGURED')],
  {
    ref: 'AudioTypeControl',
    description:
      'When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is passed through to the output. If the input contains no ISO 639 audio_type, the value in Audio Type is included in the output. Otherwise the value in Audio Type is included in the output. Note that this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to BROADCASTER_MIXED_AD.',
  },
)

export type AudioTypeControl = Static<typeof AudioTypeControlSchema>

export const AacAudioDescriptionBroadcasterMixSchema = Type.Union(
  [Type.Literal('BROADCASTER_MIXED_AD'), Type.Literal('NORMAL')],
  {
    ref: 'AacAudioDescriptionBroadcasterMix',
    description:
      'Choose BROADCASTER_MIXED_AD when the input contains pre-mixed main audio + audio description (AD) as a stereo pair. The value for AudioType will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. When you choose BROADCASTER_MIXED_AD, the encoder ignores any values you provide in AudioType and FollowInputAudioType. Choose NORMAL when the input does not contain pre-mixed audio + audio description (AD). In this case, the encoder will use any values you provide for AudioType and FollowInputAudioType.',
  },
)

export type AacAudioDescriptionBroadcasterMix = Static<
  typeof AacAudioDescriptionBroadcasterMixSchema
>

export const IntegerMin6000Max1024000Schema = Type.Integer({
  ref: '__integerMin6000Max1024000',
  minimum: 6000,
  maximum: 1024000,
})

export type IntegerMin6000Max1024000 = Static<typeof IntegerMin6000Max1024000Schema>

export const AacCodecProfileSchema = Type.Union(
  [Type.Literal('LC'), Type.Literal('HEV1'), Type.Literal('HEV2')],
  { ref: 'AacCodecProfile', description: 'AAC Profile.' },
)

export type AacCodecProfile = Static<typeof AacCodecProfileSchema>

export const AacCodingModeSchema = Type.Union(
  [
    Type.Literal('AD_RECEIVER_MIX'),
    Type.Literal('CODING_MODE_1_0'),
    Type.Literal('CODING_MODE_1_1'),
    Type.Literal('CODING_MODE_2_0'),
    Type.Literal('CODING_MODE_5_1'),
  ],
  {
    ref: 'AacCodingMode',
    description:
      'The Coding mode that you specify determines the number of audio channels and the audio channel layout metadata in your AAC output. Valid coding modes depend on the Rate control mode and Profile that you select. The following list shows the number of audio channels and channel layout for each coding mode. * 1.0 Audio Description (Receiver Mix): One channel, C. Includes audio description data from your stereo input. For more information see ETSI TS 101 154 Annex E. * 1.0 Mono: One channel, C. * 2.0 Stereo: Two channels, L, R. * 5.1 Surround: Five channels, C, L, R, Ls, Rs, LFE.',
  },
)

export type AacCodingMode = Static<typeof AacCodingModeSchema>

export const AacRateControlModeSchema = Type.Union([Type.Literal('CBR'), Type.Literal('VBR')], {
  ref: 'AacRateControlMode',
  description: 'Rate Control Mode.',
})

export type AacRateControlMode = Static<typeof AacRateControlModeSchema>

export const AacRawFormatSchema = Type.Union([Type.Literal('LATM_LOAS'), Type.Literal('NONE')], {
  ref: 'AacRawFormat',
  description:
    'Enables LATM/LOAS AAC output. Note that if you use LATM/LOAS AAC in an output, you must choose "No container" for the output container.',
})

export type AacRawFormat = Static<typeof AacRawFormatSchema>

export const IntegerMin8000Max96000Schema = Type.Integer({
  ref: '__integerMin8000Max96000',
  minimum: 8000,
  maximum: 96000,
})

export type IntegerMin8000Max96000 = Static<typeof IntegerMin8000Max96000Schema>

export const AacSpecificationSchema = Type.Union([Type.Literal('MPEG2'), Type.Literal('MPEG4')], {
  ref: 'AacSpecification',
  description:
    'Use MPEG-2 AAC instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
})

export type AacSpecification = Static<typeof AacSpecificationSchema>

export const AacVbrQualitySchema = Type.Union(
  [
    Type.Literal('LOW'),
    Type.Literal('MEDIUM_LOW'),
    Type.Literal('MEDIUM_HIGH'),
    Type.Literal('HIGH'),
  ],
  {
    ref: 'AacVbrQuality',
    description: 'VBR Quality Level - Only used if rate_control_mode is VBR.',
  },
)

export type AacVbrQuality = Static<typeof AacVbrQualitySchema>

export const AacSettingsSchema = Type.Object(
  {
    AudioDescriptionBroadcasterMix: Type.Optional(
      Type.Intersect([
        AacAudioDescriptionBroadcasterMixSchema,
        Type.Any({
          description:
            'Choose BROADCASTER_MIXED_AD when the input contains pre-mixed main audio + audio description (AD) as a stereo pair. The value for AudioType will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. When you choose BROADCASTER_MIXED_AD, the encoder ignores any values you provide in AudioType and FollowInputAudioType. Choose NORMAL when the input does not contain pre-mixed audio + audio description (AD). In this case, the encoder will use any values you provide for AudioType and FollowInputAudioType.',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin6000Max1024000Schema,
        Type.Any({
          description:
            'Specify the average bitrate in bits per second. The set of valid values for this setting is: 6000, 8000, 10000, 12000, 14000, 16000, 20000, 24000, 28000, 32000, 40000, 48000, 56000, 64000, 80000, 96000, 112000, 128000, 160000, 192000, 224000, 256000, 288000, 320000, 384000, 448000, 512000, 576000, 640000, 768000, 896000, 1024000. The value you set is also constrained by the values that you choose for Profile (codecProfile), Bitrate control mode (codingMode), and Sample rate (sampleRate). Default values depend on Bitrate control mode and Profile.',
        }),
      ]),
    ),
    CodecProfile: Type.Optional(
      Type.Intersect([AacCodecProfileSchema, Type.Any({ description: 'AAC Profile.' })]),
    ),
    CodingMode: Type.Optional(
      Type.Intersect([
        AacCodingModeSchema,
        Type.Any({
          description:
            'The Coding mode that you specify determines the number of audio channels and the audio channel layout metadata in your AAC output. Valid coding modes depend on the Rate control mode and Profile that you select. The following list shows the number of audio channels and channel layout for each coding mode. * 1.0 Audio Description (Receiver Mix): One channel, C. Includes audio description data from your stereo input. For more information see ETSI TS 101 154 Annex E. * 1.0 Mono: One channel, C. * 2.0 Stereo: Two channels, L, R. * 5.1 Surround: Five channels, C, L, R, Ls, Rs, LFE.',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([AacRateControlModeSchema, Type.Any({ description: 'Rate Control Mode.' })]),
    ),
    RawFormat: Type.Optional(
      Type.Intersect([
        AacRawFormatSchema,
        Type.Any({
          description:
            'Enables LATM/LOAS AAC output. Note that if you use LATM/LOAS AAC in an output, you must choose "No container" for the output container.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin8000Max96000Schema,
        Type.Any({
          description:
            'Specify the Sample rate in Hz. Valid sample rates depend on the Profile and Coding mode that you select. The following list shows valid sample rates for each Profile and Coding mode. * LC Profile, Coding mode 1.0, 2.0, and Receiver Mix: 8000, 12000, 16000, 22050, 24000, 32000, 44100, 48000, 88200, 96000. * LC Profile, Coding mode 5.1: 32000, 44100, 48000, 96000. * HEV1 Profile, Coding mode 1.0 and Receiver Mix: 22050, 24000, 32000, 44100, 48000. * HEV1 Profile, Coding mode 2.0 and 5.1: 32000, 44100, 48000, 96000. * HEV2 Profile, Coding mode 2.0: 22050, 24000, 32000, 44100, 48000.',
        }),
      ]),
    ),
    Specification: Type.Optional(
      Type.Intersect([
        AacSpecificationSchema,
        Type.Any({
          description:
            'Use MPEG-2 AAC instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
        }),
      ]),
    ),
    VbrQuality: Type.Optional(
      Type.Intersect([
        AacVbrQualitySchema,
        Type.Any({ description: 'VBR Quality Level - Only used if rate_control_mode is VBR.' }),
      ]),
    ),
  },
  {
    ref: 'AacSettings',
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AAC. The service accepts one of two mutually exclusive groups of AAC settings--VBR and CBR. To select one of these modes, set the value of Bitrate control mode (rateControlMode) to "VBR" or "CBR". In VBR mode, you control the audio quality with the setting VBR quality (vbrQuality). In CBR mode, you use the setting Bitrate (bitrate). Defaults and valid values depend on the rate control mode.',
  },
)

export type AacSettings = Static<typeof AacSettingsSchema>

export const IntegerMin64000Max640000Schema = Type.Integer({
  ref: '__integerMin64000Max640000',
  minimum: 64000,
  maximum: 640000,
})

export type IntegerMin64000Max640000 = Static<typeof IntegerMin64000Max640000Schema>

export const Ac3BitstreamModeSchema = Type.Union(
  [
    Type.Literal('COMPLETE_MAIN'),
    Type.Literal('COMMENTARY'),
    Type.Literal('DIALOGUE'),
    Type.Literal('EMERGENCY'),
    Type.Literal('HEARING_IMPAIRED'),
    Type.Literal('MUSIC_AND_EFFECTS'),
    Type.Literal('VISUALLY_IMPAIRED'),
    Type.Literal('VOICE_OVER'),
  ],
  {
    ref: 'Ac3BitstreamMode',
    description:
      'Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information about the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
  },
)

export type Ac3BitstreamMode = Static<typeof Ac3BitstreamModeSchema>

export const Ac3CodingModeSchema = Type.Union(
  [
    Type.Literal('CODING_MODE_1_0'),
    Type.Literal('CODING_MODE_1_1'),
    Type.Literal('CODING_MODE_2_0'),
    Type.Literal('CODING_MODE_3_2_LFE'),
  ],
  {
    ref: 'Ac3CodingMode',
    description: 'Dolby Digital coding mode. Determines number of channels.',
  },
)

export type Ac3CodingMode = Static<typeof Ac3CodingModeSchema>

export const IntegerMin1Max31Schema = Type.Integer({
  ref: '__integerMin1Max31',
  minimum: 1,
  maximum: 31,
})

export type IntegerMin1Max31 = Static<typeof IntegerMin1Max31Schema>

export const Ac3DynamicRangeCompressionLineSchema = Type.Union(
  [
    Type.Literal('FILM_STANDARD'),
    Type.Literal('FILM_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('SPEECH'),
    Type.Literal('NONE'),
  ],
  {
    ref: 'Ac3DynamicRangeCompressionLine',
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  },
)

export type Ac3DynamicRangeCompressionLine = Static<typeof Ac3DynamicRangeCompressionLineSchema>

export const Ac3DynamicRangeCompressionProfileSchema = Type.Union(
  [Type.Literal('FILM_STANDARD'), Type.Literal('NONE')],
  {
    ref: 'Ac3DynamicRangeCompressionProfile',
    description:
      "When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we recommend that you use the mode-specific settings instead of Dynamic range compression profile (DynamicRangeCompressionProfile). The mode-specific settings are Dynamic range compression profile, line mode (dynamicRangeCompressionLine) and Dynamic range compression profile, RF mode (dynamicRangeCompressionRf). Note that when you specify values for all three settings, MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you do use this setting instead of the mode-specific settings, choose None (NONE) to leave out DRC signaling. Keep the default Film standard (FILM_STANDARD) to set the profile to Dolby's film standard profile for all operating modes.",
  },
)

export type Ac3DynamicRangeCompressionProfile = Static<
  typeof Ac3DynamicRangeCompressionProfileSchema
>

export const Ac3DynamicRangeCompressionRfSchema = Type.Union(
  [
    Type.Literal('FILM_STANDARD'),
    Type.Literal('FILM_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('SPEECH'),
    Type.Literal('NONE'),
  ],
  {
    ref: 'Ac3DynamicRangeCompressionRf',
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  },
)

export type Ac3DynamicRangeCompressionRf = Static<typeof Ac3DynamicRangeCompressionRfSchema>

export const Ac3LfeFilterSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'Ac3LfeFilter',
  description:
    'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
})

export type Ac3LfeFilter = Static<typeof Ac3LfeFilterSchema>

export const Ac3MetadataControlSchema = Type.Union(
  [Type.Literal('FOLLOW_INPUT'), Type.Literal('USE_CONFIGURED')],
  {
    ref: 'Ac3MetadataControl',
    description:
      'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
  },
)

export type Ac3MetadataControl = Static<typeof Ac3MetadataControlSchema>

export const IntegerMin48000Max48000Schema = Type.Integer({
  ref: '__integerMin48000Max48000',
  minimum: 48000,
  maximum: 48000,
})

export type IntegerMin48000Max48000 = Static<typeof IntegerMin48000Max48000Schema>

export const Ac3SettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin64000Max640000Schema,
        Type.Any({
          description:
            'Specify the average bitrate in bits per second. The bitrate that you specify must be a multiple of 8000 within the allowed minimum and maximum values. Leave blank to use the default bitrate for the coding mode you select according ETSI TS 102 366. Valid bitrates for coding mode 1/0: Default: 96000. Minimum: 64000. Maximum: 128000. Valid bitrates for coding mode 1/1: Default: 192000. Minimum: 128000. Maximum: 384000. Valid bitrates for coding mode 2/0: Default: 192000. Minimum: 128000. Maximum: 384000. Valid bitrates for coding mode 3/2 with FLE: Default: 384000. Minimum: 384000. Maximum: 640000.',
        }),
      ]),
    ),
    BitstreamMode: Type.Optional(
      Type.Intersect([
        Ac3BitstreamModeSchema,
        Type.Any({
          description:
            'Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information about the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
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
            'Sets the dialnorm for the output. If blank and input audio is Dolby Digital, dialnorm will be passed through.',
        }),
      ]),
    ),
    DynamicRangeCompressionLine: Type.Optional(
      Type.Intersect([
        Ac3DynamicRangeCompressionLineSchema,
        Type.Any({
          description:
            'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
        }),
      ]),
    ),
    DynamicRangeCompressionProfile: Type.Optional(
      Type.Intersect([
        Ac3DynamicRangeCompressionProfileSchema,
        Type.Any({
          description:
            "When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we recommend that you use the mode-specific settings instead of Dynamic range compression profile (DynamicRangeCompressionProfile). The mode-specific settings are Dynamic range compression profile, line mode (dynamicRangeCompressionLine) and Dynamic range compression profile, RF mode (dynamicRangeCompressionRf). Note that when you specify values for all three settings, MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you do use this setting instead of the mode-specific settings, choose None (NONE) to leave out DRC signaling. Keep the default Film standard (FILM_STANDARD) to set the profile to Dolby's film standard profile for all operating modes.",
        }),
      ]),
    ),
    DynamicRangeCompressionRf: Type.Optional(
      Type.Intersect([
        Ac3DynamicRangeCompressionRfSchema,
        Type.Any({
          description:
            'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
        }),
      ]),
    ),
    LfeFilter: Type.Optional(
      Type.Intersect([
        Ac3LfeFilterSchema,
        Type.Any({
          description:
            'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
        }),
      ]),
    ),
    MetadataControl: Type.Optional(
      Type.Intersect([
        Ac3MetadataControlSchema,
        Type.Any({
          description:
            'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin48000Max48000Schema,
        Type.Any({
          description: 'This value is always 48000. It represents the sample rate in Hz.',
        }),
      ]),
    ),
  },
  {
    ref: 'Ac3Settings',
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AC3.',
  },
)

export type Ac3Settings = Static<typeof Ac3SettingsSchema>

export const IntegerMin16Max24Schema = Type.Integer({
  ref: '__integerMin16Max24',
  minimum: 16,
  maximum: 24,
})

export type IntegerMin16Max24 = Static<typeof IntegerMin16Max24Schema>

export const IntegerMin8000Max192000Schema = Type.Integer({
  ref: '__integerMin8000Max192000',
  minimum: 8000,
  maximum: 192000,
})

export type IntegerMin8000Max192000 = Static<typeof IntegerMin8000Max192000Schema>

export const AiffSettingsSchema = Type.Object(
  {
    BitDepth: Type.Optional(
      Type.Intersect([
        IntegerMin16Max24Schema,
        Type.Any({
          description:
            'Specify Bit depth (BitDepth), in bits per sample, to choose the encoding quality for this audio track.',
        }),
      ]),
    ),
    Channels: Type.Optional(
      Type.Intersect([
        IntegerMin1Max64Schema,
        Type.Any({
          description:
            'Specify the number of channels in this output audio track. Valid values are 1 and even numbers up to 64. For example, 1, 2, 4, 6, and so on, up to 64.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin8000Max192000Schema,
        Type.Any({ description: 'Sample rate in hz.' }),
      ]),
    ),
  },
  {
    ref: 'AiffSettings',
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AIFF.',
  },
)

export type AiffSettings = Static<typeof AiffSettingsSchema>

export const AudioCodecSchema = Type.Union(
  [
    Type.Literal('AAC'),
    Type.Literal('MP2'),
    Type.Literal('MP3'),
    Type.Literal('WAV'),
    Type.Literal('AIFF'),
    Type.Literal('AC3'),
    Type.Literal('EAC3'),
    Type.Literal('EAC3_ATMOS'),
    Type.Literal('VORBIS'),
    Type.Literal('OPUS'),
    Type.Literal('PASSTHROUGH'),
  ],
  {
    ref: 'AudioCodec',
    description:
      "Choose the audio codec for this output. Note that the option Dolby Digital passthrough (PASSTHROUGH) applies only to Dolby Digital and Dolby Digital Plus audio inputs. Make sure that you choose a codec that's supported with your output container: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio For audio-only outputs, make sure that both your input audio codec and your output audio codec are supported for audio-only workflows. For more information, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers-input.html#reference-codecs-containers-input-audio-only and https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#audio-only-output",
  },
)

export type AudioCodec = Static<typeof AudioCodecSchema>

export const IntegerMin384000Max1024000Schema = Type.Integer({
  ref: '__integerMin384000Max1024000',
  minimum: 384000,
  maximum: 1024000,
})

export type IntegerMin384000Max1024000 = Static<typeof IntegerMin384000Max1024000Schema>

export const Eac3AtmosBitstreamModeSchema = Type.Literal('COMPLETE_MAIN', {
  ref: 'Eac3AtmosBitstreamMode',
  description:
    'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
})

export type Eac3AtmosBitstreamMode = Static<typeof Eac3AtmosBitstreamModeSchema>

export const Eac3AtmosCodingModeSchema = Type.Union(
  [
    Type.Literal('CODING_MODE_AUTO'),
    Type.Literal('CODING_MODE_5_1_4'),
    Type.Literal('CODING_MODE_7_1_4'),
    Type.Literal('CODING_MODE_9_1_6'),
  ],
  {
    ref: 'Eac3AtmosCodingMode',
    description: 'The coding mode for Dolby Digital Plus JOC (Atmos).',
  },
)

export type Eac3AtmosCodingMode = Static<typeof Eac3AtmosCodingModeSchema>

export const Eac3AtmosDialogueIntelligenceSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'Eac3AtmosDialogueIntelligence',
    description:
      'Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis.',
  },
)

export type Eac3AtmosDialogueIntelligence = Static<typeof Eac3AtmosDialogueIntelligenceSchema>

export const Eac3AtmosDownmixControlSchema = Type.Union(
  [Type.Literal('SPECIFIED'), Type.Literal('INITIALIZE_FROM_SOURCE')],
  {
    ref: 'Eac3AtmosDownmixControl',
    description:
      "Specify whether MediaConvert should use any downmix metadata from your input file. Keep the default value, Custom (SPECIFIED) to provide downmix values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your downmix values: Left only/Right only surround (LoRoSurroundMixLevel), Left total/Right total surround (LtRtSurroundMixLevel), Left total/Right total center (LtRtCenterMixLevel), Left only/Right only center (LoRoCenterMixLevel), and Stereo downmix (StereoDownmix). When you keep Custom (SPECIFIED) for Downmix control (DownmixControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
  },
)

export type Eac3AtmosDownmixControl = Static<typeof Eac3AtmosDownmixControlSchema>

export const Eac3AtmosDynamicRangeCompressionLineSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('FILM_STANDARD'),
    Type.Literal('FILM_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('SPEECH'),
  ],
  {
    ref: 'Eac3AtmosDynamicRangeCompressionLine',
    description:
      'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the line operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression line (DynamicRangeCompressionLine). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  },
)

export type Eac3AtmosDynamicRangeCompressionLine = Static<
  typeof Eac3AtmosDynamicRangeCompressionLineSchema
>

export const Eac3AtmosDynamicRangeCompressionRfSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('FILM_STANDARD'),
    Type.Literal('FILM_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('SPEECH'),
  ],
  {
    ref: 'Eac3AtmosDynamicRangeCompressionRf',
    description:
      'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the RF operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression RF (DynamicRangeCompressionRf). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  },
)

export type Eac3AtmosDynamicRangeCompressionRf = Static<
  typeof Eac3AtmosDynamicRangeCompressionRfSchema
>

export const Eac3AtmosDynamicRangeControlSchema = Type.Union(
  [Type.Literal('SPECIFIED'), Type.Literal('INITIALIZE_FROM_SOURCE')],
  {
    ref: 'Eac3AtmosDynamicRangeControl',
    description:
      "Specify whether MediaConvert should use any dynamic range control metadata from your input file. Keep the default value, Custom (SPECIFIED), to provide dynamic range control values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your dynamic range control values: Dynamic range compression line (DynamicRangeCompressionLine) and Dynamic range compression RF (DynamicRangeCompressionRf). When you keep the value Custom (SPECIFIED) for Dynamic range control (DynamicRangeControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
  },
)

export type Eac3AtmosDynamicRangeControl = Static<typeof Eac3AtmosDynamicRangeControlSchema>

export const DoubleMinNegative6Max3Schema = Type.Number({ ref: '__doubleMinNegative6Max3' })

export type DoubleMinNegative6Max3 = Static<typeof DoubleMinNegative6Max3Schema>

export const DoubleMinNegative60MaxNegative1Schema = Type.Number({
  ref: '__doubleMinNegative60MaxNegative1',
})

export type DoubleMinNegative60MaxNegative1 = Static<typeof DoubleMinNegative60MaxNegative1Schema>

export const Eac3AtmosMeteringModeSchema = Type.Union(
  [
    Type.Literal('LEQ_A'),
    Type.Literal('ITU_BS_1770_1'),
    Type.Literal('ITU_BS_1770_2'),
    Type.Literal('ITU_BS_1770_3'),
    Type.Literal('ITU_BS_1770_4'),
  ],
  {
    ref: 'Eac3AtmosMeteringMode',
    description: 'Choose how the service meters the loudness of your audio.',
  },
)

export type Eac3AtmosMeteringMode = Static<typeof Eac3AtmosMeteringModeSchema>

export const Eac3AtmosStereoDownmixSchema = Type.Union(
  [
    Type.Literal('NOT_INDICATED'),
    Type.Literal('STEREO'),
    Type.Literal('SURROUND'),
    Type.Literal('DPL2'),
  ],
  {
    ref: 'Eac3AtmosStereoDownmix',
    description:
      'Choose how the service does stereo downmixing. Default value: Not indicated (ATMOS_STORAGE_DDP_DMIXMOD_NOT_INDICATED) Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Stereo downmix (StereoDownmix).',
  },
)

export type Eac3AtmosStereoDownmix = Static<typeof Eac3AtmosStereoDownmixSchema>

export const Eac3AtmosSurroundExModeSchema = Type.Union(
  [Type.Literal('NOT_INDICATED'), Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'Eac3AtmosSurroundExMode',
    description:
      'Specify whether your input audio has an additional center rear surround channel matrix encoded into your left and right surround channels.',
  },
)

export type Eac3AtmosSurroundExMode = Static<typeof Eac3AtmosSurroundExModeSchema>

export const Eac3AtmosSettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin384000Max1024000Schema,
        Type.Any({
          description:
            'Specify the average bitrate for this output in bits per second. Valid values: 384k, 448k, 576k, 640k, 768k, 1024k Default value: 448k Note that MediaConvert supports 384k only with channel-based immersive (CBI) 7.1.4 and 5.1.4 inputs. For CBI 9.1.6 and other input types, MediaConvert automatically increases your output bitrate to 448k.',
        }),
      ]),
    ),
    BitstreamMode: Type.Optional(
      Type.Intersect([
        Eac3AtmosBitstreamModeSchema,
        Type.Any({
          description:
            'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
        }),
      ]),
    ),
    CodingMode: Type.Optional(
      Type.Intersect([
        Eac3AtmosCodingModeSchema,
        Type.Any({ description: 'The coding mode for Dolby Digital Plus JOC (Atmos).' }),
      ]),
    ),
    DialogueIntelligence: Type.Optional(
      Type.Intersect([
        Eac3AtmosDialogueIntelligenceSchema,
        Type.Any({
          description:
            'Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis.',
        }),
      ]),
    ),
    DownmixControl: Type.Optional(
      Type.Intersect([
        Eac3AtmosDownmixControlSchema,
        Type.Any({
          description:
            "Specify whether MediaConvert should use any downmix metadata from your input file. Keep the default value, Custom (SPECIFIED) to provide downmix values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your downmix values: Left only/Right only surround (LoRoSurroundMixLevel), Left total/Right total surround (LtRtSurroundMixLevel), Left total/Right total center (LtRtCenterMixLevel), Left only/Right only center (LoRoCenterMixLevel), and Stereo downmix (StereoDownmix). When you keep Custom (SPECIFIED) for Downmix control (DownmixControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
        }),
      ]),
    ),
    DynamicRangeCompressionLine: Type.Optional(
      Type.Intersect([
        Eac3AtmosDynamicRangeCompressionLineSchema,
        Type.Any({
          description:
            'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the line operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression line (DynamicRangeCompressionLine). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
        }),
      ]),
    ),
    DynamicRangeCompressionRf: Type.Optional(
      Type.Intersect([
        Eac3AtmosDynamicRangeCompressionRfSchema,
        Type.Any({
          description:
            'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the RF operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression RF (DynamicRangeCompressionRf). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
        }),
      ]),
    ),
    DynamicRangeControl: Type.Optional(
      Type.Intersect([
        Eac3AtmosDynamicRangeControlSchema,
        Type.Any({
          description:
            "Specify whether MediaConvert should use any dynamic range control metadata from your input file. Keep the default value, Custom (SPECIFIED), to provide dynamic range control values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your dynamic range control values: Dynamic range compression line (DynamicRangeCompressionLine) and Dynamic range compression RF (DynamicRangeCompressionRf). When you keep the value Custom (SPECIFIED) for Dynamic range control (DynamicRangeControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
        }),
      ]),
    ),
    LoRoCenterMixLevel: Type.Optional(
      Type.Intersect([
        DoubleMinNegative6Max3Schema,
        Type.Any({
          description:
            'Specify a value for the following Dolby Atmos setting: Left only/Right only center mix (Lo/Ro center). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, and -6.0. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left only/Right only center (LoRoCenterMixLevel).',
        }),
      ]),
    ),
    LoRoSurroundMixLevel: Type.Optional(
      Type.Intersect([
        DoubleMinNegative60MaxNegative1Schema,
        Type.Any({
          description:
            'Specify a value for the following Dolby Atmos setting: Left only/Right only (Lo/Ro surround). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left only/Right only surround (LoRoSurroundMixLevel).',
        }),
      ]),
    ),
    LtRtCenterMixLevel: Type.Optional(
      Type.Intersect([
        DoubleMinNegative6Max3Schema,
        Type.Any({
          description:
            'Specify a value for the following Dolby Atmos setting: Left total/Right total center mix (Lt/Rt center). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB) Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, and -6.0. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left total/Right total center (LtRtCenterMixLevel).',
        }),
      ]),
    ),
    LtRtSurroundMixLevel: Type.Optional(
      Type.Intersect([
        DoubleMinNegative60MaxNegative1Schema,
        Type.Any({
          description:
            'Specify a value for the following Dolby Atmos setting: Left total/Right total surround mix (Lt/Rt surround). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB) Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, the service ignores Left total/Right total surround (LtRtSurroundMixLevel).',
        }),
      ]),
    ),
    MeteringMode: Type.Optional(
      Type.Intersect([
        Eac3AtmosMeteringModeSchema,
        Type.Any({ description: 'Choose how the service meters the loudness of your audio.' }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin48000Max48000Schema,
        Type.Any({
          description: 'This value is always 48000. It represents the sample rate in Hz.',
        }),
      ]),
    ),
    SpeechThreshold: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Specify the percentage of audio content, from 0% to 100%, that must be speech in order for the encoder to use the measured speech loudness as the overall program loudness. Default value: 15%',
        }),
      ]),
    ),
    StereoDownmix: Type.Optional(
      Type.Intersect([
        Eac3AtmosStereoDownmixSchema,
        Type.Any({
          description:
            'Choose how the service does stereo downmixing. Default value: Not indicated (ATMOS_STORAGE_DDP_DMIXMOD_NOT_INDICATED) Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Stereo downmix (StereoDownmix).',
        }),
      ]),
    ),
    SurroundExMode: Type.Optional(
      Type.Intersect([
        Eac3AtmosSurroundExModeSchema,
        Type.Any({
          description:
            'Specify whether your input audio has an additional center rear surround channel matrix encoded into your left and right surround channels.',
        }),
      ]),
    ),
  },
  {
    ref: 'Eac3AtmosSettings',
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3_ATMOS.',
  },
)

export type Eac3AtmosSettings = Static<typeof Eac3AtmosSettingsSchema>

export const Eac3AttenuationControlSchema = Type.Union(
  [Type.Literal('ATTENUATE_3_DB'), Type.Literal('NONE')],
  {
    ref: 'Eac3AttenuationControl',
    description:
      'If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
  },
)

export type Eac3AttenuationControl = Static<typeof Eac3AttenuationControlSchema>

export const IntegerMin32000Max3024000Schema = Type.Integer({
  ref: '__integerMin32000Max3024000',
  minimum: 32000,
  maximum: 3024000,
})

export type IntegerMin32000Max3024000 = Static<typeof IntegerMin32000Max3024000Schema>

export const Eac3BitstreamModeSchema = Type.Union(
  [
    Type.Literal('COMPLETE_MAIN'),
    Type.Literal('COMMENTARY'),
    Type.Literal('EMERGENCY'),
    Type.Literal('HEARING_IMPAIRED'),
    Type.Literal('VISUALLY_IMPAIRED'),
  ],
  {
    ref: 'Eac3BitstreamMode',
    description:
      'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
  },
)

export type Eac3BitstreamMode = Static<typeof Eac3BitstreamModeSchema>

export const Eac3CodingModeSchema = Type.Union(
  [
    Type.Literal('CODING_MODE_1_0'),
    Type.Literal('CODING_MODE_2_0'),
    Type.Literal('CODING_MODE_3_2'),
  ],
  {
    ref: 'Eac3CodingMode',
    description: 'Dolby Digital Plus coding mode. Determines number of channels.',
  },
)

export type Eac3CodingMode = Static<typeof Eac3CodingModeSchema>

export const Eac3DcFilterSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'Eac3DcFilter',
  description: 'Activates a DC highpass filter for all input channels.',
})

export type Eac3DcFilter = Static<typeof Eac3DcFilterSchema>

export const Eac3DynamicRangeCompressionLineSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('FILM_STANDARD'),
    Type.Literal('FILM_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('SPEECH'),
  ],
  {
    ref: 'Eac3DynamicRangeCompressionLine',
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  },
)

export type Eac3DynamicRangeCompressionLine = Static<typeof Eac3DynamicRangeCompressionLineSchema>

export const Eac3DynamicRangeCompressionRfSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('FILM_STANDARD'),
    Type.Literal('FILM_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('SPEECH'),
  ],
  {
    ref: 'Eac3DynamicRangeCompressionRf',
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  },
)

export type Eac3DynamicRangeCompressionRf = Static<typeof Eac3DynamicRangeCompressionRfSchema>

export const Eac3LfeControlSchema = Type.Union([Type.Literal('LFE'), Type.Literal('NO_LFE')], {
  ref: 'Eac3LfeControl',
  description: 'When encoding 3/2 audio, controls whether the LFE channel is enabled',
})

export type Eac3LfeControl = Static<typeof Eac3LfeControlSchema>

export const Eac3LfeFilterSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'Eac3LfeFilter',
  description:
    'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
})

export type Eac3LfeFilter = Static<typeof Eac3LfeFilterSchema>

export const DoubleMinNegative60Max3Schema = Type.Number({ ref: '__doubleMinNegative60Max3' })

export type DoubleMinNegative60Max3 = Static<typeof DoubleMinNegative60Max3Schema>

export const Eac3MetadataControlSchema = Type.Union(
  [Type.Literal('FOLLOW_INPUT'), Type.Literal('USE_CONFIGURED')],
  {
    ref: 'Eac3MetadataControl',
    description:
      'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
  },
)

export type Eac3MetadataControl = Static<typeof Eac3MetadataControlSchema>

export const Eac3PassthroughControlSchema = Type.Union(
  [Type.Literal('WHEN_POSSIBLE'), Type.Literal('NO_PASSTHROUGH')],
  {
    ref: 'Eac3PassthroughControl',
    description:
      'When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the input. this detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
  },
)

export type Eac3PassthroughControl = Static<typeof Eac3PassthroughControlSchema>

export const Eac3PhaseControlSchema = Type.Union(
  [Type.Literal('SHIFT_90_DEGREES'), Type.Literal('NO_SHIFT')],
  {
    ref: 'Eac3PhaseControl',
    description:
      'Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding mode.',
  },
)

export type Eac3PhaseControl = Static<typeof Eac3PhaseControlSchema>

export const Eac3StereoDownmixSchema = Type.Union(
  [
    Type.Literal('NOT_INDICATED'),
    Type.Literal('LO_RO'),
    Type.Literal('LT_RT'),
    Type.Literal('DPL2'),
  ],
  {
    ref: 'Eac3StereoDownmix',
    description:
      'Choose how the service does stereo downmixing. This setting only applies if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Stereo downmix (Eac3StereoDownmix).',
  },
)

export type Eac3StereoDownmix = Static<typeof Eac3StereoDownmixSchema>

export const Eac3SurroundExModeSchema = Type.Union(
  [Type.Literal('NOT_INDICATED'), Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'Eac3SurroundExMode',
    description:
      'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
  },
)

export type Eac3SurroundExMode = Static<typeof Eac3SurroundExModeSchema>

export const Eac3SurroundModeSchema = Type.Union(
  [Type.Literal('NOT_INDICATED'), Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'Eac3SurroundMode',
    description:
      'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
  },
)

export type Eac3SurroundMode = Static<typeof Eac3SurroundModeSchema>

export const Eac3SettingsSchema = Type.Object(
  {
    AttenuationControl: Type.Optional(
      Type.Intersect([
        Eac3AttenuationControlSchema,
        Type.Any({
          description:
            'If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin32000Max3024000Schema,
        Type.Any({
          description:
            'Specify the average bitrate in bits per second. The bitrate that you specify must be a multiple of 8000 within the allowed minimum and maximum values. Leave blank to use the default bitrate for the coding mode you select according ETSI TS 102 366. Valid bitrates for coding mode 1/0: Default: 96000. Minimum: 32000. Maximum: 3024000. Valid bitrates for coding mode 2/0: Default: 192000. Minimum: 96000. Maximum: 3024000. Valid bitrates for coding mode 3/2: Default: 384000. Minimum: 192000. Maximum: 3024000.',
        }),
      ]),
    ),
    BitstreamMode: Type.Optional(
      Type.Intersect([
        Eac3BitstreamModeSchema,
        Type.Any({
          description:
            'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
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
        Type.Any({ description: 'Activates a DC highpass filter for all input channels.' }),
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
    DynamicRangeCompressionLine: Type.Optional(
      Type.Intersect([
        Eac3DynamicRangeCompressionLineSchema,
        Type.Any({
          description:
            'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
        }),
      ]),
    ),
    DynamicRangeCompressionRf: Type.Optional(
      Type.Intersect([
        Eac3DynamicRangeCompressionRfSchema,
        Type.Any({
          description:
            'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
        }),
      ]),
    ),
    LfeControl: Type.Optional(
      Type.Intersect([
        Eac3LfeControlSchema,
        Type.Any({
          description: 'When encoding 3/2 audio, controls whether the LFE channel is enabled',
        }),
      ]),
    ),
    LfeFilter: Type.Optional(
      Type.Intersect([
        Eac3LfeFilterSchema,
        Type.Any({
          description:
            'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
        }),
      ]),
    ),
    LoRoCenterMixLevel: Type.Optional(
      Type.Intersect([
        DoubleMinNegative60Max3Schema,
        Type.Any({
          description:
            'Specify a value for the following Dolby Digital Plus setting: Left only/Right only center mix (Lo/Ro center). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left only/Right only center (loRoCenterMixLevel).',
        }),
      ]),
    ),
    LoRoSurroundMixLevel: Type.Optional(
      Type.Intersect([
        DoubleMinNegative60MaxNegative1Schema,
        Type.Any({
          description:
            'Specify a value for the following Dolby Digital Plus setting: Left only/Right only (Lo/Ro surround). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left only/Right only surround (loRoSurroundMixLevel).',
        }),
      ]),
    ),
    LtRtCenterMixLevel: Type.Optional(
      Type.Intersect([
        DoubleMinNegative60Max3Schema,
        Type.Any({
          description:
            'Specify a value for the following Dolby Digital Plus setting: Left total/Right total center mix (Lt/Rt center). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left total/Right total center (ltRtCenterMixLevel).',
        }),
      ]),
    ),
    LtRtSurroundMixLevel: Type.Optional(
      Type.Intersect([
        DoubleMinNegative60MaxNegative1Schema,
        Type.Any({
          description:
            'Specify a value for the following Dolby Digital Plus setting: Left total/Right total surround mix (Lt/Rt surround). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left total/Right total surround (ltRtSurroundMixLevel).',
        }),
      ]),
    ),
    MetadataControl: Type.Optional(
      Type.Intersect([
        Eac3MetadataControlSchema,
        Type.Any({
          description:
            'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
        }),
      ]),
    ),
    PassthroughControl: Type.Optional(
      Type.Intersect([
        Eac3PassthroughControlSchema,
        Type.Any({
          description:
            'When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the input. this detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
        }),
      ]),
    ),
    PhaseControl: Type.Optional(
      Type.Intersect([
        Eac3PhaseControlSchema,
        Type.Any({
          description:
            'Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding mode.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin48000Max48000Schema,
        Type.Any({
          description: 'This value is always 48000. It represents the sample rate in Hz.',
        }),
      ]),
    ),
    StereoDownmix: Type.Optional(
      Type.Intersect([
        Eac3StereoDownmixSchema,
        Type.Any({
          description:
            'Choose how the service does stereo downmixing. This setting only applies if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Stereo downmix (Eac3StereoDownmix).',
        }),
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
  {
    ref: 'Eac3Settings',
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3.',
  },
)

export type Eac3Settings = Static<typeof Eac3SettingsSchema>

export const IntegerMin32000Max384000Schema = Type.Integer({
  ref: '__integerMin32000Max384000',
  minimum: 32000,
  maximum: 384000,
})

export type IntegerMin32000Max384000 = Static<typeof IntegerMin32000Max384000Schema>

export const IntegerMin1Max2Schema = Type.Integer({
  ref: '__integerMin1Max2',
  minimum: 1,
  maximum: 2,
})

export type IntegerMin1Max2 = Static<typeof IntegerMin1Max2Schema>

export const IntegerMin32000Max48000Schema = Type.Integer({
  ref: '__integerMin32000Max48000',
  minimum: 32000,
  maximum: 48000,
})

export type IntegerMin32000Max48000 = Static<typeof IntegerMin32000Max48000Schema>

export const Mp2SettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin32000Max384000Schema,
        Type.Any({ description: 'Specify the average bitrate in bits per second.' }),
      ]),
    ),
    Channels: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2Schema,
        Type.Any({
          description:
            'Set Channels to specify the number of channels in this output audio track. Choosing Mono in the console will give you 1 output channel; choosing Stereo will give you 2. In the API, valid values are 1 and 2.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin32000Max48000Schema,
        Type.Any({ description: 'Sample rate in hz.' }),
      ]),
    ),
  },
  {
    ref: 'Mp2Settings',
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value MP2.',
  },
)

export type Mp2Settings = Static<typeof Mp2SettingsSchema>

export const IntegerMin16000Max320000Schema = Type.Integer({
  ref: '__integerMin16000Max320000',
  minimum: 16000,
  maximum: 320000,
})

export type IntegerMin16000Max320000 = Static<typeof IntegerMin16000Max320000Schema>

export const Mp3RateControlModeSchema = Type.Union([Type.Literal('CBR'), Type.Literal('VBR')], {
  ref: 'Mp3RateControlMode',
  description:
    'Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a variable bitrate (VBR).',
})

export type Mp3RateControlMode = Static<typeof Mp3RateControlModeSchema>

export const IntegerMin22050Max48000Schema = Type.Integer({
  ref: '__integerMin22050Max48000',
  minimum: 22050,
  maximum: 48000,
})

export type IntegerMin22050Max48000 = Static<typeof IntegerMin22050Max48000Schema>

export const IntegerMin0Max9Schema = Type.Integer({
  ref: '__integerMin0Max9',
  minimum: 0,
  maximum: 9,
})

export type IntegerMin0Max9 = Static<typeof IntegerMin0Max9Schema>

export const Mp3SettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin16000Max320000Schema,
        Type.Any({ description: 'Specify the average bitrate in bits per second.' }),
      ]),
    ),
    Channels: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2Schema,
        Type.Any({
          description:
            'Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2.',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        Mp3RateControlModeSchema,
        Type.Any({
          description:
            'Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a variable bitrate (VBR).',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin22050Max48000Schema,
        Type.Any({ description: 'Sample rate in hz.' }),
      ]),
    ),
    VbrQuality: Type.Optional(
      Type.Intersect([
        IntegerMin0Max9Schema,
        Type.Any({
          description:
            'Required when you set Bitrate control mode (rateControlMode) to VBR. Specify the audio quality of this MP3 output from 0 (highest quality) to 9 (lowest quality).',
        }),
      ]),
    ),
  },
  {
    ref: 'Mp3Settings',
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value MP3.',
  },
)

export type Mp3Settings = Static<typeof Mp3SettingsSchema>

export const IntegerMin32000Max192000Schema = Type.Integer({
  ref: '__integerMin32000Max192000',
  minimum: 32000,
  maximum: 192000,
})

export type IntegerMin32000Max192000 = Static<typeof IntegerMin32000Max192000Schema>

export const IntegerMin16000Max48000Schema = Type.Integer({
  ref: '__integerMin16000Max48000',
  minimum: 16000,
  maximum: 48000,
})

export type IntegerMin16000Max48000 = Static<typeof IntegerMin16000Max48000Schema>

export const OpusSettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin32000Max192000Schema,
        Type.Any({
          description:
            'Optional. Specify the average bitrate in bits per second. Valid values are multiples of 8000, from 32000 through 192000. The default value is 96000, which we recommend for quality and bandwidth.',
        }),
      ]),
    ),
    Channels: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2Schema,
        Type.Any({
          description:
            'Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin16000Max48000Schema,
        Type.Any({
          description:
            'Optional. Sample rate in hz. Valid values are 16000, 24000, and 48000. The default value is 48000.',
        }),
      ]),
    ),
  },
  {
    ref: 'OpusSettings',
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value OPUS.',
  },
)

export type OpusSettings = Static<typeof OpusSettingsSchema>

export const IntegerMinNegative1Max10Schema = Type.Integer({
  ref: '__integerMinNegative1Max10',
  minimum: -1,
  maximum: 10,
})

export type IntegerMinNegative1Max10 = Static<typeof IntegerMinNegative1Max10Schema>

export const VorbisSettingsSchema = Type.Object(
  {
    Channels: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2Schema,
        Type.Any({
          description:
            'Optional. Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2. The default value is 2.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin22050Max48000Schema,
        Type.Any({
          description:
            'Optional. Specify the audio sample rate in Hz. Valid values are 22050, 32000, 44100, and 48000. The default value is 48000.',
        }),
      ]),
    ),
    VbrQuality: Type.Optional(
      Type.Intersect([
        IntegerMinNegative1Max10Schema,
        Type.Any({
          description:
            'Optional. Specify the variable audio quality of this Vorbis output from -1 (lowest quality, ~45 kbit/s) to 10 (highest quality, ~500 kbit/s). The default value is 4 (~128 kbit/s). Values 5 and 6 are approximately 160 and 192 kbit/s, respectively.',
        }),
      ]),
    ),
  },
  {
    ref: 'VorbisSettings',
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value Vorbis.',
  },
)

export type VorbisSettings = Static<typeof VorbisSettingsSchema>

export const WavFormatSchema = Type.Union([Type.Literal('RIFF'), Type.Literal('RF64')], {
  ref: 'WavFormat',
  description:
    'The service defaults to using RIFF for WAV outputs. If your output audio is likely to exceed 4 GB in file size, or if you otherwise need the extended support of the RF64 format, set your output WAV file format to RF64.',
})

export type WavFormat = Static<typeof WavFormatSchema>

export const WavSettingsSchema = Type.Object(
  {
    BitDepth: Type.Optional(
      Type.Intersect([
        IntegerMin16Max24Schema,
        Type.Any({
          description:
            'Specify Bit depth (BitDepth), in bits per sample, to choose the encoding quality for this audio track.',
        }),
      ]),
    ),
    Channels: Type.Optional(
      Type.Intersect([
        IntegerMin1Max64Schema,
        Type.Any({
          description:
            'Specify the number of channels in this output audio track. Valid values are 1 and even numbers up to 64. For example, 1, 2, 4, 6, and so on, up to 64.',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        WavFormatSchema,
        Type.Any({
          description:
            'The service defaults to using RIFF for WAV outputs. If your output audio is likely to exceed 4 GB in file size, or if you otherwise need the extended support of the RF64 format, set your output WAV file format to RF64.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        IntegerMin8000Max192000Schema,
        Type.Any({ description: 'Sample rate in Hz.' }),
      ]),
    ),
  },
  {
    ref: 'WavSettings',
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value WAV.',
  },
)

export type WavSettings = Static<typeof WavSettingsSchema>

export const AudioCodecSettingsSchema = Type.Object(
  {
    AacSettings: Type.Optional(
      Type.Intersect([
        AacSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AAC. The service accepts one of two mutually exclusive groups of AAC settings--VBR and CBR. To select one of these modes, set the value of Bitrate control mode (rateControlMode) to "VBR" or "CBR". In VBR mode, you control the audio quality with the setting VBR quality (vbrQuality). In CBR mode, you use the setting Bitrate (bitrate). Defaults and valid values depend on the rate control mode.',
        }),
      ]),
    ),
    Ac3Settings: Type.Optional(
      Type.Intersect([
        Ac3SettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AC3.',
        }),
      ]),
    ),
    AiffSettings: Type.Optional(
      Type.Intersect([
        AiffSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AIFF.',
        }),
      ]),
    ),
    Codec: Type.Optional(
      Type.Intersect([
        AudioCodecSchema,
        Type.Any({
          description:
            "Choose the audio codec for this output. Note that the option Dolby Digital passthrough (PASSTHROUGH) applies only to Dolby Digital and Dolby Digital Plus audio inputs. Make sure that you choose a codec that's supported with your output container: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio For audio-only outputs, make sure that both your input audio codec and your output audio codec are supported for audio-only workflows. For more information, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers-input.html#reference-codecs-containers-input-audio-only and https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#audio-only-output",
        }),
      ]),
    ),
    Eac3AtmosSettings: Type.Optional(
      Type.Intersect([
        Eac3AtmosSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3_ATMOS.',
        }),
      ]),
    ),
    Eac3Settings: Type.Optional(
      Type.Intersect([
        Eac3SettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3.',
        }),
      ]),
    ),
    Mp2Settings: Type.Optional(
      Type.Intersect([
        Mp2SettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value MP2.',
        }),
      ]),
    ),
    Mp3Settings: Type.Optional(
      Type.Intersect([
        Mp3SettingsSchema,
        Type.Any({
          description:
            'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value MP3.',
        }),
      ]),
    ),
    OpusSettings: Type.Optional(
      Type.Intersect([
        OpusSettingsSchema,
        Type.Any({
          description:
            'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value OPUS.',
        }),
      ]),
    ),
    VorbisSettings: Type.Optional(
      Type.Intersect([
        VorbisSettingsSchema,
        Type.Any({
          description:
            'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value Vorbis.',
        }),
      ]),
    ),
    WavSettings: Type.Optional(
      Type.Intersect([
        WavSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value WAV.',
        }),
      ]),
    ),
  },
  {
    ref: 'AudioCodecSettings',
    description:
      'Settings related to audio encoding. The settings in this group vary depending on the value that you choose for your audio codec.',
  },
)

export type AudioCodecSettings = Static<typeof AudioCodecSettingsSchema>

export const StringPatternAZaZ23AZaZSchema = Type.String({
  ref: '__stringPatternAZaZ23AZaZ',
  pattern: '^[A-Za-z]{2,3}(-[A-Za-z-]+)?$',
})

export type StringPatternAZaZ23AZaZ = Static<typeof StringPatternAZaZ23AZaZSchema>

export const AudioLanguageCodeControlSchema = Type.Union(
  [Type.Literal('FOLLOW_INPUT'), Type.Literal('USE_CONFIGURED')],
  {
    ref: 'AudioLanguageCodeControl',
    description:
      "Specify which source for language code takes precedence for this audio track. When you choose Follow input (FOLLOW_INPUT), the service uses the language code from the input track if it's present. If there's no languge code on the input track, the service uses the code that you specify in the setting Language code (languageCode or customLanguageCode). When you choose Use configured (USE_CONFIGURED), the service uses the language code that you specify.",
  },
)

export type AudioLanguageCodeControl = Static<typeof AudioLanguageCodeControlSchema>

export const StringPatternWSSchema = Type.String({
  ref: '__stringPatternWS',
  pattern: '^[\\w\\s]*$',
})

export type StringPatternWS = Static<typeof StringPatternWSSchema>

export const AudioDescriptionSchema = Type.Object(
  {
    AudioChannelTaggingSettings: Type.Optional(
      Type.Intersect([
        AudioChannelTaggingSettingsSchema,
        Type.Any({
          description:
            "When you mimic a multi-channel audio layout with multiple mono-channel tracks, you can tag each channel layout manually. For example, you would tag the tracks that contain your left, right, and center audio with Left (L), Right (R), and Center (C), respectively. When you don't specify a value, MediaConvert labels your track as Center (C) by default. To use audio layout tagging, your output must be in a QuickTime (.mov) container; your audio codec must be AAC, WAV, or AIFF; and you must set up your audio track to have only one channel.",
        }),
      ]),
    ),
    AudioNormalizationSettings: Type.Optional(
      Type.Intersect([
        AudioNormalizationSettingsSchema,
        Type.Any({
          description:
            'Advanced audio normalization settings. Ignore these settings unless you need to comply with a loudness standard.',
        }),
      ]),
    ),
    AudioSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies which audio data to use from each input. In the simplest case, specify an "Audio Selector":#inputs-audio_selector by name based on its order within each input. For example if you specify "Audio Selector 3", then the third audio selector will be used from each input. If an input does not have an "Audio Selector 3", then the audio selector marked as "default" in that input will be used. If there is no audio selector marked as "default", silence will be inserted for the duration of that input. Alternatively, an "Audio Selector Group":#inputs-audio_selector_group name may be specified, with similar default/silence behavior. If no audio_source_name is specified, then "Audio Selector 1" will be chosen automatically.',
        }),
      ]),
    ),
    AudioType: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Applies only if Follow Input Audio Type is unchecked (false). A number between 0 and 255. The following are defined in ISO-IEC 13818-1: 0 = Undefined, 1 = Clean Effects, 2 = Hearing Impaired, 3 = Visually Impaired Commentary, 4-255 = Reserved.',
        }),
      ]),
    ),
    AudioTypeControl: Type.Optional(
      Type.Intersect([
        AudioTypeControlSchema,
        Type.Any({
          description:
            'When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is passed through to the output. If the input contains no ISO 639 audio_type, the value in Audio Type is included in the output. Otherwise the value in Audio Type is included in the output. Note that this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to BROADCASTER_MIXED_AD.',
        }),
      ]),
    ),
    CodecSettings: Type.Optional(
      Type.Intersect([
        AudioCodecSettingsSchema,
        Type.Any({
          description:
            'Settings related to audio encoding. The settings in this group vary depending on the value that you choose for your audio codec.',
        }),
      ]),
    ),
    CustomLanguageCode: Type.Optional(
      Type.Intersect([
        StringPatternAZaZ23AZaZSchema,
        Type.Any({
          description:
            "Specify the language for this audio output track. The service puts this language code into your output audio track when you set Language code control (AudioLanguageCodeControl) to Use configured (USE_CONFIGURED). The service also uses your specified custom language code when you set Language code control (AudioLanguageCodeControl) to Follow input (FOLLOW_INPUT), but your input file doesn't specify a language code. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.",
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            "Indicates the language of the audio output track. The ISO 639 language specified in the 'Language Code' drop down will be used when 'Follow Input Language Code' is not selected or when 'Follow Input Language Code' is selected but there is no ISO 639 language code specified by the input.",
        }),
      ]),
    ),
    LanguageCodeControl: Type.Optional(
      Type.Intersect([
        AudioLanguageCodeControlSchema,
        Type.Any({
          description:
            "Specify which source for language code takes precedence for this audio track. When you choose Follow input (FOLLOW_INPUT), the service uses the language code from the input track if it's present. If there's no languge code on the input track, the service uses the code that you specify in the setting Language code (languageCode or customLanguageCode). When you choose Use configured (USE_CONFIGURED), the service uses the language code that you specify.",
        }),
      ]),
    ),
    RemixSettings: Type.Optional(
      Type.Intersect([
        RemixSettingsSchema,
        Type.Any({ description: 'Advanced audio remixing settings.' }),
      ]),
    ),
    StreamName: Type.Optional(
      Type.Intersect([
        StringPatternWSSchema,
        Type.Any({
          description:
            'Specify a label for this output audio stream. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
        }),
      ]),
    ),
  },
  {
    ref: 'AudioDescription',
    description:
      'Settings related to one audio tab on the MediaConvert console. In your job JSON, an instance of AudioDescription is equivalent to one audio tab in the console. Usually, one audio tab corresponds to one output audio track. Depending on how you set up your input audio selectors and whether you use audio selector groups, one audio tab can correspond to a group of output audio tracks.',
  },
)

export type AudioDescription = Static<typeof AudioDescriptionSchema>

export const ListOfAudioDescriptionSchema = Type.Array(AudioDescriptionSchema, {
  ref: '__listOfAudioDescription',
})

export type ListOfAudioDescription = Static<typeof ListOfAudioDescriptionSchema>

export const BurninSubtitleAlignmentSchema = Type.Union(
  [Type.Literal('CENTERED'), Type.Literal('LEFT'), Type.Literal('AUTO')],
  {
    ref: 'BurninSubtitleAlignment',
    description:
      'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates.',
  },
)

export type BurninSubtitleAlignment = Static<typeof BurninSubtitleAlignmentSchema>

export const BurninSubtitleApplyFontColorSchema = Type.Union(
  [Type.Literal('WHITE_TEXT_ONLY'), Type.Literal('ALL_TEXT')],
  {
    ref: 'BurninSubtitleApplyFontColor',
    description:
      'Ignore this setting unless Style passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
  },
)

export type BurninSubtitleApplyFontColor = Static<typeof BurninSubtitleApplyFontColorSchema>

export const BurninSubtitleBackgroundColorSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('BLACK'), Type.Literal('WHITE'), Type.Literal('AUTO')],
  {
    ref: 'BurninSubtitleBackgroundColor',
    description:
      'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
  },
)

export type BurninSubtitleBackgroundColor = Static<typeof BurninSubtitleBackgroundColorSchema>

export const BurninSubtitleFallbackFontSchema = Type.Union(
  [
    Type.Literal('BEST_MATCH'),
    Type.Literal('MONOSPACED_SANSSERIF'),
    Type.Literal('MONOSPACED_SERIF'),
    Type.Literal('PROPORTIONAL_SANSSERIF'),
    Type.Literal('PROPORTIONAL_SERIF'),
  ],
  {
    ref: 'BurninSubtitleFallbackFont',
    description:
      "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
  },
)

export type BurninSubtitleFallbackFont = Static<typeof BurninSubtitleFallbackFontSchema>

export const BurninSubtitleFontColorSchema = Type.Union(
  [
    Type.Literal('WHITE'),
    Type.Literal('BLACK'),
    Type.Literal('YELLOW'),
    Type.Literal('RED'),
    Type.Literal('GREEN'),
    Type.Literal('BLUE'),
    Type.Literal('HEX'),
    Type.Literal('AUTO'),
  ],
  {
    ref: 'BurninSubtitleFontColor',
    description:
      'Specify the color of the burned-in captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present.',
  },
)

export type BurninSubtitleFontColor = Static<typeof BurninSubtitleFontColorSchema>

export const IntegerMin96Max600Schema = Type.Integer({
  ref: '__integerMin96Max600',
  minimum: 96,
  maximum: 600,
})

export type IntegerMin96Max600 = Static<typeof IntegerMin96Max600Schema>

export const FontScriptSchema = Type.Union(
  [Type.Literal('AUTOMATIC'), Type.Literal('HANS'), Type.Literal('HANT')],
  {
    ref: 'FontScript',
    description:
      'Provide the font script, using an ISO 15924 script code, if the LanguageCode is not sufficient for determining the script type. Where LanguageCode or CustomLanguageCode is sufficient, use "AUTOMATIC" or leave unset.',
  },
)

export type FontScript = Static<typeof FontScriptSchema>

export const IntegerMin0Max96Schema = Type.Integer({
  ref: '__integerMin0Max96',
  minimum: 0,
  maximum: 96,
})

export type IntegerMin0Max96 = Static<typeof IntegerMin0Max96Schema>

export const StringMin6Max8Pattern09aFAF609aFAF2Schema = Type.String({
  ref: '__stringMin6Max8Pattern09aFAF609aFAF2',
  pattern: '^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$',
  minLength: 6,
  maxLength: 8,
})

export type StringMin6Max8Pattern09aFAF609aFAF2 = Static<
  typeof StringMin6Max8Pattern09aFAF609aFAF2Schema
>

export const BurninSubtitleOutlineColorSchema = Type.Union(
  [
    Type.Literal('BLACK'),
    Type.Literal('WHITE'),
    Type.Literal('YELLOW'),
    Type.Literal('RED'),
    Type.Literal('GREEN'),
    Type.Literal('BLUE'),
    Type.Literal('AUTO'),
  ],
  {
    ref: 'BurninSubtitleOutlineColor',
    description:
      'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present.',
  },
)

export type BurninSubtitleOutlineColor = Static<typeof BurninSubtitleOutlineColorSchema>

export const IntegerMin0Max10Schema = Type.Integer({
  ref: '__integerMin0Max10',
  minimum: 0,
  maximum: 10,
})

export type IntegerMin0Max10 = Static<typeof IntegerMin0Max10Schema>

export const BurninSubtitleShadowColorSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('BLACK'), Type.Literal('WHITE'), Type.Literal('AUTO')],
  {
    ref: 'BurninSubtitleShadowColor',
    description:
      'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present.',
  },
)

export type BurninSubtitleShadowColor = Static<typeof BurninSubtitleShadowColorSchema>

export const BurnInSubtitleStylePassthroughSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'BurnInSubtitleStylePassthrough',
    description:
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
  },
)

export type BurnInSubtitleStylePassthrough = Static<typeof BurnInSubtitleStylePassthroughSchema>

export const BurninSubtitleTeletextSpacingSchema = Type.Union(
  [Type.Literal('FIXED_GRID'), Type.Literal('PROPORTIONAL'), Type.Literal('AUTO')],
  {
    ref: 'BurninSubtitleTeletextSpacing',
    description:
      'Specify whether the text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions.',
  },
)

export type BurninSubtitleTeletextSpacing = Static<typeof BurninSubtitleTeletextSpacingSchema>

export const BurninDestinationSettingsSchema = Type.Object(
  {
    Alignment: Type.Optional(
      Type.Intersect([
        BurninSubtitleAlignmentSchema,
        Type.Any({
          description:
            'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates.',
        }),
      ]),
    ),
    ApplyFontColor: Type.Optional(
      Type.Intersect([
        BurninSubtitleApplyFontColorSchema,
        Type.Any({
          description:
            'Ignore this setting unless Style passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
        }),
      ]),
    ),
    BackgroundColor: Type.Optional(
      Type.Intersect([
        BurninSubtitleBackgroundColorSchema,
        Type.Any({
          description:
            'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
        }),
      ]),
    ),
    BackgroundOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specify the opacity of the background rectangle. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to enabled, leave blank to pass through the background style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all backgrounds from your output captions.',
        }),
      ]),
    ),
    FallbackFont: Type.Optional(
      Type.Intersect([
        BurninSubtitleFallbackFontSchema,
        Type.Any({
          description:
            "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
        }),
      ]),
    ),
    FontColor: Type.Optional(
      Type.Intersect([
        BurninSubtitleFontColorSchema,
        Type.Any({
          description:
            'Specify the color of the burned-in captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present.',
        }),
      ]),
    ),
    FontOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specify the opacity of the burned-in captions. 255 is opaque; 0 is transparent.',
        }),
      ]),
    ),
    FontResolution: Type.Optional(
      Type.Intersect([
        IntegerMin96Max600Schema,
        Type.Any({
          description: 'Specify the Font resolution (FontResolution) in DPI (dots per inch).',
        }),
      ]),
    ),
    FontScript: Type.Optional(
      Type.Intersect([
        FontScriptSchema,
        Type.Any({
          description:
            'Set Font script (FontScript) to Automatically determined (AUTOMATIC), or leave blank, to automatically determine the font script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional Chinese (HANT) if your input font script uses Simplified or Traditional Chinese.',
        }),
      ]),
    ),
    FontSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max96Schema,
        Type.Any({
          description:
            'Specify the Font size (FontSize) in pixels. Must be a positive integer. Set to 0, or leave blank, for automatic font size.',
        }),
      ]),
    ),
    HexFontColor: Type.Optional(
      Type.Intersect([
        StringMin6Max8Pattern09aFAF609aFAF2Schema,
        Type.Any({
          description:
            'Ignore this setting unless your Font color is set to Hex. Enter either six or eight hexidecimal digits, representing red, green, and blue, with two optional extra digits for alpha. For example a value of 1122AABB is a red value of 0x11, a green value of 0x22, a blue value of 0xAA, and an alpha value of 0xBB.',
        }),
      ]),
    ),
    OutlineColor: Type.Optional(
      Type.Intersect([
        BurninSubtitleOutlineColorSchema,
        Type.Any({
          description:
            'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present.',
        }),
      ]),
    ),
    OutlineSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max10Schema,
        Type.Any({
          description:
            'Specify the Outline size (OutlineSize) of the caption text, in pixels. Leave Outline size blank and set Style passthrough (StylePassthrough) to enabled to use the outline size data from your input captions, if present.',
        }),
      ]),
    ),
    ShadowColor: Type.Optional(
      Type.Intersect([
        BurninSubtitleShadowColorSchema,
        Type.Any({
          description:
            'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present.',
        }),
      ]),
    ),
    ShadowOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specify the opacity of the shadow. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to Enabled, leave Shadow opacity (ShadowOpacity) blank to pass through the shadow style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all shadows from your output captions.',
        }),
      ]),
    ),
    ShadowXOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description:
            'Specify the horizontal offset of the shadow, relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.',
        }),
      ]),
    ),
    ShadowYOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description:
            'Specify the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text. Leave Shadow y-offset (ShadowYOffset) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow y-offset data from your input captions, if present.',
        }),
      ]),
    ),
    StylePassthrough: Type.Optional(
      Type.Intersect([
        BurnInSubtitleStylePassthroughSchema,
        Type.Any({
          description:
            'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
        }),
      ]),
    ),
    TeletextSpacing: Type.Optional(
      Type.Intersect([
        BurninSubtitleTeletextSpacingSchema,
        Type.Any({
          description:
            'Specify whether the text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions.',
        }),
      ]),
    ),
    XPosition: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify the horizontal position (XPosition) of the captions, relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit x_position is provided, the horizontal caption position will be determined by the alignment parameter.',
        }),
      ]),
    ),
    YPosition: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify the vertical position (YPosition) of the captions, relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit y_position is provided, the caption will be positioned towards the bottom of the output.',
        }),
      ]),
    ),
  },
  {
    ref: 'BurninDestinationSettings',
    description:
      'Burn-in is a captions delivery method, rather than a captions format. Burn-in writes the captions directly on your video frames, replacing pixels of video content with the captions. Set up burn-in captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/burn-in-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to BURN_IN.',
  },
)

export type BurninDestinationSettings = Static<typeof BurninDestinationSettingsSchema>

export const CaptionDestinationTypeSchema = Type.Union(
  [
    Type.Literal('BURN_IN'),
    Type.Literal('DVB_SUB'),
    Type.Literal('EMBEDDED'),
    Type.Literal('EMBEDDED_PLUS_SCTE20'),
    Type.Literal('IMSC'),
    Type.Literal('SCTE20_PLUS_EMBEDDED'),
    Type.Literal('SCC'),
    Type.Literal('SRT'),
    Type.Literal('SMI'),
    Type.Literal('TELETEXT'),
    Type.Literal('TTML'),
    Type.Literal('WEBVTT'),
  ],
  {
    ref: 'CaptionDestinationType',
    description:
      'Specify the format for this set of captions on this output. The default format is embedded without SCTE-20. Note that your choice of video output container constrains your choice of output captions format. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are using SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose SCTE-20 plus embedded (SCTE20_PLUS_EMBEDDED). To create a non-compliant output where the embedded captions come first, choose Embedded plus SCTE-20 (EMBEDDED_PLUS_SCTE20).',
  },
)

export type CaptionDestinationType = Static<typeof CaptionDestinationTypeSchema>

export const DvbSubtitleAlignmentSchema = Type.Union(
  [Type.Literal('CENTERED'), Type.Literal('LEFT'), Type.Literal('AUTO')],
  {
    ref: 'DvbSubtitleAlignment',
    description:
      'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Within your job settings, all of your DVB-Sub settings must be identical.',
  },
)

export type DvbSubtitleAlignment = Static<typeof DvbSubtitleAlignmentSchema>

export const DvbSubtitleApplyFontColorSchema = Type.Union(
  [Type.Literal('WHITE_TEXT_ONLY'), Type.Literal('ALL_TEXT')],
  {
    ref: 'DvbSubtitleApplyFontColor',
    description:
      'Ignore this setting unless Style Passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
  },
)

export type DvbSubtitleApplyFontColor = Static<typeof DvbSubtitleApplyFontColorSchema>

export const DvbSubtitleBackgroundColorSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('BLACK'), Type.Literal('WHITE'), Type.Literal('AUTO')],
  {
    ref: 'DvbSubtitleBackgroundColor',
    description:
      'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
  },
)

export type DvbSubtitleBackgroundColor = Static<typeof DvbSubtitleBackgroundColorSchema>

export const DvbddsHandlingSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SPECIFIED'), Type.Literal('NO_DISPLAY_WINDOW')],
  {
    ref: 'DvbddsHandling',
    description:
      "Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you do, also specify the offset coordinates of the display window with DDS x-coordinate and DDS y-coordinate. To include the DDS, but not include display window data: Choose No display window. When you do, you can write position metadata to the page composition segment (PCS) with DDS x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or less, MediaConvert doesn't include the DDS, regardless of the value you choose for DDS handling. All burn-in and DVB-Sub font settings must match.",
  },
)

export type DvbddsHandling = Static<typeof DvbddsHandlingSchema>

export const DvbSubSubtitleFallbackFontSchema = Type.Union(
  [
    Type.Literal('BEST_MATCH'),
    Type.Literal('MONOSPACED_SANSSERIF'),
    Type.Literal('MONOSPACED_SERIF'),
    Type.Literal('PROPORTIONAL_SANSSERIF'),
    Type.Literal('PROPORTIONAL_SERIF'),
  ],
  {
    ref: 'DvbSubSubtitleFallbackFont',
    description:
      "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
  },
)

export type DvbSubSubtitleFallbackFont = Static<typeof DvbSubSubtitleFallbackFontSchema>

export const DvbSubtitleFontColorSchema = Type.Union(
  [
    Type.Literal('WHITE'),
    Type.Literal('BLACK'),
    Type.Literal('YELLOW'),
    Type.Literal('RED'),
    Type.Literal('GREEN'),
    Type.Literal('BLUE'),
    Type.Literal('HEX'),
    Type.Literal('AUTO'),
  ],
  {
    ref: 'DvbSubtitleFontColor',
    description:
      'Specify the color of the captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
  },
)

export type DvbSubtitleFontColor = Static<typeof DvbSubtitleFontColorSchema>

export const DvbSubtitleOutlineColorSchema = Type.Union(
  [
    Type.Literal('BLACK'),
    Type.Literal('WHITE'),
    Type.Literal('YELLOW'),
    Type.Literal('RED'),
    Type.Literal('GREEN'),
    Type.Literal('BLUE'),
    Type.Literal('AUTO'),
  ],
  {
    ref: 'DvbSubtitleOutlineColor',
    description:
      'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
  },
)

export type DvbSubtitleOutlineColor = Static<typeof DvbSubtitleOutlineColorSchema>

export const DvbSubtitleShadowColorSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('BLACK'), Type.Literal('WHITE'), Type.Literal('AUTO')],
  {
    ref: 'DvbSubtitleShadowColor',
    description:
      'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
  },
)

export type DvbSubtitleShadowColor = Static<typeof DvbSubtitleShadowColorSchema>

export const DvbSubtitleStylePassthroughSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'DvbSubtitleStylePassthrough',
    description:
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
  },
)

export type DvbSubtitleStylePassthrough = Static<typeof DvbSubtitleStylePassthroughSchema>

export const DvbSubtitlingTypeSchema = Type.Union(
  [Type.Literal('HEARING_IMPAIRED'), Type.Literal('STANDARD')],
  {
    ref: 'DvbSubtitlingType',
    description:
      'Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing impaired if your subtitles include audio descriptions and dialogue. Choose standard if your subtitles include only dialogue.',
  },
)

export type DvbSubtitlingType = Static<typeof DvbSubtitlingTypeSchema>

export const DvbSubtitleTeletextSpacingSchema = Type.Union(
  [Type.Literal('FIXED_GRID'), Type.Literal('PROPORTIONAL'), Type.Literal('AUTO')],
  {
    ref: 'DvbSubtitleTeletextSpacing',
    description:
      'Specify whether the Text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions. Within your job settings, all of your DVB-Sub settings must be identical.',
  },
)

export type DvbSubtitleTeletextSpacing = Static<typeof DvbSubtitleTeletextSpacingSchema>

export const DvbSubDestinationSettingsSchema = Type.Object(
  {
    Alignment: Type.Optional(
      Type.Intersect([
        DvbSubtitleAlignmentSchema,
        Type.Any({
          description:
            'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    ApplyFontColor: Type.Optional(
      Type.Intersect([
        DvbSubtitleApplyFontColorSchema,
        Type.Any({
          description:
            'Ignore this setting unless Style Passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
        }),
      ]),
    ),
    BackgroundColor: Type.Optional(
      Type.Intersect([
        DvbSubtitleBackgroundColorSchema,
        Type.Any({
          description:
            'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
        }),
      ]),
    ),
    BackgroundOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specify the opacity of the background rectangle. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to enabled, leave blank to pass through the background style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all backgrounds from your output captions. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    DdsHandling: Type.Optional(
      Type.Intersect([
        DvbddsHandlingSchema,
        Type.Any({
          description:
            "Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you do, also specify the offset coordinates of the display window with DDS x-coordinate and DDS y-coordinate. To include the DDS, but not include display window data: Choose No display window. When you do, you can write position metadata to the page composition segment (PCS) with DDS x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or less, MediaConvert doesn't include the DDS, regardless of the value you choose for DDS handling. All burn-in and DVB-Sub font settings must match.",
        }),
      ]),
    ),
    DdsXCoordinate: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Use this setting, along with DDS y-coordinate (ddsYCoordinate), to specify the upper left corner of the display definition segment (DDS) display window. With this setting, specify the distance, in pixels, between the left side of the frame and the left side of the DDS display window. Keep the default value, 0, to have MediaConvert automatically choose this offset. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). MediaConvert uses these values to determine whether to write page position data to the DDS or to the page composition segment (PCS). All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    DdsYCoordinate: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Use this setting, along with DDS x-coordinate (ddsXCoordinate), to specify the upper left corner of the display definition segment (DDS) display window. With this setting, specify the distance, in pixels, between the top of the frame and the top of the DDS display window. Keep the default value, 0, to have MediaConvert automatically choose this offset. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). MediaConvert uses these values to determine whether to write page position data to the DDS or to the page composition segment (PCS). All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    FallbackFont: Type.Optional(
      Type.Intersect([
        DvbSubSubtitleFallbackFontSchema,
        Type.Any({
          description:
            "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
        }),
      ]),
    ),
    FontColor: Type.Optional(
      Type.Intersect([
        DvbSubtitleFontColorSchema,
        Type.Any({
          description:
            'Specify the color of the captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    FontOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specify the opacity of the burned-in captions. 255 is opaque; 0 is transparent.\nWithin your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    FontResolution: Type.Optional(
      Type.Intersect([
        IntegerMin96Max600Schema,
        Type.Any({
          description:
            'Specify the Font resolution (FontResolution) in DPI (dots per inch).\nWithin your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    FontScript: Type.Optional(
      Type.Intersect([
        FontScriptSchema,
        Type.Any({
          description:
            'Set Font script (FontScript) to Automatically determined (AUTOMATIC), or leave blank, to automatically determine the font script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional Chinese (HANT) if your input font script uses Simplified or Traditional Chinese. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    FontSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max96Schema,
        Type.Any({
          description:
            'Specify the Font size (FontSize) in pixels. Must be a positive integer. Set to 0, or leave blank, for automatic font size. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Specify the height, in pixels, of this set of DVB-Sub captions. The default value is 576 pixels. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    HexFontColor: Type.Optional(
      Type.Intersect([
        StringMin6Max8Pattern09aFAF609aFAF2Schema,
        Type.Any({
          description:
            'Ignore this setting unless your Font color is set to Hex. Enter either six or eight hexidecimal digits, representing red, green, and blue, with two optional extra digits for alpha. For example a value of 1122AABB is a red value of 0x11, a green value of 0x22, a blue value of 0xAA, and an alpha value of 0xBB.',
        }),
      ]),
    ),
    OutlineColor: Type.Optional(
      Type.Intersect([
        DvbSubtitleOutlineColorSchema,
        Type.Any({
          description:
            'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    OutlineSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max10Schema,
        Type.Any({
          description:
            'Specify the Outline size (OutlineSize) of the caption text, in pixels. Leave Outline size blank and set Style passthrough (StylePassthrough) to enabled to use the outline size data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    ShadowColor: Type.Optional(
      Type.Intersect([
        DvbSubtitleShadowColorSchema,
        Type.Any({
          description:
            'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    ShadowOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specify the opacity of the shadow. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to Enabled, leave Shadow opacity (ShadowOpacity) blank to pass through the shadow style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all shadows from your output captions. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    ShadowXOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description:
            'Specify the horizontal offset of the shadow, relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    ShadowYOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2147483648Max2147483647Schema,
        Type.Any({
          description:
            'Specify the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text. Leave Shadow y-offset (ShadowYOffset) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow y-offset data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    StylePassthrough: Type.Optional(
      Type.Intersect([
        DvbSubtitleStylePassthroughSchema,
        Type.Any({
          description:
            'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
        }),
      ]),
    ),
    SubtitlingType: Type.Optional(
      Type.Intersect([
        DvbSubtitlingTypeSchema,
        Type.Any({
          description:
            'Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing impaired if your subtitles include audio descriptions and dialogue. Choose standard if your subtitles include only dialogue.',
        }),
      ]),
    ),
    TeletextSpacing: Type.Optional(
      Type.Intersect([
        DvbSubtitleTeletextSpacingSchema,
        Type.Any({
          description:
            'Specify whether the Text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Specify the width, in pixels, of this set of DVB-Sub captions. The default value is 720 pixels. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    XPosition: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify the horizontal position (XPosition) of the captions, relative to the left side of the outputin pixels. A value of 10 would result in the captions starting 10 pixels from the left ofthe output. If no explicit x_position is provided, the horizontal caption position will bedetermined by the alignment parameter. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
    YPosition: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify the vertical position (YPosition) of the captions, relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit y_position is provided, the caption will be positioned towards the bottom of the output. Within your job settings, all of your DVB-Sub settings must be identical.',
        }),
      ]),
    ),
  },
  {
    ref: 'DvbSubDestinationSettings',
    description:
      'Settings related to DVB-Sub captions. Set up DVB-Sub captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/dvb-sub-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to DVB_SUB.',
  },
)

export type DvbSubDestinationSettings = Static<typeof DvbSubDestinationSettingsSchema>

export const IntegerMin1Max6Schema = Type.Integer({
  ref: '__integerMin1Max6',
  minimum: 1,
  maximum: 6,
})

export type IntegerMin1Max6 = Static<typeof IntegerMin1Max6Schema>

export const EmbeddedDestinationSettingsSchema = Type.Object(
  {
    Destination608ChannelNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max4Schema,
        Type.Any({
          description:
            "Ignore this setting unless your input captions are SCC format and your output captions are embedded in the video stream. Specify a CC number for each captions channel in this output. If you have two channels, choose CC numbers that aren't in the same field. For example, choose 1 and 3. For more information, see https://docs.aws.amazon.com/console/mediaconvert/dual-scc-to-embedded.",
        }),
      ]),
    ),
    Destination708ServiceNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max6Schema,
        Type.Any({
          description:
            "Ignore this setting unless your input captions are SCC format and you want both 608 and 708 captions embedded in your output stream. Optionally, specify the 708 service number for each output captions channel. Choose a different number for each channel. To use this setting, also set Force 608 to 708 upconvert (Convert608To708) to Upconvert (UPCONVERT) in your input captions selector settings. If you choose to upconvert but don't specify a 708 service number, MediaConvert uses the number that you specify for CC channel number (destination608ChannelNumber) for the 708 service number. For more information, see https://docs.aws.amazon.com/console/mediaconvert/dual-scc-to-embedded.",
        }),
      ]),
    ),
  },
  {
    ref: 'EmbeddedDestinationSettings',
    description:
      'Settings related to CEA/EIA-608 and CEA/EIA-708 (also called embedded or ancillary) captions. Set up embedded captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/embedded-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to EMBEDDED, EMBEDDED_PLUS_SCTE20, or SCTE20_PLUS_EMBEDDED.',
  },
)

export type EmbeddedDestinationSettings = Static<typeof EmbeddedDestinationSettingsSchema>

export const ImscAccessibilitySubsSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'ImscAccessibilitySubs',
    description:
      'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
  },
)

export type ImscAccessibilitySubs = Static<typeof ImscAccessibilitySubsSchema>

export const ImscStylePassthroughSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'ImscStylePassthrough',
    description:
      'Keep this setting enabled to have MediaConvert use the font style and position information from the captions source in the output. This option is available only when your input captions are IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.',
  },
)

export type ImscStylePassthrough = Static<typeof ImscStylePassthroughSchema>

export const ImscDestinationSettingsSchema = Type.Object(
  {
    Accessibility: Type.Optional(
      Type.Intersect([
        ImscAccessibilitySubsSchema,
        Type.Any({
          description:
            'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
        }),
      ]),
    ),
    StylePassthrough: Type.Optional(
      Type.Intersect([
        ImscStylePassthroughSchema,
        Type.Any({
          description:
            'Keep this setting enabled to have MediaConvert use the font style and position information from the captions source in the output. This option is available only when your input captions are IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImscDestinationSettings',
    description:
      'Settings related to IMSC captions. IMSC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to IMSC.',
  },
)

export type ImscDestinationSettings = Static<typeof ImscDestinationSettingsSchema>

export const SccDestinationFramerateSchema = Type.Union(
  [
    Type.Literal('FRAMERATE_23_97'),
    Type.Literal('FRAMERATE_24'),
    Type.Literal('FRAMERATE_25'),
    Type.Literal('FRAMERATE_29_97_DROPFRAME'),
    Type.Literal('FRAMERATE_29_97_NON_DROPFRAME'),
  ],
  {
    ref: 'SccDestinationFramerate',
    description:
      'Set Framerate (SccDestinationFramerate) to make sure that the captions and the video are synchronized in the output. Specify a frame rate that matches the frame rate of the associated video. If the video frame rate is 29.97, choose 29.97 dropframe (FRAMERATE_29_97_DROPFRAME) only if the video has video_insertion=true and drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe (FRAMERATE_29_97_NON_DROPFRAME).',
  },
)

export type SccDestinationFramerate = Static<typeof SccDestinationFramerateSchema>

export const SccDestinationSettingsSchema = Type.Object(
  {
    Framerate: Type.Optional(
      Type.Intersect([
        SccDestinationFramerateSchema,
        Type.Any({
          description:
            'Set Framerate (SccDestinationFramerate) to make sure that the captions and the video are synchronized in the output. Specify a frame rate that matches the frame rate of the associated video. If the video frame rate is 29.97, choose 29.97 dropframe (FRAMERATE_29_97_DROPFRAME) only if the video has video_insertion=true and drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe (FRAMERATE_29_97_NON_DROPFRAME).',
        }),
      ]),
    ),
  },
  {
    ref: 'SccDestinationSettings',
    description:
      'Settings related to SCC captions. SCC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/scc-srt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SCC.',
  },
)

export type SccDestinationSettings = Static<typeof SccDestinationSettingsSchema>

export const SrtStylePassthroughSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'SrtStylePassthrough',
    description:
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use simplified output captions.',
  },
)

export type SrtStylePassthrough = Static<typeof SrtStylePassthroughSchema>

export const SrtDestinationSettingsSchema = Type.Object(
  {
    StylePassthrough: Type.Optional(
      Type.Intersect([
        SrtStylePassthroughSchema,
        Type.Any({
          description:
            'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use simplified output captions.',
        }),
      ]),
    ),
  },
  {
    ref: 'SrtDestinationSettings',
    description:
      'Settings related to SRT captions. SRT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SRT.',
  },
)

export type SrtDestinationSettings = Static<typeof SrtDestinationSettingsSchema>

export const TeletextPageTypeSchema = Type.Union(
  [
    Type.Literal('PAGE_TYPE_INITIAL'),
    Type.Literal('PAGE_TYPE_SUBTITLE'),
    Type.Literal('PAGE_TYPE_ADDL_INFO'),
    Type.Literal('PAGE_TYPE_PROGRAM_SCHEDULE'),
    Type.Literal('PAGE_TYPE_HEARING_IMPAIRED_SUBTITLE'),
  ],
  {
    ref: 'TeletextPageType',
    description: 'A page type as defined in the standard ETSI EN 300 468, Table 94',
  },
)

export type TeletextPageType = Static<typeof TeletextPageTypeSchema>

export const ListOfTeletextPageTypeSchema = Type.Array(TeletextPageTypeSchema, {
  ref: '__listOfTeletextPageType',
})

export type ListOfTeletextPageType = Static<typeof ListOfTeletextPageTypeSchema>

export const TeletextDestinationSettingsSchema = Type.Object(
  {
    PageNumber: Type.Optional(
      Type.Intersect([
        StringMin3Max3Pattern1809aFAF09aEAESchema,
        Type.Any({
          description:
            'Set pageNumber to the Teletext page number for the destination captions for this output. This value must be a three-digit hexadecimal string; strings ending in -FF are invalid. If you are passing through the entire set of Teletext data, do not use this field.',
        }),
      ]),
    ),
    PageTypes: Type.Optional(
      Type.Intersect([
        ListOfTeletextPageTypeSchema,
        Type.Any({
          description:
            "Specify the page types for this Teletext page. If you don't specify a value here, the service sets the page type to the default value Subtitle (PAGE_TYPE_SUBTITLE). If you pass through the entire set of Teletext data, don't use this field. When you pass through a set of Teletext pages, your output has the same page types as your input.",
        }),
      ]),
    ),
  },
  {
    ref: 'TeletextDestinationSettings',
    description:
      'Settings related to teletext captions. Set up teletext captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/teletext-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TELETEXT.',
  },
)

export type TeletextDestinationSettings = Static<typeof TeletextDestinationSettingsSchema>

export const TtmlStylePassthroughSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'TtmlStylePassthrough',
    description:
      'Pass through style and position information from a TTML-like input source (TTML, IMSC, SMPTE-TT) to the TTML output.',
  },
)

export type TtmlStylePassthrough = Static<typeof TtmlStylePassthroughSchema>

export const TtmlDestinationSettingsSchema = Type.Object(
  {
    StylePassthrough: Type.Optional(
      Type.Intersect([
        TtmlStylePassthroughSchema,
        Type.Any({
          description:
            'Pass through style and position information from a TTML-like input source (TTML, IMSC, SMPTE-TT) to the TTML output.',
        }),
      ]),
    ),
  },
  {
    ref: 'TtmlDestinationSettings',
    description:
      'Settings related to TTML captions. TTML is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TTML.',
  },
)

export type TtmlDestinationSettings = Static<typeof TtmlDestinationSettingsSchema>

export const WebvttAccessibilitySubsSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'WebvttAccessibilitySubs',
    description:
      'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
  },
)

export type WebvttAccessibilitySubs = Static<typeof WebvttAccessibilitySubsSchema>

export const WebvttStylePassthroughSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('STRICT')],
  {
    ref: 'WebvttStylePassthrough',
    description:
      'To use the available style, color, and position information from your input captions: Set Style passthrough (stylePassthrough) to Enabled (ENABLED). MediaConvert uses default settings when style and position information is missing from your input captions. To recreate the input captions exactly: Set Style passthrough to Strict (STRICT). MediaConvert automatically applies timing adjustments, including adjustments for frame rate conversion, ad avails, and input clipping. Your input captions format must be WebVTT. To ignore the style and position information from your input captions and use simplified output captions: Set Style passthrough to Disabled (DISABLED), or leave blank.',
  },
)

export type WebvttStylePassthrough = Static<typeof WebvttStylePassthroughSchema>

export const WebvttDestinationSettingsSchema = Type.Object(
  {
    Accessibility: Type.Optional(
      Type.Intersect([
        WebvttAccessibilitySubsSchema,
        Type.Any({
          description:
            'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
        }),
      ]),
    ),
    StylePassthrough: Type.Optional(
      Type.Intersect([
        WebvttStylePassthroughSchema,
        Type.Any({
          description:
            'To use the available style, color, and position information from your input captions: Set Style passthrough (stylePassthrough) to Enabled (ENABLED). MediaConvert uses default settings when style and position information is missing from your input captions. To recreate the input captions exactly: Set Style passthrough to Strict (STRICT). MediaConvert automatically applies timing adjustments, including adjustments for frame rate conversion, ad avails, and input clipping. Your input captions format must be WebVTT. To ignore the style and position information from your input captions and use simplified output captions: Set Style passthrough to Disabled (DISABLED), or leave blank.',
        }),
      ]),
    ),
  },
  {
    ref: 'WebvttDestinationSettings',
    description:
      'Settings related to WebVTT captions. WebVTT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to WebVTT.',
  },
)

export type WebvttDestinationSettings = Static<typeof WebvttDestinationSettingsSchema>

export const CaptionDestinationSettingsSchema = Type.Object(
  {
    BurninDestinationSettings: Type.Optional(
      Type.Intersect([
        BurninDestinationSettingsSchema,
        Type.Any({
          description:
            'Burn-in is a captions delivery method, rather than a captions format. Burn-in writes the captions directly on your video frames, replacing pixels of video content with the captions. Set up burn-in captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/burn-in-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to BURN_IN.',
        }),
      ]),
    ),
    DestinationType: Type.Optional(
      Type.Intersect([
        CaptionDestinationTypeSchema,
        Type.Any({
          description:
            'Specify the format for this set of captions on this output. The default format is embedded without SCTE-20. Note that your choice of video output container constrains your choice of output captions format. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are using SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose SCTE-20 plus embedded (SCTE20_PLUS_EMBEDDED). To create a non-compliant output where the embedded captions come first, choose Embedded plus SCTE-20 (EMBEDDED_PLUS_SCTE20).',
        }),
      ]),
    ),
    DvbSubDestinationSettings: Type.Optional(
      Type.Intersect([
        DvbSubDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to DVB-Sub captions. Set up DVB-Sub captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/dvb-sub-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to DVB_SUB.',
        }),
      ]),
    ),
    EmbeddedDestinationSettings: Type.Optional(
      Type.Intersect([
        EmbeddedDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to CEA/EIA-608 and CEA/EIA-708 (also called embedded or ancillary) captions. Set up embedded captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/embedded-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to EMBEDDED, EMBEDDED_PLUS_SCTE20, or SCTE20_PLUS_EMBEDDED.',
        }),
      ]),
    ),
    ImscDestinationSettings: Type.Optional(
      Type.Intersect([
        ImscDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to IMSC captions. IMSC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to IMSC.',
        }),
      ]),
    ),
    SccDestinationSettings: Type.Optional(
      Type.Intersect([
        SccDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to SCC captions. SCC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/scc-srt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SCC.',
        }),
      ]),
    ),
    SrtDestinationSettings: Type.Optional(
      Type.Intersect([
        SrtDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to SRT captions. SRT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SRT.',
        }),
      ]),
    ),
    TeletextDestinationSettings: Type.Optional(
      Type.Intersect([
        TeletextDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to teletext captions. Set up teletext captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/teletext-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TELETEXT.',
        }),
      ]),
    ),
    TtmlDestinationSettings: Type.Optional(
      Type.Intersect([
        TtmlDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to TTML captions. TTML is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TTML.',
        }),
      ]),
    ),
    WebvttDestinationSettings: Type.Optional(
      Type.Intersect([
        WebvttDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to WebVTT captions. WebVTT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to WebVTT.',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptionDestinationSettings',
    description:
      'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
  },
)

export type CaptionDestinationSettings = Static<typeof CaptionDestinationSettingsSchema>

export const CaptionDescriptionSchema = Type.Object(
  {
    CaptionSelectorName: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'Specifies which "Caption Selector":#inputs-caption_selector to use from each input when generating captions. The name should be of the format "Caption Selector <N>", which denotes that the Nth Caption Selector will be used from each input.',
        }),
      ]),
    ),
    CustomLanguageCode: Type.Optional(
      Type.Intersect([
        StringPatternAZaZ23AZaZSchema,
        Type.Any({
          description:
            'Specify the language for this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information when automatically selecting the font script for rendering the captions text. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.',
        }),
      ]),
    ),
    DestinationSettings: Type.Optional(
      Type.Intersect([
        CaptionDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'Specify the language of this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information to choose the font language for rendering the captions text.',
        }),
      ]),
    ),
    LanguageDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specify a label for this set of output captions. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptionDescription',
    description:
      'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
  },
)

export type CaptionDescription = Static<typeof CaptionDescriptionSchema>

export const ListOfCaptionDescriptionSchema = Type.Array(CaptionDescriptionSchema, {
  ref: '__listOfCaptionDescription',
})

export type ListOfCaptionDescription = Static<typeof ListOfCaptionDescriptionSchema>

export const CmfcAudioDurationSchema = Type.Union(
  [Type.Literal('DEFAULT_CODEC_DURATION'), Type.Literal('MATCH_VIDEO_DURATION')],
  {
    ref: 'CmfcAudioDuration',
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
  },
)

export type CmfcAudioDuration = Static<typeof CmfcAudioDurationSchema>

export const CmfcAudioTrackTypeSchema = Type.Union(
  [
    Type.Literal('ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT'),
    Type.Literal('ALTERNATE_AUDIO_AUTO_SELECT'),
    Type.Literal('ALTERNATE_AUDIO_NOT_AUTO_SELECT'),
  ],
  {
    ref: 'CmfcAudioTrackType',
    description:
      "Use this setting to control the values that MediaConvert puts in your HLS parent playlist to control how the client player selects which audio track to play. The other options for this setting determine the values that MediaConvert writes for the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio variant. For more information about these attributes, see the Apple documentation article https://developer.apple.com/documentation/http_live_streaming/example_playlists_for_http_live_streaming/adding_alternate_media_to_a_playlist. Choose Alternate audio, auto select, default (ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT) to set DEFAULT=YES and AUTOSELECT=YES. Choose this value for only one variant in your output group. Choose Alternate audio, auto select, not default (ALTERNATE_AUDIO_AUTO_SELECT) to set DEFAULT=NO and AUTOSELECT=YES. Choose Alternate Audio, Not Auto Select to set DEFAULT=NO and AUTOSELECT=NO. When you don't specify a value for this setting, MediaConvert defaults to Alternate audio, auto select, default. When there is more than one variant in your output group, you must explicitly choose a value for this setting.",
  },
)

export type CmfcAudioTrackType = Static<typeof CmfcAudioTrackTypeSchema>

export const CmfcDescriptiveVideoServiceFlagSchema = Type.Union(
  [Type.Literal('DONT_FLAG'), Type.Literal('FLAG')],
  {
    ref: 'CmfcDescriptiveVideoServiceFlag',
    description:
      'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
  },
)

export type CmfcDescriptiveVideoServiceFlag = Static<typeof CmfcDescriptiveVideoServiceFlagSchema>

export const CmfcIFrameOnlyManifestSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'CmfcIFrameOnlyManifest',
    description:
      "Choose Include (INCLUDE) to have MediaConvert generate an HLS child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
  },
)

export type CmfcIFrameOnlyManifest = Static<typeof CmfcIFrameOnlyManifestSchema>

export const CmfcKlvMetadataSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('NONE')],
  {
    ref: 'CmfcKlvMetadata',
    description:
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  },
)

export type CmfcKlvMetadata = Static<typeof CmfcKlvMetadataSchema>

export const CmfcManifestMetadataSignalingSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'CmfcManifestMetadataSignaling',
    description:
      'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
  },
)

export type CmfcManifestMetadataSignaling = Static<typeof CmfcManifestMetadataSignalingSchema>

export const CmfcScte35EsamSchema = Type.Union([Type.Literal('INSERT'), Type.Literal('NONE')], {
  ref: 'CmfcScte35Esam',
  description:
    'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
})

export type CmfcScte35Esam = Static<typeof CmfcScte35EsamSchema>

export const CmfcScte35SourceSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('NONE')],
  {
    ref: 'CmfcScte35Source',
    description:
      "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
  },
)

export type CmfcScte35Source = Static<typeof CmfcScte35SourceSchema>

export const CmfcTimedMetadataSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('NONE')],
  {
    ref: 'CmfcTimedMetadata',
    description:
      'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
  },
)

export type CmfcTimedMetadata = Static<typeof CmfcTimedMetadataSchema>

export const CmfcTimedMetadataBoxVersionSchema = Type.Union(
  [Type.Literal('VERSION_0'), Type.Literal('VERSION_1')],
  {
    ref: 'CmfcTimedMetadataBoxVersion',
    description:
      'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
  },
)

export type CmfcTimedMetadataBoxVersion = Static<typeof CmfcTimedMetadataBoxVersionSchema>

export const StringMax1000Schema = Type.String({ ref: '__stringMax1000', maxLength: 1000 })

export type StringMax1000 = Static<typeof StringMax1000Schema>

export const CmfcSettingsSchema = Type.Object(
  {
    AudioDuration: Type.Optional(
      Type.Intersect([
        CmfcAudioDurationSchema,
        Type.Any({
          description:
            'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
        }),
      ]),
    ),
    AudioGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specify the audio rendition group for this audio rendition. Specify up to one value for each audio output in your output group. This value appears in your HLS parent manifest in the EXT-X-MEDIA tag of TYPE=AUDIO, as the value for the GROUP-ID attribute. For example, if you specify "audio_aac_1" for Audio group ID, it appears in your manifest like this: #EXT-X-MEDIA:TYPE=AUDIO,GROUP-ID="audio_aac_1". Related setting: To associate the rendition group that this audio track belongs to with a video rendition, include the same value that you provide here for that video output\'s setting Audio rendition sets (audioRenditionSets).',
        }),
      ]),
    ),
    AudioRenditionSets: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'List the audio rendition groups that you want included with this video rendition. Use a comma-separated list. For example, say you want to include the audio rendition groups that have the audio group IDs "audio_aac_1" and "audio_dolby". Then you would specify this value: "audio_aac_1,audio_dolby". Related setting: The rendition groups that you include in your comma-separated list should all match values that you specify in the setting Audio group ID (AudioGroupId) for audio renditions in the same output group as this video rendition. Default behavior: If you don\'t specify anything here and for Audio group ID, MediaConvert puts each audio variant in its own audio rendition group and associates it with every video variant. Each value in your list appears in your HLS parent manifest in the EXT-X-STREAM-INF tag as the value for the AUDIO attribute. To continue the previous example, say that the file name for the child manifest for your video rendition is "amazing_video_1.m3u8". Then, in your parent manifest, each value will appear on separate lines, like this: #EXT-X-STREAM-INF:AUDIO="audio_aac_1"... amazing_video_1.m3u8 #EXT-X-STREAM-INF:AUDIO="audio_dolby"... amazing_video_1.m3u8',
        }),
      ]),
    ),
    AudioTrackType: Type.Optional(
      Type.Intersect([
        CmfcAudioTrackTypeSchema,
        Type.Any({
          description:
            "Use this setting to control the values that MediaConvert puts in your HLS parent playlist to control how the client player selects which audio track to play. The other options for this setting determine the values that MediaConvert writes for the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio variant. For more information about these attributes, see the Apple documentation article https://developer.apple.com/documentation/http_live_streaming/example_playlists_for_http_live_streaming/adding_alternate_media_to_a_playlist. Choose Alternate audio, auto select, default (ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT) to set DEFAULT=YES and AUTOSELECT=YES. Choose this value for only one variant in your output group. Choose Alternate audio, auto select, not default (ALTERNATE_AUDIO_AUTO_SELECT) to set DEFAULT=NO and AUTOSELECT=YES. Choose Alternate Audio, Not Auto Select to set DEFAULT=NO and AUTOSELECT=NO. When you don't specify a value for this setting, MediaConvert defaults to Alternate audio, auto select, default. When there is more than one variant in your output group, you must explicitly choose a value for this setting.",
        }),
      ]),
    ),
    DescriptiveVideoServiceFlag: Type.Optional(
      Type.Intersect([
        CmfcDescriptiveVideoServiceFlagSchema,
        Type.Any({
          description:
            'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
        }),
      ]),
    ),
    IFrameOnlyManifest: Type.Optional(
      Type.Intersect([
        CmfcIFrameOnlyManifestSchema,
        Type.Any({
          description:
            "Choose Include (INCLUDE) to have MediaConvert generate an HLS child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
        }),
      ]),
    ),
    KlvMetadata: Type.Optional(
      Type.Intersect([
        CmfcKlvMetadataSchema,
        Type.Any({
          description:
            'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
        }),
      ]),
    ),
    ManifestMetadataSignaling: Type.Optional(
      Type.Intersect([
        CmfcManifestMetadataSignalingSchema,
        Type.Any({
          description:
            'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
        }),
      ]),
    ),
    Scte35Esam: Type.Optional(
      Type.Intersect([
        CmfcScte35EsamSchema,
        Type.Any({
          description:
            'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
        }),
      ]),
    ),
    Scte35Source: Type.Optional(
      Type.Intersect([
        CmfcScte35SourceSchema,
        Type.Any({
          description:
            "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
        }),
      ]),
    ),
    TimedMetadata: Type.Optional(
      Type.Intersect([
        CmfcTimedMetadataSchema,
        Type.Any({
          description:
            'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
        }),
      ]),
    ),
    TimedMetadataBoxVersion: Type.Optional(
      Type.Intersect([
        CmfcTimedMetadataBoxVersionSchema,
        Type.Any({
          description:
            'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
        }),
      ]),
    ),
    TimedMetadataSchemeIdUri: Type.Optional(
      Type.Intersect([
        StringMax1000Schema,
        Type.Any({
          description:
            'Specify the event message box (eMSG) scheme ID URI (scheme_id_uri) for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. Leave blank to use the default value: https://aomedia.org/emsg/ID3 When you specify a value for ID3 metadata scheme ID URI, you must also set ID3 metadata (timedMetadata) to Passthrough.',
        }),
      ]),
    ),
    TimedMetadataValue: Type.Optional(
      Type.Intersect([
        StringMax1000Schema,
        Type.Any({
          description:
            'Specify the event message box (eMSG) value for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. When you specify a value for ID3 Metadata Value, you must also set ID3 metadata (timedMetadata) to Passthrough.',
        }),
      ]),
    ),
  },
  {
    ref: 'CmfcSettings',
    description:
      'These settings relate to the fragmented MP4 container for the segments in your CMAF outputs.',
  },
)

export type CmfcSettings = Static<typeof CmfcSettingsSchema>

export const ContainerTypeSchema = Type.Union(
  [
    Type.Literal('F4V'),
    Type.Literal('ISMV'),
    Type.Literal('M2TS'),
    Type.Literal('M3U8'),
    Type.Literal('CMFC'),
    Type.Literal('MOV'),
    Type.Literal('MP4'),
    Type.Literal('MPD'),
    Type.Literal('MXF'),
    Type.Literal('WEBM'),
    Type.Literal('RAW'),
  ],
  {
    ref: 'ContainerType',
    description:
      'Container for this output. Some containers require a container settings object. If not specified, the default object will be created.',
  },
)

export type ContainerType = Static<typeof ContainerTypeSchema>

export const F4vMoovPlacementSchema = Type.Union(
  [Type.Literal('PROGRESSIVE_DOWNLOAD'), Type.Literal('NORMAL')],
  {
    ref: 'F4vMoovPlacement',
    description:
      'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
  },
)

export type F4vMoovPlacement = Static<typeof F4vMoovPlacementSchema>

export const F4vSettingsSchema = Type.Object(
  {
    MoovPlacement: Type.Optional(
      Type.Intersect([
        F4vMoovPlacementSchema,
        Type.Any({
          description:
            'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
        }),
      ]),
    ),
  },
  { ref: 'F4vSettings', description: 'Settings for F4v container' },
)

export type F4vSettings = Static<typeof F4vSettingsSchema>

export const M2tsAudioBufferModelSchema = Type.Union([Type.Literal('DVB'), Type.Literal('ATSC')], {
  ref: 'M2tsAudioBufferModel',
  description: 'Selects between the DVB and ATSC buffer models for Dolby Digital audio.',
})

export type M2tsAudioBufferModel = Static<typeof M2tsAudioBufferModelSchema>

export const M2tsAudioDurationSchema = Type.Union(
  [Type.Literal('DEFAULT_CODEC_DURATION'), Type.Literal('MATCH_VIDEO_DURATION')],
  {
    ref: 'M2tsAudioDuration',
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
  },
)

export type M2tsAudioDuration = Static<typeof M2tsAudioDurationSchema>

export const IntegerMin32Max8182Schema = Type.Integer({
  ref: '__integerMin32Max8182',
  minimum: 32,
  maximum: 8182,
})

export type IntegerMin32Max8182 = Static<typeof IntegerMin32Max8182Schema>

export const ListOfIntegerMin32Max8182Schema = Type.Array(IntegerMin32Max8182Schema, {
  ref: '__listOf__integerMin32Max8182',
})

export type ListOfIntegerMin32Max8182 = Static<typeof ListOfIntegerMin32Max8182Schema>

export const M2tsBufferModelSchema = Type.Union([Type.Literal('MULTIPLEX'), Type.Literal('NONE')], {
  ref: 'M2tsBufferModel',
  description:
    'Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be able to play back the stream without interruptions.',
})

export type M2tsBufferModel = Static<typeof M2tsBufferModelSchema>

export const M2tsDataPtsControlSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('ALIGN_TO_VIDEO')],
  {
    ref: 'M2tsDataPtsControl',
    description:
      'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
  },
)

export type M2tsDataPtsControl = Static<typeof M2tsDataPtsControlSchema>

export const StringMin1Max256Schema = Type.String({
  ref: '__stringMin1Max256',
  minLength: 1,
  maxLength: 256,
})

export type StringMin1Max256 = Static<typeof StringMin1Max256Schema>

export const IntegerMin25Max10000Schema = Type.Integer({
  ref: '__integerMin25Max10000',
  minimum: 25,
  maximum: 10000,
})

export type IntegerMin25Max10000 = Static<typeof IntegerMin25Max10000Schema>

export const DvbNitSettingsSchema = Type.Object(
  {
    NetworkId: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description: 'The numeric value placed in the Network Information Table (NIT).',
        }),
      ]),
    ),
    NetworkName: Type.Optional(
      Type.Intersect([
        StringMin1Max256Schema,
        Type.Any({
          description:
            'The network name text placed in the network_name_descriptor inside the Network Information Table. Maximum length is 256 characters.',
        }),
      ]),
    ),
    NitInterval: Type.Optional(
      Type.Intersect([
        IntegerMin25Max10000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'DvbNitSettings',
    description:
      'Use these settings to insert a DVB Network Information Table (NIT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  },
)

export type DvbNitSettings = Static<typeof DvbNitSettingsSchema>

export const OutputSdtSchema = Type.Union(
  [
    Type.Literal('SDT_FOLLOW'),
    Type.Literal('SDT_FOLLOW_IF_PRESENT'),
    Type.Literal('SDT_MANUAL'),
    Type.Literal('SDT_NONE'),
  ],
  {
    ref: 'OutputSdt',
    description:
      'Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT information from input stream to output stream. "Follow input SDT if present" copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will enter the SDT information. "No SDT" means output stream will not contain SDT information.',
  },
)

export type OutputSdt = Static<typeof OutputSdtSchema>

export const IntegerMin25Max2000Schema = Type.Integer({
  ref: '__integerMin25Max2000',
  minimum: 25,
  maximum: 2000,
})

export type IntegerMin25Max2000 = Static<typeof IntegerMin25Max2000Schema>

export const DvbSdtSettingsSchema = Type.Object(
  {
    OutputSdt: Type.Optional(
      Type.Intersect([
        OutputSdtSchema,
        Type.Any({
          description:
            'Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT information from input stream to output stream. "Follow input SDT if present" copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will enter the SDT information. "No SDT" means output stream will not contain SDT information.',
        }),
      ]),
    ),
    SdtInterval: Type.Optional(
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
            'The service name placed in the service_descriptor in the Service Description Table. Maximum length is 256 characters.',
        }),
      ]),
    ),
    ServiceProviderName: Type.Optional(
      Type.Intersect([
        StringMin1Max256Schema,
        Type.Any({
          description:
            'The service provider name placed in the service_descriptor in the Service Description Table. Maximum length is 256 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'DvbSdtSettings',
    description:
      'Use these settings to insert a DVB Service Description Table (SDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  },
)

export type DvbSdtSettings = Static<typeof DvbSdtSettingsSchema>

export const IntegerMin1000Max30000Schema = Type.Integer({
  ref: '__integerMin1000Max30000',
  minimum: 1000,
  maximum: 30000,
})

export type IntegerMin1000Max30000 = Static<typeof IntegerMin1000Max30000Schema>

export const DvbTdtSettingsSchema = Type.Object(
  {
    TdtInterval: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max30000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'DvbTdtSettings',
    description:
      'Use these settings to insert a DVB Time and Date Table (TDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  },
)

export type DvbTdtSettings = Static<typeof DvbTdtSettingsSchema>

export const M2tsEbpAudioIntervalSchema = Type.Union(
  [Type.Literal('VIDEO_AND_FIXED_INTERVALS'), Type.Literal('VIDEO_INTERVAL')],
  {
    ref: 'M2tsEbpAudioInterval',
    description:
      'When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
  },
)

export type M2tsEbpAudioInterval = Static<typeof M2tsEbpAudioIntervalSchema>

export const M2tsEbpPlacementSchema = Type.Union(
  [Type.Literal('VIDEO_AND_AUDIO_PIDS'), Type.Literal('VIDEO_PID')],
  {
    ref: 'M2tsEbpPlacement',
    description:
      'Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
  },
)

export type M2tsEbpPlacement = Static<typeof M2tsEbpPlacementSchema>

export const M2tsEsRateInPesSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'M2tsEsRateInPes',
    description: 'Controls whether to include the ES Rate field in the PES header.',
  },
)

export type M2tsEsRateInPes = Static<typeof M2tsEsRateInPesSchema>

export const M2tsForceTsVideoEbpOrderSchema = Type.Union(
  [Type.Literal('FORCE'), Type.Literal('DEFAULT')],
  {
    ref: 'M2tsForceTsVideoEbpOrder',
    description:
      'Keep the default value (DEFAULT) unless you know that your audio EBP markers are incorrectly appearing before your video EBP markers. To correct this problem, set this value to Force (FORCE).',
  },
)

export type M2tsForceTsVideoEbpOrder = Static<typeof M2tsForceTsVideoEbpOrderSchema>

export const M2tsKlvMetadataSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('NONE')],
  {
    ref: 'M2tsKlvMetadata',
    description:
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and passes it through to the output transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  },
)

export type M2tsKlvMetadata = Static<typeof M2tsKlvMetadataSchema>

export const IntegerMin0Max500Schema = Type.Integer({
  ref: '__integerMin0Max500',
  minimum: 0,
  maximum: 500,
})

export type IntegerMin0Max500 = Static<typeof IntegerMin0Max500Schema>

export const IntegerMin0Max10000Schema = Type.Integer({
  ref: '__integerMin0Max10000',
  minimum: 0,
  maximum: 10000,
})

export type IntegerMin0Max10000 = Static<typeof IntegerMin0Max10000Schema>

export const M2tsNielsenId3Schema = Type.Union([Type.Literal('INSERT'), Type.Literal('NONE')], {
  ref: 'M2tsNielsenId3',
  description:
    'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
})

export type M2tsNielsenId3 = Static<typeof M2tsNielsenId3Schema>

export const IntegerMin0Max1000Schema = Type.Integer({
  ref: '__integerMin0Max1000',
  minimum: 0,
  maximum: 1000,
})

export type IntegerMin0Max1000 = Static<typeof IntegerMin0Max1000Schema>

export const M2tsPcrControlSchema = Type.Union(
  [Type.Literal('PCR_EVERY_PES_PACKET'), Type.Literal('CONFIGURED_PCR_PERIOD')],
  {
    ref: 'M2tsPcrControl',
    description:
      'When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same as the video or audio elementary stream.',
  },
)

export type M2tsPcrControl = Static<typeof M2tsPcrControlSchema>

export const M2tsRateModeSchema = Type.Union([Type.Literal('VBR'), Type.Literal('CBR')], {
  ref: 'M2tsRateMode',
  description:
    'When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up to that bitrate.',
})

export type M2tsRateMode = Static<typeof M2tsRateModeSchema>

export const M2tsScte35EsamSchema = Type.Object(
  {
    Scte35EsamPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the SCTE-35 stream in the transport stream generated by ESAM.',
        }),
      ]),
    ),
  },
  {
    ref: 'M2tsScte35Esam',
    description:
      'Settings for SCTE-35 signals from ESAM. Include this in your job settings to put SCTE-35 markers in your HLS and transport stream outputs at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
  },
)

export type M2tsScte35Esam = Static<typeof M2tsScte35EsamSchema>

export const M2tsScte35SourceSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('NONE')],
  {
    ref: 'M2tsScte35Source',
    description:
      "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE). Also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml). Also enable ESAM SCTE-35 (include the property scte35Esam).",
  },
)

export type M2tsScte35Source = Static<typeof M2tsScte35SourceSchema>

export const M2tsSegmentationMarkersSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('RAI_SEGSTART'),
    Type.Literal('RAI_ADAPT'),
    Type.Literal('PSI_SEGSTART'),
    Type.Literal('EBP'),
    Type.Literal('EBP_LEGACY'),
  ],
  {
    ref: 'M2tsSegmentationMarkers',
    description:
      'Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
  },
)

export type M2tsSegmentationMarkers = Static<typeof M2tsSegmentationMarkersSchema>

export const M2tsSegmentationStyleSchema = Type.Union(
  [Type.Literal('MAINTAIN_CADENCE'), Type.Literal('RESET_CADENCE')],
  {
    ref: 'M2tsSegmentationStyle',
    description:
      'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted. When a segmentation style of "reset_cadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of of $segmentation_time seconds. When a segmentation style of "maintain_cadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentation_time seconds. Note that EBP lookahead is a slight exception to this rule.',
  },
)

export type M2tsSegmentationStyle = Static<typeof M2tsSegmentationStyleSchema>

export const M2tsSettingsSchema = Type.Object(
  {
    AudioBufferModel: Type.Optional(
      Type.Intersect([
        M2tsAudioBufferModelSchema,
        Type.Any({
          description: 'Selects between the DVB and ATSC buffer models for Dolby Digital audio.',
        }),
      ]),
    ),
    AudioDuration: Type.Optional(
      Type.Intersect([
        M2tsAudioDurationSchema,
        Type.Any({
          description:
            'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
        }),
      ]),
    ),
    AudioFramesPerPes: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({ description: 'The number of audio frames to insert for each PES packet.' }),
      ]),
    ),
    AudioPids: Type.Optional(
      Type.Intersect([
        ListOfIntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Specify the packet identifiers (PIDs) for any elementary audio streams you include in this output. Specify multiple PIDs as a JSON array. Default is the range 482-492.',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify the output bitrate of the transport stream in bits per second. Setting to 0 lets the muxer automatically determine the appropriate bitrate. Other common values are 3750000, 7500000, and 15000000.',
        }),
      ]),
    ),
    BufferModel: Type.Optional(
      Type.Intersect([
        M2tsBufferModelSchema,
        Type.Any({
          description:
            'Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be able to play back the stream without interruptions.',
        }),
      ]),
    ),
    DataPTSControl: Type.Optional(
      Type.Intersect([
        M2tsDataPtsControlSchema,
        Type.Any({
          description:
            'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
        }),
      ]),
    ),
    DvbNitSettings: Type.Optional(
      Type.Intersect([
        DvbNitSettingsSchema,
        Type.Any({
          description:
            'Use these settings to insert a DVB Network Information Table (NIT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
        }),
      ]),
    ),
    DvbSdtSettings: Type.Optional(
      Type.Intersect([
        DvbSdtSettingsSchema,
        Type.Any({
          description:
            'Use these settings to insert a DVB Service Description Table (SDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
        }),
      ]),
    ),
    DvbSubPids: Type.Optional(
      Type.Intersect([
        ListOfIntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Specify the packet identifiers (PIDs) for DVB subtitle data included in this output. Specify multiple PIDs as a JSON array. Default is the range 460-479.',
        }),
      ]),
    ),
    DvbTdtSettings: Type.Optional(
      Type.Intersect([
        DvbTdtSettingsSchema,
        Type.Any({
          description:
            'Use these settings to insert a DVB Time and Date Table (TDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
        }),
      ]),
    ),
    DvbTeletextPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Specify the packet identifier (PID) for DVB teletext data you include in this output. Default is 499.',
        }),
      ]),
    ),
    EbpAudioInterval: Type.Optional(
      Type.Intersect([
        M2tsEbpAudioIntervalSchema,
        Type.Any({
          description:
            'When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
        }),
      ]),
    ),
    EbpPlacement: Type.Optional(
      Type.Intersect([
        M2tsEbpPlacementSchema,
        Type.Any({
          description:
            'Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
        }),
      ]),
    ),
    EsRateInPes: Type.Optional(
      Type.Intersect([
        M2tsEsRateInPesSchema,
        Type.Any({
          description: 'Controls whether to include the ES Rate field in the PES header.',
        }),
      ]),
    ),
    ForceTsVideoEbpOrder: Type.Optional(
      Type.Intersect([
        M2tsForceTsVideoEbpOrderSchema,
        Type.Any({
          description:
            'Keep the default value (DEFAULT) unless you know that your audio EBP markers are incorrectly appearing before your video EBP markers. To correct this problem, set this value to Force (FORCE).',
        }),
      ]),
    ),
    FragmentTime: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description: 'The length, in seconds, of each fragment. Only used with EBP markers.',
        }),
      ]),
    ),
    KlvMetadata: Type.Optional(
      Type.Intersect([
        M2tsKlvMetadataSchema,
        Type.Any({
          description:
            'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and passes it through to the output transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
        }),
      ]),
    ),
    MaxPcrInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max500Schema,
        Type.Any({
          description:
            'Specify the maximum time, in milliseconds, between Program Clock References (PCRs) inserted into the transport stream.',
        }),
      ]),
    ),
    MinEbpInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max10000Schema,
        Type.Any({
          description:
            'When set, enforces that Encoder Boundary Points do not come within the specified time interval of each other by looking ahead at input video. If another EBP is going to come in within the specified time interval, the current EBP is not emitted, and the segment is "stretched" to the next marker. The lookahead value does not add latency to the system. The Live Event must be configured elsewhere to create sufficient latency to make the lookahead accurate.',
        }),
      ]),
    ),
    NielsenId3: Type.Optional(
      Type.Intersect([
        M2tsNielsenId3Schema,
        Type.Any({
          description:
            'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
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
            'The number of milliseconds between instances of this table in the output transport stream.',
        }),
      ]),
    ),
    PcrControl: Type.Optional(
      Type.Intersect([
        M2tsPcrControlSchema,
        Type.Any({
          description:
            'When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same as the video or audio elementary stream.',
        }),
      ]),
    ),
    PcrPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Specify the packet identifier (PID) for the program clock reference (PCR) in this output. If you do not specify a value, the service will use the value for Video PID (VideoPid).',
        }),
      ]),
    ),
    PmtInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000Schema,
        Type.Any({
          description:
            'Specify the number of milliseconds between instances of the program map table (PMT) in the output transport stream.',
        }),
      ]),
    ),
    PmtPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Specify the packet identifier (PID) for the program map table (PMT) itself. Default is 480.',
        }),
      ]),
    ),
    PrivateMetadataPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Specify the packet identifier (PID) of the private metadata stream. Default is 503.',
        }),
      ]),
    ),
    ProgramNumber: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description:
            'Use Program number (programNumber) to specify the program number used in the program map table (PMT) for this output. Default is 1. Program numbers and program map tables are parts of MPEG-2 transport stream containers, used for organizing data.',
        }),
      ]),
    ),
    RateMode: Type.Optional(
      Type.Intersect([
        M2tsRateModeSchema,
        Type.Any({
          description:
            'When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up to that bitrate.',
        }),
      ]),
    ),
    Scte35Esam: Type.Optional(
      Type.Intersect([
        M2tsScte35EsamSchema,
        Type.Any({
          description:
            'Include this in your job settings to put SCTE-35 markers in your HLS and transport stream outputs at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
        }),
      ]),
    ),
    Scte35Pid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Specify the packet identifier (PID) of the SCTE-35 stream in the transport stream.',
        }),
      ]),
    ),
    Scte35Source: Type.Optional(
      Type.Intersect([
        M2tsScte35SourceSchema,
        Type.Any({
          description:
            "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE). Also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml). Also enable ESAM SCTE-35 (include the property scte35Esam).",
        }),
      ]),
    ),
    SegmentationMarkers: Type.Optional(
      Type.Intersect([
        M2tsSegmentationMarkersSchema,
        Type.Any({
          description:
            'Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
        }),
      ]),
    ),
    SegmentationStyle: Type.Optional(
      Type.Intersect([
        M2tsSegmentationStyleSchema,
        Type.Any({
          description:
            'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted. When a segmentation style of "reset_cadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of of $segmentation_time seconds. When a segmentation style of "maintain_cadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentation_time seconds. Note that EBP lookahead is a slight exception to this rule.',
        }),
      ]),
    ),
    SegmentationTime: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description:
            'Specify the length, in seconds, of each segment. Required unless markers is set to _none_.',
        }),
      ]),
    ),
    TimedMetadataPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the ID3 metadata stream in the transport stream.',
        }),
      ]),
    ),
    TransportStreamId: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description:
            'Specify the ID for the transport stream itself in the program map table for this output. Transport stream IDs and program map tables are parts of MPEG-2 transport stream containers, used for organizing data.',
        }),
      ]),
    ),
    VideoPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Specify the packet identifier (PID) of the elementary video stream in the transport stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'M2tsSettings',
    description:
      "MPEG-2 TS container settings. These apply to outputs in a File output group when the output's container (ContainerType) is MPEG-2 Transport Stream (M2TS). In these assets, data is organized by the program map table (PMT). Each transport stream program contains subsets of data, including audio, video, and metadata. Each of these subsets of data has a numerical label called a packet identifier (PID). Each transport stream program corresponds to one MediaConvert output. The PMT lists the types of data in a program along with their PID. Downstream systems and players use the program map table to look up the PID for each type of data it accesses and then uses the PIDs to locate specific data within the asset.",
  },
)

export type M2tsSettings = Static<typeof M2tsSettingsSchema>

export const M3u8AudioDurationSchema = Type.Union(
  [Type.Literal('DEFAULT_CODEC_DURATION'), Type.Literal('MATCH_VIDEO_DURATION')],
  {
    ref: 'M3u8AudioDuration',
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
  },
)

export type M3u8AudioDuration = Static<typeof M3u8AudioDurationSchema>

export const M3u8DataPtsControlSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('ALIGN_TO_VIDEO')],
  {
    ref: 'M3u8DataPtsControl',
    description:
      'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
  },
)

export type M3u8DataPtsControl = Static<typeof M3u8DataPtsControlSchema>

export const M3u8NielsenId3Schema = Type.Union([Type.Literal('INSERT'), Type.Literal('NONE')], {
  ref: 'M3u8NielsenId3',
  description:
    'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
})

export type M3u8NielsenId3 = Static<typeof M3u8NielsenId3Schema>

export const M3u8PcrControlSchema = Type.Union(
  [Type.Literal('PCR_EVERY_PES_PACKET'), Type.Literal('CONFIGURED_PCR_PERIOD')],
  {
    ref: 'M3u8PcrControl',
    description:
      'When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
  },
)

export type M3u8PcrControl = Static<typeof M3u8PcrControlSchema>

export const M3u8Scte35SourceSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('NONE')],
  {
    ref: 'M3u8Scte35Source',
    description:
      "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE) if you don't want manifest conditioning. Choose Passthrough (PASSTHROUGH) and choose Ad markers (adMarkers) if you do want manifest conditioning. In both cases, also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml).",
  },
)

export type M3u8Scte35Source = Static<typeof M3u8Scte35SourceSchema>

export const TimedMetadataSchema = Type.Union([Type.Literal('PASSTHROUGH'), Type.Literal('NONE')], {
  ref: 'TimedMetadata',
  description:
    'Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH) to include ID3 metadata in this output. This includes ID3 metadata from the following features: ID3 timestamp period (timedMetadataId3Period), and Custom ID3 metadata inserter (timedMetadataInsertion). To exclude this ID3 metadata in this output: set ID3 metadata to None (NONE) or leave blank.',
})

export type TimedMetadata = Static<typeof TimedMetadataSchema>

export const M3u8SettingsSchema = Type.Object(
  {
    AudioDuration: Type.Optional(
      Type.Intersect([
        M3u8AudioDurationSchema,
        Type.Any({
          description:
            'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
        }),
      ]),
    ),
    AudioFramesPerPes: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({ description: 'The number of audio frames to insert for each PES packet.' }),
      ]),
    ),
    AudioPids: Type.Optional(
      Type.Intersect([
        ListOfIntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation.',
        }),
      ]),
    ),
    DataPTSControl: Type.Optional(
      Type.Intersect([
        M3u8DataPtsControlSchema,
        Type.Any({
          description:
            'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
        }),
      ]),
    ),
    MaxPcrInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max500Schema,
        Type.Any({
          description:
            'Specify the maximum time, in milliseconds, between Program Clock References (PCRs) inserted into the transport stream.',
        }),
      ]),
    ),
    NielsenId3: Type.Optional(
      Type.Intersect([
        M3u8NielsenId3Schema,
        Type.Any({
          description:
            'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
        }),
      ]),
    ),
    PatInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream.',
        }),
      ]),
    ),
    PcrControl: Type.Optional(
      Type.Intersect([
        M3u8PcrControlSchema,
        Type.Any({
          description:
            'When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
        }),
      ]),
    ),
    PcrPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID.',
        }),
      ]),
    ),
    PmtInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream.',
        }),
      ]),
    ),
    PmtPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream.',
        }),
      ]),
    ),
    PrivateMetadataPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the private metadata stream in the transport stream.',
        }),
      ]),
    ),
    ProgramNumber: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description: 'The value of the program number field in the Program Map Table.',
        }),
      ]),
    ),
    Scte35Pid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description: 'Packet Identifier (PID) of the SCTE-35 stream in the transport stream.',
        }),
      ]),
    ),
    Scte35Source: Type.Optional(
      Type.Intersect([
        M3u8Scte35SourceSchema,
        Type.Any({
          description:
            "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE) if you don't want manifest conditioning. Choose Passthrough (PASSTHROUGH) and choose Ad markers (adMarkers) if you do want manifest conditioning. In both cases, also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml).",
        }),
      ]),
    ),
    TimedMetadata: Type.Optional(
      Type.Intersect([
        TimedMetadataSchema,
        Type.Any({
          description:
            'Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH) to include ID3 metadata in this output. This includes ID3 metadata from the following features: ID3 timestamp period (timedMetadataId3Period), and Custom ID3 metadata inserter (timedMetadataInsertion). To exclude this ID3 metadata in this output: set ID3 metadata to None (NONE) or leave blank.',
        }),
      ]),
    ),
    TimedMetadataPid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the ID3 metadata stream in the transport stream.',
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
        IntegerMin32Max8182Schema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the elementary video stream in the transport stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'M3u8Settings',
    description:
      'These settings relate to the MPEG-2 transport stream (MPEG2-TS) container for the MPEG2-TS segments in your HLS outputs.',
  },
)

export type M3u8Settings = Static<typeof M3u8SettingsSchema>

export const MovClapAtomSchema = Type.Union([Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')], {
  ref: 'MovClapAtom',
  description: "When enabled, include 'clap' atom if appropriate for the video output settings.",
})

export type MovClapAtom = Static<typeof MovClapAtomSchema>

export const MovCslgAtomSchema = Type.Union([Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')], {
  ref: 'MovCslgAtom',
  description:
    "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
})

export type MovCslgAtom = Static<typeof MovCslgAtomSchema>

export const MovMpeg2FourCCControlSchema = Type.Union(
  [Type.Literal('XDCAM'), Type.Literal('MPEG')],
  {
    ref: 'MovMpeg2FourCCControl',
    description:
      'When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes. This increases compatibility with Apple editors and players, but may decrease compatibility with other players. Only applicable when the video codec is MPEG2.',
  },
)

export type MovMpeg2FourCCControl = Static<typeof MovMpeg2FourCCControlSchema>

export const MovPaddingControlSchema = Type.Union([Type.Literal('OMNEON'), Type.Literal('NONE')], {
  ref: 'MovPaddingControl',
  description:
    "Unless you need Omneon compatibility: Keep the default value, None. To make this output compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the 'elst' edit list atom. Note that this might cause file rejections when a recipient of the output file doesn't expect this extra padding.",
})

export type MovPaddingControl = Static<typeof MovPaddingControlSchema>

export const MovReferenceSchema = Type.Union(
  [Type.Literal('SELF_CONTAINED'), Type.Literal('EXTERNAL')],
  {
    ref: 'MovReference',
    description: 'Always keep the default value (SELF_CONTAINED) for this setting.',
  },
)

export type MovReference = Static<typeof MovReferenceSchema>

export const MovSettingsSchema = Type.Object(
  {
    ClapAtom: Type.Optional(
      Type.Intersect([
        MovClapAtomSchema,
        Type.Any({
          description:
            "When enabled, include 'clap' atom if appropriate for the video output settings.",
        }),
      ]),
    ),
    CslgAtom: Type.Optional(
      Type.Intersect([
        MovCslgAtomSchema,
        Type.Any({
          description:
            "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
        }),
      ]),
    ),
    Mpeg2FourCCControl: Type.Optional(
      Type.Intersect([
        MovMpeg2FourCCControlSchema,
        Type.Any({
          description:
            'When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes. This increases compatibility with Apple editors and players, but may decrease compatibility with other players. Only applicable when the video codec is MPEG2.',
        }),
      ]),
    ),
    PaddingControl: Type.Optional(
      Type.Intersect([
        MovPaddingControlSchema,
        Type.Any({
          description:
            "Unless you need Omneon compatibility: Keep the default value, None. To make this output compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the 'elst' edit list atom. Note that this might cause file rejections when a recipient of the output file doesn't expect this extra padding.",
        }),
      ]),
    ),
    Reference: Type.Optional(
      Type.Intersect([
        MovReferenceSchema,
        Type.Any({
          description: 'Always keep the default value (SELF_CONTAINED) for this setting.',
        }),
      ]),
    ),
  },
  {
    ref: 'MovSettings',
    description: 'These settings relate to your QuickTime MOV output container.',
  },
)

export type MovSettings = Static<typeof MovSettingsSchema>

export const Mp4CslgAtomSchema = Type.Union([Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')], {
  ref: 'Mp4CslgAtom',
  description:
    "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
})

export type Mp4CslgAtom = Static<typeof Mp4CslgAtomSchema>

export const IntegerMin0Max1Schema = Type.Integer({
  ref: '__integerMin0Max1',
  minimum: 0,
  maximum: 1,
})

export type IntegerMin0Max1 = Static<typeof IntegerMin0Max1Schema>

export const Mp4FreeSpaceBoxSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'Mp4FreeSpaceBox',
    description: 'Inserts a free-space box immediately after the moov box.',
  },
)

export type Mp4FreeSpaceBox = Static<typeof Mp4FreeSpaceBoxSchema>

export const Mp4MoovPlacementSchema = Type.Union(
  [Type.Literal('PROGRESSIVE_DOWNLOAD'), Type.Literal('NORMAL')],
  {
    ref: 'Mp4MoovPlacement',
    description:
      'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
  },
)

export type Mp4MoovPlacement = Static<typeof Mp4MoovPlacementSchema>

export const Mp4SettingsSchema = Type.Object(
  {
    AudioDuration: Type.Optional(
      Type.Intersect([
        CmfcAudioDurationSchema,
        Type.Any({
          description:
            'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
        }),
      ]),
    ),
    CslgAtom: Type.Optional(
      Type.Intersect([
        Mp4CslgAtomSchema,
        Type.Any({
          description:
            "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
        }),
      ]),
    ),
    CttsVersion: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1Schema,
        Type.Any({
          description:
            'Ignore this setting unless compliance to the CTTS box version specification matters in your workflow. Specify a value of 1 to set your CTTS box version to 1 and make your output compliant with the specification. When you specify a value of 1, you must also set CSLG atom (cslgAtom) to the value INCLUDE. Keep the default value 0 to set your CTTS box version to 0. This can provide backward compatibility for some players and packagers.',
        }),
      ]),
    ),
    FreeSpaceBox: Type.Optional(
      Type.Intersect([
        Mp4FreeSpaceBoxSchema,
        Type.Any({ description: 'Inserts a free-space box immediately after the moov box.' }),
      ]),
    ),
    MoovPlacement: Type.Optional(
      Type.Intersect([
        Mp4MoovPlacementSchema,
        Type.Any({
          description:
            'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
        }),
      ]),
    ),
    Mp4MajorBrand: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Overrides the "Major Brand" field in the output file. Usually not necessary to specify.',
        }),
      ]),
    ),
  },
  {
    ref: 'Mp4Settings',
    description:
      'These settings relate to your MP4 output container. You can create audio only outputs with this container. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/supported-codecs-containers-audio-only.html#output-codecs-and-containers-supported-for-audio-only.',
  },
)

export type Mp4Settings = Static<typeof Mp4SettingsSchema>

export const MpdAccessibilityCaptionHintsSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'MpdAccessibilityCaptionHints',
    description:
      'Optional. Choose Include (INCLUDE) to have MediaConvert mark up your DASH manifest with <Accessibility> elements for embedded 608 captions. This markup isn\'t generally required, but some video players require it to discover and play embedded 608 captions. Keep the default value, Exclude (EXCLUDE), to leave these elements out. When you enable this setting, this is the markup that MediaConvert includes in your manifest: <Accessibility schemeIdUri="urn:scte:dash:cc:cea-608:2015" value="CC1=eng"/>',
  },
)

export type MpdAccessibilityCaptionHints = Static<typeof MpdAccessibilityCaptionHintsSchema>

export const MpdAudioDurationSchema = Type.Union(
  [Type.Literal('DEFAULT_CODEC_DURATION'), Type.Literal('MATCH_VIDEO_DURATION')],
  {
    ref: 'MpdAudioDuration',
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
  },
)

export type MpdAudioDuration = Static<typeof MpdAudioDurationSchema>

export const MpdCaptionContainerTypeSchema = Type.Union(
  [Type.Literal('RAW'), Type.Literal('FRAGMENTED_MP4')],
  {
    ref: 'MpdCaptionContainerType',
    description:
      'Use this setting only in DASH output groups that include sidecar TTML or IMSC captions. You specify sidecar captions in a separate output from your audio and video. Choose Raw (RAW) for captions in a single XML file in a raw container. Choose Fragmented MPEG-4 (FRAGMENTED_MP4) for captions in XML format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from your video and audio fragmented MP4 files.',
  },
)

export type MpdCaptionContainerType = Static<typeof MpdCaptionContainerTypeSchema>

export const MpdKlvMetadataSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('PASSTHROUGH')],
  {
    ref: 'MpdKlvMetadata',
    description:
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  },
)

export type MpdKlvMetadata = Static<typeof MpdKlvMetadataSchema>

export const MpdManifestMetadataSignalingSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'MpdManifestMetadataSignaling',
    description:
      'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
  },
)

export type MpdManifestMetadataSignaling = Static<typeof MpdManifestMetadataSignalingSchema>

export const MpdScte35EsamSchema = Type.Union([Type.Literal('INSERT'), Type.Literal('NONE')], {
  ref: 'MpdScte35Esam',
  description:
    'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
})

export type MpdScte35Esam = Static<typeof MpdScte35EsamSchema>

export const MpdScte35SourceSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('NONE')],
  {
    ref: 'MpdScte35Source',
    description:
      "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
  },
)

export type MpdScte35Source = Static<typeof MpdScte35SourceSchema>

export const MpdTimedMetadataSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('NONE')],
  {
    ref: 'MpdTimedMetadata',
    description:
      'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
  },
)

export type MpdTimedMetadata = Static<typeof MpdTimedMetadataSchema>

export const MpdTimedMetadataBoxVersionSchema = Type.Union(
  [Type.Literal('VERSION_0'), Type.Literal('VERSION_1')],
  {
    ref: 'MpdTimedMetadataBoxVersion',
    description:
      'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
  },
)

export type MpdTimedMetadataBoxVersion = Static<typeof MpdTimedMetadataBoxVersionSchema>

export const MpdSettingsSchema = Type.Object(
  {
    AccessibilityCaptionHints: Type.Optional(
      Type.Intersect([
        MpdAccessibilityCaptionHintsSchema,
        Type.Any({
          description:
            'Optional. Choose Include (INCLUDE) to have MediaConvert mark up your DASH manifest with <Accessibility> elements for embedded 608 captions. This markup isn\'t generally required, but some video players require it to discover and play embedded 608 captions. Keep the default value, Exclude (EXCLUDE), to leave these elements out. When you enable this setting, this is the markup that MediaConvert includes in your manifest: <Accessibility schemeIdUri="urn:scte:dash:cc:cea-608:2015" value="CC1=eng"/>',
        }),
      ]),
    ),
    AudioDuration: Type.Optional(
      Type.Intersect([
        MpdAudioDurationSchema,
        Type.Any({
          description:
            'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
        }),
      ]),
    ),
    CaptionContainerType: Type.Optional(
      Type.Intersect([
        MpdCaptionContainerTypeSchema,
        Type.Any({
          description:
            'Use this setting only in DASH output groups that include sidecar TTML or IMSC captions. You specify sidecar captions in a separate output from your audio and video. Choose Raw (RAW) for captions in a single XML file in a raw container. Choose Fragmented MPEG-4 (FRAGMENTED_MP4) for captions in XML format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from your video and audio fragmented MP4 files.',
        }),
      ]),
    ),
    KlvMetadata: Type.Optional(
      Type.Intersect([
        MpdKlvMetadataSchema,
        Type.Any({
          description:
            'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
        }),
      ]),
    ),
    ManifestMetadataSignaling: Type.Optional(
      Type.Intersect([
        MpdManifestMetadataSignalingSchema,
        Type.Any({
          description:
            'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
        }),
      ]),
    ),
    Scte35Esam: Type.Optional(
      Type.Intersect([
        MpdScte35EsamSchema,
        Type.Any({
          description:
            'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
        }),
      ]),
    ),
    Scte35Source: Type.Optional(
      Type.Intersect([
        MpdScte35SourceSchema,
        Type.Any({
          description:
            "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
        }),
      ]),
    ),
    TimedMetadata: Type.Optional(
      Type.Intersect([
        MpdTimedMetadataSchema,
        Type.Any({
          description:
            'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
        }),
      ]),
    ),
    TimedMetadataBoxVersion: Type.Optional(
      Type.Intersect([
        MpdTimedMetadataBoxVersionSchema,
        Type.Any({
          description:
            'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
        }),
      ]),
    ),
    TimedMetadataSchemeIdUri: Type.Optional(
      Type.Intersect([
        StringMax1000Schema,
        Type.Any({
          description:
            'Specify the event message box (eMSG) scheme ID URI (scheme_id_uri) for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. Leave blank to use the default value: https://aomedia.org/emsg/ID3 When you specify a value for ID3 metadata scheme ID URI, you must also set ID3 metadata (timedMetadata) to Passthrough.',
        }),
      ]),
    ),
    TimedMetadataValue: Type.Optional(
      Type.Intersect([
        StringMax1000Schema,
        Type.Any({
          description:
            'Specify the event message box (eMSG) value for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. When you specify a value for ID3 Metadata Value, you must also set ID3 metadata (timedMetadata) to Passthrough.',
        }),
      ]),
    ),
  },
  {
    ref: 'MpdSettings',
    description:
      'These settings relate to the fragmented MP4 container for the segments in your DASH outputs.',
  },
)

export type MpdSettings = Static<typeof MpdSettingsSchema>

export const MxfAfdSignalingSchema = Type.Union(
  [Type.Literal('NO_COPY'), Type.Literal('COPY_FROM_VIDEO')],
  {
    ref: 'MxfAfdSignaling',
    description:
      "Optional. When you have AFD signaling set up in your output video stream, use this setting to choose whether to also include it in the MXF wrapper. Choose Don't copy (NO_COPY) to exclude AFD signaling from the MXF wrapper. Choose Copy from video stream (COPY_FROM_VIDEO) to copy the AFD values from the video stream for this output to the MXF wrapper. Regardless of which option you choose, the AFD values remain in the video stream. Related settings: To set up your output to include or exclude AFD values, see AfdSignaling, under VideoDescription. On the console, find AFD signaling under the output's video encoding settings.",
  },
)

export type MxfAfdSignaling = Static<typeof MxfAfdSignalingSchema>

export const MxfProfileSchema = Type.Union(
  [Type.Literal('D_10'), Type.Literal('XDCAM'), Type.Literal('OP1A'), Type.Literal('XAVC')],
  {
    ref: 'MxfProfile',
    description:
      'Specify the MXF profile, also called shim, for this output. When you choose Auto, MediaConvert chooses a profile based on the video codec and resolution. For a list of codecs supported with each MXF profile, see https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html. For more information about the automatic selection behavior, see https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.',
  },
)

export type MxfProfile = Static<typeof MxfProfileSchema>

export const MxfXavcDurationModeSchema = Type.Union(
  [Type.Literal('ALLOW_ANY_DURATION'), Type.Literal('DROP_FRAMES_FOR_COMPLIANCE')],
  {
    ref: 'MxfXavcDurationMode',
    description:
      'To create an output that complies with the XAVC file format guidelines for interoperability, keep the default value, Drop frames for compliance (DROP_FRAMES_FOR_COMPLIANCE). To include all frames from your input in this output, keep the default setting, Allow any duration (ALLOW_ANY_DURATION). The number of frames that MediaConvert excludes when you set this to Drop frames for compliance depends on the output frame rate and duration.',
  },
)

export type MxfXavcDurationMode = Static<typeof MxfXavcDurationModeSchema>

export const MxfXavcProfileSettingsSchema = Type.Object(
  {
    DurationMode: Type.Optional(
      Type.Intersect([
        MxfXavcDurationModeSchema,
        Type.Any({
          description:
            'To create an output that complies with the XAVC file format guidelines for interoperability, keep the default value, Drop frames for compliance (DROP_FRAMES_FOR_COMPLIANCE). To include all frames from your input in this output, keep the default setting, Allow any duration (ALLOW_ANY_DURATION). The number of frames that MediaConvert excludes when you set this to Drop frames for compliance depends on the output frame rate and duration.',
        }),
      ]),
    ),
    MaxAncDataSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Specify a value for this setting only for outputs that you set up with one of these two XAVC profiles: XAVC HD Intra CBG (XAVC_HD_INTRA_CBG) or XAVC 4K Intra CBG (XAVC_4K_INTRA_CBG). Specify the amount of space in each frame that the service reserves for ancillary data, such as teletext captions. The default value for this setting is 1492 bytes per frame. This should be sufficient to prevent overflow unless you have multiple pages of teletext captions data. If you have a large amount of teletext data, specify a larger number.',
        }),
      ]),
    ),
  },
  {
    ref: 'MxfXavcProfileSettings',
    description:
      'Specify the XAVC profile settings for MXF outputs when you set your MXF profile to XAVC.',
  },
)

export type MxfXavcProfileSettings = Static<typeof MxfXavcProfileSettingsSchema>

export const MxfSettingsSchema = Type.Object(
  {
    AfdSignaling: Type.Optional(
      Type.Intersect([
        MxfAfdSignalingSchema,
        Type.Any({
          description:
            "Optional. When you have AFD signaling set up in your output video stream, use this setting to choose whether to also include it in the MXF wrapper. Choose Don't copy (NO_COPY) to exclude AFD signaling from the MXF wrapper. Choose Copy from video stream (COPY_FROM_VIDEO) to copy the AFD values from the video stream for this output to the MXF wrapper. Regardless of which option you choose, the AFD values remain in the video stream. Related settings: To set up your output to include or exclude AFD values, see AfdSignaling, under VideoDescription. On the console, find AFD signaling under the output's video encoding settings.",
        }),
      ]),
    ),
    Profile: Type.Optional(
      Type.Intersect([
        MxfProfileSchema,
        Type.Any({
          description:
            'Specify the MXF profile, also called shim, for this output. When you choose Auto, MediaConvert chooses a profile based on the video codec and resolution. For a list of codecs supported with each MXF profile, see https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html. For more information about the automatic selection behavior, see https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.',
        }),
      ]),
    ),
    XavcProfileSettings: Type.Optional(
      Type.Intersect([
        MxfXavcProfileSettingsSchema,
        Type.Any({
          description:
            'Specify the XAVC profile settings for MXF outputs when you set your MXF profile to XAVC.',
        }),
      ]),
    ),
  },
  { ref: 'MxfSettings', description: 'These settings relate to your MXF output container.' },
)

export type MxfSettings = Static<typeof MxfSettingsSchema>

export const ContainerSettingsSchema = Type.Object(
  {
    CmfcSettings: Type.Optional(
      Type.Intersect([
        CmfcSettingsSchema,
        Type.Any({
          description:
            'These settings relate to the fragmented MP4 container for the segments in your CMAF outputs.',
        }),
      ]),
    ),
    Container: Type.Optional(
      Type.Intersect([
        ContainerTypeSchema,
        Type.Any({
          description:
            'Container for this output. Some containers require a container settings object. If not specified, the default object will be created.',
        }),
      ]),
    ),
    F4vSettings: Type.Optional(
      Type.Intersect([F4vSettingsSchema, Type.Any({ description: 'Settings for F4v container' })]),
    ),
    M2tsSettings: Type.Optional(
      Type.Intersect([
        M2tsSettingsSchema,
        Type.Any({
          description:
            "MPEG-2 TS container settings. These apply to outputs in a File output group when the output's container (ContainerType) is MPEG-2 Transport Stream (M2TS). In these assets, data is organized by the program map table (PMT). Each transport stream program contains subsets of data, including audio, video, and metadata. Each of these subsets of data has a numerical label called a packet identifier (PID). Each transport stream program corresponds to one MediaConvert output. The PMT lists the types of data in a program along with their PID. Downstream systems and players use the program map table to look up the PID for each type of data it accesses and then uses the PIDs to locate specific data within the asset.",
        }),
      ]),
    ),
    M3u8Settings: Type.Optional(
      Type.Intersect([
        M3u8SettingsSchema,
        Type.Any({
          description:
            'These settings relate to the MPEG-2 transport stream (MPEG2-TS) container for the MPEG2-TS segments in your HLS outputs.',
        }),
      ]),
    ),
    MovSettings: Type.Optional(
      Type.Intersect([
        MovSettingsSchema,
        Type.Any({ description: 'These settings relate to your QuickTime MOV output container.' }),
      ]),
    ),
    Mp4Settings: Type.Optional(
      Type.Intersect([
        Mp4SettingsSchema,
        Type.Any({
          description:
            'These settings relate to your MP4 output container. You can create audio only outputs with this container. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/supported-codecs-containers-audio-only.html#output-codecs-and-containers-supported-for-audio-only.',
        }),
      ]),
    ),
    MpdSettings: Type.Optional(
      Type.Intersect([
        MpdSettingsSchema,
        Type.Any({
          description:
            'These settings relate to the fragmented MP4 container for the segments in your DASH outputs.',
        }),
      ]),
    ),
    MxfSettings: Type.Optional(
      Type.Intersect([
        MxfSettingsSchema,
        Type.Any({ description: 'These settings relate to your MXF output container.' }),
      ]),
    ),
  },
  { ref: 'ContainerSettings', description: 'Container specific settings.' },
)

export type ContainerSettings = Static<typeof ContainerSettingsSchema>

export const HlsAudioOnlyContainerSchema = Type.Union(
  [Type.Literal('AUTOMATIC'), Type.Literal('M2TS')],
  {
    ref: 'HlsAudioOnlyContainer',
    description:
      'Use this setting only in audio-only outputs. Choose MPEG-2 Transport Stream (M2TS) to create a file in an MPEG2-TS container. Keep the default value Automatic (AUTOMATIC) to create a raw audio-only file with no container. Regardless of the value that you specify here, if this output has video, the service will place outputs into an MPEG2-TS container.',
  },
)

export type HlsAudioOnlyContainer = Static<typeof HlsAudioOnlyContainerSchema>

export const HlsAudioTrackTypeSchema = Type.Union(
  [
    Type.Literal('ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT'),
    Type.Literal('ALTERNATE_AUDIO_AUTO_SELECT'),
    Type.Literal('ALTERNATE_AUDIO_NOT_AUTO_SELECT'),
    Type.Literal('AUDIO_ONLY_VARIANT_STREAM'),
  ],
  {
    ref: 'HlsAudioTrackType',
    description:
      'Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES Alternate Audio, not Auto Select Alternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
  },
)

export type HlsAudioTrackType = Static<typeof HlsAudioTrackTypeSchema>

export const HlsDescriptiveVideoServiceFlagSchema = Type.Union(
  [Type.Literal('DONT_FLAG'), Type.Literal('FLAG')],
  {
    ref: 'HlsDescriptiveVideoServiceFlag',
    description:
      'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
  },
)

export type HlsDescriptiveVideoServiceFlag = Static<typeof HlsDescriptiveVideoServiceFlagSchema>

export const HlsIFrameOnlyManifestSchema = Type.Union(
  [Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')],
  {
    ref: 'HlsIFrameOnlyManifest',
    description:
      "Choose Include (INCLUDE) to have MediaConvert generate a child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
  },
)

export type HlsIFrameOnlyManifest = Static<typeof HlsIFrameOnlyManifestSchema>

export const HlsSettingsSchema = Type.Object(
  {
    AudioGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the group to which the audio rendition belongs.' }),
      ]),
    ),
    AudioOnlyContainer: Type.Optional(
      Type.Intersect([
        HlsAudioOnlyContainerSchema,
        Type.Any({
          description:
            'Use this setting only in audio-only outputs. Choose MPEG-2 Transport Stream (M2TS) to create a file in an MPEG2-TS container. Keep the default value Automatic (AUTOMATIC) to create an audio-only file in a raw container. Regardless of the value that you specify here, if this output has video, the service will place the output into an MPEG2-TS container.',
        }),
      ]),
    ),
    AudioRenditionSets: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
        }),
      ]),
    ),
    AudioTrackType: Type.Optional(
      Type.Intersect([
        HlsAudioTrackTypeSchema,
        Type.Any({
          description:
            'Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES Alternate Audio, not Auto Select Alternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
        }),
      ]),
    ),
    DescriptiveVideoServiceFlag: Type.Optional(
      Type.Intersect([
        HlsDescriptiveVideoServiceFlagSchema,
        Type.Any({
          description:
            'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
        }),
      ]),
    ),
    IFrameOnlyManifest: Type.Optional(
      Type.Intersect([
        HlsIFrameOnlyManifestSchema,
        Type.Any({
          description:
            "Choose Include (INCLUDE) to have MediaConvert generate a child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
        }),
      ]),
    ),
    SegmentModifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Use this setting to add an identifying string to the filename of each segment. The service adds this string between the name modifier and segment index number. You can use format identifiers in the string. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/using-variables-in-your-job-settings.html',
        }),
      ]),
    ),
  },
  { ref: 'HlsSettings', description: 'Settings for HLS output groups' },
)

export type HlsSettings = Static<typeof HlsSettingsSchema>

export const OutputSettingsSchema = Type.Object(
  {
    HlsSettings: Type.Optional(
      Type.Intersect([
        HlsSettingsSchema,
        Type.Any({ description: 'Settings for HLS output groups' }),
      ]),
    ),
  },
  { ref: 'OutputSettings', description: 'Specific settings for this type of output.' },
)

export type OutputSettings = Static<typeof OutputSettingsSchema>

export const StringMin0Schema = Type.String({ ref: '__stringMin0', minLength: 0 })

export type StringMin0 = Static<typeof StringMin0Schema>

export const AfdSignalingSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('AUTO'), Type.Literal('FIXED')],
  {
    ref: 'AfdSignaling',
    description:
      'This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling (AfdSignaling) to specify whether the service includes AFD values in the output video data and what those values are. * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input AFD values and instead encode the value specified in the job. * Choose Auto to calculate output AFD values based on the input AFD scaler data.',
  },
)

export type AfdSignaling = Static<typeof AfdSignalingSchema>

export const AntiAliasSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'AntiAlias',
  description:
    'The anti-alias filter is automatically applied to all outputs. The service no longer accepts the value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the setting.',
})

export type AntiAlias = Static<typeof AntiAliasSchema>

export const Av1AdaptiveQuantizationSchema = Type.Union(
  [
    Type.Literal('OFF'),
    Type.Literal('LOW'),
    Type.Literal('MEDIUM'),
    Type.Literal('HIGH'),
    Type.Literal('HIGHER'),
    Type.Literal('MAX'),
  ],
  {
    ref: 'Av1AdaptiveQuantization',
    description:
      'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to Spatial adaptive quantization (spatialAdaptiveQuantization).',
  },
)

export type Av1AdaptiveQuantization = Static<typeof Av1AdaptiveQuantizationSchema>

export const Av1BitDepthSchema = Type.Union([Type.Literal('BIT_8'), Type.Literal('BIT_10')], {
  ref: 'Av1BitDepth',
  description:
    'Specify the Bit depth (Av1BitDepth). You can choose 8-bit (BIT_8) or 10-bit (BIT_10).',
})

export type Av1BitDepth = Static<typeof Av1BitDepthSchema>

export const Av1FramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'Av1FramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type Av1FramerateControl = Static<typeof Av1FramerateControlSchema>

export const Av1FramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'Av1FramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type Av1FramerateConversionAlgorithm = Static<typeof Av1FramerateConversionAlgorithmSchema>

export const IntegerMin1000Max1152000000Schema = Type.Integer({
  ref: '__integerMin1000Max1152000000',
  minimum: 1000,
  maximum: 1152000000,
})

export type IntegerMin1000Max1152000000 = Static<typeof IntegerMin1000Max1152000000Schema>

export const IntegerMin0Max15Schema = Type.Integer({
  ref: '__integerMin0Max15',
  minimum: 0,
  maximum: 15,
})

export type IntegerMin0Max15 = Static<typeof IntegerMin0Max15Schema>

export const IntegerMin1Max10Schema = Type.Integer({
  ref: '__integerMin1Max10',
  minimum: 1,
  maximum: 10,
})

export type IntegerMin1Max10 = Static<typeof IntegerMin1Max10Schema>

export const DoubleMin0Max1Schema = Type.Number({ ref: '__doubleMin0Max1' })

export type DoubleMin0Max1 = Static<typeof DoubleMin0Max1Schema>

export const Av1QvbrSettingsSchema = Type.Object(
  {
    QvbrQualityLevel: Type.Optional(
      Type.Intersect([
        IntegerMin1Max10Schema,
        Type.Any({
          description:
            'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
        }),
      ]),
    ),
    QvbrQualityLevelFineTune: Type.Optional(
      Type.Intersect([
        DoubleMin0Max1Schema,
        Type.Any({
          description:
            'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
        }),
      ]),
    ),
  },
  {
    ref: 'Av1QvbrSettings',
    description:
      'Settings for quality-defined variable bitrate encoding with the AV1 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  },
)

export type Av1QvbrSettings = Static<typeof Av1QvbrSettingsSchema>

export const Av1RateControlModeSchema = Type.Literal('QVBR', {
  ref: 'Av1RateControlMode',
  description:
    "'With AV1 outputs, for rate control mode, MediaConvert supports only quality-defined variable bitrate (QVBR). You can''t use CBR or VBR.'",
})

export type Av1RateControlMode = Static<typeof Av1RateControlModeSchema>

export const IntegerMin1Max32Schema = Type.Integer({
  ref: '__integerMin1Max32',
  minimum: 1,
  maximum: 32,
})

export type IntegerMin1Max32 = Static<typeof IntegerMin1Max32Schema>

export const Av1SpatialAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'Av1SpatialAdaptiveQuantization',
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  },
)

export type Av1SpatialAdaptiveQuantization = Static<typeof Av1SpatialAdaptiveQuantizationSchema>

export const Av1SettingsSchema = Type.Object(
  {
    AdaptiveQuantization: Type.Optional(
      Type.Intersect([
        Av1AdaptiveQuantizationSchema,
        Type.Any({
          description:
            'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to Spatial adaptive quantization (spatialAdaptiveQuantization).',
        }),
      ]),
    ),
    BitDepth: Type.Optional(
      Type.Intersect([
        Av1BitDepthSchema,
        Type.Any({
          description:
            'Specify the Bit depth (Av1BitDepth). You can choose 8-bit (BIT_8) or 10-bit (BIT_10).',
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        Av1FramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        Av1FramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description:
            "Specify the GOP length (keyframe interval) in frames. With AV1, MediaConvert doesn't support GOP length in seconds. This value must be greater than zero and preferably equal to 1 + ((numberBFrames + 1) * x), where x is an integer value.",
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1152000000Schema,
        Type.Any({
          description:
            'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
        }),
      ]),
    ),
    NumberBFramesBetweenReferenceFrames: Type.Optional(
      Type.Intersect([
        IntegerMin0Max15Schema,
        Type.Any({
          description:
            'Specify from the number of B-frames, in the range of 0-15. For AV1 encoding, we recommend using 7 or 15. Choose a larger number for a lower bitrate and smaller file size; choose a smaller number for better video quality.',
        }),
      ]),
    ),
    QvbrSettings: Type.Optional(
      Type.Intersect([
        Av1QvbrSettingsSchema,
        Type.Any({
          description:
            'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        Av1RateControlModeSchema,
        Type.Any({
          description:
            "'With AV1 outputs, for rate control mode, MediaConvert supports only quality-defined variable bitrate (QVBR). You can''t use CBR or VBR.'",
        }),
      ]),
    ),
    Slices: Type.Optional(
      Type.Intersect([
        IntegerMin1Max32Schema,
        Type.Any({
          description:
            'Specify the number of slices per picture. This value must be 1, 2, 4, 8, 16, or 32. For progressive pictures, this value must be less than or equal to the number of macroblock rows. For interlaced pictures, this value must be less than or equal to half the number of macroblock rows.',
        }),
      ]),
    ),
    SpatialAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        Av1SpatialAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
        }),
      ]),
    ),
  },
  {
    ref: 'Av1Settings',
    description:
      'Required when you set Codec, under VideoDescription>CodecSettings to the value AV1.',
  },
)

export type Av1Settings = Static<typeof Av1SettingsSchema>

export const AvcIntraClassSchema = Type.Union(
  [
    Type.Literal('CLASS_50'),
    Type.Literal('CLASS_100'),
    Type.Literal('CLASS_200'),
    Type.Literal('CLASS_4K_2K'),
  ],
  {
    ref: 'AvcIntraClass',
    description:
      'Specify the AVC-Intra class of your output. The AVC-Intra class selection determines the output video bit rate depending on the frame rate of the output. Outputs with higher class values have higher bitrates and improved image quality. Note that for Class 4K/2K, MediaConvert supports only 4:2:2 chroma subsampling.',
  },
)

export type AvcIntraClass = Static<typeof AvcIntraClassSchema>

export const AvcIntraUhdQualityTuningLevelSchema = Type.Union(
  [Type.Literal('SINGLE_PASS'), Type.Literal('MULTI_PASS')],
  {
    ref: 'AvcIntraUhdQualityTuningLevel',
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how many transcoding passes MediaConvert does with your video. When you choose Multi-pass (MULTI_PASS), your video quality is better and your output bitrate is more accurate. That is, the actual bitrate of your output is closer to the target bitrate defined in the specification. When you choose Single-pass (SINGLE_PASS), your encoding time is faster. The default behavior is Single-pass (SINGLE_PASS).',
  },
)

export type AvcIntraUhdQualityTuningLevel = Static<typeof AvcIntraUhdQualityTuningLevelSchema>

export const AvcIntraUhdSettingsSchema = Type.Object(
  {
    QualityTuningLevel: Type.Optional(
      Type.Intersect([
        AvcIntraUhdQualityTuningLevelSchema,
        Type.Any({
          description:
            'Optional. Use Quality tuning level (qualityTuningLevel) to choose how many transcoding passes MediaConvert does with your video. When you choose Multi-pass (MULTI_PASS), your video quality is better and your output bitrate is more accurate. That is, the actual bitrate of your output is closer to the target bitrate defined in the specification. When you choose Single-pass (SINGLE_PASS), your encoding time is faster. The default behavior is Single-pass (SINGLE_PASS).',
        }),
      ]),
    ),
  },
  {
    ref: 'AvcIntraUhdSettings',
    description:
      "Optional when you set AVC-Intra class (avcIntraClass) to Class 4K/2K (CLASS_4K_2K). When you set AVC-Intra class to a different value, this object isn't allowed.",
  },
)

export type AvcIntraUhdSettings = Static<typeof AvcIntraUhdSettingsSchema>

export const AvcIntraFramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'AvcIntraFramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type AvcIntraFramerateControl = Static<typeof AvcIntraFramerateControlSchema>

export const AvcIntraFramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'AvcIntraFramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type AvcIntraFramerateConversionAlgorithm = Static<
  typeof AvcIntraFramerateConversionAlgorithmSchema
>

export const IntegerMin24Max60000Schema = Type.Integer({
  ref: '__integerMin24Max60000',
  minimum: 24,
  maximum: 60000,
})

export type IntegerMin24Max60000 = Static<typeof IntegerMin24Max60000Schema>

export const AvcIntraInterlaceModeSchema = Type.Union(
  [
    Type.Literal('PROGRESSIVE'),
    Type.Literal('TOP_FIELD'),
    Type.Literal('BOTTOM_FIELD'),
    Type.Literal('FOLLOW_TOP_FIELD'),
    Type.Literal('FOLLOW_BOTTOM_FIELD'),
  ],
  {
    ref: 'AvcIntraInterlaceMode',
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  },
)

export type AvcIntraInterlaceMode = Static<typeof AvcIntraInterlaceModeSchema>

export const AvcIntraScanTypeConversionModeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('INTERLACED_OPTIMIZE')],
  {
    ref: 'AvcIntraScanTypeConversionMode',
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  },
)

export type AvcIntraScanTypeConversionMode = Static<typeof AvcIntraScanTypeConversionModeSchema>

export const AvcIntraSlowPalSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'AvcIntraSlowPal',
    description:
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  },
)

export type AvcIntraSlowPal = Static<typeof AvcIntraSlowPalSchema>

export const AvcIntraTelecineSchema = Type.Union([Type.Literal('NONE'), Type.Literal('HARD')], {
  ref: 'AvcIntraTelecine',
  description:
    'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
})

export type AvcIntraTelecine = Static<typeof AvcIntraTelecineSchema>

export const AvcIntraSettingsSchema = Type.Object(
  {
    AvcIntraClass: Type.Optional(
      Type.Intersect([
        AvcIntraClassSchema,
        Type.Any({
          description:
            'Specify the AVC-Intra class of your output. The AVC-Intra class selection determines the output video bit rate depending on the frame rate of the output. Outputs with higher class values have higher bitrates and improved image quality. Note that for Class 4K/2K, MediaConvert supports only 4:2:2 chroma subsampling.',
        }),
      ]),
    ),
    AvcIntraUhdSettings: Type.Optional(
      Type.Intersect([
        AvcIntraUhdSettingsSchema,
        Type.Any({
          description:
            "Optional when you set AVC-Intra class (avcIntraClass) to Class 4K/2K (CLASS_4K_2K). When you set AVC-Intra class to a different value, this object isn't allowed.",
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        AvcIntraFramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        AvcIntraFramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max1001Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin24Max60000Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    InterlaceMode: Type.Optional(
      Type.Intersect([
        AvcIntraInterlaceModeSchema,
        Type.Any({
          description:
            "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
        }),
      ]),
    ),
    ScanTypeConversionMode: Type.Optional(
      Type.Intersect([
        AvcIntraScanTypeConversionModeSchema,
        Type.Any({
          description:
            "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
        }),
      ]),
    ),
    SlowPal: Type.Optional(
      Type.Intersect([
        AvcIntraSlowPalSchema,
        Type.Any({
          description:
            'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
        }),
      ]),
    ),
    Telecine: Type.Optional(
      Type.Intersect([
        AvcIntraTelecineSchema,
        Type.Any({
          description:
            'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
        }),
      ]),
    ),
  },
  {
    ref: 'AvcIntraSettings',
    description:
      'Required when you choose AVC-Intra for your output video codec. For more information about the AVC-Intra settings, see the relevant specification. For detailed information about SD and HD in AVC-Intra, see https://ieeexplore.ieee.org/document/7290936. For information about 4K/2K in AVC-Intra, see https://pro-av.panasonic.net/en/avc-ultra/AVC-ULTRAoverview.pdf.',
  },
)

export type AvcIntraSettings = Static<typeof AvcIntraSettingsSchema>

export const VideoCodecSchema = Type.Union(
  [
    Type.Literal('AV1'),
    Type.Literal('AVC_INTRA'),
    Type.Literal('FRAME_CAPTURE'),
    Type.Literal('H_264'),
    Type.Literal('H_265'),
    Type.Literal('MPEG2'),
    Type.Literal('PRORES'),
    Type.Literal('VC3'),
    Type.Literal('VP8'),
    Type.Literal('VP9'),
    Type.Literal('XAVC'),
  ],
  { ref: 'VideoCodec', description: 'Type of video codec' },
)

export type VideoCodec = Static<typeof VideoCodecSchema>

export const IntegerMin1Max10000000Schema = Type.Integer({
  ref: '__integerMin1Max10000000',
  minimum: 1,
  maximum: 10000000,
})

export type IntegerMin1Max10000000 = Static<typeof IntegerMin1Max10000000Schema>

export const IntegerMin1Max100Schema = Type.Integer({
  ref: '__integerMin1Max100',
  minimum: 1,
  maximum: 100,
})

export type IntegerMin1Max100 = Static<typeof IntegerMin1Max100Schema>

export const FrameCaptureSettingsSchema = Type.Object(
  {
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Frame capture will encode the first frame of the output stream, then one frame every framerateDenominator/framerateNumerator seconds. For example, settings of framerateNumerator = 1 and framerateDenominator = 3 (a rate of 1/3 frame per second) will capture the first frame, then 1 frame every 3s. Files will be named as filename.n.jpg where n is the 0-based sequence number of each Capture.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Frame capture will encode the first frame of the output stream, then one frame every framerateDenominator/framerateNumerator seconds. For example, settings of framerateNumerator = 1 and framerateDenominator = 3 (a rate of 1/3 frame per second) will capture the first frame, then 1 frame every 3s. Files will be named as filename.NNNNNNN.jpg where N is the 0-based frame sequence number zero padded to 7 decimal places.',
        }),
      ]),
    ),
    MaxCaptures: Type.Optional(
      Type.Intersect([
        IntegerMin1Max10000000Schema,
        Type.Any({ description: 'Maximum number of captures (encoded jpg output files).' }),
      ]),
    ),
    Quality: Type.Optional(
      Type.Intersect([
        IntegerMin1Max100Schema,
        Type.Any({ description: 'JPEG Quality - a higher value equals higher quality.' }),
      ]),
    ),
  },
  {
    ref: 'FrameCaptureSettings',
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value FRAME_CAPTURE.',
  },
)

export type FrameCaptureSettings = Static<typeof FrameCaptureSettingsSchema>

export const H264AdaptiveQuantizationSchema = Type.Union(
  [
    Type.Literal('OFF'),
    Type.Literal('AUTO'),
    Type.Literal('LOW'),
    Type.Literal('MEDIUM'),
    Type.Literal('HIGH'),
    Type.Literal('HIGHER'),
    Type.Literal('MAX'),
  ],
  {
    ref: 'H264AdaptiveQuantization',
    description:
      "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set H264AdaptiveQuantization to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization (H264AdaptiveQuantization) to Off (OFF). Related settings: The value that you choose here applies to the following settings: H264FlickerAdaptiveQuantization, H264SpatialAdaptiveQuantization, and H264TemporalAdaptiveQuantization.",
  },
)

export type H264AdaptiveQuantization = Static<typeof H264AdaptiveQuantizationSchema>

export const BandwidthReductionFilterSharpeningSchema = Type.Union(
  [Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH'), Type.Literal('OFF')],
  {
    ref: 'BandwidthReductionFilterSharpening',
    description:
      'Optionally specify the level of sharpening to apply when you use the Bandwidth reduction filter.  Sharpening adds contrast to the edges of your video content and can reduce softness. Keep the default value Off to apply no sharpening. Set Sharpening strength to Low to apply a minimal amount of sharpening, or High to apply a maximum amount of sharpening.',
  },
)

export type BandwidthReductionFilterSharpening = Static<
  typeof BandwidthReductionFilterSharpeningSchema
>

export const BandwidthReductionFilterStrengthSchema = Type.Union(
  [
    Type.Literal('LOW'),
    Type.Literal('MEDIUM'),
    Type.Literal('HIGH'),
    Type.Literal('AUTO'),
    Type.Literal('OFF'),
  ],
  {
    ref: 'BandwidthReductionFilterStrength',
    description:
      'Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that you choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in video quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth reduction, choose High. We recommend that you choose High for low bitrate outputs. Note that High may incur a slight increase in the softness of your output.',
  },
)

export type BandwidthReductionFilterStrength = Static<typeof BandwidthReductionFilterStrengthSchema>

export const BandwidthReductionFilterSchema = Type.Object(
  {
    Sharpening: Type.Optional(
      Type.Intersect([
        BandwidthReductionFilterSharpeningSchema,
        Type.Any({
          description:
            'Optionally specify the level of sharpening to apply when you use the Bandwidth reduction filter.  Sharpening adds contrast to the edges of your video content and can reduce softness. Keep the default value Off to apply no sharpening. Set Sharpening strength to Low to apply a minimal amount of sharpening, or High to apply a maximum amount of sharpening.',
        }),
      ]),
    ),
    Strength: Type.Optional(
      Type.Intersect([
        BandwidthReductionFilterStrengthSchema,
        Type.Any({
          description:
            'Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that you choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in video quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth reduction, choose High. We recommend that you choose High for low bitrate outputs. Note that High may incur a slight increase in the softness of your output.',
        }),
      ]),
    ),
  },
  {
    ref: 'BandwidthReductionFilter',
    description:
      'The Bandwidth reduction filter increases the video quality of your output relative to its bitrate. Use to lower the bitrate of your constant quality QVBR output, with little or no perceptual decrease in quality. Or, use to increase the video quality of outputs with other rate control modes relative to the bitrate that you specify. Bandwidth reduction increases further when your input is low quality or noisy. Outputs that use this feature incur pro-tier pricing. When you include Bandwidth reduction filter, you cannot include the Noise reducer preprocessor.',
  },
)

export type BandwidthReductionFilter = Static<typeof BandwidthReductionFilterSchema>

export const H264CodecLevelSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('LEVEL_1'),
    Type.Literal('LEVEL_1_1'),
    Type.Literal('LEVEL_1_2'),
    Type.Literal('LEVEL_1_3'),
    Type.Literal('LEVEL_2'),
    Type.Literal('LEVEL_2_1'),
    Type.Literal('LEVEL_2_2'),
    Type.Literal('LEVEL_3'),
    Type.Literal('LEVEL_3_1'),
    Type.Literal('LEVEL_3_2'),
    Type.Literal('LEVEL_4'),
    Type.Literal('LEVEL_4_1'),
    Type.Literal('LEVEL_4_2'),
    Type.Literal('LEVEL_5'),
    Type.Literal('LEVEL_5_1'),
    Type.Literal('LEVEL_5_2'),
  ],
  {
    ref: 'H264CodecLevel',
    description:
      "Specify an H.264 level that is consistent with your output video settings. If you aren't sure what level to specify, choose Auto (AUTO).",
  },
)

export type H264CodecLevel = Static<typeof H264CodecLevelSchema>

export const H264CodecProfileSchema = Type.Union(
  [
    Type.Literal('BASELINE'),
    Type.Literal('HIGH'),
    Type.Literal('HIGH_10BIT'),
    Type.Literal('HIGH_422'),
    Type.Literal('HIGH_422_10BIT'),
    Type.Literal('MAIN'),
  ],
  {
    ref: 'H264CodecProfile',
    description:
      'H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License.',
  },
)

export type H264CodecProfile = Static<typeof H264CodecProfileSchema>

export const H264DynamicSubGopSchema = Type.Union(
  [Type.Literal('ADAPTIVE'), Type.Literal('STATIC')],
  {
    ref: 'H264DynamicSubGop',
    description:
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  },
)

export type H264DynamicSubGop = Static<typeof H264DynamicSubGopSchema>

export const H264EntropyEncodingSchema = Type.Union(
  [Type.Literal('CABAC'), Type.Literal('CAVLC')],
  {
    ref: 'H264EntropyEncoding',
    description: 'Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC.',
  },
)

export type H264EntropyEncoding = Static<typeof H264EntropyEncodingSchema>

export const H264FieldEncodingSchema = Type.Union(
  [Type.Literal('PAFF'), Type.Literal('FORCE_FIELD'), Type.Literal('MBAFF')],
  {
    ref: 'H264FieldEncoding',
    description:
      'The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have MediaConvert use PAFF encoding for interlaced outputs. Choose Force field (FORCE_FIELD) to disable PAFF encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have MediaConvert use MBAFF encoding for interlaced outputs.',
  },
)

export type H264FieldEncoding = Static<typeof H264FieldEncodingSchema>

export const H264FlickerAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H264FlickerAdaptiveQuantization',
    description:
      'Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264FlickerAdaptiveQuantization is Disabled (DISABLED). Change this value to Enabled (ENABLED) to reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. To manually enable or disable H264FlickerAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.',
  },
)

export type H264FlickerAdaptiveQuantization = Static<typeof H264FlickerAdaptiveQuantizationSchema>

export const H264FramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'H264FramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type H264FramerateControl = Static<typeof H264FramerateControlSchema>

export const H264FramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'H264FramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type H264FramerateConversionAlgorithm = Static<typeof H264FramerateConversionAlgorithmSchema>

export const H264GopBReferenceSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H264GopBReference',
    description: 'If enable, use reference B frames for GOP structures that have B frames > 1.',
  },
)

export type H264GopBReference = Static<typeof H264GopBReferenceSchema>

export const H264GopSizeUnitsSchema = Type.Union(
  [Type.Literal('FRAMES'), Type.Literal('SECONDS'), Type.Literal('AUTO')],
  {
    ref: 'H264GopSizeUnits',
    description:
      "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
  },
)

export type H264GopSizeUnits = Static<typeof H264GopSizeUnitsSchema>

export const IntegerMin0Max1152000000Schema = Type.Integer({
  ref: '__integerMin0Max1152000000',
  minimum: 0,
  maximum: 1152000000,
})

export type IntegerMin0Max1152000000 = Static<typeof IntegerMin0Max1152000000Schema>

export const H264InterlaceModeSchema = Type.Union(
  [
    Type.Literal('PROGRESSIVE'),
    Type.Literal('TOP_FIELD'),
    Type.Literal('BOTTOM_FIELD'),
    Type.Literal('FOLLOW_TOP_FIELD'),
    Type.Literal('FOLLOW_BOTTOM_FIELD'),
  ],
  {
    ref: 'H264InterlaceMode',
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  },
)

export type H264InterlaceMode = Static<typeof H264InterlaceModeSchema>

export const IntegerMin0Max30Schema = Type.Integer({
  ref: '__integerMin0Max30',
  minimum: 0,
  maximum: 30,
})

export type IntegerMin0Max30 = Static<typeof IntegerMin0Max30Schema>

export const IntegerMin0Max7Schema = Type.Integer({
  ref: '__integerMin0Max7',
  minimum: 0,
  maximum: 7,
})

export type IntegerMin0Max7 = Static<typeof IntegerMin0Max7Schema>

export const H264ParControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'H264ParControl',
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  },
)

export type H264ParControl = Static<typeof H264ParControlSchema>

export const H264QualityTuningLevelSchema = Type.Union(
  [Type.Literal('SINGLE_PASS'), Type.Literal('SINGLE_PASS_HQ'), Type.Literal('MULTI_PASS_HQ')],
  {
    ref: 'H264QualityTuningLevel',
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  },
)

export type H264QualityTuningLevel = Static<typeof H264QualityTuningLevelSchema>

export const H264QvbrSettingsSchema = Type.Object(
  {
    MaxAverageBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1152000000Schema,
        Type.Any({
          description:
            'Use this setting only when Rate control mode is QVBR and Quality tuning level is Multi-pass HQ. For Max average bitrate values suited to the complexity of your input video, the service limits the average bitrate of the video part of this output to the value that you choose. That is, the total size of the video element is less than or equal to the value you set multiplied by the number of seconds of encoded output.',
        }),
      ]),
    ),
    QvbrQualityLevel: Type.Optional(
      Type.Intersect([
        IntegerMin1Max10Schema,
        Type.Any({
          description:
            'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
        }),
      ]),
    ),
    QvbrQualityLevelFineTune: Type.Optional(
      Type.Intersect([
        DoubleMin0Max1Schema,
        Type.Any({
          description:
            'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
        }),
      ]),
    ),
  },
  {
    ref: 'H264QvbrSettings',
    description:
      'Settings for quality-defined variable bitrate encoding with the H.264 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  },
)

export type H264QvbrSettings = Static<typeof H264QvbrSettingsSchema>

export const H264RateControlModeSchema = Type.Union(
  [Type.Literal('VBR'), Type.Literal('CBR'), Type.Literal('QVBR')],
  {
    ref: 'H264RateControlMode',
    description:
      'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
  },
)

export type H264RateControlMode = Static<typeof H264RateControlModeSchema>

export const H264RepeatPpsSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'H264RepeatPps',
  description: 'Places a PPS header on each encoded picture, even if repeated.',
})

export type H264RepeatPps = Static<typeof H264RepeatPpsSchema>

export const H264ScanTypeConversionModeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('INTERLACED_OPTIMIZE')],
  {
    ref: 'H264ScanTypeConversionMode',
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  },
)

export type H264ScanTypeConversionMode = Static<typeof H264ScanTypeConversionModeSchema>

export const H264SceneChangeDetectSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED'), Type.Literal('TRANSITION_DETECTION')],
  {
    ref: 'H264SceneChangeDetect',
    description:
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
  },
)

export type H264SceneChangeDetect = Static<typeof H264SceneChangeDetectSchema>

export const H264SlowPalSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'H264SlowPal',
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
})

export type H264SlowPal = Static<typeof H264SlowPalSchema>

export const IntegerMin0Max128Schema = Type.Integer({
  ref: '__integerMin0Max128',
  minimum: 0,
  maximum: 128,
})

export type IntegerMin0Max128 = Static<typeof IntegerMin0Max128Schema>

export const H264SpatialAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H264SpatialAdaptiveQuantization',
    description:
      "Only use this setting when you change the default value, Auto (AUTO), for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264SpatialAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to set H264SpatialAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (H264AdaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher. To manually enable or disable H264SpatialAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
  },
)

export type H264SpatialAdaptiveQuantization = Static<typeof H264SpatialAdaptiveQuantizationSchema>

export const H264SyntaxSchema = Type.Union([Type.Literal('DEFAULT'), Type.Literal('RP2027')], {
  ref: 'H264Syntax',
  description: 'Produces a bitstream compliant with SMPTE RP-2027.',
})

export type H264Syntax = Static<typeof H264SyntaxSchema>

export const H264TelecineSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SOFT'), Type.Literal('HARD')],
  {
    ref: 'H264Telecine',
    description:
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  },
)

export type H264Telecine = Static<typeof H264TelecineSchema>

export const H264TemporalAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H264TemporalAdaptiveQuantization',
    description:
      "Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264TemporalAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to set H264TemporalAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization). To manually enable or disable H264TemporalAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
  },
)

export type H264TemporalAdaptiveQuantization = Static<typeof H264TemporalAdaptiveQuantizationSchema>

export const H264UnregisteredSeiTimecodeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H264UnregisteredSeiTimecode',
    description: 'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
  },
)

export type H264UnregisteredSeiTimecode = Static<typeof H264UnregisteredSeiTimecodeSchema>

export const H264SettingsSchema = Type.Object(
  {
    AdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H264AdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set H264AdaptiveQuantization to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization (H264AdaptiveQuantization) to Off (OFF). Related settings: The value that you choose here applies to the following settings: H264FlickerAdaptiveQuantization, H264SpatialAdaptiveQuantization, and H264TemporalAdaptiveQuantization.",
        }),
      ]),
    ),
    BandwidthReductionFilter: Type.Optional(
      Type.Intersect([
        BandwidthReductionFilterSchema,
        Type.Any({
          description:
            'The Bandwidth reduction filter increases the video quality of your output relative to its bitrate. Use to lower the bitrate of your constant quality QVBR output, with little or no perceptual decrease in quality. Or, use to increase the video quality of outputs with other rate control modes relative to the bitrate that you specify. Bandwidth reduction increases further when your input is low quality or noisy. Outputs that use this feature incur pro-tier pricing. When you include Bandwidth reduction filter, you cannot include the Noise reducer preprocessor.',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1152000000Schema,
        Type.Any({
          description:
            'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
        }),
      ]),
    ),
    CodecLevel: Type.Optional(
      Type.Intersect([
        H264CodecLevelSchema,
        Type.Any({
          description:
            "Specify an H.264 level that is consistent with your output video settings. If you aren't sure what level to specify, choose Auto (AUTO).",
        }),
      ]),
    ),
    CodecProfile: Type.Optional(
      Type.Intersect([
        H264CodecProfileSchema,
        Type.Any({
          description:
            'H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License.',
        }),
      ]),
    ),
    DynamicSubGop: Type.Optional(
      Type.Intersect([
        H264DynamicSubGopSchema,
        Type.Any({
          description:
            'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
        }),
      ]),
    ),
    EntropyEncoding: Type.Optional(
      Type.Intersect([
        H264EntropyEncodingSchema,
        Type.Any({
          description:
            'Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC.',
        }),
      ]),
    ),
    FieldEncoding: Type.Optional(
      Type.Intersect([
        H264FieldEncodingSchema,
        Type.Any({
          description:
            'The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have MediaConvert use PAFF encoding for interlaced outputs. Choose Force field (FORCE_FIELD) to disable PAFF encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have MediaConvert use MBAFF encoding for interlaced outputs.',
        }),
      ]),
    ),
    FlickerAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H264FlickerAdaptiveQuantizationSchema,
        Type.Any({
          description:
            'Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264FlickerAdaptiveQuantization is Disabled (DISABLED). Change this value to Enabled (ENABLED) to reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. To manually enable or disable H264FlickerAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.',
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        H264FramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        H264FramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    GopBReference: Type.Optional(
      Type.Intersect([
        H264GopBReferenceSchema,
        Type.Any({
          description:
            'If enable, use reference B frames for GOP structures that have B frames > 1.',
        }),
      ]),
    ),
    GopClosedCadence: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. If you do explicitly specify a value, for segmented outputs, don't set this value to 0.",
        }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description:
            'Use this setting only when you set GOP mode control (GopSizeUnits) to Specified, frames (FRAMES) or Specified, seconds (SECONDS). Specify the GOP length using a whole number of frames or a decimal value of seconds. MediaConvert will interpret this value as frames or seconds depending on the value you choose for GOP mode control (GopSizeUnits). If you want to allow MediaConvert to automatically determine GOP size, leave GOP size blank and set GOP mode control to Auto (AUTO). If your output group specifies HLS, DASH, or CMAF, leave GOP size blank and set GOP mode control to Auto in each output in your output group.',
        }),
      ]),
    ),
    GopSizeUnits: Type.Optional(
      Type.Intersect([
        H264GopSizeUnitsSchema,
        Type.Any({
          description:
            "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
        }),
      ]),
    ),
    HrdBufferFinalFillPercentage: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
        }),
      ]),
    ),
    HrdBufferInitialFillPercentage: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Percentage of the buffer that should initially be filled (HRD buffer model).',
        }),
      ]),
    ),
    HrdBufferSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1152000000Schema,
        Type.Any({
          description:
            'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
        }),
      ]),
    ),
    InterlaceMode: Type.Optional(
      Type.Intersect([
        H264InterlaceModeSchema,
        Type.Any({
          description:
            "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1152000000Schema,
        Type.Any({
          description:
            'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
        }),
      ]),
    ),
    MinIInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max30Schema,
        Type.Any({
          description:
            'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. When you explicitly specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
        }),
      ]),
    ),
    NumberBFramesBetweenReferenceFrames: Type.Optional(
      Type.Intersect([
        IntegerMin0Max7Schema,
        Type.Any({
          description:
            'This setting to determines the number of B-frames that MediaConvert puts between reference frames in this output. We recommend that you use automatic behavior to allow the transcoder to choose the best value based on characteristics of your input video. In the console, choose AUTO to select this automatic behavior. When you manually edit your JSON job specification, leave this setting out to choose automatic behavior. When you want to specify this number explicitly, choose a whole number from 0 through 7.',
        }),
      ]),
    ),
    NumberReferenceFrames: Type.Optional(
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
            'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
        }),
      ]),
    ),
    ParDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
        }),
      ]),
    ),
    ParNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
        }),
      ]),
    ),
    QualityTuningLevel: Type.Optional(
      Type.Intersect([
        H264QualityTuningLevelSchema,
        Type.Any({
          description:
            'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
        }),
      ]),
    ),
    QvbrSettings: Type.Optional(
      Type.Intersect([
        H264QvbrSettingsSchema,
        Type.Any({
          description:
            'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        H264RateControlModeSchema,
        Type.Any({
          description:
            'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
        }),
      ]),
    ),
    RepeatPps: Type.Optional(
      Type.Intersect([
        H264RepeatPpsSchema,
        Type.Any({ description: 'Places a PPS header on each encoded picture, even if repeated.' }),
      ]),
    ),
    ScanTypeConversionMode: Type.Optional(
      Type.Intersect([
        H264ScanTypeConversionModeSchema,
        Type.Any({
          description:
            "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
        }),
      ]),
    ),
    SceneChangeDetect: Type.Optional(
      Type.Intersect([
        H264SceneChangeDetectSchema,
        Type.Any({
          description:
            'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
        }),
      ]),
    ),
    Slices: Type.Optional(
      Type.Intersect([
        IntegerMin1Max32Schema,
        Type.Any({
          description:
            'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
        }),
      ]),
    ),
    SlowPal: Type.Optional(
      Type.Intersect([
        H264SlowPalSchema,
        Type.Any({
          description:
            'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
        }),
      ]),
    ),
    Softness: Type.Optional(
      Type.Intersect([
        IntegerMin0Max128Schema,
        Type.Any({
          description:
            "Ignore this setting unless you need to comply with a specification that requires a specific value. If you don't have a specification requirement, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, for flat quantization. Choose the value 1 or 16 to use the default JVT softening quantization matricies from the H.264 specification. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.",
        }),
      ]),
    ),
    SpatialAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H264SpatialAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Only use this setting when you change the default value, Auto (AUTO), for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264SpatialAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to set H264SpatialAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (H264AdaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher. To manually enable or disable H264SpatialAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
        }),
      ]),
    ),
    Syntax: Type.Optional(
      Type.Intersect([
        H264SyntaxSchema,
        Type.Any({ description: 'Produces a bitstream compliant with SMPTE RP-2027.' }),
      ]),
    ),
    Telecine: Type.Optional(
      Type.Intersect([
        H264TelecineSchema,
        Type.Any({
          description:
            'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
        }),
      ]),
    ),
    TemporalAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H264TemporalAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264TemporalAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to set H264TemporalAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization). To manually enable or disable H264TemporalAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
        }),
      ]),
    ),
    UnregisteredSeiTimecode: Type.Optional(
      Type.Intersect([
        H264UnregisteredSeiTimecodeSchema,
        Type.Any({
          description: 'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
        }),
      ]),
    ),
  },
  {
    ref: 'H264Settings',
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value H_264.',
  },
)

export type H264Settings = Static<typeof H264SettingsSchema>

export const H265AdaptiveQuantizationSchema = Type.Union(
  [
    Type.Literal('OFF'),
    Type.Literal('LOW'),
    Type.Literal('MEDIUM'),
    Type.Literal('HIGH'),
    Type.Literal('HIGHER'),
    Type.Literal('MAX'),
    Type.Literal('AUTO'),
  ],
  {
    ref: 'H265AdaptiveQuantization',
    description:
      'When you set Adaptive Quantization (H265AdaptiveQuantization) to Auto (AUTO), or leave blank, MediaConvert automatically applies quantization to improve the video quality of your output. Set Adaptive Quantization to Low (LOW), Medium (MEDIUM), High (HIGH), Higher (HIGHER), or Max (MAX) to manually control the strength of the quantization filter. When you do, you can specify a value for Spatial Adaptive Quantization (H265SpatialAdaptiveQuantization), Temporal Adaptive Quantization (H265TemporalAdaptiveQuantization), and Flicker Adaptive Quantization (H265FlickerAdaptiveQuantization), to further control the quantization filter. Set Adaptive Quantization to Off (OFF) to apply no quantization to your output.',
  },
)

export type H265AdaptiveQuantization = Static<typeof H265AdaptiveQuantizationSchema>

export const H265AlternateTransferFunctionSeiSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H265AlternateTransferFunctionSei',
    description:
      'Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG) Electro-Optical Transfer Function (EOTF).',
  },
)

export type H265AlternateTransferFunctionSei = Static<typeof H265AlternateTransferFunctionSeiSchema>

export const IntegerMin1000Max1466400000Schema = Type.Integer({
  ref: '__integerMin1000Max1466400000',
  minimum: 1000,
  maximum: 1466400000,
})

export type IntegerMin1000Max1466400000 = Static<typeof IntegerMin1000Max1466400000Schema>

export const H265CodecLevelSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('LEVEL_1'),
    Type.Literal('LEVEL_2'),
    Type.Literal('LEVEL_2_1'),
    Type.Literal('LEVEL_3'),
    Type.Literal('LEVEL_3_1'),
    Type.Literal('LEVEL_4'),
    Type.Literal('LEVEL_4_1'),
    Type.Literal('LEVEL_5'),
    Type.Literal('LEVEL_5_1'),
    Type.Literal('LEVEL_5_2'),
    Type.Literal('LEVEL_6'),
    Type.Literal('LEVEL_6_1'),
    Type.Literal('LEVEL_6_2'),
  ],
  { ref: 'H265CodecLevel', description: 'H.265 Level.' },
)

export type H265CodecLevel = Static<typeof H265CodecLevelSchema>

export const H265CodecProfileSchema = Type.Union(
  [
    Type.Literal('MAIN_MAIN'),
    Type.Literal('MAIN_HIGH'),
    Type.Literal('MAIN10_MAIN'),
    Type.Literal('MAIN10_HIGH'),
    Type.Literal('MAIN_422_8BIT_MAIN'),
    Type.Literal('MAIN_422_8BIT_HIGH'),
    Type.Literal('MAIN_422_10BIT_MAIN'),
    Type.Literal('MAIN_422_10BIT_HIGH'),
  ],
  {
    ref: 'H265CodecProfile',
    description:
      'Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are only available with the HEVC 4:2:2 License.',
  },
)

export type H265CodecProfile = Static<typeof H265CodecProfileSchema>

export const H265DynamicSubGopSchema = Type.Union(
  [Type.Literal('ADAPTIVE'), Type.Literal('STATIC')],
  {
    ref: 'H265DynamicSubGop',
    description:
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  },
)

export type H265DynamicSubGop = Static<typeof H265DynamicSubGopSchema>

export const H265FlickerAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H265FlickerAdaptiveQuantization',
    description:
      'Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set adaptiveQuantization to a value other than Off (OFF).',
  },
)

export type H265FlickerAdaptiveQuantization = Static<typeof H265FlickerAdaptiveQuantizationSchema>

export const H265FramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'H265FramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type H265FramerateControl = Static<typeof H265FramerateControlSchema>

export const H265FramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'H265FramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type H265FramerateConversionAlgorithm = Static<typeof H265FramerateConversionAlgorithmSchema>

export const H265GopBReferenceSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H265GopBReference',
    description: 'If enable, use reference B frames for GOP structures that have B frames > 1.',
  },
)

export type H265GopBReference = Static<typeof H265GopBReferenceSchema>

export const H265GopSizeUnitsSchema = Type.Union(
  [Type.Literal('FRAMES'), Type.Literal('SECONDS'), Type.Literal('AUTO')],
  {
    ref: 'H265GopSizeUnits',
    description:
      "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
  },
)

export type H265GopSizeUnits = Static<typeof H265GopSizeUnitsSchema>

export const IntegerMin0Max1466400000Schema = Type.Integer({
  ref: '__integerMin0Max1466400000',
  minimum: 0,
  maximum: 1466400000,
})

export type IntegerMin0Max1466400000 = Static<typeof IntegerMin0Max1466400000Schema>

export const H265InterlaceModeSchema = Type.Union(
  [
    Type.Literal('PROGRESSIVE'),
    Type.Literal('TOP_FIELD'),
    Type.Literal('BOTTOM_FIELD'),
    Type.Literal('FOLLOW_TOP_FIELD'),
    Type.Literal('FOLLOW_BOTTOM_FIELD'),
  ],
  {
    ref: 'H265InterlaceMode',
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  },
)

export type H265InterlaceMode = Static<typeof H265InterlaceModeSchema>

export const H265ParControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'H265ParControl',
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  },
)

export type H265ParControl = Static<typeof H265ParControlSchema>

export const H265QualityTuningLevelSchema = Type.Union(
  [Type.Literal('SINGLE_PASS'), Type.Literal('SINGLE_PASS_HQ'), Type.Literal('MULTI_PASS_HQ')],
  {
    ref: 'H265QualityTuningLevel',
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  },
)

export type H265QualityTuningLevel = Static<typeof H265QualityTuningLevelSchema>

export const H265QvbrSettingsSchema = Type.Object(
  {
    MaxAverageBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1466400000Schema,
        Type.Any({
          description:
            'Use this setting only when Rate control mode is QVBR and Quality tuning level is Multi-pass HQ. For Max average bitrate values suited to the complexity of your input video, the service limits the average bitrate of the video part of this output to the value that you choose. That is, the total size of the video element is less than or equal to the value you set multiplied by the number of seconds of encoded output.',
        }),
      ]),
    ),
    QvbrQualityLevel: Type.Optional(
      Type.Intersect([
        IntegerMin1Max10Schema,
        Type.Any({
          description:
            'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
        }),
      ]),
    ),
    QvbrQualityLevelFineTune: Type.Optional(
      Type.Intersect([
        DoubleMin0Max1Schema,
        Type.Any({
          description:
            'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
        }),
      ]),
    ),
  },
  {
    ref: 'H265QvbrSettings',
    description:
      'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  },
)

export type H265QvbrSettings = Static<typeof H265QvbrSettingsSchema>

export const H265RateControlModeSchema = Type.Union(
  [Type.Literal('VBR'), Type.Literal('CBR'), Type.Literal('QVBR')],
  {
    ref: 'H265RateControlMode',
    description:
      'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
  },
)

export type H265RateControlMode = Static<typeof H265RateControlModeSchema>

export const H265SampleAdaptiveOffsetFilterModeSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('ADAPTIVE'), Type.Literal('OFF')],
  {
    ref: 'H265SampleAdaptiveOffsetFilterMode',
    description:
      'Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best strength based on content',
  },
)

export type H265SampleAdaptiveOffsetFilterMode = Static<
  typeof H265SampleAdaptiveOffsetFilterModeSchema
>

export const H265ScanTypeConversionModeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('INTERLACED_OPTIMIZE')],
  {
    ref: 'H265ScanTypeConversionMode',
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  },
)

export type H265ScanTypeConversionMode = Static<typeof H265ScanTypeConversionModeSchema>

export const H265SceneChangeDetectSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED'), Type.Literal('TRANSITION_DETECTION')],
  {
    ref: 'H265SceneChangeDetect',
    description:
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
  },
)

export type H265SceneChangeDetect = Static<typeof H265SceneChangeDetectSchema>

export const H265SlowPalSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'H265SlowPal',
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
})

export type H265SlowPal = Static<typeof H265SlowPalSchema>

export const H265SpatialAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H265SpatialAdaptiveQuantization',
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  },
)

export type H265SpatialAdaptiveQuantization = Static<typeof H265SpatialAdaptiveQuantizationSchema>

export const H265TelecineSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SOFT'), Type.Literal('HARD')],
  {
    ref: 'H265Telecine',
    description:
      'This field applies only if the Streams > Advanced > Framerate (framerate) field is set to 29.970. This field works with the Streams > Advanced > Preprocessors > Deinterlacer field (deinterlace_mode) and the Streams > Advanced > Interlaced Mode field (interlace_mode) to identify the scan type for the output: Progressive, Interlaced, Hard Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. - Soft: produces 23.976; the player converts this output to 29.97i.',
  },
)

export type H265Telecine = Static<typeof H265TelecineSchema>

export const H265TemporalAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H265TemporalAdaptiveQuantization',
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  },
)

export type H265TemporalAdaptiveQuantization = Static<typeof H265TemporalAdaptiveQuantizationSchema>

export const H265TemporalIdsSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H265TemporalIds',
    description:
      'Enables temporal layer identifiers in the encoded bitstream. Up to 3 layers are supported depending on GOP structure: I- and P-frames form one layer, reference B-frames can form a second layer and non-reference b-frames can form a third layer. Decoders can optionally decode only the lower temporal layers to generate a lower frame rate output. For example, given a bitstream with temporal IDs and with b-frames = 1 (i.e. IbPbPb display order), a decoder could decode all the frames for full frame rate output or only the I and P frames (lowest temporal layer) for a half frame rate output.',
  },
)

export type H265TemporalIds = Static<typeof H265TemporalIdsSchema>

export const H265TilesSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'H265Tiles',
  description:
    'Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded pictures.',
})

export type H265Tiles = Static<typeof H265TilesSchema>

export const H265UnregisteredSeiTimecodeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'H265UnregisteredSeiTimecode',
    description: 'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
  },
)

export type H265UnregisteredSeiTimecode = Static<typeof H265UnregisteredSeiTimecodeSchema>

export const H265WriteMp4PackagingTypeSchema = Type.Union(
  [Type.Literal('HVC1'), Type.Literal('HEV1')],
  {
    ref: 'H265WriteMp4PackagingType',
    description:
      "If the location of parameter set NAL units doesn't matter in your workflow, ignore this setting. Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an MPEG-4 container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample headers but not in the samples directly. For MP4 outputs, when you choose HVC1, your output video might not work properly with some downstream systems and video players. The service defaults to marking your output as HEV1. For these outputs, the service writes parameter set NAL units directly into the samples.",
  },
)

export type H265WriteMp4PackagingType = Static<typeof H265WriteMp4PackagingTypeSchema>

export const H265SettingsSchema = Type.Object(
  {
    AdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H265AdaptiveQuantizationSchema,
        Type.Any({
          description:
            'When you set Adaptive Quantization (H265AdaptiveQuantization) to Auto (AUTO), or leave blank, MediaConvert automatically applies quantization to improve the video quality of your output. Set Adaptive Quantization to Low (LOW), Medium (MEDIUM), High (HIGH), Higher (HIGHER), or Max (MAX) to manually control the strength of the quantization filter. When you do, you can specify a value for Spatial Adaptive Quantization (H265SpatialAdaptiveQuantization), Temporal Adaptive Quantization (H265TemporalAdaptiveQuantization), and Flicker Adaptive Quantization (H265FlickerAdaptiveQuantization), to further control the quantization filter. Set Adaptive Quantization to Off (OFF) to apply no quantization to your output.',
        }),
      ]),
    ),
    AlternateTransferFunctionSei: Type.Optional(
      Type.Intersect([
        H265AlternateTransferFunctionSeiSchema,
        Type.Any({
          description:
            'Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG) Electro-Optical Transfer Function (EOTF).',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1466400000Schema,
        Type.Any({
          description:
            'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
        }),
      ]),
    ),
    CodecLevel: Type.Optional(
      Type.Intersect([H265CodecLevelSchema, Type.Any({ description: 'H.265 Level.' })]),
    ),
    CodecProfile: Type.Optional(
      Type.Intersect([
        H265CodecProfileSchema,
        Type.Any({
          description:
            'Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are only available with the HEVC 4:2:2 License.',
        }),
      ]),
    ),
    DynamicSubGop: Type.Optional(
      Type.Intersect([
        H265DynamicSubGopSchema,
        Type.Any({
          description:
            'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
        }),
      ]),
    ),
    FlickerAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H265FlickerAdaptiveQuantizationSchema,
        Type.Any({
          description:
            'Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set adaptiveQuantization to a value other than Off (OFF).',
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        H265FramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        H265FramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    GopBReference: Type.Optional(
      Type.Intersect([
        H265GopBReferenceSchema,
        Type.Any({
          description:
            'If enable, use reference B frames for GOP structures that have B frames > 1.',
        }),
      ]),
    ),
    GopClosedCadence: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. If you do explicitly specify a value, for segmented outputs, don't set this value to 0.",
        }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description:
            'Use this setting only when you set GOP mode control (GopSizeUnits) to Specified, frames (FRAMES) or Specified, seconds (SECONDS). Specify the GOP length using a whole number of frames or a decimal value of seconds. MediaConvert will interpret this value as frames or seconds depending on the value you choose for GOP mode control (GopSizeUnits). If you want to allow MediaConvert to automatically determine GOP size, leave GOP size blank and set GOP mode control to Auto (AUTO). If your output group specifies HLS, DASH, or CMAF, leave GOP size blank and set GOP mode control to Auto in each output in your output group.',
        }),
      ]),
    ),
    GopSizeUnits: Type.Optional(
      Type.Intersect([
        H265GopSizeUnitsSchema,
        Type.Any({
          description:
            "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
        }),
      ]),
    ),
    HrdBufferFinalFillPercentage: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
        }),
      ]),
    ),
    HrdBufferInitialFillPercentage: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Percentage of the buffer that should initially be filled (HRD buffer model).',
        }),
      ]),
    ),
    HrdBufferSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1466400000Schema,
        Type.Any({
          description:
            'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
        }),
      ]),
    ),
    InterlaceMode: Type.Optional(
      Type.Intersect([
        H265InterlaceModeSchema,
        Type.Any({
          description:
            "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1466400000Schema,
        Type.Any({
          description:
            'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
        }),
      ]),
    ),
    MinIInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max30Schema,
        Type.Any({
          description:
            'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. When you explicitly specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
        }),
      ]),
    ),
    NumberBFramesBetweenReferenceFrames: Type.Optional(
      Type.Intersect([
        IntegerMin0Max7Schema,
        Type.Any({
          description:
            "Specify the number of B-frames that MediaConvert puts between reference frames in this output. Valid values are whole numbers from 0 through 7. When you don't specify a value, MediaConvert defaults to 2.",
        }),
      ]),
    ),
    NumberReferenceFrames: Type.Optional(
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
        H265ParControlSchema,
        Type.Any({
          description:
            'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
        }),
      ]),
    ),
    ParDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
        }),
      ]),
    ),
    ParNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
        }),
      ]),
    ),
    QualityTuningLevel: Type.Optional(
      Type.Intersect([
        H265QualityTuningLevelSchema,
        Type.Any({
          description:
            'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
        }),
      ]),
    ),
    QvbrSettings: Type.Optional(
      Type.Intersect([
        H265QvbrSettingsSchema,
        Type.Any({
          description:
            'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        H265RateControlModeSchema,
        Type.Any({
          description:
            'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
        }),
      ]),
    ),
    SampleAdaptiveOffsetFilterMode: Type.Optional(
      Type.Intersect([
        H265SampleAdaptiveOffsetFilterModeSchema,
        Type.Any({
          description:
            'Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best strength based on content',
        }),
      ]),
    ),
    ScanTypeConversionMode: Type.Optional(
      Type.Intersect([
        H265ScanTypeConversionModeSchema,
        Type.Any({
          description:
            "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
        }),
      ]),
    ),
    SceneChangeDetect: Type.Optional(
      Type.Intersect([
        H265SceneChangeDetectSchema,
        Type.Any({
          description:
            'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
        }),
      ]),
    ),
    Slices: Type.Optional(
      Type.Intersect([
        IntegerMin1Max32Schema,
        Type.Any({
          description:
            'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
        }),
      ]),
    ),
    SlowPal: Type.Optional(
      Type.Intersect([
        H265SlowPalSchema,
        Type.Any({
          description:
            'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
        }),
      ]),
    ),
    SpatialAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H265SpatialAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
        }),
      ]),
    ),
    Telecine: Type.Optional(
      Type.Intersect([
        H265TelecineSchema,
        Type.Any({
          description:
            'This field applies only if the Streams > Advanced > Framerate (framerate) field is set to 29.970. This field works with the Streams > Advanced > Preprocessors > Deinterlacer field (deinterlace_mode) and the Streams > Advanced > Interlaced Mode field (interlace_mode) to identify the scan type for the output: Progressive, Interlaced, Hard Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. - Soft: produces 23.976; the player converts this output to 29.97i.',
        }),
      ]),
    ),
    TemporalAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H265TemporalAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
        }),
      ]),
    ),
    TemporalIds: Type.Optional(
      Type.Intersect([
        H265TemporalIdsSchema,
        Type.Any({
          description:
            'Enables temporal layer identifiers in the encoded bitstream. Up to 3 layers are supported depending on GOP structure: I- and P-frames form one layer, reference B-frames can form a second layer and non-reference b-frames can form a third layer. Decoders can optionally decode only the lower temporal layers to generate a lower frame rate output. For example, given a bitstream with temporal IDs and with b-frames = 1 (i.e. IbPbPb display order), a decoder could decode all the frames for full frame rate output or only the I and P frames (lowest temporal layer) for a half frame rate output.',
        }),
      ]),
    ),
    Tiles: Type.Optional(
      Type.Intersect([
        H265TilesSchema,
        Type.Any({
          description:
            'Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded pictures.',
        }),
      ]),
    ),
    UnregisteredSeiTimecode: Type.Optional(
      Type.Intersect([
        H265UnregisteredSeiTimecodeSchema,
        Type.Any({
          description: 'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
        }),
      ]),
    ),
    WriteMp4PackagingType: Type.Optional(
      Type.Intersect([
        H265WriteMp4PackagingTypeSchema,
        Type.Any({
          description:
            "If the location of parameter set NAL units doesn't matter in your workflow, ignore this setting. Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an MPEG-4 container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample headers but not in the samples directly. For MP4 outputs, when you choose HVC1, your output video might not work properly with some downstream systems and video players. The service defaults to marking your output as HEV1. For these outputs, the service writes parameter set NAL units directly into the samples.",
        }),
      ]),
    ),
  },
  { ref: 'H265Settings', description: 'Settings for H265 codec' },
)

export type H265Settings = Static<typeof H265SettingsSchema>

export const Mpeg2AdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('OFF'), Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH')],
  {
    ref: 'Mpeg2AdaptiveQuantization',
    description:
      'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to the following settings: Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).',
  },
)

export type Mpeg2AdaptiveQuantization = Static<typeof Mpeg2AdaptiveQuantizationSchema>

export const IntegerMin1000Max288000000Schema = Type.Integer({
  ref: '__integerMin1000Max288000000',
  minimum: 1000,
  maximum: 288000000,
})

export type IntegerMin1000Max288000000 = Static<typeof IntegerMin1000Max288000000Schema>

export const Mpeg2CodecLevelSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('LOW'),
    Type.Literal('MAIN'),
    Type.Literal('HIGH1440'),
    Type.Literal('HIGH'),
  ],
  {
    ref: 'Mpeg2CodecLevel',
    description: 'Use Level (Mpeg2CodecLevel) to set the MPEG-2 level for the video output.',
  },
)

export type Mpeg2CodecLevel = Static<typeof Mpeg2CodecLevelSchema>

export const Mpeg2CodecProfileSchema = Type.Union(
  [Type.Literal('MAIN'), Type.Literal('PROFILE_422')],
  {
    ref: 'Mpeg2CodecProfile',
    description: 'Use Profile (Mpeg2CodecProfile) to set the MPEG-2 profile for the video output.',
  },
)

export type Mpeg2CodecProfile = Static<typeof Mpeg2CodecProfileSchema>

export const Mpeg2DynamicSubGopSchema = Type.Union(
  [Type.Literal('ADAPTIVE'), Type.Literal('STATIC')],
  {
    ref: 'Mpeg2DynamicSubGop',
    description:
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  },
)

export type Mpeg2DynamicSubGop = Static<typeof Mpeg2DynamicSubGopSchema>

export const Mpeg2FramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'Mpeg2FramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type Mpeg2FramerateControl = Static<typeof Mpeg2FramerateControlSchema>

export const Mpeg2FramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'Mpeg2FramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type Mpeg2FramerateConversionAlgorithm = Static<
  typeof Mpeg2FramerateConversionAlgorithmSchema
>

export const Mpeg2GopSizeUnitsSchema = Type.Union(
  [Type.Literal('FRAMES'), Type.Literal('SECONDS')],
  {
    ref: 'Mpeg2GopSizeUnits',
    description:
      "Specify the units for GOP size (GopSize). If you don't specify a value here, by default the encoder measures GOP size in frames.",
  },
)

export type Mpeg2GopSizeUnits = Static<typeof Mpeg2GopSizeUnitsSchema>

export const IntegerMin0Max47185920Schema = Type.Integer({
  ref: '__integerMin0Max47185920',
  minimum: 0,
  maximum: 47185920,
})

export type IntegerMin0Max47185920 = Static<typeof IntegerMin0Max47185920Schema>

export const Mpeg2InterlaceModeSchema = Type.Union(
  [
    Type.Literal('PROGRESSIVE'),
    Type.Literal('TOP_FIELD'),
    Type.Literal('BOTTOM_FIELD'),
    Type.Literal('FOLLOW_TOP_FIELD'),
    Type.Literal('FOLLOW_BOTTOM_FIELD'),
  ],
  {
    ref: 'Mpeg2InterlaceMode',
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  },
)

export type Mpeg2InterlaceMode = Static<typeof Mpeg2InterlaceModeSchema>

export const Mpeg2IntraDcPrecisionSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('INTRA_DC_PRECISION_8'),
    Type.Literal('INTRA_DC_PRECISION_9'),
    Type.Literal('INTRA_DC_PRECISION_10'),
    Type.Literal('INTRA_DC_PRECISION_11'),
  ],
  {
    ref: 'Mpeg2IntraDcPrecision',
    description:
      'Use Intra DC precision (Mpeg2IntraDcPrecision) to set quantization precision for intra-block DC coefficients. If you choose the value auto, the service will automatically select the precision based on the per-frame compression ratio.',
  },
)

export type Mpeg2IntraDcPrecision = Static<typeof Mpeg2IntraDcPrecisionSchema>

export const IntegerMin1000Max300000000Schema = Type.Integer({
  ref: '__integerMin1000Max300000000',
  minimum: 1000,
  maximum: 300000000,
})

export type IntegerMin1000Max300000000 = Static<typeof IntegerMin1000Max300000000Schema>

export const Mpeg2ParControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'Mpeg2ParControl',
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  },
)

export type Mpeg2ParControl = Static<typeof Mpeg2ParControlSchema>

export const Mpeg2QualityTuningLevelSchema = Type.Union(
  [Type.Literal('SINGLE_PASS'), Type.Literal('MULTI_PASS')],
  {
    ref: 'Mpeg2QualityTuningLevel',
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  },
)

export type Mpeg2QualityTuningLevel = Static<typeof Mpeg2QualityTuningLevelSchema>

export const Mpeg2RateControlModeSchema = Type.Union([Type.Literal('VBR'), Type.Literal('CBR')], {
  ref: 'Mpeg2RateControlMode',
  description:
    'Use Rate control mode (Mpeg2RateControlMode) to specify whether the bitrate is variable (vbr) or constant (cbr).',
})

export type Mpeg2RateControlMode = Static<typeof Mpeg2RateControlModeSchema>

export const Mpeg2ScanTypeConversionModeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('INTERLACED_OPTIMIZE')],
  {
    ref: 'Mpeg2ScanTypeConversionMode',
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  },
)

export type Mpeg2ScanTypeConversionMode = Static<typeof Mpeg2ScanTypeConversionModeSchema>

export const Mpeg2SceneChangeDetectSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'Mpeg2SceneChangeDetect',
    description:
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default.',
  },
)

export type Mpeg2SceneChangeDetect = Static<typeof Mpeg2SceneChangeDetectSchema>

export const Mpeg2SlowPalSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'Mpeg2SlowPal',
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
})

export type Mpeg2SlowPal = Static<typeof Mpeg2SlowPalSchema>

export const Mpeg2SpatialAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'Mpeg2SpatialAdaptiveQuantization',
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  },
)

export type Mpeg2SpatialAdaptiveQuantization = Static<typeof Mpeg2SpatialAdaptiveQuantizationSchema>

export const Mpeg2SyntaxSchema = Type.Union([Type.Literal('DEFAULT'), Type.Literal('D_10')], {
  ref: 'Mpeg2Syntax',
  description:
    "Specify whether this output's video uses the D10 syntax. Keep the default value to not use the syntax. Related settings: When you choose D10 (D_10) for your MXF profile (profile), you must also set this value to D10 (D_10).",
})

export type Mpeg2Syntax = Static<typeof Mpeg2SyntaxSchema>

export const Mpeg2TelecineSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SOFT'), Type.Literal('HARD')],
  {
    ref: 'Mpeg2Telecine',
    description:
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  },
)

export type Mpeg2Telecine = Static<typeof Mpeg2TelecineSchema>

export const Mpeg2TemporalAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'Mpeg2TemporalAdaptiveQuantization',
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  },
)

export type Mpeg2TemporalAdaptiveQuantization = Static<
  typeof Mpeg2TemporalAdaptiveQuantizationSchema
>

export const Mpeg2SettingsSchema = Type.Object(
  {
    AdaptiveQuantization: Type.Optional(
      Type.Intersect([
        Mpeg2AdaptiveQuantizationSchema,
        Type.Any({
          description:
            'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to the following settings: Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max288000000Schema,
        Type.Any({
          description:
            'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
        }),
      ]),
    ),
    CodecLevel: Type.Optional(
      Type.Intersect([
        Mpeg2CodecLevelSchema,
        Type.Any({
          description: 'Use Level (Mpeg2CodecLevel) to set the MPEG-2 level for the video output.',
        }),
      ]),
    ),
    CodecProfile: Type.Optional(
      Type.Intersect([
        Mpeg2CodecProfileSchema,
        Type.Any({
          description:
            'Use Profile (Mpeg2CodecProfile) to set the MPEG-2 profile for the video output.',
        }),
      ]),
    ),
    DynamicSubGop: Type.Optional(
      Type.Intersect([
        Mpeg2DynamicSubGopSchema,
        Type.Any({
          description:
            'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        Mpeg2FramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        Mpeg2FramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max1001Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin24Max60000Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    GopClosedCadence: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. When you create a streaming output, we recommend that you keep the default value, 1, so that players starting mid-stream receive an IDR frame as quickly as possible. Don't set this value to 0; that would break output segmenting.",
        }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description:
            'Specify the interval between keyframes, in seconds or frames, for this output. Default: 12 Related settings: When you specify the GOP size in seconds, set GOP mode control (GopSizeUnits) to Specified, seconds (SECONDS). The default value for GOP mode control (GopSizeUnits) is Frames (FRAMES).',
        }),
      ]),
    ),
    GopSizeUnits: Type.Optional(
      Type.Intersect([
        Mpeg2GopSizeUnitsSchema,
        Type.Any({
          description:
            "Specify the units for GOP size (GopSize). If you don't specify a value here, by default the encoder measures GOP size in frames.",
        }),
      ]),
    ),
    HrdBufferFinalFillPercentage: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
        }),
      ]),
    ),
    HrdBufferInitialFillPercentage: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Percentage of the buffer that should initially be filled (HRD buffer model).',
        }),
      ]),
    ),
    HrdBufferSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max47185920Schema,
        Type.Any({
          description:
            'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
        }),
      ]),
    ),
    InterlaceMode: Type.Optional(
      Type.Intersect([
        Mpeg2InterlaceModeSchema,
        Type.Any({
          description:
            "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
        }),
      ]),
    ),
    IntraDcPrecision: Type.Optional(
      Type.Intersect([
        Mpeg2IntraDcPrecisionSchema,
        Type.Any({
          description:
            'Use Intra DC precision (Mpeg2IntraDcPrecision) to set quantization precision for intra-block DC coefficients. If you choose the value auto, the service will automatically select the precision based on the per-frame compression ratio.',
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max300000000Schema,
        Type.Any({
          description:
            'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000.',
        }),
      ]),
    ),
    MinIInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max30Schema,
        Type.Any({
          description:
            'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. When you specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
        }),
      ]),
    ),
    NumberBFramesBetweenReferenceFrames: Type.Optional(
      Type.Intersect([
        IntegerMin0Max7Schema,
        Type.Any({
          description:
            "Specify the number of B-frames that MediaConvert puts between reference frames in this output. Valid values are whole numbers from 0 through 7. When you don't specify a value, MediaConvert defaults to 2.",
        }),
      ]),
    ),
    ParControl: Type.Optional(
      Type.Intersect([
        Mpeg2ParControlSchema,
        Type.Any({
          description:
            'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
        }),
      ]),
    ),
    ParDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
        }),
      ]),
    ),
    ParNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
        }),
      ]),
    ),
    QualityTuningLevel: Type.Optional(
      Type.Intersect([
        Mpeg2QualityTuningLevelSchema,
        Type.Any({
          description:
            'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        Mpeg2RateControlModeSchema,
        Type.Any({
          description:
            'Use Rate control mode (Mpeg2RateControlMode) to specify whether the bitrate is variable (vbr) or constant (cbr).',
        }),
      ]),
    ),
    ScanTypeConversionMode: Type.Optional(
      Type.Intersect([
        Mpeg2ScanTypeConversionModeSchema,
        Type.Any({
          description:
            "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
        }),
      ]),
    ),
    SceneChangeDetect: Type.Optional(
      Type.Intersect([
        Mpeg2SceneChangeDetectSchema,
        Type.Any({
          description:
            'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default.',
        }),
      ]),
    ),
    SlowPal: Type.Optional(
      Type.Intersect([
        Mpeg2SlowPalSchema,
        Type.Any({
          description:
            'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
        }),
      ]),
    ),
    Softness: Type.Optional(
      Type.Intersect([
        IntegerMin0Max128Schema,
        Type.Any({
          description:
            "Ignore this setting unless you need to comply with a specification that requires a specific value. If you don't have a specification requirement, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, to use the AWS Elemental default matrices. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.",
        }),
      ]),
    ),
    SpatialAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        Mpeg2SpatialAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
        }),
      ]),
    ),
    Syntax: Type.Optional(
      Type.Intersect([
        Mpeg2SyntaxSchema,
        Type.Any({
          description:
            "Specify whether this output's video uses the D10 syntax. Keep the default value to not use the syntax. Related settings: When you choose D10 (D_10) for your MXF profile (profile), you must also set this value to D10 (D_10).",
        }),
      ]),
    ),
    Telecine: Type.Optional(
      Type.Intersect([
        Mpeg2TelecineSchema,
        Type.Any({
          description:
            'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
        }),
      ]),
    ),
    TemporalAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        Mpeg2TemporalAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
        }),
      ]),
    ),
  },
  {
    ref: 'Mpeg2Settings',
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value MPEG2.',
  },
)

export type Mpeg2Settings = Static<typeof Mpeg2SettingsSchema>

export const ProresChromaSamplingSchema = Type.Union(
  [Type.Literal('PRESERVE_444_SAMPLING'), Type.Literal('SUBSAMPLE_TO_422')],
  {
    ref: 'ProresChromaSampling',
    description:
      'This setting applies only to ProRes 4444 and ProRes 4444 XQ outputs that you create from inputs that use 4:4:4 chroma sampling. Set Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING) to allow outputs to also use 4:4:4 chroma sampling. You must specify a value for this setting when your output codec profile supports 4:4:4 chroma sampling. Related Settings: When you set Chroma sampling to Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING), you must choose an output codec profile that supports 4:4:4 chroma sampling. These values for Profile (CodecProfile) support 4:4:4 chroma sampling: Apple ProRes 4444 (APPLE_PRORES_4444) or Apple ProRes 4444 XQ (APPLE_PRORES_4444_XQ). When you set Chroma sampling to Preserve 4:4:4 sampling, you must disable all video preprocessors except for Nexguard file marker (PartnerWatermarking). When you set Chroma sampling to Preserve 4:4:4 sampling and use framerate conversion, you must set Frame rate conversion algorithm (FramerateConversionAlgorithm) to Drop duplicate (DUPLICATE_DROP).',
  },
)

export type ProresChromaSampling = Static<typeof ProresChromaSamplingSchema>

export const ProresCodecProfileSchema = Type.Union(
  [
    Type.Literal('APPLE_PRORES_422'),
    Type.Literal('APPLE_PRORES_422_HQ'),
    Type.Literal('APPLE_PRORES_422_LT'),
    Type.Literal('APPLE_PRORES_422_PROXY'),
    Type.Literal('APPLE_PRORES_4444'),
    Type.Literal('APPLE_PRORES_4444_XQ'),
  ],
  {
    ref: 'ProresCodecProfile',
    description:
      'Use Profile (ProResCodecProfile) to specify the type of Apple ProRes codec to use for this output.',
  },
)

export type ProresCodecProfile = Static<typeof ProresCodecProfileSchema>

export const ProresFramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'ProresFramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type ProresFramerateControl = Static<typeof ProresFramerateControlSchema>

export const ProresFramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'ProresFramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type ProresFramerateConversionAlgorithm = Static<
  typeof ProresFramerateConversionAlgorithmSchema
>

export const ProresInterlaceModeSchema = Type.Union(
  [
    Type.Literal('PROGRESSIVE'),
    Type.Literal('TOP_FIELD'),
    Type.Literal('BOTTOM_FIELD'),
    Type.Literal('FOLLOW_TOP_FIELD'),
    Type.Literal('FOLLOW_BOTTOM_FIELD'),
  ],
  {
    ref: 'ProresInterlaceMode',
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  },
)

export type ProresInterlaceMode = Static<typeof ProresInterlaceModeSchema>

export const ProresParControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'ProresParControl',
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  },
)

export type ProresParControl = Static<typeof ProresParControlSchema>

export const ProresScanTypeConversionModeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('INTERLACED_OPTIMIZE')],
  {
    ref: 'ProresScanTypeConversionMode',
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  },
)

export type ProresScanTypeConversionMode = Static<typeof ProresScanTypeConversionModeSchema>

export const ProresSlowPalSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'ProresSlowPal',
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
})

export type ProresSlowPal = Static<typeof ProresSlowPalSchema>

export const ProresTelecineSchema = Type.Union([Type.Literal('NONE'), Type.Literal('HARD')], {
  ref: 'ProresTelecine',
  description:
    'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
})

export type ProresTelecine = Static<typeof ProresTelecineSchema>

export const ProresSettingsSchema = Type.Object(
  {
    ChromaSampling: Type.Optional(
      Type.Intersect([
        ProresChromaSamplingSchema,
        Type.Any({
          description:
            'This setting applies only to ProRes 4444 and ProRes 4444 XQ outputs that you create from inputs that use 4:4:4 chroma sampling. Set Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING) to allow outputs to also use 4:4:4 chroma sampling. You must specify a value for this setting when your output codec profile supports 4:4:4 chroma sampling. Related Settings: When you set Chroma sampling to Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING), you must choose an output codec profile that supports 4:4:4 chroma sampling. These values for Profile (CodecProfile) support 4:4:4 chroma sampling: Apple ProRes 4444 (APPLE_PRORES_4444) or Apple ProRes 4444 XQ (APPLE_PRORES_4444_XQ). When you set Chroma sampling to Preserve 4:4:4 sampling, you must disable all video preprocessors except for Nexguard file marker (PartnerWatermarking). When you set Chroma sampling to Preserve 4:4:4 sampling and use framerate conversion, you must set Frame rate conversion algorithm (FramerateConversionAlgorithm) to Drop duplicate (DUPLICATE_DROP).',
        }),
      ]),
    ),
    CodecProfile: Type.Optional(
      Type.Intersect([
        ProresCodecProfileSchema,
        Type.Any({
          description:
            'Use Profile (ProResCodecProfile) to specify the type of Apple ProRes codec to use for this output.',
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        ProresFramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        ProresFramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    InterlaceMode: Type.Optional(
      Type.Intersect([
        ProresInterlaceModeSchema,
        Type.Any({
          description:
            "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
        }),
      ]),
    ),
    ParControl: Type.Optional(
      Type.Intersect([
        ProresParControlSchema,
        Type.Any({
          description:
            'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
        }),
      ]),
    ),
    ParDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
        }),
      ]),
    ),
    ParNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
        }),
      ]),
    ),
    ScanTypeConversionMode: Type.Optional(
      Type.Intersect([
        ProresScanTypeConversionModeSchema,
        Type.Any({
          description:
            "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
        }),
      ]),
    ),
    SlowPal: Type.Optional(
      Type.Intersect([
        ProresSlowPalSchema,
        Type.Any({
          description:
            'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
        }),
      ]),
    ),
    Telecine: Type.Optional(
      Type.Intersect([
        ProresTelecineSchema,
        Type.Any({
          description:
            'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProresSettings',
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value PRORES.',
  },
)

export type ProresSettings = Static<typeof ProresSettingsSchema>

export const Vc3FramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'Vc3FramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type Vc3FramerateControl = Static<typeof Vc3FramerateControlSchema>

export const Vc3FramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'Vc3FramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type Vc3FramerateConversionAlgorithm = Static<typeof Vc3FramerateConversionAlgorithmSchema>

export const Vc3InterlaceModeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('PROGRESSIVE')],
  {
    ref: 'Vc3InterlaceMode',
    description:
      "Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert will create a progressive output.",
  },
)

export type Vc3InterlaceMode = Static<typeof Vc3InterlaceModeSchema>

export const Vc3ScanTypeConversionModeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('INTERLACED_OPTIMIZE')],
  {
    ref: 'Vc3ScanTypeConversionMode',
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  },
)

export type Vc3ScanTypeConversionMode = Static<typeof Vc3ScanTypeConversionModeSchema>

export const Vc3SlowPalSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'Vc3SlowPal',
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
})

export type Vc3SlowPal = Static<typeof Vc3SlowPalSchema>

export const Vc3TelecineSchema = Type.Union([Type.Literal('NONE'), Type.Literal('HARD')], {
  ref: 'Vc3Telecine',
  description:
    'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
})

export type Vc3Telecine = Static<typeof Vc3TelecineSchema>

export const Vc3ClassSchema = Type.Union(
  [Type.Literal('CLASS_145_8BIT'), Type.Literal('CLASS_220_8BIT'), Type.Literal('CLASS_220_10BIT')],
  {
    ref: 'Vc3Class',
    description:
      'Specify the VC3 class to choose the quality characteristics for this output. VC3 class, together with the settings Framerate (framerateNumerator and framerateDenominator) and Resolution (height and width), determine your output bitrate. For example, say that your video resolution is 1920x1080 and your framerate is 29.97. Then Class 145 (CLASS_145) gives you an output with a bitrate of approximately 145 Mbps and Class 220 (CLASS_220) gives you and output with a bitrate of approximately 220 Mbps. VC3 class also specifies the color bit depth of your output.',
  },
)

export type Vc3Class = Static<typeof Vc3ClassSchema>

export const Vc3SettingsSchema = Type.Object(
  {
    FramerateControl: Type.Optional(
      Type.Intersect([
        Vc3FramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        Vc3FramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max1001Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin24Max60000Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    InterlaceMode: Type.Optional(
      Type.Intersect([
        Vc3InterlaceModeSchema,
        Type.Any({
          description:
            "Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert will create a progressive output.",
        }),
      ]),
    ),
    ScanTypeConversionMode: Type.Optional(
      Type.Intersect([
        Vc3ScanTypeConversionModeSchema,
        Type.Any({
          description:
            "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
        }),
      ]),
    ),
    SlowPal: Type.Optional(
      Type.Intersect([
        Vc3SlowPalSchema,
        Type.Any({
          description:
            'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
        }),
      ]),
    ),
    Telecine: Type.Optional(
      Type.Intersect([
        Vc3TelecineSchema,
        Type.Any({
          description:
            'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
        }),
      ]),
    ),
    Vc3Class: Type.Optional(
      Type.Intersect([
        Vc3ClassSchema,
        Type.Any({
          description:
            'Specify the VC3 class to choose the quality characteristics for this output. VC3 class, together with the settings Framerate (framerateNumerator and framerateDenominator) and Resolution (height and width), determine your output bitrate. For example, say that your video resolution is 1920x1080 and your framerate is 29.97. Then Class 145 (CLASS_145) gives you an output with a bitrate of approximately 145 Mbps and Class 220 (CLASS_220) gives you and output with a bitrate of approximately 220 Mbps. VC3 class also specifies the color bit depth of your output.',
        }),
      ]),
    ),
  },
  {
    ref: 'Vc3Settings',
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VC3',
  },
)

export type Vc3Settings = Static<typeof Vc3SettingsSchema>

export const Vp8FramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'Vp8FramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type Vp8FramerateControl = Static<typeof Vp8FramerateControlSchema>

export const Vp8FramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'Vp8FramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type Vp8FramerateConversionAlgorithm = Static<typeof Vp8FramerateConversionAlgorithmSchema>

export const Vp8ParControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'Vp8ParControl',
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  },
)

export type Vp8ParControl = Static<typeof Vp8ParControlSchema>

export const Vp8QualityTuningLevelSchema = Type.Union(
  [Type.Literal('MULTI_PASS'), Type.Literal('MULTI_PASS_HQ')],
  {
    ref: 'Vp8QualityTuningLevel',
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
  },
)

export type Vp8QualityTuningLevel = Static<typeof Vp8QualityTuningLevelSchema>

export const Vp8RateControlModeSchema = Type.Literal('VBR', {
  ref: 'Vp8RateControlMode',
  description: 'With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode.',
})

export type Vp8RateControlMode = Static<typeof Vp8RateControlModeSchema>

export const Vp8SettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1152000000Schema,
        Type.Any({
          description:
            'Target bitrate in bits/second. For example, enter five megabits per second as 5000000.',
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        Vp8FramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        Vp8FramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description: 'GOP Length (keyframe interval) in frames. Must be greater than zero.',
        }),
      ]),
    ),
    HrdBufferSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max47185920Schema,
        Type.Any({
          description:
            'Optional. Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max1152000000Schema,
        Type.Any({
          description:
            'Ignore this setting unless you set qualityTuningLevel to MULTI_PASS. Optional. Specify the maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. The default behavior uses twice the target bitrate as the maximum bitrate.',
        }),
      ]),
    ),
    ParControl: Type.Optional(
      Type.Intersect([
        Vp8ParControlSchema,
        Type.Any({
          description:
            'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
        }),
      ]),
    ),
    ParDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
        }),
      ]),
    ),
    ParNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
        }),
      ]),
    ),
    QualityTuningLevel: Type.Optional(
      Type.Intersect([
        Vp8QualityTuningLevelSchema,
        Type.Any({
          description:
            'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        Vp8RateControlModeSchema,
        Type.Any({
          description:
            'With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode.',
        }),
      ]),
    ),
  },
  {
    ref: 'Vp8Settings',
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP8.',
  },
)

export type Vp8Settings = Static<typeof Vp8SettingsSchema>

export const IntegerMin1000Max480000000Schema = Type.Integer({
  ref: '__integerMin1000Max480000000',
  minimum: 1000,
  maximum: 480000000,
})

export type IntegerMin1000Max480000000 = Static<typeof IntegerMin1000Max480000000Schema>

export const Vp9FramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'Vp9FramerateControl',
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type Vp9FramerateControl = Static<typeof Vp9FramerateControlSchema>

export const Vp9FramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'Vp9FramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type Vp9FramerateConversionAlgorithm = Static<typeof Vp9FramerateConversionAlgorithmSchema>

export const Vp9ParControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'Vp9ParControl',
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  },
)

export type Vp9ParControl = Static<typeof Vp9ParControlSchema>

export const Vp9QualityTuningLevelSchema = Type.Union(
  [Type.Literal('MULTI_PASS'), Type.Literal('MULTI_PASS_HQ')],
  {
    ref: 'Vp9QualityTuningLevel',
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
  },
)

export type Vp9QualityTuningLevel = Static<typeof Vp9QualityTuningLevelSchema>

export const Vp9RateControlModeSchema = Type.Literal('VBR', {
  ref: 'Vp9RateControlMode',
  description: 'With the VP9 codec, you can use only the variable bitrate (VBR) rate control mode.',
})

export type Vp9RateControlMode = Static<typeof Vp9RateControlModeSchema>

export const Vp9SettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max480000000Schema,
        Type.Any({
          description:
            'Target bitrate in bits/second. For example, enter five megabits per second as 5000000.',
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        Vp9FramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        Vp9FramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description: 'GOP Length (keyframe interval) in frames. Must be greater than zero.',
        }),
      ]),
    ),
    HrdBufferSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max47185920Schema,
        Type.Any({
          description:
            'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max480000000Schema,
        Type.Any({
          description:
            'Ignore this setting unless you set qualityTuningLevel to MULTI_PASS. Optional. Specify the maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. The default behavior uses twice the target bitrate as the maximum bitrate.',
        }),
      ]),
    ),
    ParControl: Type.Optional(
      Type.Intersect([
        Vp9ParControlSchema,
        Type.Any({
          description:
            'Optional. Specify how the service determines the pixel aspect ratio for this output. The default behavior is to use the same pixel aspect ratio as your input video.',
        }),
      ]),
    ),
    ParDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
        }),
      ]),
    ),
    ParNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
        }),
      ]),
    ),
    QualityTuningLevel: Type.Optional(
      Type.Intersect([
        Vp9QualityTuningLevelSchema,
        Type.Any({
          description:
            'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        Vp9RateControlModeSchema,
        Type.Any({
          description:
            'With the VP9 codec, you can use only the variable bitrate (VBR) rate control mode.',
        }),
      ]),
    ),
  },
  {
    ref: 'Vp9Settings',
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP9.',
  },
)

export type Vp9Settings = Static<typeof Vp9SettingsSchema>

export const XavcAdaptiveQuantizationSchema = Type.Union(
  [
    Type.Literal('OFF'),
    Type.Literal('AUTO'),
    Type.Literal('LOW'),
    Type.Literal('MEDIUM'),
    Type.Literal('HIGH'),
    Type.Literal('HIGHER'),
    Type.Literal('MAX'),
  ],
  {
    ref: 'XavcAdaptiveQuantization',
    description:
      "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set Adaptive quantization (adaptiveQuantization) to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off (OFF). Related settings: The value that you choose here applies to the following settings: Flicker adaptive quantization (flickerAdaptiveQuantization), Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).",
  },
)

export type XavcAdaptiveQuantization = Static<typeof XavcAdaptiveQuantizationSchema>

export const XavcEntropyEncodingSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('CABAC'), Type.Literal('CAVLC')],
  {
    ref: 'XavcEntropyEncoding',
    description:
      "Optional. Choose a specific entropy encoding mode only when you want to override XAVC recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file format specifies given this output's operating point.",
  },
)

export type XavcEntropyEncoding = Static<typeof XavcEntropyEncodingSchema>

export const XavcFramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  {
    ref: 'XavcFramerateControl',
    description:
      'If you are using the console, use the Frame rate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list. The framerates shown in the dropdown list are decimal approximations of fractions. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate that you specify in the settings FramerateNumerator and FramerateDenominator.',
  },
)

export type XavcFramerateControl = Static<typeof XavcFramerateControlSchema>

export const XavcFramerateConversionAlgorithmSchema = Type.Union(
  [Type.Literal('DUPLICATE_DROP'), Type.Literal('INTERPOLATE'), Type.Literal('FRAMEFORMER')],
  {
    ref: 'XavcFramerateConversionAlgorithm',
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  },
)

export type XavcFramerateConversionAlgorithm = Static<typeof XavcFramerateConversionAlgorithmSchema>

export const XavcProfileSchema = Type.Union(
  [
    Type.Literal('XAVC_HD_INTRA_CBG'),
    Type.Literal('XAVC_4K_INTRA_CBG'),
    Type.Literal('XAVC_4K_INTRA_VBR'),
    Type.Literal('XAVC_HD'),
    Type.Literal('XAVC_4K'),
  ],
  {
    ref: 'XavcProfile',
    description:
      "Specify the XAVC profile for this output. For more information, see the Sony documentation at https://www.xavc-info.org/. Note that MediaConvert doesn't support the interlaced video XAVC operating points for XAVC_HD_INTRA_CBG. To create an interlaced XAVC output, choose the profile XAVC_HD.",
  },
)

export type XavcProfile = Static<typeof XavcProfileSchema>

export const XavcSlowPalSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'XavcSlowPal',
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Frame rate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
})

export type XavcSlowPal = Static<typeof XavcSlowPalSchema>

export const XavcSpatialAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'XavcSpatialAdaptiveQuantization',
    description:
      "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  },
)

export type XavcSpatialAdaptiveQuantization = Static<typeof XavcSpatialAdaptiveQuantizationSchema>

export const XavcTemporalAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'XavcTemporalAdaptiveQuantization',
    description:
      "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal adaptive quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  },
)

export type XavcTemporalAdaptiveQuantization = Static<typeof XavcTemporalAdaptiveQuantizationSchema>

export const Xavc4kIntraCbgProfileClassSchema = Type.Union(
  [Type.Literal('CLASS_100'), Type.Literal('CLASS_300'), Type.Literal('CLASS_480')],
  {
    ref: 'Xavc4kIntraCbgProfileClass',
    description:
      'Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  },
)

export type Xavc4kIntraCbgProfileClass = Static<typeof Xavc4kIntraCbgProfileClassSchema>

export const Xavc4kIntraCbgProfileSettingsSchema = Type.Object(
  {
    XavcClass: Type.Optional(
      Type.Intersect([
        Xavc4kIntraCbgProfileClassSchema,
        Type.Any({
          description:
            'Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
        }),
      ]),
    ),
  },
  {
    ref: 'Xavc4kIntraCbgProfileSettings',
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_CBG.',
  },
)

export type Xavc4kIntraCbgProfileSettings = Static<typeof Xavc4kIntraCbgProfileSettingsSchema>

export const Xavc4kIntraVbrProfileClassSchema = Type.Union(
  [Type.Literal('CLASS_100'), Type.Literal('CLASS_300'), Type.Literal('CLASS_480')],
  {
    ref: 'Xavc4kIntraVbrProfileClass',
    description:
      'Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  },
)

export type Xavc4kIntraVbrProfileClass = Static<typeof Xavc4kIntraVbrProfileClassSchema>

export const Xavc4kIntraVbrProfileSettingsSchema = Type.Object(
  {
    XavcClass: Type.Optional(
      Type.Intersect([
        Xavc4kIntraVbrProfileClassSchema,
        Type.Any({
          description:
            'Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
        }),
      ]),
    ),
  },
  {
    ref: 'Xavc4kIntraVbrProfileSettings',
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_VBR.',
  },
)

export type Xavc4kIntraVbrProfileSettings = Static<typeof Xavc4kIntraVbrProfileSettingsSchema>

export const Xavc4kProfileBitrateClassSchema = Type.Union(
  [
    Type.Literal('BITRATE_CLASS_100'),
    Type.Literal('BITRATE_CLASS_140'),
    Type.Literal('BITRATE_CLASS_200'),
  ],
  {
    ref: 'Xavc4kProfileBitrateClass',
    description:
      'Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  },
)

export type Xavc4kProfileBitrateClass = Static<typeof Xavc4kProfileBitrateClassSchema>

export const Xavc4kProfileCodecProfileSchema = Type.Union(
  [Type.Literal('HIGH'), Type.Literal('HIGH_422')],
  {
    ref: 'Xavc4kProfileCodecProfile',
    description:
      'Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit, 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.',
  },
)

export type Xavc4kProfileCodecProfile = Static<typeof Xavc4kProfileCodecProfileSchema>

export const XavcFlickerAdaptiveQuantizationSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'XavcFlickerAdaptiveQuantization',
    description:
      'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
  },
)

export type XavcFlickerAdaptiveQuantization = Static<typeof XavcFlickerAdaptiveQuantizationSchema>

export const XavcGopBReferenceSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'XavcGopBReference',
    description:
      "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
  },
)

export type XavcGopBReference = Static<typeof XavcGopBReferenceSchema>

export const Xavc4kProfileQualityTuningLevelSchema = Type.Union(
  [Type.Literal('SINGLE_PASS'), Type.Literal('SINGLE_PASS_HQ'), Type.Literal('MULTI_PASS_HQ')],
  {
    ref: 'Xavc4kProfileQualityTuningLevel',
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  },
)

export type Xavc4kProfileQualityTuningLevel = Static<typeof Xavc4kProfileQualityTuningLevelSchema>

export const IntegerMin8Max12Schema = Type.Integer({
  ref: '__integerMin8Max12',
  minimum: 8,
  maximum: 12,
})

export type IntegerMin8Max12 = Static<typeof IntegerMin8Max12Schema>

export const Xavc4kProfileSettingsSchema = Type.Object(
  {
    BitrateClass: Type.Optional(
      Type.Intersect([
        Xavc4kProfileBitrateClassSchema,
        Type.Any({
          description:
            'Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
        }),
      ]),
    ),
    CodecProfile: Type.Optional(
      Type.Intersect([
        Xavc4kProfileCodecProfileSchema,
        Type.Any({
          description:
            'Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit, 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.',
        }),
      ]),
    ),
    FlickerAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        XavcFlickerAdaptiveQuantizationSchema,
        Type.Any({
          description:
            'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
        }),
      ]),
    ),
    GopBReference: Type.Optional(
      Type.Intersect([
        XavcGopBReferenceSchema,
        Type.Any({
          description:
            "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
        }),
      ]),
    ),
    GopClosedCadence: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
        }),
      ]),
    ),
    HrdBufferSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1152000000Schema,
        Type.Any({
          description:
            "Specify the size of the buffer that MediaConvert uses in the HRD buffer model for this output. Specify this value in bits; for example, enter five megabits as 5000000. When you don't set this value, or you set it to zero, MediaConvert calculates the default by doubling the bitrate of this output point.",
        }),
      ]),
    ),
    QualityTuningLevel: Type.Optional(
      Type.Intersect([
        Xavc4kProfileQualityTuningLevelSchema,
        Type.Any({
          description:
            'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
        }),
      ]),
    ),
    Slices: Type.Optional(
      Type.Intersect([
        IntegerMin8Max12Schema,
        Type.Any({
          description:
            'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
        }),
      ]),
    ),
  },
  {
    ref: 'Xavc4kProfileSettings',
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K.',
  },
)

export type Xavc4kProfileSettings = Static<typeof Xavc4kProfileSettingsSchema>

export const XavcHdIntraCbgProfileClassSchema = Type.Union(
  [Type.Literal('CLASS_50'), Type.Literal('CLASS_100'), Type.Literal('CLASS_200')],
  {
    ref: 'XavcHdIntraCbgProfileClass',
    description:
      'Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  },
)

export type XavcHdIntraCbgProfileClass = Static<typeof XavcHdIntraCbgProfileClassSchema>

export const XavcHdIntraCbgProfileSettingsSchema = Type.Object(
  {
    XavcClass: Type.Optional(
      Type.Intersect([
        XavcHdIntraCbgProfileClassSchema,
        Type.Any({
          description:
            'Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
        }),
      ]),
    ),
  },
  {
    ref: 'XavcHdIntraCbgProfileSettings',
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD_INTRA_CBG.',
  },
)

export type XavcHdIntraCbgProfileSettings = Static<typeof XavcHdIntraCbgProfileSettingsSchema>

export const XavcHdProfileBitrateClassSchema = Type.Union(
  [
    Type.Literal('BITRATE_CLASS_25'),
    Type.Literal('BITRATE_CLASS_35'),
    Type.Literal('BITRATE_CLASS_50'),
  ],
  {
    ref: 'XavcHdProfileBitrateClass',
    description:
      'Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  },
)

export type XavcHdProfileBitrateClass = Static<typeof XavcHdProfileBitrateClassSchema>

export const XavcInterlaceModeSchema = Type.Union(
  [
    Type.Literal('PROGRESSIVE'),
    Type.Literal('TOP_FIELD'),
    Type.Literal('BOTTOM_FIELD'),
    Type.Literal('FOLLOW_TOP_FIELD'),
    Type.Literal('FOLLOW_BOTTOM_FIELD'),
  ],
  {
    ref: 'XavcInterlaceMode',
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  },
)

export type XavcInterlaceMode = Static<typeof XavcInterlaceModeSchema>

export const XavcHdProfileQualityTuningLevelSchema = Type.Union(
  [Type.Literal('SINGLE_PASS'), Type.Literal('SINGLE_PASS_HQ'), Type.Literal('MULTI_PASS_HQ')],
  {
    ref: 'XavcHdProfileQualityTuningLevel',
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  },
)

export type XavcHdProfileQualityTuningLevel = Static<typeof XavcHdProfileQualityTuningLevelSchema>

export const IntegerMin4Max12Schema = Type.Integer({
  ref: '__integerMin4Max12',
  minimum: 4,
  maximum: 12,
})

export type IntegerMin4Max12 = Static<typeof IntegerMin4Max12Schema>

export const XavcHdProfileTelecineSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('HARD')],
  {
    ref: 'XavcHdProfileTelecine',
    description:
      'Ignore this setting unless you set Frame rate (framerateNumerator divided by framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard (HARD). Otherwise, keep the default value None (NONE). For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.',
  },
)

export type XavcHdProfileTelecine = Static<typeof XavcHdProfileTelecineSchema>

export const XavcHdProfileSettingsSchema = Type.Object(
  {
    BitrateClass: Type.Optional(
      Type.Intersect([
        XavcHdProfileBitrateClassSchema,
        Type.Any({
          description:
            'Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
        }),
      ]),
    ),
    FlickerAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        XavcFlickerAdaptiveQuantizationSchema,
        Type.Any({
          description:
            'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
        }),
      ]),
    ),
    GopBReference: Type.Optional(
      Type.Intersect([
        XavcGopBReferenceSchema,
        Type.Any({
          description:
            "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
        }),
      ]),
    ),
    GopClosedCadence: Type.Optional(
      Type.Intersect([
        IntegerMin0Max2147483647Schema,
        Type.Any({
          description:
            'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
        }),
      ]),
    ),
    HrdBufferSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1152000000Schema,
        Type.Any({
          description:
            "Specify the size of the buffer that MediaConvert uses in the HRD buffer model for this output. Specify this value in bits; for example, enter five megabits as 5000000. When you don't set this value, or you set it to zero, MediaConvert calculates the default by doubling the bitrate of this output point.",
        }),
      ]),
    ),
    InterlaceMode: Type.Optional(
      Type.Intersect([
        XavcInterlaceModeSchema,
        Type.Any({
          description:
            "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
        }),
      ]),
    ),
    QualityTuningLevel: Type.Optional(
      Type.Intersect([
        XavcHdProfileQualityTuningLevelSchema,
        Type.Any({
          description:
            'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
        }),
      ]),
    ),
    Slices: Type.Optional(
      Type.Intersect([
        IntegerMin4Max12Schema,
        Type.Any({
          description:
            'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
        }),
      ]),
    ),
    Telecine: Type.Optional(
      Type.Intersect([
        XavcHdProfileTelecineSchema,
        Type.Any({
          description:
            'Ignore this setting unless you set Frame rate (framerateNumerator divided by framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard (HARD). Otherwise, keep the default value None (NONE). For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.',
        }),
      ]),
    ),
  },
  {
    ref: 'XavcHdProfileSettings',
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD.',
  },
)

export type XavcHdProfileSettings = Static<typeof XavcHdProfileSettingsSchema>

export const XavcSettingsSchema = Type.Object(
  {
    AdaptiveQuantization: Type.Optional(
      Type.Intersect([
        XavcAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set Adaptive quantization (adaptiveQuantization) to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off (OFF). Related settings: The value that you choose here applies to the following settings: Flicker adaptive quantization (flickerAdaptiveQuantization), Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).",
        }),
      ]),
    ),
    EntropyEncoding: Type.Optional(
      Type.Intersect([
        XavcEntropyEncodingSchema,
        Type.Any({
          description:
            "Optional. Choose a specific entropy encoding mode only when you want to override XAVC recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file format specifies given this output's operating point.",
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        XavcFramerateControlSchema,
        Type.Any({
          description:
            'If you are using the console, use the Frame rate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list. The framerates shown in the dropdown list are decimal approximations of fractions. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate that you specify in the settings FramerateNumerator and FramerateDenominator.',
        }),
      ]),
    ),
    FramerateConversionAlgorithm: Type.Optional(
      Type.Intersect([
        XavcFramerateConversionAlgorithmSchema,
        Type.Any({
          description:
            'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Max1001Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Frame rate. In this example, specify 23.976.',
        }),
      ]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin24Max60000Schema,
        Type.Any({
          description:
            'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
        }),
      ]),
    ),
    Profile: Type.Optional(
      Type.Intersect([
        XavcProfileSchema,
        Type.Any({
          description:
            "Specify the XAVC profile for this output. For more information, see the Sony documentation at https://www.xavc-info.org/. Note that MediaConvert doesn't support the interlaced video XAVC operating points for XAVC_HD_INTRA_CBG. To create an interlaced XAVC output, choose the profile XAVC_HD.",
        }),
      ]),
    ),
    SlowPal: Type.Optional(
      Type.Intersect([
        XavcSlowPalSchema,
        Type.Any({
          description:
            'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Frame rate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
        }),
      ]),
    ),
    Softness: Type.Optional(
      Type.Intersect([
        IntegerMin0Max128Schema,
        Type.Any({
          description:
            'Ignore this setting unless your downstream workflow requires that you specify it explicitly. Otherwise, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, for flat quantization. Choose the value 1 or 16 to use the default JVT softening quantization matricies from the H.264 specification. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.',
        }),
      ]),
    ),
    SpatialAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        XavcSpatialAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
        }),
      ]),
    ),
    TemporalAdaptiveQuantization: Type.Optional(
      Type.Intersect([
        XavcTemporalAdaptiveQuantizationSchema,
        Type.Any({
          description:
            "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal adaptive quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
        }),
      ]),
    ),
    Xavc4kIntraCbgProfileSettings: Type.Optional(
      Type.Intersect([
        Xavc4kIntraCbgProfileSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_CBG.',
        }),
      ]),
    ),
    Xavc4kIntraVbrProfileSettings: Type.Optional(
      Type.Intersect([
        Xavc4kIntraVbrProfileSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_VBR.',
        }),
      ]),
    ),
    Xavc4kProfileSettings: Type.Optional(
      Type.Intersect([
        Xavc4kProfileSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K.',
        }),
      ]),
    ),
    XavcHdIntraCbgProfileSettings: Type.Optional(
      Type.Intersect([
        XavcHdIntraCbgProfileSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD_INTRA_CBG.',
        }),
      ]),
    ),
    XavcHdProfileSettings: Type.Optional(
      Type.Intersect([
        XavcHdProfileSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD.',
        }),
      ]),
    ),
  },
  {
    ref: 'XavcSettings',
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value XAVC.',
  },
)

export type XavcSettings = Static<typeof XavcSettingsSchema>

export const VideoCodecSettingsSchema = Type.Object(
  {
    Av1Settings: Type.Optional(
      Type.Intersect([
        Av1SettingsSchema,
        Type.Any({
          description:
            'Required when you set Codec, under VideoDescription>CodecSettings to the value AV1.',
        }),
      ]),
    ),
    AvcIntraSettings: Type.Optional(
      Type.Intersect([
        AvcIntraSettingsSchema,
        Type.Any({
          description:
            'Required when you choose AVC-Intra for your output video codec. For more information about the AVC-Intra settings, see the relevant specification. For detailed information about SD and HD in AVC-Intra, see https://ieeexplore.ieee.org/document/7290936. For information about 4K/2K in AVC-Intra, see https://pro-av.panasonic.net/en/avc-ultra/AVC-ULTRAoverview.pdf.',
        }),
      ]),
    ),
    Codec: Type.Optional(
      Type.Intersect([
        VideoCodecSchema,
        Type.Any({
          description:
            'Specifies the video codec. This must be equal to one of the enum values defined by the object VideoCodec.',
        }),
      ]),
    ),
    FrameCaptureSettings: Type.Optional(
      Type.Intersect([
        FrameCaptureSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value FRAME_CAPTURE.',
        }),
      ]),
    ),
    H264Settings: Type.Optional(
      Type.Intersect([
        H264SettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value H_264.',
        }),
      ]),
    ),
    H265Settings: Type.Optional(
      Type.Intersect([H265SettingsSchema, Type.Any({ description: 'Settings for H265 codec' })]),
    ),
    Mpeg2Settings: Type.Optional(
      Type.Intersect([
        Mpeg2SettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value MPEG2.',
        }),
      ]),
    ),
    ProresSettings: Type.Optional(
      Type.Intersect([
        ProresSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value PRORES.',
        }),
      ]),
    ),
    Vc3Settings: Type.Optional(
      Type.Intersect([
        Vc3SettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VC3',
        }),
      ]),
    ),
    Vp8Settings: Type.Optional(
      Type.Intersect([
        Vp8SettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP8.',
        }),
      ]),
    ),
    Vp9Settings: Type.Optional(
      Type.Intersect([
        Vp9SettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP9.',
        }),
      ]),
    ),
    XavcSettings: Type.Optional(
      Type.Intersect([
        XavcSettingsSchema,
        Type.Any({
          description:
            'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value XAVC.',
        }),
      ]),
    ),
  },
  {
    ref: 'VideoCodecSettings',
    description:
      'Video codec settings, (CodecSettings) under (VideoDescription), contains the group of settings related to video encoding. The settings in this group vary depending on the value that you choose for Video codec (Codec). For each codec enum that you choose, define the corresponding settings object. The following lists the codec enum, settings object pairs. * AV1, Av1Settings * AVC_INTRA, AvcIntraSettings * FRAME_CAPTURE, FrameCaptureSettings * H_264, H264Settings * H_265, H265Settings * MPEG2, Mpeg2Settings * PRORES, ProresSettings * VC3, Vc3Settings * VP8, Vp8Settings * VP9, Vp9Settings * XAVC, XavcSettings',
  },
)

export type VideoCodecSettings = Static<typeof VideoCodecSettingsSchema>

export const ColorMetadataSchema = Type.Union([Type.Literal('IGNORE'), Type.Literal('INSERT')], {
  ref: 'ColorMetadata',
  description:
    "Choose Insert (INSERT) for this setting to include color metadata in this output. Choose Ignore (IGNORE) to exclude color metadata from this output. If you don't specify a value, the service sets this to Insert by default.",
})

export type ColorMetadata = Static<typeof ColorMetadataSchema>

export const DropFrameTimecodeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'DropFrameTimecode',
    description:
      'Applies only to 29.97 fps outputs. When this feature is enabled, the service will use drop-frame timecode on outputs. If it is not possible to use drop-frame timecode, the system will fall back to non-drop-frame. This setting is enabled by default when Timecode insertion (TimecodeInsertion) is enabled.',
  },
)

export type DropFrameTimecode = Static<typeof DropFrameTimecodeSchema>

export const RespondToAfdSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('RESPOND'), Type.Literal('PASSTHROUGH')],
  {
    ref: 'RespondToAfd',
    description:
      'Use Respond to AFD (RespondToAfd) to specify how the service changes the video itself in response to AFD values in the input. * Choose Respond to clip the input video frame according to the AFD value, input display aspect ratio, and output display aspect ratio. * Choose Passthrough to include the input AFD values. Do not choose this when AfdSignaling is set to (NONE). A preferred implementation of this workflow is to set RespondToAfd to (NONE) and set AfdSignaling to (AUTO). * Choose None to remove all input AFD values from this output.',
  },
)

export type RespondToAfd = Static<typeof RespondToAfdSchema>

export const ScalingBehaviorSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('STRETCH_TO_OUTPUT')],
  {
    ref: 'ScalingBehavior',
    description:
      'Specify how the service handles outputs that have a different aspect ratio from the input aspect ratio. Choose Stretch to output (STRETCH_TO_OUTPUT) to have the service stretch your video image to fit. Keep the setting Default (DEFAULT) to have the service letterbox your video instead. This setting overrides any value that you specify for the setting Selection placement (position) in this output.',
  },
)

export type ScalingBehavior = Static<typeof ScalingBehaviorSchema>

export const VideoTimecodeInsertionSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('PIC_TIMING_SEI')],
  {
    ref: 'VideoTimecodeInsertion',
    description:
      'Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when the input frame rate is identical to the output frame rate. To include timecodes in this output, set Timecode insertion (VideoTimecodeInsertion) to PIC_TIMING_SEI. To leave them out, set it to DISABLED. Default is DISABLED. When the service inserts timecodes in an output, by default, it uses any embedded timecodes from the input. If none are present, the service will set the timecode for the first output frame to zero. To change this default behavior, adjust the settings under Timecode configuration (TimecodeConfig). In the console, these settings are located under Job > Job settings > Timecode configuration. Note - Timecode source under input settings (InputTimecodeSource) does not affect the timecodes that are inserted in the output. Source under Job settings > Timecode configuration (TimecodeSource) does.',
  },
)

export type VideoTimecodeInsertion = Static<typeof VideoTimecodeInsertionSchema>

export const IntegerMin90Max105Schema = Type.Integer({
  ref: '__integerMin90Max105',
  minimum: 90,
  maximum: 105,
})

export type IntegerMin90Max105 = Static<typeof IntegerMin90Max105Schema>

export const IntegerMin920Max1023Schema = Type.Integer({
  ref: '__integerMin920Max1023',
  minimum: 920,
  maximum: 1023,
})

export type IntegerMin920Max1023 = Static<typeof IntegerMin920Max1023Schema>

export const IntegerMinNegative5Max10Schema = Type.Integer({
  ref: '__integerMinNegative5Max10',
  minimum: -5,
  maximum: 10,
})

export type IntegerMinNegative5Max10 = Static<typeof IntegerMinNegative5Max10Schema>

export const ClipLimitsSchema = Type.Object(
  {
    MaximumRGBTolerance: Type.Optional(
      Type.Intersect([
        IntegerMin90Max105Schema,
        Type.Any({
          description:
            'Specify the Maximum RGB color sample range tolerance for your output. MediaConvert corrects any YUV values that, when converted to RGB, would be outside the upper tolerance that you specify. Enter an integer from 90 to 105 as an offset percentage to the maximum possible value. Leave blank to use the default value 100. When you specify a value for Maximum RGB tolerance, you must set Sample range conversion to Limited range clip.',
        }),
      ]),
    ),
    MaximumYUV: Type.Optional(
      Type.Intersect([
        IntegerMin920Max1023Schema,
        Type.Any({
          description:
            'Specify the Maximum YUV color sample limit. MediaConvert conforms any pixels in your input above the value that you specify to typical limited range bounds. Enter an integer from 920 to 1023. Leave blank to use the default value 940. The value that you enter applies to 10-bit ranges. For 8-bit ranges, MediaConvert automatically scales this value down. When you specify a value for Maximum YUV, you must set Sample range conversion to Limited range clip.',
        }),
      ]),
    ),
    MinimumRGBTolerance: Type.Optional(
      Type.Intersect([
        IntegerMinNegative5Max10Schema,
        Type.Any({
          description:
            'Specify the Minimum RGB color sample range tolerance for your output. MediaConvert corrects any YUV values that, when converted to RGB, would be outside the lower tolerance that you specify. Enter an integer from -5 to 10 as an offset percentage to the minimum possible value. Leave blank to use the default value 0. When you specify a value for Minimum RGB tolerance, you must set Sample range conversion to Limited range clip.',
        }),
      ]),
    ),
    MinimumYUV: Type.Optional(
      Type.Intersect([
        IntegerMin0Max128Schema,
        Type.Any({
          description:
            'Specify the Minimum YUV color sample limit. MediaConvert conforms any pixels in your input below the value that you specify to typical limited range bounds. Enter an integer from 0 to 128. Leave blank to use the default value 64. The value that you enter applies to 10-bit ranges. For 8-bit ranges, MediaConvert automatically scales this value down. When you specify a value for Minumum YUV, you must set Sample range conversion to Limited range clip.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClipLimits',
    description:
      'Specify YUV limits and RGB tolerances when you set Sample range conversion to Limited range clip.',
  },
)

export type ClipLimits = Static<typeof ClipLimitsSchema>

export const ColorSpaceConversionSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('FORCE_601'),
    Type.Literal('FORCE_709'),
    Type.Literal('FORCE_HDR10'),
    Type.Literal('FORCE_HLG_2020'),
    Type.Literal('FORCE_P3DCI'),
    Type.Literal('FORCE_P3D65_SDR'),
    Type.Literal('FORCE_P3D65_HDR'),
  ],
  {
    ref: 'ColorSpaceConversion',
    description:
      "Specify the color space you want for this output. The service supports conversion between HDR formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion doesn't upgrade the dynamic range. The converted video has an HDR format, but visually appears the same as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the outcome of manually regrading from HDR to SDR. When you specify an output color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n  * HDR 10: BT.2020, PQ, BT.2020 non-constant\n  * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n  * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n  * P3D65 (SDR): Display P3, sRGB, BT.709\n  * P3D65 (HDR): Display P3, PQ, BT.709",
  },
)

export type ColorSpaceConversion = Static<typeof ColorSpaceConversionSchema>

export const HDRToSDRToneMapperSchema = Type.Union(
  [Type.Literal('PRESERVE_DETAILS'), Type.Literal('VIBRANT')],
  {
    ref: 'HDRToSDRToneMapper',
    description:
      'Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The mode that you select represents a creative choice, with different tradeoffs in the details and tones of your output. To maintain details in bright or saturated areas of your output: Choose Preserve details. For some sources, your SDR output may look less bright and less saturated when compared to your HDR source. MediaConvert automatically applies this mode for HLG sources, regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that you choose this mode when any of your source content is HDR10, and for the best results when it is mastered for 1000 nits. You may notice loss of details in bright or saturated areas of your output. HDR to SDR tone mapping has no effect when your input is SDR.',
  },
)

export type HDRToSDRToneMapper = Static<typeof HDRToSDRToneMapperSchema>

export const IntegerMinNegative180Max180Schema = Type.Integer({
  ref: '__integerMinNegative180Max180',
  minimum: -180,
  maximum: 180,
})

export type IntegerMinNegative180Max180 = Static<typeof IntegerMinNegative180Max180Schema>

export const SampleRangeConversionSchema = Type.Union(
  [Type.Literal('LIMITED_RANGE_SQUEEZE'), Type.Literal('NONE'), Type.Literal('LIMITED_RANGE_CLIP')],
  {
    ref: 'SampleRangeConversion',
    description:
      'Specify how MediaConvert limits the color sample range for this output. To create a limited range output from a full range input: Choose Limited range squeeze. For full range inputs, MediaConvert performs a linear offset to color samples equally across all pixels and frames. Color samples in 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to 16 through 235. Note: For limited range inputs, values for color samples are passed through to your output unchanged. MediaConvert does not limit the sample range. To correct pixels in your input that are out of range or out of gamut: Choose Limited range clip. Use for broadcast applications. MediaConvert conforms any pixels outside of the values that you specify under Minimum YUV and Maximum YUV to limited range bounds. MediaConvert also corrects any YUV values that, when converted to RGB, would be outside the bounds you specify under Minimum RGB tolerance and Maximum RGB tolerance. With either limited range conversion, MediaConvert writes the sample range metadata in the output.',
  },
)

export type SampleRangeConversion = Static<typeof SampleRangeConversionSchema>

export const ColorCorrectorSchema = Type.Object(
  {
    Brightness: Type.Optional(
      Type.Intersect([IntegerMin1Max100Schema, Type.Any({ description: 'Brightness level.' })]),
    ),
    ClipLimits: Type.Optional(
      Type.Intersect([
        ClipLimitsSchema,
        Type.Any({
          description:
            'Specify YUV limits and RGB tolerances when you set Sample range conversion to Limited range clip.',
        }),
      ]),
    ),
    ColorSpaceConversion: Type.Optional(
      Type.Intersect([
        ColorSpaceConversionSchema,
        Type.Any({
          description:
            "Specify the color space you want for this output. The service supports conversion between HDR formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion doesn't upgrade the dynamic range. The converted video has an HDR format, but visually appears the same as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the outcome of manually regrading from HDR to SDR. When you specify an output color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n  * HDR 10: BT.2020, PQ, BT.2020 non-constant\n  * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n  * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n  * P3D65 (SDR): Display P3, sRGB, BT.709\n  * P3D65 (HDR): Display P3, PQ, BT.709",
        }),
      ]),
    ),
    Contrast: Type.Optional(
      Type.Intersect([IntegerMin1Max100Schema, Type.Any({ description: 'Contrast level.' })]),
    ),
    Hdr10Metadata: Type.Optional(
      Type.Intersect([
        Hdr10MetadataSchema,
        Type.Any({
          description:
            "Use these settings when you convert to the HDR 10 color space. Specify the SMPTE ST 2086 Mastering Display Color Volume static metadata that you want signaled in the output. These values don't affect the pixel values that are encoded in the video stream. They are intended to help the downstream video player display content in a way that reflects the intentions of the the content creator. When you set Color space conversion (ColorSpaceConversion) to HDR 10 (FORCE_HDR10), these settings are required. You must set values for Max frame average light level (maxFrameAverageLightLevel) and Max content light level (maxContentLightLevel); these settings don't have a default value. The default values for the other HDR 10 metadata settings are defined by the P3D65 color space. For more information about MediaConvert HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr.",
        }),
      ]),
    ),
    HdrToSdrToneMapper: Type.Optional(
      Type.Intersect([
        HDRToSDRToneMapperSchema,
        Type.Any({
          description:
            'Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The mode that you select represents a creative choice, with different tradeoffs in the details and tones of your output. To maintain details in bright or saturated areas of your output: Choose Preserve details. For some sources, your SDR output may look less bright and less saturated when compared to your HDR source. MediaConvert automatically applies this mode for HLG sources, regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that you choose this mode when any of your source content is HDR10, and for the best results when it is mastered for 1000 nits. You may notice loss of details in bright or saturated areas of your output. HDR to SDR tone mapping has no effect when your input is SDR.',
        }),
      ]),
    ),
    Hue: Type.Optional(
      Type.Intersect([
        IntegerMinNegative180Max180Schema,
        Type.Any({ description: 'Hue in degrees.' }),
      ]),
    ),
    SampleRangeConversion: Type.Optional(
      Type.Intersect([
        SampleRangeConversionSchema,
        Type.Any({
          description:
            'Specify how MediaConvert limits the color sample range for this output. To create a limited range output from a full range input: Choose Limited range squeeze. For full range inputs, MediaConvert performs a linear offset to color samples equally across all pixels and frames. Color samples in 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to 16 through 235. Note: For limited range inputs, values for color samples are passed through to your output unchanged. MediaConvert does not limit the sample range. To correct pixels in your input that are out of range or out of gamut: Choose Limited range clip. Use for broadcast applications. MediaConvert conforms any pixels outside of the values that you specify under Minimum YUV and Maximum YUV to limited range bounds. MediaConvert also corrects any YUV values that, when converted to RGB, would be outside the bounds you specify under Minimum RGB tolerance and Maximum RGB tolerance. With either limited range conversion, MediaConvert writes the sample range metadata in the output.',
        }),
      ]),
    ),
    Saturation: Type.Optional(
      Type.Intersect([IntegerMin1Max100Schema, Type.Any({ description: 'Saturation level.' })]),
    ),
    SdrReferenceWhiteLevel: Type.Optional(
      Type.Intersect([
        IntegerMin100Max1000Schema,
        Type.Any({
          description:
            'Specify the reference white level, in nits, for all of your SDR inputs. Use to correct brightness levels within HDR10 outputs. The following color metadata must be present in your SDR input: color primaries, transfer characteristics, and matrix coefficients. If your SDR input has missing color metadata, or if you want to correct input color metadata, manually specify a color space in the input video selector. For 1,000 nit peak brightness displays, we recommend that you set SDR reference white level to 203 (according to ITU-R BT.2408). Leave blank to use the default value of 100, or specify an integer from 100 to 1000.',
        }),
      ]),
    ),
  },
  { ref: 'ColorCorrector', description: 'Settings for color correction.' },
)

export type ColorCorrector = Static<typeof ColorCorrectorSchema>

export const DeinterlaceAlgorithmSchema = Type.Union(
  [
    Type.Literal('INTERPOLATE'),
    Type.Literal('INTERPOLATE_TICKER'),
    Type.Literal('BLEND'),
    Type.Literal('BLEND_TICKER'),
  ],
  {
    ref: 'DeinterlaceAlgorithm',
    description:
      'Only applies when you set Deinterlacer (DeinterlaceMode) to Deinterlace (DEINTERLACE) or Adaptive (ADAPTIVE). Motion adaptive interpolate (INTERPOLATE) produces sharper pictures, while blend (BLEND) produces smoother motion. Use (INTERPOLATE_TICKER) OR (BLEND_TICKER) if your source file includes a ticker, such as a scrolling headline at the bottom of the frame.',
  },
)

export type DeinterlaceAlgorithm = Static<typeof DeinterlaceAlgorithmSchema>

export const DeinterlacerControlSchema = Type.Union(
  [Type.Literal('FORCE_ALL_FRAMES'), Type.Literal('NORMAL')],
  {
    ref: 'DeinterlacerControl',
    description:
      '- When set to NORMAL (default), the deinterlacer does not convert frames that are tagged in metadata as progressive. It will only convert those that are tagged as some other type. - When set to FORCE_ALL_FRAMES, the deinterlacer converts every frame to progressive - even those that are already tagged as progressive. Turn Force mode on only if there is a good chance that the metadata has tagged frames as progressive when they are not progressive. Do not turn on otherwise; processing frames that are already progressive into progressive will probably result in lower quality video.',
  },
)

export type DeinterlacerControl = Static<typeof DeinterlacerControlSchema>

export const DeinterlacerModeSchema = Type.Union(
  [Type.Literal('DEINTERLACE'), Type.Literal('INVERSE_TELECINE'), Type.Literal('ADAPTIVE')],
  {
    ref: 'DeinterlacerMode',
    description:
      'Use Deinterlacer (DeinterlaceMode) to choose how the service will do deinterlacing. Default is Deinterlace. - Deinterlace converts interlaced to progressive. - Inverse telecine converts Hard Telecine 29.97i to progressive 23.976p. - Adaptive auto-detects and converts to progressive.',
  },
)

export type DeinterlacerMode = Static<typeof DeinterlacerModeSchema>

export const DeinterlacerSchema = Type.Object(
  {
    Algorithm: Type.Optional(
      Type.Intersect([
        DeinterlaceAlgorithmSchema,
        Type.Any({
          description:
            'Only applies when you set Deinterlacer (DeinterlaceMode) to Deinterlace (DEINTERLACE) or Adaptive (ADAPTIVE). Motion adaptive interpolate (INTERPOLATE) produces sharper pictures, while blend (BLEND) produces smoother motion. Use (INTERPOLATE_TICKER) OR (BLEND_TICKER) if your source file includes a ticker, such as a scrolling headline at the bottom of the frame.',
        }),
      ]),
    ),
    Control: Type.Optional(
      Type.Intersect([
        DeinterlacerControlSchema,
        Type.Any({
          description:
            '- When set to NORMAL (default), the deinterlacer does not convert frames that are tagged in metadata as progressive. It will only convert those that are tagged as some other type. - When set to FORCE_ALL_FRAMES, the deinterlacer converts every frame to progressive - even those that are already tagged as progressive. Turn Force mode on only if there is a good chance that the metadata has tagged frames as progressive when they are not progressive. Do not turn on otherwise; processing frames that are already progressive into progressive will probably result in lower quality video.',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        DeinterlacerModeSchema,
        Type.Any({
          description:
            'Use Deinterlacer (DeinterlaceMode) to choose how the service will do deinterlacing. Default is Deinterlace. - Deinterlace converts interlaced to progressive. - Inverse telecine converts Hard Telecine 29.97i to progressive 23.976p. - Adaptive auto-detects and converts to progressive.',
        }),
      ]),
    ),
  },
  { ref: 'Deinterlacer', description: 'Settings for deinterlacer' },
)

export type Deinterlacer = Static<typeof DeinterlacerSchema>

export const DolbyVisionLevel6MetadataSchema = Type.Object(
  {
    MaxCll: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description:
            'Maximum Content Light Level. Static HDR metadata that corresponds to the brightest pixel in the entire stream. Measured in nits.',
        }),
      ]),
    ),
    MaxFall: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description:
            'Maximum Frame-Average Light Level. Static HDR metadata that corresponds to the highest frame-average brightness in the entire stream. Measured in nits.',
        }),
      ]),
    ),
  },
  {
    ref: 'DolbyVisionLevel6Metadata',
    description:
      'Use these settings when you set DolbyVisionLevel6Mode to SPECIFY to override the MaxCLL and MaxFALL values in your input with new values.',
  },
)

export type DolbyVisionLevel6Metadata = Static<typeof DolbyVisionLevel6MetadataSchema>

export const DolbyVisionLevel6ModeSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('RECALCULATE'), Type.Literal('SPECIFY')],
  {
    ref: 'DolbyVisionLevel6Mode',
    description:
      'Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL properies.',
  },
)

export type DolbyVisionLevel6Mode = Static<typeof DolbyVisionLevel6ModeSchema>

export const DolbyVisionMappingSchema = Type.Union(
  [Type.Literal('HDR10_NOMAP'), Type.Literal('HDR10_1000')],
  {
    ref: 'DolbyVisionMapping',
    description:
      'Required when you set Dolby Vision Profile to Profile 8.1. When you set Content mapping to None, content mapping is not applied to the HDR10-compatible signal. Depending on the source peak nit level, clipping might occur on HDR devices without Dolby Vision. When you set Content mapping to HDR10 1000, the transcoder creates a 1,000 nits peak HDR10-compatible signal by applying static content mapping to the source. This mode is speed-optimized for PQ10 sources with metadata that is created from analysis. For graded Dolby Vision content, be aware that creative intent might not be guaranteed with extreme 1,000 nits trims.',
  },
)

export type DolbyVisionMapping = Static<typeof DolbyVisionMappingSchema>

export const DolbyVisionProfileSchema = Type.Union(
  [Type.Literal('PROFILE_5'), Type.Literal('PROFILE_8_1')],
  {
    ref: 'DolbyVisionProfile',
    description:
      'Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in your output. Your input must include Dolby Vision metadata.',
  },
)

export type DolbyVisionProfile = Static<typeof DolbyVisionProfileSchema>

export const DolbyVisionSchema = Type.Object(
  {
    L6Metadata: Type.Optional(
      Type.Intersect([
        DolbyVisionLevel6MetadataSchema,
        Type.Any({
          description:
            'Use these settings when you set DolbyVisionLevel6Mode to SPECIFY to override the MaxCLL and MaxFALL values in your input with new values.',
        }),
      ]),
    ),
    L6Mode: Type.Optional(
      Type.Intersect([
        DolbyVisionLevel6ModeSchema,
        Type.Any({
          description:
            'Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL properies.',
        }),
      ]),
    ),
    Mapping: Type.Optional(
      Type.Intersect([
        DolbyVisionMappingSchema,
        Type.Any({
          description:
            'Required when you set Dolby Vision Profile to Profile 8.1. When you set Content mapping to None, content mapping is not applied to the HDR10-compatible signal. Depending on the source peak nit level, clipping might occur on HDR devices without Dolby Vision. When you set Content mapping to HDR10 1000, the transcoder creates a 1,000 nits peak HDR10-compatible signal by applying static content mapping to the source. This mode is speed-optimized for PQ10 sources with metadata that is created from analysis. For graded Dolby Vision content, be aware that creative intent might not be guaranteed with extreme 1,000 nits trims.',
        }),
      ]),
    ),
    Profile: Type.Optional(
      Type.Intersect([
        DolbyVisionProfileSchema,
        Type.Any({
          description:
            'Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in your output. Your input must include Dolby Vision metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'DolbyVision',
    description: 'Create Dolby Vision Profile 5 or Profile 8.1 compatible video output.',
  },
)

export type DolbyVision = Static<typeof DolbyVisionSchema>

export const IntegerMin0Max4000Schema = Type.Integer({
  ref: '__integerMin0Max4000',
  minimum: 0,
  maximum: 4000,
})

export type IntegerMin0Max4000 = Static<typeof IntegerMin0Max4000Schema>

export const Hdr10PlusSchema = Type.Object(
  {
    MasteringMonitorNits: Type.Optional(
      Type.Intersect([
        IntegerMin0Max4000Schema,
        Type.Any({
          description:
            'Specify the HDR10+ mastering display normalized peak luminance, in nits. This is the normalized actual peak luminance of the mastering display, as defined by ST 2094-40.',
        }),
      ]),
    ),
    TargetMonitorNits: Type.Optional(
      Type.Intersect([
        IntegerMin0Max4000Schema,
        Type.Any({
          description:
            'Specify the HDR10+ target display nominal peak luminance, in nits. This is the nominal maximum luminance of the target display as defined by ST 2094-40.',
        }),
      ]),
    ),
  },
  { ref: 'Hdr10Plus', description: 'Setting for HDR10+ metadata insertion' },
)

export type Hdr10Plus = Static<typeof Hdr10PlusSchema>

export const NoiseReducerFilterSchema = Type.Union(
  [
    Type.Literal('BILATERAL'),
    Type.Literal('MEAN'),
    Type.Literal('GAUSSIAN'),
    Type.Literal('LANCZOS'),
    Type.Literal('SHARPEN'),
    Type.Literal('CONSERVE'),
    Type.Literal('SPATIAL'),
    Type.Literal('TEMPORAL'),
  ],
  {
    ref: 'NoiseReducerFilter',
    description:
      'Use Noise reducer filter (NoiseReducerFilter) to select one of the following spatial image filtering functions. To use this setting, you must also enable Noise reducer (NoiseReducer). * Bilateral preserves edges while reducing noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution filtering. * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering based on JND principles. * Temporal optimizes video quality for complex motion.',
  },
)

export type NoiseReducerFilter = Static<typeof NoiseReducerFilterSchema>

export const IntegerMin0Max3Schema = Type.Integer({
  ref: '__integerMin0Max3',
  minimum: 0,
  maximum: 3,
})

export type IntegerMin0Max3 = Static<typeof IntegerMin0Max3Schema>

export const NoiseReducerFilterSettingsSchema = Type.Object(
  {
    Strength: Type.Optional(
      Type.Intersect([
        IntegerMin0Max3Schema,
        Type.Any({
          description:
            'Relative strength of noise reducing filter. Higher values produce stronger filtering.',
        }),
      ]),
    ),
  },
  { ref: 'NoiseReducerFilterSettings', description: 'Settings for a noise reducer filter' },
)

export type NoiseReducerFilterSettings = Static<typeof NoiseReducerFilterSettingsSchema>

export const IntegerMinNegative2Max3Schema = Type.Integer({
  ref: '__integerMinNegative2Max3',
  minimum: -2,
  maximum: 3,
})

export type IntegerMinNegative2Max3 = Static<typeof IntegerMinNegative2Max3Schema>

export const IntegerMin0Max16Schema = Type.Integer({
  ref: '__integerMin0Max16',
  minimum: 0,
  maximum: 16,
})

export type IntegerMin0Max16 = Static<typeof IntegerMin0Max16Schema>

export const NoiseReducerSpatialFilterSettingsSchema = Type.Object(
  {
    PostFilterSharpenStrength: Type.Optional(
      Type.Intersect([
        IntegerMin0Max3Schema,
        Type.Any({
          description:
            'Specify strength of post noise reduction sharpening filter, with 0 disabling the filter and 3 enabling it at maximum strength.',
        }),
      ]),
    ),
    Speed: Type.Optional(
      Type.Intersect([
        IntegerMinNegative2Max3Schema,
        Type.Any({
          description:
            'The speed of the filter, from -2 (lower speed) to 3 (higher speed), with 0 being the nominal value.',
        }),
      ]),
    ),
    Strength: Type.Optional(
      Type.Intersect([
        IntegerMin0Max16Schema,
        Type.Any({
          description:
            'Relative strength of noise reducing filter. Higher values produce stronger filtering.',
        }),
      ]),
    ),
  },
  {
    ref: 'NoiseReducerSpatialFilterSettings',
    description: 'Noise reducer filter settings for spatial filter.',
  },
)

export type NoiseReducerSpatialFilterSettings = Static<
  typeof NoiseReducerSpatialFilterSettingsSchema
>

export const IntegerMin0Max4Schema = Type.Integer({
  ref: '__integerMin0Max4',
  minimum: 0,
  maximum: 4,
})

export type IntegerMin0Max4 = Static<typeof IntegerMin0Max4Schema>

export const NoiseFilterPostTemporalSharpeningSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED'), Type.Literal('AUTO')],
  {
    ref: 'NoiseFilterPostTemporalSharpening',
    description:
      'When you set Noise reducer (noiseReducer) to Temporal (TEMPORAL), the bandwidth and sharpness of your output is reduced. You can optionally use Post temporal sharpening (postTemporalSharpening) to apply sharpening to the edges of your output. Note that Post temporal sharpening will also make the bandwidth reduction from the Noise reducer smaller. The default behavior, Auto (AUTO), allows the transcoder to determine whether to apply sharpening, depending on your input type and quality. When you set Post temporal sharpening to Enabled (ENABLED), specify how much sharpening is applied using Post temporal sharpening strength (postTemporalSharpeningStrength). Set Post temporal sharpening to Disabled (DISABLED) to not apply sharpening.',
  },
)

export type NoiseFilterPostTemporalSharpening = Static<
  typeof NoiseFilterPostTemporalSharpeningSchema
>

export const NoiseFilterPostTemporalSharpeningStrengthSchema = Type.Union(
  [Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH')],
  {
    ref: 'NoiseFilterPostTemporalSharpeningStrength',
    description:
      'Use Post temporal sharpening strength (postTemporalSharpeningStrength) to define the amount of sharpening the transcoder applies to your output. Set Post temporal sharpening strength to Low (LOW), Medium (MEDIUM), or High (HIGH) to indicate the amount of sharpening.',
  },
)

export type NoiseFilterPostTemporalSharpeningStrength = Static<
  typeof NoiseFilterPostTemporalSharpeningStrengthSchema
>

export const IntegerMinNegative1Max3Schema = Type.Integer({
  ref: '__integerMinNegative1Max3',
  minimum: -1,
  maximum: 3,
})

export type IntegerMinNegative1Max3 = Static<typeof IntegerMinNegative1Max3Schema>

export const NoiseReducerTemporalFilterSettingsSchema = Type.Object(
  {
    AggressiveMode: Type.Optional(
      Type.Intersect([
        IntegerMin0Max4Schema,
        Type.Any({
          description:
            'Use Aggressive mode for content that has complex motion. Higher values produce stronger temporal filtering. This filters highly complex scenes more aggressively and creates better VQ for low bitrate outputs.',
        }),
      ]),
    ),
    PostTemporalSharpening: Type.Optional(
      Type.Intersect([
        NoiseFilterPostTemporalSharpeningSchema,
        Type.Any({
          description:
            'When you set Noise reducer (noiseReducer) to Temporal (TEMPORAL), the bandwidth and sharpness of your output is reduced. You can optionally use Post temporal sharpening (postTemporalSharpening) to apply sharpening to the edges of your output. Note that Post temporal sharpening will also make the bandwidth reduction from the Noise reducer smaller. The default behavior, Auto (AUTO), allows the transcoder to determine whether to apply sharpening, depending on your input type and quality. When you set Post temporal sharpening to Enabled (ENABLED), specify how much sharpening is applied using Post temporal sharpening strength (postTemporalSharpeningStrength). Set Post temporal sharpening to Disabled (DISABLED) to not apply sharpening.',
        }),
      ]),
    ),
    PostTemporalSharpeningStrength: Type.Optional(
      Type.Intersect([
        NoiseFilterPostTemporalSharpeningStrengthSchema,
        Type.Any({
          description:
            'Use Post temporal sharpening strength (postTemporalSharpeningStrength) to define the amount of sharpening the transcoder applies to your output. Set Post temporal sharpening strength to Low (LOW), Medium (MEDIUM), or High (HIGH) to indicate the amount of sharpening.',
        }),
      ]),
    ),
    Speed: Type.Optional(
      Type.Intersect([
        IntegerMinNegative1Max3Schema,
        Type.Any({
          description:
            'The speed of the filter (higher number is faster). Low setting reduces bit rate at the cost of transcode time, high setting improves transcode time at the cost of bit rate.',
        }),
      ]),
    ),
    Strength: Type.Optional(
      Type.Intersect([
        IntegerMin0Max16Schema,
        Type.Any({
          description:
            'Specify the strength of the noise reducing filter on this output. Higher values produce stronger filtering. We recommend the following value ranges, depending on the result that you want: * 0-2 for complexity reduction with minimal sharpness loss * 2-8 for complexity reduction with image preservation * 8-16 for a high level of complexity reduction',
        }),
      ]),
    ),
  },
  {
    ref: 'NoiseReducerTemporalFilterSettings',
    description: 'Noise reducer filter settings for temporal filter.',
  },
)

export type NoiseReducerTemporalFilterSettings = Static<
  typeof NoiseReducerTemporalFilterSettingsSchema
>

export const NoiseReducerSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        NoiseReducerFilterSchema,
        Type.Any({
          description:
            'Use Noise reducer filter (NoiseReducerFilter) to select one of the following spatial image filtering functions. To use this setting, you must also enable Noise reducer (NoiseReducer). * Bilateral preserves edges while reducing noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution filtering. * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering based on JND principles. * Temporal optimizes video quality for complex motion.',
        }),
      ]),
    ),
    FilterSettings: Type.Optional(
      Type.Intersect([
        NoiseReducerFilterSettingsSchema,
        Type.Any({ description: 'Settings for a noise reducer filter' }),
      ]),
    ),
    SpatialFilterSettings: Type.Optional(
      Type.Intersect([
        NoiseReducerSpatialFilterSettingsSchema,
        Type.Any({ description: 'Noise reducer filter settings for spatial filter.' }),
      ]),
    ),
    TemporalFilterSettings: Type.Optional(
      Type.Intersect([
        NoiseReducerTemporalFilterSettingsSchema,
        Type.Any({ description: 'Noise reducer filter settings for temporal filter.' }),
      ]),
    ),
  },
  {
    ref: 'NoiseReducer',
    description:
      'Enable the Noise reducer feature to remove noise from your video output if necessary. Enable or disable this feature for each output individually. This setting is disabled by default. When you enable Noise reducer, you must also select a value for Noise reducer filter. For AVC outputs, when you include Noise reducer, you cannot include the Bandwidth reduction filter.',
  },
)

export type NoiseReducer = Static<typeof NoiseReducerSchema>

export const StringMin1Max100000Schema = Type.String({
  ref: '__stringMin1Max100000',
  minLength: 1,
  maxLength: 100000,
})

export type StringMin1Max100000 = Static<typeof StringMin1Max100000Schema>

export const IntegerMin0Max4194303Schema = Type.Integer({
  ref: '__integerMin0Max4194303',
  minimum: 0,
  maximum: 4194303,
})

export type IntegerMin0Max4194303 = Static<typeof IntegerMin0Max4194303Schema>

export const WatermarkingStrengthSchema = Type.Union(
  [
    Type.Literal('LIGHTEST'),
    Type.Literal('LIGHTER'),
    Type.Literal('DEFAULT'),
    Type.Literal('STRONGER'),
    Type.Literal('STRONGEST'),
  ],
  {
    ref: 'WatermarkingStrength',
    description:
      "Optional. Ignore this setting unless Nagra support directs you to specify a value. When you don't specify a value here, the Nagra NexGuard library uses its default value.",
  },
)

export type WatermarkingStrength = Static<typeof WatermarkingStrengthSchema>

export const NexGuardFileMarkerSettingsSchema = Type.Object(
  {
    License: Type.Optional(
      Type.Intersect([
        StringMin1Max100000Schema,
        Type.Any({
          description:
            'Use the base64 license string that Nagra provides you. Enter it directly in your JSON job specification or in the console. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job.',
        }),
      ]),
    ),
    Payload: Type.Optional(
      Type.Intersect([
        IntegerMin0Max4194303Schema,
        Type.Any({
          description:
            'Specify the payload ID that you want associated with this output. Valid values vary depending on your Nagra NexGuard forensic watermarking workflow. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job. For PreRelease Content (NGPR/G2), specify an integer from 1 through 4,194,303. You must generate a unique ID for each asset you watermark, and keep a record of which ID you have assigned to each asset. Neither Nagra nor MediaConvert keep track of the relationship between output files and your IDs. For OTT Streaming, create two adaptive bitrate (ABR) stacks for each asset. Do this by setting up two output groups. For one output group, set the value of Payload ID (payload) to 0 in every output. For the other output group, set Payload ID (payload) to 1 in every output.',
        }),
      ]),
    ),
    Preset: Type.Optional(
      Type.Intersect([
        StringMin1Max256Schema,
        Type.Any({
          description:
            'Enter one of the watermarking preset strings that Nagra provides you. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job.',
        }),
      ]),
    ),
    Strength: Type.Optional(
      Type.Intersect([
        WatermarkingStrengthSchema,
        Type.Any({
          description:
            "Optional. Ignore this setting unless Nagra support directs you to specify a value. When you don't specify a value here, the Nagra NexGuard library uses its default value.",
        }),
      ]),
    ),
  },
  {
    ref: 'NexGuardFileMarkerSettings',
    description:
      'For forensic video watermarking, MediaConvert supports Nagra NexGuard File Marker watermarking. MediaConvert supports both PreRelease Content (NGPR/G2) and OTT Streaming workflows.',
  },
)

export type NexGuardFileMarkerSettings = Static<typeof NexGuardFileMarkerSettingsSchema>

export const PartnerWatermarkingSchema = Type.Object(
  {
    NexguardFileMarkerSettings: Type.Optional(
      Type.Intersect([
        NexGuardFileMarkerSettingsSchema,
        Type.Any({
          description:
            'For forensic video watermarking, MediaConvert supports Nagra NexGuard File Marker watermarking. MediaConvert supports both PreRelease Content (NGPR/G2) and OTT Streaming workflows.',
        }),
      ]),
    ),
  },
  {
    ref: 'PartnerWatermarking',
    description:
      'If you work with a third party video watermarking partner, use the group of settings that correspond with your watermarking partner to include watermarks in your output.',
  },
)

export type PartnerWatermarking = Static<typeof PartnerWatermarkingSchema>

export const IntegerMin10Max48Schema = Type.Integer({
  ref: '__integerMin10Max48',
  minimum: 10,
  maximum: 48,
})

export type IntegerMin10Max48 = Static<typeof IntegerMin10Max48Schema>

export const TimecodeBurninPositionSchema = Type.Union(
  [
    Type.Literal('TOP_CENTER'),
    Type.Literal('TOP_LEFT'),
    Type.Literal('TOP_RIGHT'),
    Type.Literal('MIDDLE_LEFT'),
    Type.Literal('MIDDLE_CENTER'),
    Type.Literal('MIDDLE_RIGHT'),
    Type.Literal('BOTTOM_LEFT'),
    Type.Literal('BOTTOM_CENTER'),
    Type.Literal('BOTTOM_RIGHT'),
  ],
  {
    ref: 'TimecodeBurninPosition',
    description:
      'Use Position (Position) under under Timecode burn-in (TimecodeBurnIn) to specify the location the burned-in timecode on output video.',
  },
)

export type TimecodeBurninPosition = Static<typeof TimecodeBurninPositionSchema>

export const StringPatternSchema = Type.String({ ref: '__stringPattern', pattern: '^[ -~]+$' })

export type StringPattern = Static<typeof StringPatternSchema>

export const TimecodeBurninSchema = Type.Object(
  {
    FontSize: Type.Optional(
      Type.Intersect([
        IntegerMin10Max48Schema,
        Type.Any({
          description:
            'Use Font Size (FontSize) to set the font size of any burned-in timecode. Valid values are 10, 16, 32, 48.',
        }),
      ]),
    ),
    Position: Type.Optional(
      Type.Intersect([
        TimecodeBurninPositionSchema,
        Type.Any({
          description:
            'Use Position (Position) under under Timecode burn-in (TimecodeBurnIn) to specify the location the burned-in timecode on output video.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        StringPatternSchema,
        Type.Any({
          description:
            'Use Prefix (Prefix) to place ASCII characters before any burned-in timecode. For example, a prefix of "EZ-" will result in the timecode "EZ-00:00:00:00". Provide either the characters themselves or the ASCII code equivalents. The supported range of characters is 0x20 through 0x7e. This includes letters, numbers, and all special characters represented on a standard English keyboard.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimecodeBurnin',
    description: 'Settings for burning the output timecode and specified prefix into the output.',
  },
)

export type TimecodeBurnin = Static<typeof TimecodeBurninSchema>

export const VideoPreprocessorSchema = Type.Object(
  {
    ColorCorrector: Type.Optional(
      Type.Intersect([
        ColorCorrectorSchema,
        Type.Any({
          description:
            'Use these settings to convert the color space or to modify properties such as hue and contrast for this output. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/converting-the-color-space.html.',
        }),
      ]),
    ),
    Deinterlacer: Type.Optional(
      Type.Intersect([
        DeinterlacerSchema,
        Type.Any({
          description:
            'Use the deinterlacer to produce smoother motion and a clearer picture. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-scan-type.html.',
        }),
      ]),
    ),
    DolbyVision: Type.Optional(
      Type.Intersect([
        DolbyVisionSchema,
        Type.Any({
          description:
            'Enable Dolby Vision feature to produce Dolby Vision compatible video output.',
        }),
      ]),
    ),
    Hdr10Plus: Type.Optional(
      Type.Intersect([
        Hdr10PlusSchema,
        Type.Any({
          description: 'Enable HDR10+ analyis and metadata injection. Compatible with HEVC only.',
        }),
      ]),
    ),
    ImageInserter: Type.Optional(
      Type.Intersect([
        ImageInserterSchema,
        Type.Any({
          description:
            'Enable the Image inserter (ImageInserter) feature to include a graphic overlay on your video. Enable or disable this feature for each output individually. This setting is disabled by default.',
        }),
      ]),
    ),
    NoiseReducer: Type.Optional(
      Type.Intersect([
        NoiseReducerSchema,
        Type.Any({
          description:
            'Enable the Noise reducer feature to remove noise from your video output if necessary. Enable or disable this feature for each output individually. This setting is disabled by default. When you enable Noise reducer, you must also select a value for Noise reducer filter. For AVC outputs, when you include Noise reducer, you cannot include the Bandwidth reduction filter.',
        }),
      ]),
    ),
    PartnerWatermarking: Type.Optional(
      Type.Intersect([
        PartnerWatermarkingSchema,
        Type.Any({
          description:
            'If you work with a third party video watermarking partner, use the group of settings that correspond with your watermarking partner to include watermarks in your output.',
        }),
      ]),
    ),
    TimecodeBurnin: Type.Optional(
      Type.Intersect([
        TimecodeBurninSchema,
        Type.Any({
          description:
            'Settings for burning the output timecode and specified prefix into the output.',
        }),
      ]),
    ),
  },
  {
    ref: 'VideoPreprocessor',
    description:
      'Find additional transcoding features under Preprocessors (VideoPreprocessors). Enable the features at each output individually. These features are disabled by default.',
  },
)

export type VideoPreprocessor = Static<typeof VideoPreprocessorSchema>

export const VideoDescriptionSchema = Type.Object(
  {
    AfdSignaling: Type.Optional(
      Type.Intersect([
        AfdSignalingSchema,
        Type.Any({
          description:
            'This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling (AfdSignaling) to specify whether the service includes AFD values in the output video data and what those values are. * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input AFD values and instead encode the value specified in the job. * Choose Auto to calculate output AFD values based on the input AFD scaler data.',
        }),
      ]),
    ),
    AntiAlias: Type.Optional(
      Type.Intersect([
        AntiAliasSchema,
        Type.Any({
          description:
            'The anti-alias filter is automatically applied to all outputs. The service no longer accepts the value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the setting.',
        }),
      ]),
    ),
    CodecSettings: Type.Optional(
      Type.Intersect([
        VideoCodecSettingsSchema,
        Type.Any({
          description:
            'Video codec settings, (CodecSettings) under (VideoDescription), contains the group of settings related to video encoding. The settings in this group vary depending on the value that you choose for Video codec (Codec). For each codec enum that you choose, define the corresponding settings object. The following lists the codec enum, settings object pairs. * AV1, Av1Settings * AVC_INTRA, AvcIntraSettings * FRAME_CAPTURE, FrameCaptureSettings * H_264, H264Settings * H_265, H265Settings * MPEG2, Mpeg2Settings * PRORES, ProresSettings * VC3, Vc3Settings * VP8, Vp8Settings * VP9, Vp9Settings * XAVC, XavcSettings',
        }),
      ]),
    ),
    ColorMetadata: Type.Optional(
      Type.Intersect([
        ColorMetadataSchema,
        Type.Any({
          description:
            "Choose Insert (INSERT) for this setting to include color metadata in this output. Choose Ignore (IGNORE) to exclude color metadata from this output. If you don't specify a value, the service sets this to Insert by default.",
        }),
      ]),
    ),
    Crop: Type.Optional(
      Type.Intersect([
        RectangleSchema,
        Type.Any({
          description:
            'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame.',
        }),
      ]),
    ),
    DropFrameTimecode: Type.Optional(
      Type.Intersect([
        DropFrameTimecodeSchema,
        Type.Any({
          description:
            'Applies only to 29.97 fps outputs. When this feature is enabled, the service will use drop-frame timecode on outputs. If it is not possible to use drop-frame timecode, the system will fall back to non-drop-frame. This setting is enabled by default when Timecode insertion (TimecodeInsertion) is enabled.',
        }),
      ]),
    ),
    FixedAfd: Type.Optional(
      Type.Intersect([
        IntegerMin0Max15Schema,
        Type.Any({
          description:
            'Applies only if you set AFD Signaling(AfdSignaling) to Fixed (FIXED). Use Fixed (FixedAfd) to specify a four-bit AFD value which the service will write on all frames of this video output.',
        }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description:
            "Use the Height (Height) setting to define the video resolution height for this output. Specify in pixels. If you don't provide a value here, the service will use the input height.",
        }),
      ]),
    ),
    Position: Type.Optional(
      Type.Intersect([
        RectangleSchema,
        Type.Any({
          description:
            'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black.',
        }),
      ]),
    ),
    RespondToAfd: Type.Optional(
      Type.Intersect([
        RespondToAfdSchema,
        Type.Any({
          description:
            'Use Respond to AFD (RespondToAfd) to specify how the service changes the video itself in response to AFD values in the input. * Choose Respond to clip the input video frame according to the AFD value, input display aspect ratio, and output display aspect ratio. * Choose Passthrough to include the input AFD values. Do not choose this when AfdSignaling is set to (NONE). A preferred implementation of this workflow is to set RespondToAfd to (NONE) and set AfdSignaling to (AUTO). * Choose None to remove all input AFD values from this output.',
        }),
      ]),
    ),
    ScalingBehavior: Type.Optional(
      Type.Intersect([
        ScalingBehaviorSchema,
        Type.Any({
          description:
            'Specify how the service handles outputs that have a different aspect ratio from the input aspect ratio. Choose Stretch to output (STRETCH_TO_OUTPUT) to have the service stretch your video image to fit. Keep the setting Default (DEFAULT) to have the service letterbox your video instead. This setting overrides any value that you specify for the setting Selection placement (position) in this output.',
        }),
      ]),
    ),
    Sharpness: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Use Sharpness (Sharpness) setting to specify the strength of anti-aliasing. This setting changes the width of the anti-alias filter kernel used for scaling. Sharpness only applies if your output resolution is different from your input resolution. 0 is the softest setting, 100 the sharpest, and 50 recommended for most content.',
        }),
      ]),
    ),
    TimecodeInsertion: Type.Optional(
      Type.Intersect([
        VideoTimecodeInsertionSchema,
        Type.Any({
          description:
            'Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when the input frame rate is identical to the output frame rate. To include timecodes in this output, set Timecode insertion (VideoTimecodeInsertion) to PIC_TIMING_SEI. To leave them out, set it to DISABLED. Default is DISABLED. When the service inserts timecodes in an output, by default, it uses any embedded timecodes from the input. If none are present, the service will set the timecode for the first output frame to zero. To change this default behavior, adjust the settings under Timecode configuration (TimecodeConfig). In the console, these settings are located under Job > Job settings > Timecode configuration. Note - Timecode source under input settings (InputTimecodeSource) does not affect the timecodes that are inserted in the output. Source under Job settings > Timecode configuration (TimecodeSource) does.',
        }),
      ]),
    ),
    VideoPreprocessors: Type.Optional(
      Type.Intersect([
        VideoPreprocessorSchema,
        Type.Any({
          description:
            'Find additional transcoding features under Preprocessors (VideoPreprocessors). Enable the features at each output individually. These features are disabled by default.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8192Schema,
        Type.Any({
          description:
            "Use Width (Width) to define the video resolution width, in pixels, for this output. If you don't provide a value here, the service will use the input width.",
        }),
      ]),
    ),
  },
  {
    ref: 'VideoDescription',
    description:
      'Settings related to video encoding of your output. The specific video settings depend on the video codec that you choose. When you work directly in your JSON job specification, include one instance of Video description (VideoDescription) per output.',
  },
)

export type VideoDescription = Static<typeof VideoDescriptionSchema>

export const OutputSchema = Type.Object(
  {
    AudioDescriptions: Type.Optional(
      Type.Intersect([
        ListOfAudioDescriptionSchema,
        Type.Any({
          description:
            '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
        }),
      ]),
    ),
    CaptionDescriptions: Type.Optional(
      Type.Intersect([
        ListOfCaptionDescriptionSchema,
        Type.Any({
          description:
            '(CaptionDescriptions) contains groups of captions settings. For each output that has captions, include one instance of (CaptionDescriptions). (CaptionDescriptions) can contain multiple groups of captions settings.',
        }),
      ]),
    ),
    ContainerSettings: Type.Optional(
      Type.Intersect([
        ContainerSettingsSchema,
        Type.Any({ description: 'Container specific settings.' }),
      ]),
    ),
    Extension: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Use Extension (Extension) to specify the file extension for outputs in File output groups. If you do not specify a value, the service will use default extensions by container type as follows * MPEG-2 transport stream, m2ts * Quicktime, mov * MXF container, mxf * MPEG-4 container, mp4 * WebM container, webm * No Container, the service will use codec extensions (e.g. AAC, H265, H265, AC3)',
        }),
      ]),
    ),
    NameModifier: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'Use Name modifier (NameModifier) to have the service add a string to the end of each output filename. You specify the base filename as part of your destination URI. When you create multiple outputs in the same output group, Name modifier (NameModifier) is required. Name modifier also accepts format identifiers. For DASH ISO outputs, if you use the format identifiers $Number$ or $Time$ in one output, you must use them in the same way in all outputs of the output group.',
        }),
      ]),
    ),
    OutputSettings: Type.Optional(
      Type.Intersect([
        OutputSettingsSchema,
        Type.Any({ description: 'Specific settings for this type of output.' }),
      ]),
    ),
    Preset: Type.Optional(
      Type.Intersect([
        StringMin0Schema,
        Type.Any({
          description:
            'Use Preset (Preset) to specify a preset for your transcoding settings. Provide the system or custom preset name. You can specify either Preset (Preset) or Container settings (ContainerSettings), but not both.',
        }),
      ]),
    ),
    VideoDescription: Type.Optional(
      Type.Intersect([
        VideoDescriptionSchema,
        Type.Any({
          description:
            'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
        }),
      ]),
    ),
  },
  {
    ref: 'Output',
    description:
      'Each output in your job is a collection of settings that describes how you want MediaConvert to encode a single output file or stream. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/create-outputs.html.',
  },
)

export type Output = Static<typeof OutputSchema>

export const ListOfOutputSchema = Type.Array(OutputSchema, { ref: '__listOfOutput' })

export type ListOfOutput = Static<typeof ListOfOutputSchema>

export const OutputGroupSchema = Type.Object(
  {
    AutomatedEncodingSettings: Type.Optional(
      Type.Intersect([
        AutomatedEncodingSettingsSchema,
        Type.Any({
          description:
            'Use automated encoding to have MediaConvert choose your encoding settings for you, based on characteristics of your input video.',
        }),
      ]),
    ),
    CustomName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Use Custom Group Name (CustomName) to specify a name for the output group. This value is displayed on the console and can make your job settings JSON more human-readable. It does not affect your outputs. Use up to twelve characters that are either letters, numbers, spaces, or underscores.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the output group' })]),
    ),
    OutputGroupSettings: Type.Optional(
      Type.Intersect([
        OutputGroupSettingsSchema,
        Type.Any({ description: 'Output Group settings, including type' }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        ListOfOutputSchema,
        Type.Any({
          description:
            'This object holds groups of encoding settings, one group of settings per output.',
        }),
      ]),
    ),
  },
  { ref: 'OutputGroup', description: 'Group of outputs' },
)

export type OutputGroup = Static<typeof OutputGroupSchema>

export const ListOfOutputGroupSchema = Type.Array(OutputGroupSchema, { ref: '__listOfOutputGroup' })

export type ListOfOutputGroup = Static<typeof ListOfOutputGroupSchema>

export const TimecodeSourceSchema = Type.Union(
  [Type.Literal('EMBEDDED'), Type.Literal('ZEROBASED'), Type.Literal('SPECIFIEDSTART')],
  {
    ref: 'TimecodeSource',
    description:
      'Use Source (TimecodeSource) to set how timecodes are handled within this job. To make sure that your video, audio, captions, and markers are synchronized and that time-based features, such as image inserter, work correctly, choose the Timecode source option that matches your assets. All timecodes are in a 24-hour format with frame number (HH:MM:SS:FF). * Embedded (EMBEDDED) - Use the timecode that is in the input video. If no embedded timecode is in the source, the service will use Start at 0 (ZEROBASED) instead. * Start at 0 (ZEROBASED) - Set the timecode of the initial frame to 00:00:00:00. * Specified Start (SPECIFIEDSTART) - Set the timecode of the initial frame to a value other than zero. You use Start timecode (Start) to provide this value.',
  },
)

export type TimecodeSource = Static<typeof TimecodeSourceSchema>

export const StringPattern0940191020191209301Schema = Type.String({
  ref: '__stringPattern0940191020191209301',
  pattern: '^([0-9]{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$',
})

export type StringPattern0940191020191209301 = Static<typeof StringPattern0940191020191209301Schema>

export const TimecodeConfigSchema = Type.Object(
  {
    Anchor: Type.Optional(
      Type.Intersect([
        StringPattern010920405090509092Schema,
        Type.Any({
          description:
            'If you use an editing platform that relies on an anchor timecode, use Anchor Timecode (Anchor) to specify a timecode that will match the input video frame to the output video frame. Use 24-hour format with frame number, (HH:MM:SS:FF) or (HH:MM:SS;FF). This setting ignores frame rate conversion. System behavior for Anchor Timecode varies depending on your setting for Source (TimecodeSource). * If Source (TimecodeSource) is set to Specified Start (SPECIFIEDSTART), the first input frame is the specified value in Start Timecode (Start). Anchor Timecode (Anchor) and Start Timecode (Start) are used calculate output timecode. * If Source (TimecodeSource) is set to Start at 0 (ZEROBASED) the first frame is 00:00:00:00. * If Source (TimecodeSource) is set to Embedded (EMBEDDED), the first frame is the timecode value on the first input frame of the input.',
        }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        TimecodeSourceSchema,
        Type.Any({
          description:
            'Use Source (TimecodeSource) to set how timecodes are handled within this job. To make sure that your video, audio, captions, and markers are synchronized and that time-based features, such as image inserter, work correctly, choose the Timecode source option that matches your assets. All timecodes are in a 24-hour format with frame number (HH:MM:SS:FF). * Embedded (EMBEDDED) - Use the timecode that is in the input video. If no embedded timecode is in the source, the service will use Start at 0 (ZEROBASED) instead. * Start at 0 (ZEROBASED) - Set the timecode of the initial frame to 00:00:00:00. * Specified Start (SPECIFIEDSTART) - Set the timecode of the initial frame to a value other than zero. You use Start timecode (Start) to provide this value.',
        }),
      ]),
    ),
    Start: Type.Optional(
      Type.Intersect([
        StringPattern010920405090509092Schema,
        Type.Any({
          description:
            'Only use when you set Source (TimecodeSource) to Specified start (SPECIFIEDSTART). Use Start timecode (Start) to specify the timecode for the initial frame. Use 24-hour format with frame number, (HH:MM:SS:FF) or (HH:MM:SS;FF).',
        }),
      ]),
    ),
    TimestampOffset: Type.Optional(
      Type.Intersect([
        StringPattern0940191020191209301Schema,
        Type.Any({
          description:
            'Only applies to outputs that support program-date-time stamp. Use Timestamp offset (TimestampOffset) to overwrite the timecode date without affecting the time and frame number. Provide the new date as a string in the format "yyyy-mm-dd". To use Time stamp offset, you must also enable Insert program-date-time (InsertProgramDateTime) in the output settings. For example, if the date part of your timecodes is 2002-1-25 and you want to change it to one year later, set Timestamp offset (TimestampOffset) to 2003-1-25.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimecodeConfig',
    description:
      "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
  },
)

export type TimecodeConfig = Static<typeof TimecodeConfigSchema>

export const Id3InsertionSchema = Type.Object(
  {
    Id3: Type.Optional(
      Type.Intersect([
        StringPatternAZaZ0902Schema,
        Type.Any({
          description:
            'Use ID3 tag (Id3) to provide a fully formed ID3 tag in base64-encode format.',
        }),
      ]),
    ),
    Timecode: Type.Optional(
      Type.Intersect([
        StringPattern010920405090509092Schema,
        Type.Any({
          description: 'Provide a Timecode (TimeCode) in HH:MM:SS:FF or HH:MM:SS;FF format.',
        }),
      ]),
    ),
  },
  {
    ref: 'Id3Insertion',
    description:
      'To insert ID3 tags in your output, specify two values. Use ID3 tag (Id3) to specify the base 64 encoded string and use Timecode (TimeCode) to specify the time when the tag should be inserted. To insert multiple ID3 tags in your output, create multiple instances of ID3 insertion (Id3Insertion).',
  },
)

export type Id3Insertion = Static<typeof Id3InsertionSchema>

export const ListOfId3InsertionSchema = Type.Array(Id3InsertionSchema, {
  ref: '__listOfId3Insertion',
})

export type ListOfId3Insertion = Static<typeof ListOfId3InsertionSchema>

export const TimedMetadataInsertionSchema = Type.Object(
  {
    Id3Insertions: Type.Optional(
      Type.Intersect([
        ListOfId3InsertionSchema,
        Type.Any({ description: 'Id3Insertions contains the array of Id3Insertion instances.' }),
      ]),
    ),
  },
  {
    ref: 'TimedMetadataInsertion',
    description:
      'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
  },
)

export type TimedMetadataInsertion = Static<typeof TimedMetadataInsertionSchema>

export const JobSettingsSchema = Type.Object(
  {
    AdAvailOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative1000Max1000Schema,
        Type.Any({
          description:
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
        }),
      ]),
    ),
    AvailBlanking: Type.Optional(
      Type.Intersect([
        AvailBlankingSchema,
        Type.Any({
          description:
            'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
        }),
      ]),
    ),
    Esam: Type.Optional(
      Type.Intersect([
        EsamSettingsSchema,
        Type.Any({
          description:
            "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
        }),
      ]),
    ),
    ExtendedDataServices: Type.Optional(
      Type.Intersect([
        ExtendedDataServicesSchema,
        Type.Any({
          description:
            'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
        }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        ListOfInputSchema,
        Type.Any({
          description:
            'Use Inputs (inputs) to define source file used in the transcode job. There can be multiple inputs add in a job. These inputs will be concantenated together to create the output.',
        }),
      ]),
    ),
    KantarWatermark: Type.Optional(
      Type.Intersect([
        KantarWatermarkSettingsSchema,
        Type.Any({
          description:
            'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
        }),
      ]),
    ),
    MotionImageInserter: Type.Optional(
      Type.Intersect([
        MotionImageInserterSchema,
        Type.Any({
          description:
            'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
        }),
      ]),
    ),
    NielsenConfiguration: Type.Optional(
      Type.Intersect([
        NielsenConfigurationSchema,
        Type.Any({
          description:
            "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
        }),
      ]),
    ),
    NielsenNonLinearWatermark: Type.Optional(
      Type.Intersect([
        NielsenNonLinearWatermarkSettingsSchema,
        Type.Any({
          description:
            'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
        }),
      ]),
    ),
    OutputGroups: Type.Optional(
      Type.Intersect([
        ListOfOutputGroupSchema,
        Type.Any({
          description:
            '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
        }),
      ]),
    ),
    TimecodeConfig: Type.Optional(
      Type.Intersect([
        TimecodeConfigSchema,
        Type.Any({
          description:
            "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
        }),
      ]),
    ),
    TimedMetadataInsertion: Type.Optional(
      Type.Intersect([
        TimedMetadataInsertionSchema,
        Type.Any({
          description:
            'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
        }),
      ]),
    ),
  },
  { ref: 'JobSettings', description: 'JobSettings contains all the transcode settings for a job.' },
)

export type JobSettings = Static<typeof JobSettingsSchema>

export const SimulateReservedQueueSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'SimulateReservedQueue',
    description:
      'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
  },
)

export type SimulateReservedQueue = Static<typeof SimulateReservedQueueSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('PROGRESSING'),
    Type.Literal('COMPLETE'),
    Type.Literal('CANCELED'),
    Type.Literal('ERROR'),
  ],
  {
    ref: 'JobStatus',
    description: "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
  },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const StatusUpdateIntervalSchema = Type.Union(
  [
    Type.Literal('SECONDS_10'),
    Type.Literal('SECONDS_12'),
    Type.Literal('SECONDS_15'),
    Type.Literal('SECONDS_20'),
    Type.Literal('SECONDS_30'),
    Type.Literal('SECONDS_60'),
    Type.Literal('SECONDS_120'),
    Type.Literal('SECONDS_180'),
    Type.Literal('SECONDS_240'),
    Type.Literal('SECONDS_300'),
    Type.Literal('SECONDS_360'),
    Type.Literal('SECONDS_420'),
    Type.Literal('SECONDS_480'),
    Type.Literal('SECONDS_540'),
    Type.Literal('SECONDS_600'),
  ],
  {
    ref: 'StatusUpdateInterval',
    description:
      'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
  },
)

export type StatusUpdateInterval = Static<typeof StatusUpdateIntervalSchema>

export const TimingSchema = Type.Object(
  {
    FinishTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The time, in Unix epoch format, that the transcoding job finished',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The time, in Unix epoch format, that transcoding for the job began.',
        }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time, in Unix epoch format, that you submitted the job.' }),
      ]),
    ),
  },
  {
    ref: 'Timing',
    description:
      'Information about when jobs are submitted, started, and finished is specified in Unix epoch format in seconds.',
  },
)

export type Timing = Static<typeof TimingSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: '__mapOf__string',
})

export type MapOfString = Static<typeof MapOfStringSchema>

export const WarningGroupSchema = Type.Object(
  {
    Code: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'Warning code that identifies a specific warning in the job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/warning_codes.html',
      }),
    ]),
    Count: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of times this warning occurred in the job.' }),
    ]),
  },
  { ref: 'WarningGroup', description: 'Contains any warning codes and their count for the job.' },
)

export type WarningGroup = Static<typeof WarningGroupSchema>

export const ListOfWarningGroupSchema = Type.Array(WarningGroupSchema, {
  ref: '__listOfWarningGroup',
})

export type ListOfWarningGroup = Static<typeof ListOfWarningGroupSchema>

export const JobSchema = Type.Object(
  {
    AccelerationSettings: Type.Optional(
      Type.Intersect([
        AccelerationSettingsSchema,
        Type.Any({
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
        }),
      ]),
    ),
    AccelerationStatus: Type.Optional(
      Type.Intersect([
        AccelerationStatusSchema,
        Type.Any({
          description:
            "Describes whether the current job is running with accelerated transcoding. For jobs that have Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE. For jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED, AccelerationStatus is one of the other states. AccelerationStatus is IN_PROGRESS initially, while the service determines whether the input files and job settings are compatible with accelerated transcoding. If they are, AcclerationStatus is ACCELERATED. If your input files and job settings aren't compatible with accelerated transcoding, the service either fails your job or runs it without accelerated transcoding, depending on how you set Acceleration (AccelerationMode). When the service runs your job without accelerated transcoding, AccelerationStatus is NOT_ACCELERATED.",
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'An identifier for this resource that is unique within all of AWS.',
        }),
      ]),
    ),
    BillingTagsSource: Type.Optional(
      Type.Intersect([
        BillingTagsSourceSchema,
        Type.Any({
          description:
            'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The time, in Unix epoch format in seconds, when the job got created.',
        }),
      ]),
    ),
    CurrentPhase: Type.Optional(
      Type.Intersect([
        JobPhaseSchema,
        Type.Any({ description: "A job's phase can be PROBING, TRANSCODING OR UPLOADING" }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Error code for the job' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Error message of Job' })]),
    ),
    HopDestinations: Type.Optional(
      Type.Intersect([
        ListOfHopDestinationSchema,
        Type.Any({ description: 'Optional list of hop destinations.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A portion of the job's ARN, unique within your AWS Elemental MediaConvert resources",
        }),
      ]),
    ),
    JobPercentComplete: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "An estimate of how far your job has progressed. This estimate is shown as a percentage of the total time from when your job leaves its queue to when your output files appear in your output Amazon S3 bucket. AWS Elemental MediaConvert provides jobPercentComplete in CloudWatch STATUS_UPDATE events and in the response to GetJob and ListJobs requests. The jobPercentComplete estimate is reliable for the following input containers: Quicktime, Transport Stream, MP4, and MXF. For some jobs, the service can't provide information about job progress. In those cases, jobPercentComplete returns a null value.",
        }),
      ]),
    ),
    JobTemplate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The job template that the job is created from, if it is created from a job template.',
        }),
      ]),
    ),
    Messages: Type.Optional(
      Type.Intersect([
        JobMessagesSchema,
        Type.Any({
          description:
            'Provides messages from the service about jobs that you have already successfully submitted.',
        }),
      ]),
    ),
    OutputGroupDetails: Type.Optional(
      Type.Intersect([
        ListOfOutputGroupDetailSchema,
        Type.Any({ description: 'List of output group details' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        IntegerMinNegative50Max50Schema,
        Type.Any({ description: 'Relative priority on the job.' }),
      ]),
    ),
    Queue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html",
        }),
      ]),
    ),
    QueueTransitions: Type.Optional(
      Type.Intersect([
        ListOfQueueTransitionSchema,
        Type.Any({ description: "The job's queue hopping history." }),
      ]),
    ),
    RetryCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of times that the service automatically attempted to process your job after encountering an error.',
        }),
      ]),
    ),
    Role: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html',
      }),
    ]),
    Settings: Type.Intersect([
      JobSettingsSchema,
      Type.Any({ description: 'JobSettings contains all the transcode settings for a job.' }),
    ]),
    SimulateReservedQueue: Type.Optional(
      Type.Intersect([
        SimulateReservedQueueSchema,
        Type.Any({
          description:
            'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
        }),
      ]),
    ),
    StatusUpdateInterval: Type.Optional(
      Type.Intersect([
        StatusUpdateIntervalSchema,
        Type.Any({
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
        }),
      ]),
    ),
    Timing: Type.Optional(
      Type.Intersect([
        TimingSchema,
        Type.Any({
          description:
            'Information about when jobs are submitted, started, and finished is specified in Unix epoch format in seconds.',
        }),
      ]),
    ),
    UserMetadata: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfWarningGroupSchema,
        Type.Any({
          description:
            'Contains any warning messages for the job. Use to help identify potential issues with your input, output, or job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/warning_codes.html',
        }),
      ]),
    ),
  },
  {
    ref: 'Job',
    description:
      'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
  },
)

export type Job = Static<typeof JobSchema>

export const CreateJobResponseSchema = Type.Object(
  {
    Job: Type.Optional(
      Type.Intersect([
        JobSchema,
        Type.Any({
          description:
            'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobResponse' },
)

export type CreateJobResponse = Static<typeof CreateJobResponseSchema>

export const InputTemplateSchema = Type.Object(
  {
    AudioSelectorGroups: Type.Optional(
      Type.Intersect([
        MapOfAudioSelectorGroupSchema,
        Type.Any({
          description:
            "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
        }),
      ]),
    ),
    AudioSelectors: Type.Optional(
      Type.Intersect([
        MapOfAudioSelectorSchema,
        Type.Any({
          description:
            'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
        }),
      ]),
    ),
    CaptionSelectors: Type.Optional(
      Type.Intersect([
        MapOfCaptionSelectorSchema,
        Type.Any({
          description:
            'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
        }),
      ]),
    ),
    Crop: Type.Optional(
      Type.Intersect([
        RectangleSchema,
        Type.Any({
          description:
            'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame. If you specify a value here, it will override any value that you specify in the output setting Cropping selection (crop).',
        }),
      ]),
    ),
    DeblockFilter: Type.Optional(
      Type.Intersect([
        InputDeblockFilterSchema,
        Type.Any({
          description:
            'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
        }),
      ]),
    ),
    DenoiseFilter: Type.Optional(
      Type.Intersect([
        InputDenoiseFilterSchema,
        Type.Any({
          description:
            'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
        }),
      ]),
    ),
    DolbyVisionMetadataXml: Type.Optional(
      Type.Intersect([
        StringMin14PatternS3XmlXMLHttpsXmlXMLSchema,
        Type.Any({
          description:
            'Use this setting only when your video source has Dolby Vision studio mastering metadata that is carried in a separate XML file. Specify the Amazon S3 location for the metadata XML file. MediaConvert uses this file to provide global and frame-level metadata for Dolby Vision preprocessing. When you specify a file here and your input also has interleaved global and frame level metadata, MediaConvert ignores the interleaved metadata and uses only the the metadata from this external XML file. Note that your IAM service role must grant MediaConvert read permissions to this file. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
        }),
      ]),
    ),
    FilterEnable: Type.Optional(
      Type.Intersect([
        InputFilterEnableSchema,
        Type.Any({
          description:
            'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
        }),
      ]),
    ),
    FilterStrength: Type.Optional(
      Type.Intersect([
        IntegerMin0Max5Schema,
        Type.Any({
          description:
            'Use Filter strength (FilterStrength) to adjust the magnitude the input filter settings (Deblock and Denoise). The range is 0 to 5. Default is 0.',
        }),
      ]),
    ),
    ImageInserter: Type.Optional(
      Type.Intersect([
        ImageInserterSchema,
        Type.Any({
          description:
            'Enable the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input individually. This setting is disabled by default.',
        }),
      ]),
    ),
    InputClippings: Type.Optional(
      Type.Intersect([
        ListOfInputClippingSchema,
        Type.Any({
          description:
            '(InputClippings) contains sets of start and end times that together specify a portion of the input to be used in the outputs. If you provide only a start time, the clip will be the entire input from that point to the end. If you provide only an end time, it will be the entire input up to that point. When you specify more than one input clip, the transcoding service creates the job outputs by stringing the clips together in the order you specify them.',
        }),
      ]),
    ),
    InputScanType: Type.Optional(
      Type.Intersect([
        InputScanTypeSchema,
        Type.Any({
          description:
            "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
        }),
      ]),
    ),
    Position: Type.Optional(
      Type.Intersect([
        RectangleSchema,
        Type.Any({
          description:
            'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black. If you specify a value here, it will override any value that you specify in the output setting Selection placement (position). If you specify a value here, this will override any AFD values in your input, even if you set Respond to AFD (RespondToAfd) to Respond (RESPOND). If you specify a value here, this will ignore anything that you specify for the setting Scaling Behavior (scalingBehavior).',
        }),
      ]),
    ),
    ProgramNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max2147483647Schema,
        Type.Any({
          description:
            "Use Program (programNumber) to select a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported. Default is the first program within the transport stream. If the program you specify doesn't exist, the transcoding service will use this default.",
        }),
      ]),
    ),
    PsiControl: Type.Optional(
      Type.Intersect([
        InputPsiControlSchema,
        Type.Any({
          description:
            'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
        }),
      ]),
    ),
    TimecodeSource: Type.Optional(
      Type.Intersect([
        InputTimecodeSourceSchema,
        Type.Any({
          description:
            "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
        }),
      ]),
    ),
    TimecodeStart: Type.Optional(
      Type.Intersect([
        StringMin11Max11Pattern01D20305D205DSchema,
        Type.Any({
          description:
            "Specify the timecode that you want the service to use for this input's initial frame. To use this setting, you must set the Timecode source setting, located under the input settings (InputTimecodeSource), to Specified start (SPECIFIEDSTART). For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
        }),
      ]),
    ),
    VideoSelector: Type.Optional(
      Type.Intersect([
        VideoSelectorSchema,
        Type.Any({
          description:
            'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
        }),
      ]),
    ),
  },
  { ref: 'InputTemplate', description: 'Specified video input in a template.' },
)

export type InputTemplate = Static<typeof InputTemplateSchema>

export const ListOfInputTemplateSchema = Type.Array(InputTemplateSchema, {
  ref: '__listOfInputTemplate',
})

export type ListOfInputTemplate = Static<typeof ListOfInputTemplateSchema>

export const JobTemplateSettingsSchema = Type.Object(
  {
    AdAvailOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative1000Max1000Schema,
        Type.Any({
          description:
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
        }),
      ]),
    ),
    AvailBlanking: Type.Optional(
      Type.Intersect([
        AvailBlankingSchema,
        Type.Any({
          description:
            'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
        }),
      ]),
    ),
    Esam: Type.Optional(
      Type.Intersect([
        EsamSettingsSchema,
        Type.Any({
          description:
            "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
        }),
      ]),
    ),
    ExtendedDataServices: Type.Optional(
      Type.Intersect([
        ExtendedDataServicesSchema,
        Type.Any({
          description:
            'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
        }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        ListOfInputTemplateSchema,
        Type.Any({
          description:
            'Use Inputs (inputs) to define the source file used in the transcode job. There can only be one input in a job template. Using the API, you can include multiple inputs when referencing a job template.',
        }),
      ]),
    ),
    KantarWatermark: Type.Optional(
      Type.Intersect([
        KantarWatermarkSettingsSchema,
        Type.Any({
          description:
            'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
        }),
      ]),
    ),
    MotionImageInserter: Type.Optional(
      Type.Intersect([
        MotionImageInserterSchema,
        Type.Any({
          description:
            'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
        }),
      ]),
    ),
    NielsenConfiguration: Type.Optional(
      Type.Intersect([
        NielsenConfigurationSchema,
        Type.Any({
          description:
            "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
        }),
      ]),
    ),
    NielsenNonLinearWatermark: Type.Optional(
      Type.Intersect([
        NielsenNonLinearWatermarkSettingsSchema,
        Type.Any({
          description:
            'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
        }),
      ]),
    ),
    OutputGroups: Type.Optional(
      Type.Intersect([
        ListOfOutputGroupSchema,
        Type.Any({
          description:
            '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
        }),
      ]),
    ),
    TimecodeConfig: Type.Optional(
      Type.Intersect([
        TimecodeConfigSchema,
        Type.Any({
          description:
            "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
        }),
      ]),
    ),
    TimedMetadataInsertion: Type.Optional(
      Type.Intersect([
        TimedMetadataInsertionSchema,
        Type.Any({
          description:
            'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
        }),
      ]),
    ),
  },
  {
    ref: 'JobTemplateSettings',
    description:
      'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
  },
)

export type JobTemplateSettings = Static<typeof JobTemplateSettingsSchema>

export const TypeSchema = Type.Union([Type.Literal('SYSTEM'), Type.Literal('CUSTOM')], {
  ref: 'Type',
})

export type TypeType = Static<typeof TypeSchema>

export const JobTemplateSchema = Type.Object(
  {
    AccelerationSettings: Type.Optional(
      Type.Intersect([
        AccelerationSettingsSchema,
        Type.Any({
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'An identifier for this resource that is unique within all of AWS.',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'An optional category you create to organize your job templates.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp in epoch seconds for Job template creation.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional description you create for each job template.' }),
      ]),
    ),
    HopDestinations: Type.Optional(
      Type.Intersect([
        ListOfHopDestinationSchema,
        Type.Any({ description: 'Optional list of hop destinations.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp in epoch seconds when the Job template was last updated.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A name you create for each job template. Each name must be unique within your account.',
      }),
    ]),
    Priority: Type.Optional(
      Type.Intersect([
        IntegerMinNegative50Max50Schema,
        Type.Any({ description: 'Relative priority on the job.' }),
      ]),
    ),
    Queue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
        }),
      ]),
    ),
    Settings: Type.Intersect([
      JobTemplateSettingsSchema,
      Type.Any({
        description:
          'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
      }),
    ]),
    StatusUpdateInterval: Type.Optional(
      Type.Intersect([
        StatusUpdateIntervalSchema,
        Type.Any({
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description:
            "A job template can be of two types: system or custom. System or built-in job templates can't be modified or deleted by the user.",
        }),
      ]),
    ),
  },
  {
    ref: 'JobTemplate',
    description:
      'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
  },
)

export type JobTemplate = Static<typeof JobTemplateSchema>

export const CreateJobTemplateResponseSchema = Type.Object(
  {
    JobTemplate: Type.Optional(
      Type.Intersect([
        JobTemplateSchema,
        Type.Any({
          description:
            'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobTemplateResponse' },
)

export type CreateJobTemplateResponse = Static<typeof CreateJobTemplateResponseSchema>

export const CaptionDescriptionPresetSchema = Type.Object(
  {
    CustomLanguageCode: Type.Optional(
      Type.Intersect([
        StringPatternAZaZ23AZaZSchema,
        Type.Any({
          description:
            'Specify the language for this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information when automatically selecting the font script for rendering the captions text. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.',
        }),
      ]),
    ),
    DestinationSettings: Type.Optional(
      Type.Intersect([
        CaptionDestinationSettingsSchema,
        Type.Any({
          description:
            'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'Specify the language of this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information to choose the font language for rendering the captions text.',
        }),
      ]),
    ),
    LanguageDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specify a label for this set of output captions. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
        }),
      ]),
    ),
  },
  { ref: 'CaptionDescriptionPreset', description: 'Caption Description for preset' },
)

export type CaptionDescriptionPreset = Static<typeof CaptionDescriptionPresetSchema>

export const ListOfCaptionDescriptionPresetSchema = Type.Array(CaptionDescriptionPresetSchema, {
  ref: '__listOfCaptionDescriptionPreset',
})

export type ListOfCaptionDescriptionPreset = Static<typeof ListOfCaptionDescriptionPresetSchema>

export const PresetSettingsSchema = Type.Object(
  {
    AudioDescriptions: Type.Optional(
      Type.Intersect([
        ListOfAudioDescriptionSchema,
        Type.Any({
          description:
            '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
        }),
      ]),
    ),
    CaptionDescriptions: Type.Optional(
      Type.Intersect([
        ListOfCaptionDescriptionPresetSchema,
        Type.Any({
          description:
            'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
        }),
      ]),
    ),
    ContainerSettings: Type.Optional(
      Type.Intersect([
        ContainerSettingsSchema,
        Type.Any({ description: 'Container specific settings.' }),
      ]),
    ),
    VideoDescription: Type.Optional(
      Type.Intersect([
        VideoDescriptionSchema,
        Type.Any({
          description:
            'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
        }),
      ]),
    ),
  },
  { ref: 'PresetSettings', description: 'Settings for preset' },
)

export type PresetSettings = Static<typeof PresetSettingsSchema>

export const PresetSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'An identifier for this resource that is unique within all of AWS.',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional category you create to organize your presets.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp in epoch seconds for preset creation.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional description you create for each preset.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp in epoch seconds when the preset was last updated.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A name you create for each preset. Each name must be unique within your account.',
      }),
    ]),
    Settings: Type.Intersect([
      PresetSettingsSchema,
      Type.Any({ description: 'Settings for preset' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description:
            "A preset can be of two types: system or custom. System or built-in preset can't be modified or deleted by the user.",
        }),
      ]),
    ),
  },
  {
    ref: 'Preset',
    description:
      'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
  },
)

export type Preset = Static<typeof PresetSchema>

export const CreatePresetResponseSchema = Type.Object(
  {
    Preset: Type.Optional(
      Type.Intersect([
        PresetSchema,
        Type.Any({
          description:
            'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePresetResponse' },
)

export type CreatePresetResponse = Static<typeof CreatePresetResponseSchema>

export const PricingPlanSchema = Type.Union([Type.Literal('ON_DEMAND'), Type.Literal('RESERVED')], {
  ref: 'PricingPlan',
  description:
    'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
})

export type PricingPlan = Static<typeof PricingPlanSchema>

export const CommitmentSchema = Type.Literal('ONE_YEAR', {
  ref: 'Commitment',
  description: 'The length of the term of your reserved queue pricing plan commitment.',
})

export type Commitment = Static<typeof CommitmentSchema>

export const RenewalTypeSchema = Type.Union([Type.Literal('AUTO_RENEW'), Type.Literal('EXPIRE')], {
  ref: 'RenewalType',
  description:
    'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term.',
})

export type RenewalType = Static<typeof RenewalTypeSchema>

export const ReservationPlanStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('EXPIRED')],
  {
    ref: 'ReservationPlanStatus',
    description: 'Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED.',
  },
)

export type ReservationPlanStatus = Static<typeof ReservationPlanStatusSchema>

export const ReservationPlanSchema = Type.Object(
  {
    Commitment: Type.Optional(
      Type.Intersect([
        CommitmentSchema,
        Type.Any({
          description: 'The length of the term of your reserved queue pricing plan commitment.',
        }),
      ]),
    ),
    ExpiresAt: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description:
            'The timestamp in epoch seconds for when the current pricing plan term for this reserved queue expires.',
        }),
      ]),
    ),
    PurchasedAt: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description:
            'The timestamp in epoch seconds for when you set up the current pricing plan for this reserved queue.',
        }),
      ]),
    ),
    RenewalType: Type.Optional(
      Type.Intersect([
        RenewalTypeSchema,
        Type.Any({
          description:
            'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term.',
        }),
      ]),
    ),
    ReservedSlots: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. When you increase this number, you extend your existing commitment with a new 12-month commitment for a larger number of RTS. The new commitment begins when you purchase the additional capacity. You can't decrease the number of RTS in your reserved queue.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ReservationPlanStatusSchema,
        Type.Any({
          description:
            'Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservationPlan',
    description:
      'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
  },
)

export type ReservationPlan = Static<typeof ReservationPlanSchema>

export const QueueStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('PAUSED')], {
  ref: 'QueueStatus',
  description:
    "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
})

export type QueueStatus = Static<typeof QueueStatusSchema>

export const QueueSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'An identifier for this resource that is unique within all of AWS.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp in epoch seconds for when you created the queue.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional description that you create for each queue.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description:
            'The timestamp in epoch seconds for when you most recently updated the queue.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A name that you create for each queue. Each name must be unique within your account.',
      }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
        }),
      ]),
    ),
    ProgressingJobsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The estimated number of jobs with a PROGRESSING status.' }),
      ]),
    ),
    ReservationPlan: Type.Optional(
      Type.Intersect([
        ReservationPlanSchema,
        Type.Any({
          description:
            'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        QueueStatusSchema,
        Type.Any({
          description:
            "Queues can be ACTIVE or PAUSED. If you pause a queue, the service won't begin processing jobs in that queue. Jobs that are running when you pause the queue continue to run until they finish or result in an error.",
        }),
      ]),
    ),
    SubmittedJobsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The estimated number of jobs with a SUBMITTED status.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description:
            "Specifies whether this on-demand queue is system or custom. System queues are built in. You can't modify or delete system queues. You can create and modify custom queues.",
        }),
      ]),
    ),
  },
  {
    ref: 'Queue',
    description:
      "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
  },
)

export type Queue = Static<typeof QueueSchema>

export const CreateQueueResponseSchema = Type.Object(
  {
    Queue: Type.Optional(
      Type.Intersect([
        QueueSchema,
        Type.Any({
          description:
            "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
        }),
      ]),
    ),
  },
  { ref: 'CreateQueueResponse' },
)

export type CreateQueueResponse = Static<typeof CreateQueueResponseSchema>

export const DeleteJobTemplateResponseSchema = Type.Object({}, { ref: 'DeleteJobTemplateResponse' })

export type DeleteJobTemplateResponse = Static<typeof DeleteJobTemplateResponseSchema>

export const DeletePolicyResponseSchema = Type.Object({}, { ref: 'DeletePolicyResponse' })

export type DeletePolicyResponse = Static<typeof DeletePolicyResponseSchema>

export const DeletePresetResponseSchema = Type.Object({}, { ref: 'DeletePresetResponse' })

export type DeletePresetResponse = Static<typeof DeletePresetResponseSchema>

export const DeleteQueueResponseSchema = Type.Object({}, { ref: 'DeleteQueueResponse' })

export type DeleteQueueResponse = Static<typeof DeleteQueueResponseSchema>

export const EndpointSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'URL of endpoint' })]),
    ),
  },
  { ref: 'Endpoint', description: 'Describes an account-specific API endpoint.' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const ListOfEndpointSchema = Type.Array(EndpointSchema, { ref: '__listOfEndpoint' })

export type ListOfEndpoint = Static<typeof ListOfEndpointSchema>

export const DescribeEndpointsResponseSchema = Type.Object(
  {
    Endpoints: Type.Optional(
      Type.Intersect([ListOfEndpointSchema, Type.Any({ description: 'List of endpoints' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Use this string to request the next batch of endpoints.' }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointsResponse' },
)

export type DescribeEndpointsResponse = Static<typeof DescribeEndpointsResponseSchema>

export const DisassociateCertificateResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateCertificateResponse' },
)

export type DisassociateCertificateResponse = Static<typeof DisassociateCertificateResponseSchema>

export const GetJobResponseSchema = Type.Object(
  {
    Job: Type.Optional(
      Type.Intersect([
        JobSchema,
        Type.Any({
          description:
            'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
        }),
      ]),
    ),
  },
  { ref: 'GetJobResponse' },
)

export type GetJobResponse = Static<typeof GetJobResponseSchema>

export const GetJobTemplateResponseSchema = Type.Object(
  {
    JobTemplate: Type.Optional(
      Type.Intersect([
        JobTemplateSchema,
        Type.Any({
          description:
            'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
        }),
      ]),
    ),
  },
  { ref: 'GetJobTemplateResponse' },
)

export type GetJobTemplateResponse = Static<typeof GetJobTemplateResponseSchema>

export const InputPolicySchema = Type.Union([Type.Literal('ALLOWED'), Type.Literal('DISALLOWED')], {
  ref: 'InputPolicy',
  description:
    'An input policy allows or disallows a job you submit to run based on the conditions that you specify.',
})

export type InputPolicy = Static<typeof InputPolicySchema>

export const PolicySchema = Type.Object(
  {
    HttpInputs: Type.Optional(
      Type.Intersect([
        InputPolicySchema,
        Type.Any({ description: 'Allow or disallow jobs that specify HTTP inputs.' }),
      ]),
    ),
    HttpsInputs: Type.Optional(
      Type.Intersect([
        InputPolicySchema,
        Type.Any({ description: 'Allow or disallow jobs that specify HTTPS inputs.' }),
      ]),
    ),
    S3Inputs: Type.Optional(
      Type.Intersect([
        InputPolicySchema,
        Type.Any({ description: 'Allow or disallow jobs that specify Amazon S3 inputs.' }),
      ]),
    ),
  },
  {
    ref: 'Policy',
    description:
      'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
  },
)

export type Policy = Static<typeof PolicySchema>

export const GetPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
        }),
      ]),
    ),
  },
  { ref: 'GetPolicyResponse' },
)

export type GetPolicyResponse = Static<typeof GetPolicyResponseSchema>

export const GetPresetResponseSchema = Type.Object(
  {
    Preset: Type.Optional(
      Type.Intersect([
        PresetSchema,
        Type.Any({
          description:
            'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
        }),
      ]),
    ),
  },
  { ref: 'GetPresetResponse' },
)

export type GetPresetResponse = Static<typeof GetPresetResponseSchema>

export const GetQueueResponseSchema = Type.Object(
  {
    Queue: Type.Optional(
      Type.Intersect([
        QueueSchema,
        Type.Any({
          description:
            "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
        }),
      ]),
    ),
  },
  { ref: 'GetQueueResponse' },
)

export type GetQueueResponse = Static<typeof GetQueueResponseSchema>

export const ListOfJobTemplateSchema = Type.Array(JobTemplateSchema, { ref: '__listOfJobTemplate' })

export type ListOfJobTemplate = Static<typeof ListOfJobTemplateSchema>

export const ListJobTemplatesResponseSchema = Type.Object(
  {
    JobTemplates: Type.Optional(
      Type.Intersect([
        ListOfJobTemplateSchema,
        Type.Any({ description: 'List of Job templates.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Use this string to request the next batch of job templates.' }),
      ]),
    ),
  },
  { ref: 'ListJobTemplatesResponse' },
)

export type ListJobTemplatesResponse = Static<typeof ListJobTemplatesResponseSchema>

export const ListOfJobSchema = Type.Array(JobSchema, { ref: '__listOfJob' })

export type ListOfJob = Static<typeof ListOfJobSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Intersect([ListOfJobSchema, Type.Any({ description: 'List of jobs' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Use this string to request the next batch of jobs.' }),
      ]),
    ),
  },
  { ref: 'ListJobsResponse' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const ListOfPresetSchema = Type.Array(PresetSchema, { ref: '__listOfPreset' })

export type ListOfPreset = Static<typeof ListOfPresetSchema>

export const ListPresetsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Use this string to request the next batch of presets.' }),
      ]),
    ),
    Presets: Type.Optional(
      Type.Intersect([ListOfPresetSchema, Type.Any({ description: 'List of presets' })]),
    ),
  },
  { ref: 'ListPresetsResponse' },
)

export type ListPresetsResponse = Static<typeof ListPresetsResponseSchema>

export const ListOfQueueSchema = Type.Array(QueueSchema, { ref: '__listOfQueue' })

export type ListOfQueue = Static<typeof ListOfQueueSchema>

export const ListQueuesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Use this string to request the next batch of queues.' }),
      ]),
    ),
    Queues: Type.Optional(
      Type.Intersect([ListOfQueueSchema, Type.Any({ description: 'List of queues.' })]),
    ),
  },
  { ref: 'ListQueuesResponse' },
)

export type ListQueuesResponse = Static<typeof ListQueuesResponseSchema>

export const ResourceTagsSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([MapOfStringSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
  },
  {
    ref: 'ResourceTags',
    description:
      'The Amazon Resource Name (ARN) and tags for an AWS Elemental MediaConvert resource.',
  },
)

export type ResourceTags = Static<typeof ResourceTagsSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    ResourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagsSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) and tags for an AWS Elemental MediaConvert resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
        }),
      ]),
    ),
  },
  { ref: 'PutPolicyResponse' },
)

export type PutPolicyResponse = Static<typeof PutPolicyResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateJobTemplateResponseSchema = Type.Object(
  {
    JobTemplate: Type.Optional(
      Type.Intersect([
        JobTemplateSchema,
        Type.Any({
          description:
            'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateJobTemplateResponse' },
)

export type UpdateJobTemplateResponse = Static<typeof UpdateJobTemplateResponseSchema>

export const UpdatePresetResponseSchema = Type.Object(
  {
    Preset: Type.Optional(
      Type.Intersect([
        PresetSchema,
        Type.Any({
          description:
            'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePresetResponse' },
)

export type UpdatePresetResponse = Static<typeof UpdatePresetResponseSchema>

export const UpdateQueueResponseSchema = Type.Object(
  {
    Queue: Type.Optional(
      Type.Intersect([
        QueueSchema,
        Type.Any({
          description:
            "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateQueueResponse' },
)

export type UpdateQueueResponse = Static<typeof UpdateQueueResponseSchema>

export const AssociateCertificateRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ARN of the ACM certificate that you want to associate with your MediaConvert resource.',
      }),
    ]),
  },
  { ref: 'AssociateCertificateRequest' },
)

export type AssociateCertificateRequest = Static<typeof AssociateCertificateRequestSchema>

export const CancelJobRequestSchema = Type.Object({}, { ref: 'CancelJobRequest' })

export type CancelJobRequest = Static<typeof CancelJobRequestSchema>

export const CreateJobRequestSchema = Type.Object(
  {
    AccelerationSettings: Type.Optional(
      Type.Intersect([
        AccelerationSettingsSchema,
        Type.Any({
          description:
            'Optional. Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
        }),
      ]),
    ),
    BillingTagsSource: Type.Optional(
      Type.Intersect([
        BillingTagsSourceSchema,
        Type.Any({
          description:
            "Optional. Choose a tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up. Any transcoding outputs that don't have an associated tag will appear in your billing report unsorted. If you don't choose a valid value for this field, your job outputs will appear on the billing report unsorted.",
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
        }),
      ]),
    ),
    HopDestinations: Type.Optional(
      Type.Intersect([
        ListOfHopDestinationSchema,
        Type.Any({
          description:
            'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
        }),
      ]),
    ),
    JobTemplate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional. When you create a job, you can either specify a job template or specify the transcoding settings individually.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        IntegerMinNegative50Max50Schema,
        Type.Any({
          description:
            "Optional. Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
        }),
      ]),
    ),
    Queue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Optional. When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html.",
        }),
      ]),
    ),
    Role: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
      }),
    ]),
    Settings: Type.Intersect([
      JobSettingsSchema,
      Type.Any({ description: 'JobSettings contains all the transcode settings for a job.' }),
    ]),
    SimulateReservedQueue: Type.Optional(
      Type.Intersect([
        SimulateReservedQueueSchema,
        Type.Any({
          description:
            'Optional. Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
        }),
      ]),
    ),
    StatusUpdateInterval: Type.Optional(
      Type.Intersect([
        StatusUpdateIntervalSchema,
        Type.Any({
          description:
            'Optional. Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'Optional. The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.  Use standard AWS tags on your job for automatic integration with AWS services and for custom integrations and workflows.',
        }),
      ]),
    ),
    UserMetadata: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'Optional. User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.  Use only for existing integrations or workflows that rely on job metadata tags. Otherwise, we recommend that you use standard AWS tags.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobRequest' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const CreateJobTemplateRequestSchema = Type.Object(
  {
    AccelerationSettings: Type.Optional(
      Type.Intersect([
        AccelerationSettingsSchema,
        Type.Any({
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Optional. A category for the job template you are creating' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Optional. A description of the job template you are creating.' }),
      ]),
    ),
    HopDestinations: Type.Optional(
      Type.Intersect([
        ListOfHopDestinationSchema,
        Type.Any({
          description:
            'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the job template you are creating.' }),
    ]),
    Priority: Type.Optional(
      Type.Intersect([
        IntegerMinNegative50Max50Schema,
        Type.Any({
          description:
            "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
        }),
      ]),
    ),
    Queue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
        }),
      ]),
    ),
    Settings: Type.Intersect([
      JobTemplateSettingsSchema,
      Type.Any({
        description:
          'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
      }),
    ]),
    StatusUpdateInterval: Type.Optional(
      Type.Intersect([
        StatusUpdateIntervalSchema,
        Type.Any({
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobTemplateRequest' },
)

export type CreateJobTemplateRequest = Static<typeof CreateJobTemplateRequestSchema>

export const CreatePresetRequestSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Optional. A category for the preset you are creating.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Optional. A description of the preset you are creating.' }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the preset you are creating.' }),
    ]),
    Settings: Type.Intersect([
      PresetSettingsSchema,
      Type.Any({ description: 'Settings for preset' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePresetRequest' },
)

export type CreatePresetRequest = Static<typeof CreatePresetRequestSchema>

export const ReservationPlanSettingsSchema = Type.Object(
  {
    Commitment: Type.Intersect([
      CommitmentSchema,
      Type.Any({
        description: 'The length of the term of your reserved queue pricing plan commitment.',
      }),
    ]),
    RenewalType: Type.Intersect([
      RenewalTypeSchema,
      Type.Any({
        description:
          'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you extend your commitment by 12 months from the auto renew date. You can cancel this commitment.',
      }),
    ]),
    ReservedSlots: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. You can't decrease the number of RTS in your reserved queue. You can increase the number of RTS by extending your existing commitment with a new 12-month commitment for the larger number. The new commitment begins when you purchase the additional capacity. You can't cancel your commitment or revert to your original commitment after you increase the capacity.",
      }),
    ]),
  },
  {
    ref: 'ReservationPlanSettings',
    description:
      'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
  },
)

export type ReservationPlanSettings = Static<typeof ReservationPlanSettingsSchema>

export const CreateQueueRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Optional. A description of the queue that you are creating.' }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the queue that you are creating.' }),
    ]),
    PricingPlan: Type.Optional(
      Type.Intersect([
        PricingPlanSchema,
        Type.Any({
          description:
            'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment. When you use the API to create a queue, the default is on-demand.',
        }),
      ]),
    ),
    ReservationPlanSettings: Type.Optional(
      Type.Intersect([
        ReservationPlanSettingsSchema,
        Type.Any({
          description:
            'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        QueueStatusSchema,
        Type.Any({
          description:
            "Initial state of the queue. If you create a paused queue, then jobs in that queue won't begin.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
        }),
      ]),
    ),
  },
  { ref: 'CreateQueueRequest' },
)

export type CreateQueueRequest = Static<typeof CreateQueueRequestSchema>

export const DeleteJobTemplateRequestSchema = Type.Object({}, { ref: 'DeleteJobTemplateRequest' })

export type DeleteJobTemplateRequest = Static<typeof DeleteJobTemplateRequestSchema>

export const DeletePolicyRequestSchema = Type.Object({}, { ref: 'DeletePolicyRequest' })

export type DeletePolicyRequest = Static<typeof DeletePolicyRequestSchema>

export const DeletePresetRequestSchema = Type.Object({}, { ref: 'DeletePresetRequest' })

export type DeletePresetRequest = Static<typeof DeletePresetRequestSchema>

export const DeleteQueueRequestSchema = Type.Object({}, { ref: 'DeleteQueueRequest' })

export type DeleteQueueRequest = Static<typeof DeleteQueueRequestSchema>

export const DescribeEndpointsModeSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('GET_ONLY')],
  {
    ref: 'DescribeEndpointsMode',
    description:
      "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
  },
)

export type DescribeEndpointsMode = Static<typeof DescribeEndpointsModeSchema>

export const DescribeEndpointsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Optional. Max number of endpoints, up to twenty, that will be returned at one time.',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        DescribeEndpointsModeSchema,
        Type.Any({
          description:
            "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Use this string, provided with the response to a previous request, to request the next batch of endpoints.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointsRequest', description: 'DescribeEndpointsRequest' },
)

export type DescribeEndpointsRequest = Static<typeof DescribeEndpointsRequestSchema>

export const DisassociateCertificateRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateCertificateRequest' },
)

export type DisassociateCertificateRequest = Static<typeof DisassociateCertificateRequestSchema>

export const GetJobRequestSchema = Type.Object({}, { ref: 'GetJobRequest' })

export type GetJobRequest = Static<typeof GetJobRequestSchema>

export const GetJobTemplateRequestSchema = Type.Object({}, { ref: 'GetJobTemplateRequest' })

export type GetJobTemplateRequest = Static<typeof GetJobTemplateRequestSchema>

export const GetPolicyRequestSchema = Type.Object({}, { ref: 'GetPolicyRequest' })

export type GetPolicyRequest = Static<typeof GetPolicyRequestSchema>

export const GetPresetRequestSchema = Type.Object({}, { ref: 'GetPresetRequest' })

export type GetPresetRequest = Static<typeof GetPresetRequestSchema>

export const GetQueueRequestSchema = Type.Object({}, { ref: 'GetQueueRequest' })

export type GetQueueRequest = Static<typeof GetQueueRequestSchema>

export const JobTemplateListBySchema = Type.Union(
  [Type.Literal('NAME'), Type.Literal('CREATION_DATE'), Type.Literal('SYSTEM')],
  {
    ref: 'JobTemplateListBy',
    description:
      "Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
  },
)

export type JobTemplateListBy = Static<typeof JobTemplateListBySchema>

export const IntegerMin1Max20Schema = Type.Integer({
  ref: '__integerMin1Max20',
  minimum: 1,
  maximum: 20,
})

export type IntegerMin1Max20 = Static<typeof IntegerMin1Max20Schema>

export const OrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'Order',
  description:
    'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
})

export type Order = Static<typeof OrderSchema>

export const ListJobTemplatesRequestSchema = Type.Object({}, { ref: 'ListJobTemplatesRequest' })

export type ListJobTemplatesRequest = Static<typeof ListJobTemplatesRequestSchema>

export const ListJobsRequestSchema = Type.Object({}, { ref: 'ListJobsRequest' })

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const PresetListBySchema = Type.Union(
  [Type.Literal('NAME'), Type.Literal('CREATION_DATE'), Type.Literal('SYSTEM')],
  {
    ref: 'PresetListBy',
    description:
      "Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
  },
)

export type PresetListBy = Static<typeof PresetListBySchema>

export const ListPresetsRequestSchema = Type.Object({}, { ref: 'ListPresetsRequest' })

export type ListPresetsRequest = Static<typeof ListPresetsRequestSchema>

export const QueueListBySchema = Type.Union([Type.Literal('NAME'), Type.Literal('CREATION_DATE')], {
  ref: 'QueueListBy',
  description:
    "Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date.",
})

export type QueueListBy = Static<typeof QueueListBySchema>

export const ListQueuesRequestSchema = Type.Object({}, { ref: 'ListQueuesRequest' })

export type ListQueuesRequest = Static<typeof ListQueuesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
      }),
    ]),
  },
  { ref: 'PutPolicyRequest' },
)

export type PutPolicyRequest = Static<typeof PutPolicyRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to tag. To get the ARN, send a GET request with the resource name.',
      }),
    ]),
    Tags: Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    TagKeys: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'The keys of the tags that you want to remove from the resource.',
        }),
      ]),
    ),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateJobTemplateRequestSchema = Type.Object(
  {
    AccelerationSettings: Type.Optional(
      Type.Intersect([
        AccelerationSettingsSchema,
        Type.Any({
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new category for the job template, if you are changing it.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The new description for the job template, if you are changing it.',
        }),
      ]),
    ),
    HopDestinations: Type.Optional(
      Type.Intersect([
        ListOfHopDestinationSchema,
        Type.Any({ description: 'Optional list of hop destinations.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        IntegerMinNegative50Max50Schema,
        Type.Any({
          description:
            "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
        }),
      ]),
    ),
    Queue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new queue for the job template, if you are changing it.' }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        JobTemplateSettingsSchema,
        Type.Any({
          description:
            'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
        }),
      ]),
    ),
    StatusUpdateInterval: Type.Optional(
      Type.Intersect([
        StatusUpdateIntervalSchema,
        Type.Any({
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateJobTemplateRequest' },
)

export type UpdateJobTemplateRequest = Static<typeof UpdateJobTemplateRequestSchema>

export const UpdatePresetRequestSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new category for the preset, if you are changing it.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new description for the preset, if you are changing it.' }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([PresetSettingsSchema, Type.Any({ description: 'Settings for preset' })]),
    ),
  },
  { ref: 'UpdatePresetRequest' },
)

export type UpdatePresetRequest = Static<typeof UpdatePresetRequestSchema>

export const UpdateQueueRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new description for the queue, if you are changing it.' }),
      ]),
    ),
    ReservationPlanSettings: Type.Optional(
      Type.Intersect([
        ReservationPlanSettingsSchema,
        Type.Any({
          description:
            "The new details of your pricing plan for your reserved queue. When you set up a new pricing plan to replace an expired one, you enter into another 12-month commitment. When you add capacity to your queue by increasing the number of RTS, you extend the term of your commitment to 12 months from when you add capacity. After you make these commitments, you can't cancel them.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        QueueStatusSchema,
        Type.Any({
          description:
            "Pause or activate a queue by changing its status between ACTIVE and PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause the queue continue to run until they finish or result in an error.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateQueueRequest' },
)

export type UpdateQueueRequest = Static<typeof UpdateQueueRequestSchema>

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
