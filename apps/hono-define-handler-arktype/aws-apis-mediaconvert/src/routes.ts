import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociateCertificateResponseSchema = type({})

export type AssociateCertificateResponse = typeof AssociateCertificateResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const CancelJobResponseSchema = type({})

export type CancelJobResponse = typeof CancelJobResponseSchema.infer

export const AccelerationModeSchema = type("'DISABLED' | 'ENABLED' | 'PREFERRED'").describe(
  "Specify whether the service runs your job with accelerated transcoding. Choose DISABLED if you don't want accelerated transcoding. Choose ENABLED if you want your job to run with accelerated transcoding and to fail if your input files or your job settings aren't compatible with accelerated transcoding. Choose PREFERRED if you want your job to run with accelerated transcoding if the job is compatible with the feature and to run at standard speed if it's not.",
)

export type AccelerationMode = typeof AccelerationModeSchema.infer

export const AccelerationSettingsSchema = type({
  Mode: type(AccelerationModeSchema).and(
    type('unknown').describe(
      'Specify the conditions when the service will run your job with accelerated transcoding.',
    ),
  ),
}).describe(
  'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
)

export type AccelerationSettings = typeof AccelerationSettingsSchema.infer

export const AccelerationStatusSchema = type(
  "'NOT_APPLICABLE' | 'IN_PROGRESS' | 'ACCELERATED' | 'NOT_ACCELERATED'",
).describe(
  "Describes whether the current job is running with accelerated transcoding. For jobs that have Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE. For jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED, AccelerationStatus is one of the other states. AccelerationStatus is IN_PROGRESS initially, while the service determines whether the input files and job settings are compatible with accelerated transcoding. If they are, AcclerationStatus is ACCELERATED. If your input files and job settings aren't compatible with accelerated transcoding, the service either fails your job or runs it without accelerated transcoding, depending on how you set Acceleration (AccelerationMode). When the service runs your job without accelerated transcoding, AccelerationStatus is NOT_ACCELERATED.",
)

export type AccelerationStatus = typeof AccelerationStatusSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const BillingTagsSourceSchema = type("'QUEUE' | 'PRESET' | 'JOB_TEMPLATE' | 'JOB'").describe(
  'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
)

export type BillingTagsSource = typeof BillingTagsSourceSchema.infer

export const TimestampUnixSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampUnix = typeof TimestampUnixSchema.infer

export const JobPhaseSchema = type("'PROBING' | 'TRANSCODING' | 'UPLOADING'").describe(
  "A job's phase can be PROBING, TRANSCODING OR UPLOADING",
)

export type JobPhase = typeof JobPhaseSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const IntegerMinNegative50Max50Schema = type('number.integer >= -50 & number.integer <= 50')

export type IntegerMinNegative50Max50 = typeof IntegerMinNegative50Max50Schema.infer

export const HopDestinationSchema = type({
  'Priority?': type(IntegerMinNegative50Max50Schema).and(
    type('unknown').describe(
      "Optional. When you set up a job to use queue hopping, you can specify a different relative priority for the job in the destination queue. If you don't specify, the relative priority will remain the same as in the previous queue.",
    ),
  ),
  'Queue?': type(StringSchema).and(
    type('unknown').describe(
      "Optional unless the job is submitted on the default queue. When you set up a job to use queue hopping, you can specify a destination queue. This queue cannot be the original queue to which the job is submitted. If the original queue isn't the default queue and you don't specify the destination queue, the job will move to the default queue.",
    ),
  ),
  'WaitMinutes?': type(IntegerSchema).and(
    type('unknown').describe(
      'Required for setting up a job to use queue hopping. Minimum wait time in minutes until the job can hop to the destination queue. Valid range is 1 to 4320 minutes, inclusive.',
    ),
  ),
}).describe(
  'Optional. Configuration for a destination queue to which the job can hop once a customer-defined minimum wait time has passed.',
)

export type HopDestination = typeof HopDestinationSchema.infer

export const ListOfHopDestinationSchema = type(HopDestinationSchema).array()

export type ListOfHopDestination = typeof ListOfHopDestinationSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const JobMessagesSchema = type({
  'Info?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "List of messages that are informational only and don't indicate a problem with your job.",
    ),
  ),
  'Warning?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'List of messages that warn about conditions that might cause your job not to run or to fail.',
    ),
  ),
}).describe(
  'Provides messages from the service about jobs that you have already successfully submitted.',
)

export type JobMessages = typeof JobMessagesSchema.infer

export const VideoDetailSchema = type({
  'HeightInPx?': type(IntegerSchema).and(
    type('unknown').describe('Height in pixels for the output'),
  ),
  'WidthInPx?': type(IntegerSchema).and(type('unknown').describe('Width in pixels for the output')),
}).describe("Contains details about the output's video stream")

export type VideoDetail = typeof VideoDetailSchema.infer

export const OutputDetailSchema = type({
  'DurationInMs?': type(IntegerSchema).and(type('unknown').describe('Duration in milliseconds')),
  'VideoDetails?': type(VideoDetailSchema).and(
    type('unknown').describe("Contains details about the output's video stream"),
  ),
}).describe('Details regarding output')

export type OutputDetail = typeof OutputDetailSchema.infer

export const ListOfOutputDetailSchema = type(OutputDetailSchema).array()

export type ListOfOutputDetail = typeof ListOfOutputDetailSchema.infer

export const OutputGroupDetailSchema = type({
  'OutputDetails?': type(ListOfOutputDetailSchema).and(
    type('unknown').describe('Details about the output'),
  ),
}).describe('Contains details about the output groups specified in the job settings.')

export type OutputGroupDetail = typeof OutputGroupDetailSchema.infer

export const ListOfOutputGroupDetailSchema = type(OutputGroupDetailSchema).array()

export type ListOfOutputGroupDetail = typeof ListOfOutputGroupDetailSchema.infer

export const QueueTransitionSchema = type({
  'DestinationQueue?': type(StringSchema).and(
    type('unknown').describe('The queue that the job was on after the transition.'),
  ),
  'SourceQueue?': type(StringSchema).and(
    type('unknown').describe('The queue that the job was on before the transition.'),
  ),
  'Timestamp?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The time, in Unix epoch format, that the job moved from the source queue to the destination queue.',
    ),
  ),
}).describe(
  'Description of the source and destination queues between which the job has moved, along with the timestamp of the move',
)

export type QueueTransition = typeof QueueTransitionSchema.infer

export const ListOfQueueTransitionSchema = type(QueueTransitionSchema).array()

export type ListOfQueueTransition = typeof ListOfQueueTransitionSchema.infer

export const IntegerMinNegative1000Max1000Schema = type(
  'number.integer >= -1000 & number.integer <= 1000',
)

export type IntegerMinNegative1000Max1000 = typeof IntegerMinNegative1000Max1000Schema.infer

export const StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema = type('string')
  .and(
    /^((s3:\/\/(.*?)\.(bmp|BMP|png|PNG))|(https?:\/\/(.*?)\.(bmp|BMP|png|PNG)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
  )
  .narrow((data, ctx) => [...data].length >= 14 || ctx.mustBe('at least 14 characters'))

export type StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNG =
  typeof StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema.infer

export const AvailBlankingSchema = type({
  'AvailBlankingImage?': type(StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema).and(
    type('unknown').describe(
      'Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.',
    ),
  ),
}).describe(
  'Use ad avail blanking settings to specify your output content during SCTE-35 triggered ad avails. You can blank your video or overlay it with an image. MediaConvert also removes any audio and embedded captions during the ad avail. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ad-avail-blanking.html.',
)

export type AvailBlanking = typeof AvailBlankingSchema.infer

export const StringPatternSNManifestConfirmConditionNotificationNSSchema = type('string').and(
  /^\s*<(.|\n)*ManifestConfirmConditionNotification(.|\n)*>\s*$/,
)

export type StringPatternSNManifestConfirmConditionNotificationNS =
  typeof StringPatternSNManifestConfirmConditionNotificationNSSchema.infer

export const EsamManifestConfirmConditionNotificationSchema = type({
  'MccXml?': type(StringPatternSNManifestConfirmConditionNotificationNSSchema).and(
    type('unknown').describe(
      'Provide your ESAM ManifestConfirmConditionNotification XML document inside your JSON job settings. Form the XML document as per OC-SP-ESAM-API-I03-131025. The transcoder will use the Manifest Conditioning instructions in the message that you supply.',
    ),
  ),
}).describe('ESAM ManifestConfirmConditionNotification defined by OC-SP-ESAM-API-I03-131025.')

export type EsamManifestConfirmConditionNotification =
  typeof EsamManifestConfirmConditionNotificationSchema.infer

export const IntegerMin0Max30000Schema = type('number.integer >= 0 & number.integer <= 30000')

export type IntegerMin0Max30000 = typeof IntegerMin0Max30000Schema.infer

export const StringPatternSNSignalProcessingNotificationNSSchema = type('string').and(
  /^\s*<(.|\n)*SignalProcessingNotification(.|\n)*>\s*$/,
)

export type StringPatternSNSignalProcessingNotificationNS =
  typeof StringPatternSNSignalProcessingNotificationNSSchema.infer

export const EsamSignalProcessingNotificationSchema = type({
  'SccXml?': type(StringPatternSNSignalProcessingNotificationNSSchema).and(
    type('unknown').describe(
      "Provide your ESAM SignalProcessingNotification XML document inside your JSON job settings. Form the XML document as per OC-SP-ESAM-API-I03-131025. The transcoder will use the signal processing instructions in the message that you supply. Provide your ESAM SignalProcessingNotification XML document inside your JSON job settings. For your MPEG2-TS file outputs, if you want the service to place SCTE-35 markers at the insertion points you specify in the XML document, you must also enable SCTE-35 ESAM (scte35Esam). Note that you can either specify an ESAM XML document or enable SCTE-35 passthrough. You can't do both.",
    ),
  ),
}).describe('ESAM SignalProcessingNotification data defined by OC-SP-ESAM-API-I03-131025.')

export type EsamSignalProcessingNotification = typeof EsamSignalProcessingNotificationSchema.infer

export const EsamSettingsSchema = type({
  'ManifestConfirmConditionNotification?': type(EsamManifestConfirmConditionNotificationSchema).and(
    type('unknown').describe(
      'Specifies an ESAM ManifestConfirmConditionNotification XML as per OC-SP-ESAM-API-I03-131025. The transcoder uses the manifest conditioning instructions that you provide in the setting MCC XML (mccXml).',
    ),
  ),
  'ResponseSignalPreroll?': type(IntegerMin0Max30000Schema).and(
    type('unknown').describe(
      'Specifies the stream distance, in milliseconds, between the SCTE 35 messages that the transcoder places and the splice points that they refer to. If the time between the start of the asset and the SCTE-35 message is less than this value, then the transcoder places the SCTE-35 marker at the beginning of the stream.',
    ),
  ),
  'SignalProcessingNotification?': type(EsamSignalProcessingNotificationSchema).and(
    type('unknown').describe(
      'Specifies an ESAM SignalProcessingNotification XML as per OC-SP-ESAM-API-I03-131025. The transcoder uses the signal processing instructions that you provide in the setting SCC XML (sccXml).',
    ),
  ),
}).describe(
  "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
)

export type EsamSettings = typeof EsamSettingsSchema.infer

export const CopyProtectionActionSchema = type("'PASSTHROUGH' | 'STRIP'").describe(
  'The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
)

export type CopyProtectionAction = typeof CopyProtectionActionSchema.infer

export const VchipActionSchema = type("'PASSTHROUGH' | 'STRIP'").describe(
  'The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
)

export type VchipAction = typeof VchipActionSchema.infer

export const ExtendedDataServicesSchema = type({
  'CopyProtectionAction?': type(CopyProtectionActionSchema).and(
    type('unknown').describe(
      'The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
    ),
  ),
  'VchipAction?': type(VchipActionSchema).and(
    type('unknown').describe(
      'The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
    ),
  ),
}).describe(
  'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
)

export type ExtendedDataServices = typeof ExtendedDataServicesSchema.infer

export const StringMin1Schema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type StringMin1 = typeof StringMin1Schema.infer

export const ListOfStringMin1Schema = type(StringMin1Schema).array()

export type ListOfStringMin1 = typeof ListOfStringMin1Schema.infer

export const AudioSelectorGroupSchema = type({
  'AudioSelectorNames?': type(ListOfStringMin1Schema).and(
    type('unknown').describe(
      'Name of an Audio Selector within the same input to include in the group. Audio selector names are standardized, based on their order within the input (e.g., "Audio Selector 1"). The audio selector name parameter can be repeated to add any number of audio selectors to the group.',
    ),
  ),
}).describe(
  "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
)

export type AudioSelectorGroup = typeof AudioSelectorGroupSchema.infer

export const MapOfAudioSelectorGroupSchema = type({ '[string]': AudioSelectorGroupSchema })

export type MapOfAudioSelectorGroup = typeof MapOfAudioSelectorGroupSchema.infer

export const AudioDurationCorrectionSchema = type(
  "'DISABLED' | 'AUTO' | 'TRACK' | 'FRAME'",
).describe(
  'Apply audio timing corrections to help synchronize audio and video in your output. To apply timing corrections, your input must meet the following requirements: * Container: MP4, or MOV, with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following audio timing correction settings: * Disabled (Default): Apply no correction. * Auto: Recommended for most inputs. MediaConvert analyzes the audio timing in your input and determines which correction setting to use, if needed. * Track: Adjust the duration of each audio frame by a constant amount to align the audio track length with STTS duration. Track-level correction does not affect pitch, and is recommended for tonal audio content such as music. * Frame: Adjust the duration of each audio frame by a variable amount to align audio frames with STTS timestamps. No corrections are made to already-aligned frames. Frame-level correction may affect the pitch of corrected frames, and is recommended for atonal audio content such as speech or percussion.',
)

export type AudioDurationCorrection = typeof AudioDurationCorrectionSchema.infer

export const StringMin3Max3PatternAZaZ3Schema = type('string')
  .and(/^[A-Za-z]{3}$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))

export type StringMin3Max3PatternAZaZ3 = typeof StringMin3Max3PatternAZaZ3Schema.infer

export const AudioDefaultSelectionSchema = type("'DEFAULT' | 'NOT_DEFAULT'").describe(
  "Enable this setting on one audio selector to set it as the default for the job. The service uses this default for outputs where it can't find the specified input audio. If you don't set a default, those outputs have no audio.",
)

export type AudioDefaultSelection = typeof AudioDefaultSelectionSchema.infer

export const StringPatternS3HttpsSchema = type('string').and(
  /^s3:\/\/([^\/]+\/+)+((([^\/]*)))|^https?:\/\/[^\/].*[^&]$/,
)

export type StringPatternS3Https = typeof StringPatternS3HttpsSchema.infer

export const LanguageCodeSchema = type
  .enumerated(
    'ENG',
    'SPA',
    'FRA',
    'DEU',
    'GER',
    'ZHO',
    'ARA',
    'HIN',
    'JPN',
    'RUS',
    'POR',
    'ITA',
    'URD',
    'VIE',
    'KOR',
    'PAN',
    'ABK',
    'AAR',
    'AFR',
    'AKA',
    'SQI',
    'AMH',
    'ARG',
    'HYE',
    'ASM',
    'AVA',
    'AVE',
    'AYM',
    'AZE',
    'BAM',
    'BAK',
    'EUS',
    'BEL',
    'BEN',
    'BIH',
    'BIS',
    'BOS',
    'BRE',
    'BUL',
    'MYA',
    'CAT',
    'KHM',
    'CHA',
    'CHE',
    'NYA',
    'CHU',
    'CHV',
    'COR',
    'COS',
    'CRE',
    'HRV',
    'CES',
    'DAN',
    'DIV',
    'NLD',
    'DZO',
    'ENM',
    'EPO',
    'EST',
    'EWE',
    'FAO',
    'FIJ',
    'FIN',
    'FRM',
    'FUL',
    'GLA',
    'GLG',
    'LUG',
    'KAT',
    'ELL',
    'GRN',
    'GUJ',
    'HAT',
    'HAU',
    'HEB',
    'HER',
    'HMO',
    'HUN',
    'ISL',
    'IDO',
    'IBO',
    'IND',
    'INA',
    'ILE',
    'IKU',
    'IPK',
    'GLE',
    'JAV',
    'KAL',
    'KAN',
    'KAU',
    'KAS',
    'KAZ',
    'KIK',
    'KIN',
    'KIR',
    'KOM',
    'KON',
    'KUA',
    'KUR',
    'LAO',
    'LAT',
    'LAV',
    'LIM',
    'LIN',
    'LIT',
    'LUB',
    'LTZ',
    'MKD',
    'MLG',
    'MSA',
    'MAL',
    'MLT',
    'GLV',
    'MRI',
    'MAR',
    'MAH',
    'MON',
    'NAU',
    'NAV',
    'NDE',
    'NBL',
    'NDO',
    'NEP',
    'SME',
    'NOR',
    'NOB',
    'NNO',
    'OCI',
    'OJI',
    'ORI',
    'ORM',
    'OSS',
    'PLI',
    'FAS',
    'POL',
    'PUS',
    'QUE',
    'QAA',
    'RON',
    'ROH',
    'RUN',
    'SMO',
    'SAG',
    'SAN',
    'SRD',
    'SRB',
    'SNA',
    'III',
    'SND',
    'SIN',
    'SLK',
    'SLV',
    'SOM',
    'SOT',
    'SUN',
    'SWA',
    'SSW',
    'SWE',
    'TGL',
    'TAH',
    'TGK',
    'TAM',
    'TAT',
    'TEL',
    'THA',
    'BOD',
    'TIR',
    'TON',
    'TSO',
    'TSN',
    'TUR',
    'TUK',
    'TWI',
    'UIG',
    'UKR',
    'UZB',
    'VEN',
    'VOL',
    'WLN',
    'CYM',
    'FRY',
    'WOL',
    'XHO',
    'YID',
    'YOR',
    'ZHA',
    'ZUL',
    'ORJ',
    'QPC',
    'TNG',
    'SRP',
  )
  .describe(
    'Specify the language, using the ISO 639-2 three-letter code listed at https://www.loc.gov/standards/iso639-2/php/code_list.php.',
  )

export type LanguageCode = typeof LanguageCodeSchema.infer

export const HlsRenditionGroupSettingsSchema = type({
  'RenditionGroupId?': type(StringSchema).and(
    type('unknown').describe('Optional. Specify alternative group ID'),
  ),
  'RenditionLanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'Optional. Specify ISO 639-2 or ISO 639-3 code in the language property',
    ),
  ),
  'RenditionName?': type(StringSchema).and(
    type('unknown').describe('Optional. Specify media name'),
  ),
}).describe(
  'Settings specific to audio sources in an HLS alternate rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique audio track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the properties provided, the job fails. If no properties in hlsRenditionGroupSettings are specified, the default audio track within the video segment is chosen. If there is no audio within video segment, the alternative audio with DEFAULT=YES is chosen instead.',
)

export type HlsRenditionGroupSettings = typeof HlsRenditionGroupSettingsSchema.infer

export const IntegerMinNegative2147483648Max2147483647Schema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

export type IntegerMinNegative2147483648Max2147483647 =
  typeof IntegerMinNegative2147483648Max2147483647Schema.infer

export const IntegerMin1Max2147483647Schema = type(
  'number.integer >= 1 & number.integer <= 2147483647',
)

export type IntegerMin1Max2147483647 = typeof IntegerMin1Max2147483647Schema.infer

export const ListOfIntegerMin1Max2147483647Schema = type(IntegerMin1Max2147483647Schema).array()

export type ListOfIntegerMin1Max2147483647 = typeof ListOfIntegerMin1Max2147483647Schema.infer

export const IntegerMin0Max8Schema = type('number.integer >= 0 & number.integer <= 8')

export type IntegerMin0Max8 = typeof IntegerMin0Max8Schema.infer

export const IntegerMinNegative60Max6Schema = type('number.integer >= -60 & number.integer <= 6')

export type IntegerMinNegative60Max6 = typeof IntegerMinNegative60Max6Schema.infer

export const ListOfIntegerMinNegative60Max6Schema = type(IntegerMinNegative60Max6Schema).array()

export type ListOfIntegerMinNegative60Max6 = typeof ListOfIntegerMinNegative60Max6Schema.infer

export const DoubleMinNegative60Max6Schema = type('number')

export type DoubleMinNegative60Max6 = typeof DoubleMinNegative60Max6Schema.infer

export const ListOfDoubleMinNegative60Max6Schema = type(DoubleMinNegative60Max6Schema).array()

export type ListOfDoubleMinNegative60Max6 = typeof ListOfDoubleMinNegative60Max6Schema.infer

export const OutputChannelMappingSchema = type({
  'InputChannels?': type(ListOfIntegerMinNegative60Max6Schema).and(
    type('unknown').describe(
      'Use this setting to specify your remix values when they are integers, such as -10, 0, or 4.',
    ),
  ),
  'InputChannelsFineTune?': type(ListOfDoubleMinNegative60Max6Schema).and(
    type('unknown').describe(
      'Use this setting to specify your remix values when they have a decimal component, such as -10.312, 0.08, or 4.9. MediaConvert rounds your remixing values to the nearest thousandth.',
    ),
  ),
}).describe('OutputChannel mapping settings.')

export type OutputChannelMapping = typeof OutputChannelMappingSchema.infer

export const ListOfOutputChannelMappingSchema = type(OutputChannelMappingSchema).array()

export type ListOfOutputChannelMapping = typeof ListOfOutputChannelMappingSchema.infer

export const ChannelMappingSchema = type({
  'OutputChannels?': type(ListOfOutputChannelMappingSchema).and(
    type('unknown').describe(
      'In your JSON job specification, include one child of OutputChannels for each audio channel that you want in your output. Each child should contain one instance of InputChannels or InputChannelsFineTune.',
    ),
  ),
}).describe(
  "Channel mapping (ChannelMapping) contains the group of fields that hold the remixing value for each channel, in dB. Specify remix values to indicate how much of the content from your input audio channel you want in your output audio channels. Each instance of the InputChannels or InputChannelsFineTune array specifies these values for one output channel. Use one instance of this array for each output channel. In the console, each array corresponds to a column in the graphical depiction of the mapping matrix. The rows of the graphical matrix correspond to input channels. Valid values are within the range from -60 (mute) through 6. A setting of 0 passes the input channel unchanged to the output channel (no attenuation or amplification). Use InputChannels or InputChannelsFineTune to specify your remix values. Don't use both.",
)

export type ChannelMapping = typeof ChannelMappingSchema.infer

export const IntegerMin1Max64Schema = type('number.integer >= 1 & number.integer <= 64')

export type IntegerMin1Max64 = typeof IntegerMin1Max64Schema.infer

export const RemixSettingsSchema = type({
  'ChannelMapping?': type(ChannelMappingSchema).and(
    type('unknown').describe(
      "Channel mapping (ChannelMapping) contains the group of fields that hold the remixing value for each channel, in dB. Specify remix values to indicate how much of the content from your input audio channel you want in your output audio channels. Each instance of the InputChannels or InputChannelsFineTune array specifies these values for one output channel. Use one instance of this array for each output channel. In the console, each array corresponds to a column in the graphical depiction of the mapping matrix. The rows of the graphical matrix correspond to input channels. Valid values are within the range from -60 (mute) through 6. A setting of 0 passes the input channel unchanged to the output channel (no attenuation or amplification). Use InputChannels or InputChannelsFineTune to specify your remix values. Don't use both.",
    ),
  ),
  'ChannelsIn?': type(IntegerMin1Max64Schema).and(
    type('unknown').describe(
      'Specify the number of audio channels from your input that you want to use in your output. With remixing, you might combine or split the data in these channels, so the number of channels in your final output might be different. If you are doing both input channel mapping and output channel mapping, the number of output channels in your input mapping must be the same as the number of input channels in your output mapping.',
    ),
  ),
  'ChannelsOut?': type(IntegerMin1Max64Schema).and(
    type('unknown').describe(
      'Specify the number of channels in this output after remixing. Valid values: 1, 2, 4, 6, 8... 64. (1 and even numbers to 64.) If you are doing both input channel mapping and output channel mapping, the number of output channels in your input mapping must be the same as the number of input channels in your output mapping.',
    ),
  ),
}).describe(
  'Use Manual audio remixing (RemixSettings) to adjust audio levels for each audio channel in each output of your job. With audio remixing, you can output more or fewer audio channels than your input audio source provides.',
)

export type RemixSettings = typeof RemixSettingsSchema.infer

export const AudioSelectorTypeSchema = type(
  "'PID' | 'TRACK' | 'LANGUAGE_CODE' | 'HLS_RENDITION_GROUP'",
).describe('Specifies the type of the audio selector.')

export type AudioSelectorType = typeof AudioSelectorTypeSchema.infer

export const AudioSelectorSchema = type({
  'AudioDurationCorrection?': type(AudioDurationCorrectionSchema).and(
    type('unknown').describe(
      'Apply audio timing corrections to help synchronize audio and video in your output. To apply timing corrections, your input must meet the following requirements: * Container: MP4, or MOV, with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following audio timing correction settings: * Disabled (Default): Apply no correction. * Auto: Recommended for most inputs. MediaConvert analyzes the audio timing in your input and determines which correction setting to use, if needed. * Track: Adjust the duration of each audio frame by a constant amount to align the audio track length with STTS duration. Track-level correction does not affect pitch, and is recommended for tonal audio content such as music. * Frame: Adjust the duration of each audio frame by a variable amount to align audio frames with STTS timestamps. No corrections are made to already-aligned frames. Frame-level correction may affect the pitch of corrected frames, and is recommended for atonal audio content such as speech or percussion.',
    ),
  ),
  'CustomLanguageCode?': type(StringMin3Max3PatternAZaZ3Schema).and(
    type('unknown').describe(
      'Selects a specific language code from within an audio source, using the ISO 639-2 or ISO 639-3 three-letter language code',
    ),
  ),
  'DefaultSelection?': type(AudioDefaultSelectionSchema).and(
    type('unknown').describe(
      "Enable this setting on one audio selector to set it as the default for the job. The service uses this default for outputs where it can't find the specified input audio. If you don't set a default, those outputs have no audio.",
    ),
  ),
  'ExternalAudioFileInput?': type(StringPatternS3HttpsSchema).and(
    type('unknown').describe('Specifies audio data from an external file source.'),
  ),
  'HlsRenditionGroupSettings?': type(HlsRenditionGroupSettingsSchema).and(
    type('unknown').describe(
      'Settings specific to audio sources in an HLS alternate rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique audio track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the properties provided, the job fails. If no properties in hlsRenditionGroupSettings are specified, the default audio track within the video segment is chosen. If there is no audio within video segment, the alternative audio with DEFAULT=YES is chosen instead.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('Selects a specific language code from within an audio source.'),
  ),
  'Offset?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      'Specifies a time delta in milliseconds to offset the audio from the input video.',
    ),
  ),
  'Pids?': type(ListOfIntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Selects a specific PID from within an audio source (e.g. 257 selects PID 0x101).',
    ),
  ),
  'ProgramSelection?': type(IntegerMin0Max8Schema).and(
    type('unknown').describe(
      'Use this setting for input streams that contain Dolby E, to have the service extract specific program data from the track. To select multiple programs, create multiple selectors with the same Track and different Program numbers. In the console, this setting is visible when you set Selector type to Track. Choose the program number from the dropdown list. If you are sending a JSON file, provide the program ID, which is part of the audio metadata. If your input file has incorrect metadata, you can choose All channels instead of a program number to have the service ignore the program IDs and include all the programs in the track.',
    ),
  ),
  'RemixSettings?': type(RemixSettingsSchema).and(
    type('unknown').describe(
      'Use these settings to reorder the audio channels of one input to match those of another input. This allows you to combine the two files into a single output, one after the other.',
    ),
  ),
  'SelectorType?': type(AudioSelectorTypeSchema).and(
    type('unknown').describe('Specifies the type of the audio selector.'),
  ),
  'Tracks?': type(ListOfIntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Identify a track from the input audio to include in this selector by entering the track index number. To include several tracks in a single audio selector, specify multiple tracks as follows. Using the console, enter a comma-separated list. For examle, type "1,2,3" to include tracks 1 through 3. Specifying directly in your JSON job file, provide the track numbers in an array. For example, "tracks": [1,2,3].',
    ),
  ),
}).describe(
  'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
)

export type AudioSelector = typeof AudioSelectorSchema.infer

export const MapOfAudioSelectorSchema = type({ '[string]': AudioSelectorSchema })

export type MapOfAudioSelector = typeof MapOfAudioSelectorSchema.infer

export const AncillaryConvert608To708Schema = type("'UPCONVERT' | 'DISABLED'").describe(
  'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
)

export type AncillaryConvert608To708 = typeof AncillaryConvert608To708Schema.infer

export const IntegerMin1Max4Schema = type('number.integer >= 1 & number.integer <= 4')

export type IntegerMin1Max4 = typeof IntegerMin1Max4Schema.infer

export const AncillaryTerminateCaptionsSchema = type("'END_OF_INPUT' | 'DISABLED'").describe(
  'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
)

export type AncillaryTerminateCaptions = typeof AncillaryTerminateCaptionsSchema.infer

export const AncillarySourceSettingsSchema = type({
  'Convert608To708?': type(AncillaryConvert608To708Schema).and(
    type('unknown').describe(
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
    ),
  ),
  'SourceAncillaryChannelNumber?': type(IntegerMin1Max4Schema).and(
    type('unknown').describe(
      'Specifies the 608 channel number in the ancillary data track from which to extract captions. Unused for passthrough.',
    ),
  ),
  'TerminateCaptions?': type(AncillaryTerminateCaptionsSchema).and(
    type('unknown').describe(
      'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
    ),
  ),
}).describe('Settings for ancillary captions source.')

export type AncillarySourceSettings = typeof AncillarySourceSettingsSchema.infer

export const DvbSubSourceSettingsSchema = type({
  'Pid?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When using DVB-Sub with Burn-In or SMPTE-TT, use this PID for the source content. Unused for DVB-Sub passthrough. All DVB-Sub content is passed through, regardless of selectors.',
    ),
  ),
}).describe('DVB Sub Source Settings')

export type DvbSubSourceSettings = typeof DvbSubSourceSettingsSchema.infer

export const EmbeddedConvert608To708Schema = type("'UPCONVERT' | 'DISABLED'").describe(
  'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
)

export type EmbeddedConvert608To708 = typeof EmbeddedConvert608To708Schema.infer

export const IntegerMin1Max1Schema = type('number.integer >= 1 & number.integer <= 1')

export type IntegerMin1Max1 = typeof IntegerMin1Max1Schema.infer

export const EmbeddedTerminateCaptionsSchema = type("'END_OF_INPUT' | 'DISABLED'").describe(
  'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
)

export type EmbeddedTerminateCaptions = typeof EmbeddedTerminateCaptionsSchema.infer

export const EmbeddedSourceSettingsSchema = type({
  'Convert608To708?': type(EmbeddedConvert608To708Schema).and(
    type('unknown').describe(
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
    ),
  ),
  'Source608ChannelNumber?': type(IntegerMin1Max4Schema).and(
    type('unknown').describe(
      'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
    ),
  ),
  'Source608TrackNumber?': type(IntegerMin1Max1Schema).and(
    type('unknown').describe(
      "Specifies the video track index used for extracting captions. The system only supports one input video track, so this should always be set to '1'.",
    ),
  ),
  'TerminateCaptions?': type(EmbeddedTerminateCaptionsSchema).and(
    type('unknown').describe(
      'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
    ),
  ),
}).describe('Settings for embedded captions Source')

export type EmbeddedSourceSettings = typeof EmbeddedSourceSettingsSchema.infer

export const FileSourceConvert608To708Schema = type("'UPCONVERT' | 'DISABLED'").describe(
  'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
)

export type FileSourceConvert608To708 = typeof FileSourceConvert608To708Schema.infer

export const IntegerMin1Max1001Schema = type('number.integer >= 1 & number.integer <= 1001')

export type IntegerMin1Max1001 = typeof IntegerMin1Max1001Schema.infer

export const IntegerMin1Max60000Schema = type('number.integer >= 1 & number.integer <= 60000')

export type IntegerMin1Max60000 = typeof IntegerMin1Max60000Schema.infer

export const CaptionSourceFramerateSchema = type({
  'FramerateDenominator?': type(IntegerMin1Max1001Schema).and(
    type('unknown').describe(
      'Specify the denominator of the fraction that represents the frame rate for the setting Caption source frame rate (CaptionSourceFramerate). Use this setting along with the setting Framerate numerator (framerateNumerator).',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max60000Schema).and(
    type('unknown').describe(
      'Specify the numerator of the fraction that represents the frame rate for the setting Caption source frame rate (CaptionSourceFramerate). Use this setting along with the setting Framerate denominator (framerateDenominator).',
    ),
  ),
}).describe(
  'Ignore this setting unless your input captions format is SCC. To have the service compensate for differing frame rates between your input captions and input video, specify the frame rate of the captions file. Specify this value as a fraction. When you work directly in your JSON job specification, use the settings framerateNumerator and framerateDenominator. For example, you might specify 24 / 1 for 24 fps, 25 / 1 for 25 fps, 24000 / 1001 for 23.976 fps, or 30000 / 1001 for 29.97 fps.',
)

export type CaptionSourceFramerate = typeof CaptionSourceFramerateSchema.infer

export const StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema =
  type('string')
    .and(
      /^((s3:\/\/(.*?)\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT))|(https?:\/\/(.*?)\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
    )
    .narrow((data, ctx) => [...data].length >= 14 || ctx.mustBe('at least 14 characters'))

export type StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTT =
  typeof StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema.infer

export const FileSourceTimeDeltaUnitsSchema = type("'SECONDS' | 'MILLISECONDS'").describe(
  "When you use the setting Time delta (TimeDelta) to adjust the sync between your sidecar captions and your video, use this setting to specify the units for the delta that you specify. When you don't specify a value for Time delta units (TimeDeltaUnits), MediaConvert uses seconds by default.",
)

export type FileSourceTimeDeltaUnits = typeof FileSourceTimeDeltaUnitsSchema.infer

export const FileSourceSettingsSchema = type({
  'Convert608To708?': type(FileSourceConvert608To708Schema).and(
    type('unknown').describe(
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
    ),
  ),
  'Framerate?': type(CaptionSourceFramerateSchema).and(
    type('unknown').describe(
      'Ignore this setting unless your input captions format is SCC. To have the service compensate for differing frame rates between your input captions and input video, specify the frame rate of the captions file. Specify this value as a fraction. When you work directly in your JSON job specification, use the settings framerateNumerator and framerateDenominator. For example, you might specify 24 / 1 for 24 fps, 25 / 1 for 25 fps, 24000 / 1001 for 23.976 fps, or 30000 / 1001 for 29.97 fps.',
    ),
  ),
  'SourceFile?': type(
    StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema,
  ).and(
    type('unknown').describe(
      "External caption file used for loading captions. Accepted file extensions are 'scc', 'ttml', 'dfxp', 'stl', 'srt', 'xml', 'smi', 'webvtt', and 'vtt'.",
    ),
  ),
  'TimeDelta?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      "Optional. Use this setting when you need to adjust the sync between your sidecar captions and your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/time-delta-use-cases.html. Enter a positive or negative number to modify the times in the captions file. For example, type 15 to add 15 seconds to all the times in the captions file. Type -5 to subtract 5 seconds from the times in the captions file. You can optionally specify your time delta in milliseconds instead of seconds. When you do so, set the related setting, Time delta units (TimeDeltaUnits) to Milliseconds (MILLISECONDS). Note that, when you specify a time delta for timecode-based caption sources, such as SCC and STL, and your time delta isn't a multiple of the input frame rate, MediaConvert snaps the captions to the nearest frame. For example, when your input video frame rate is 25 fps and you specify 1010ms for time delta, MediaConvert delays your captions by 1000 ms.",
    ),
  ),
  'TimeDeltaUnits?': type(FileSourceTimeDeltaUnitsSchema).and(
    type('unknown').describe(
      "When you use the setting Time delta (TimeDelta) to adjust the sync between your sidecar captions and your video, use this setting to specify the units for the delta that you specify. When you don't specify a value for Time delta units (TimeDeltaUnits), MediaConvert uses seconds by default.",
    ),
  ),
}).describe(
  'If your input captions are SCC, SMI, SRT, STL, TTML, WebVTT, or IMSC 1.1 in an xml file, specify the URI of the input caption source file. If your caption source is IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
)

export type FileSourceSettings = typeof FileSourceSettingsSchema.infer

export const CaptionSourceTypeSchema = type(
  "'ANCILLARY' | 'DVB_SUB' | 'EMBEDDED' | 'SCTE20' | 'SCC' | 'TTML' | 'STL' | 'SRT' | 'SMI' | 'SMPTE_TT' | 'TELETEXT' | 'NULL_SOURCE' | 'IMSC' | 'WEBVTT'",
).describe(
  'Use Source (SourceType) to identify the format of your input captions. The service cannot auto-detect caption format.',
)

export type CaptionSourceType = typeof CaptionSourceTypeSchema.infer

export const StringMin3Max3Pattern1809aFAF09aEAESchema = type('string')
  .and(/^[1-8][0-9a-fA-F][0-9a-eA-E]$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))

export type StringMin3Max3Pattern1809aFAF09aEAE =
  typeof StringMin3Max3Pattern1809aFAF09aEAESchema.infer

export const TeletextSourceSettingsSchema = type({
  'PageNumber?': type(StringMin3Max3Pattern1809aFAF09aEAESchema).and(
    type('unknown').describe(
      'Use Page Number (PageNumber) to specify the three-digit hexadecimal page number that will be used for Teletext captions. Do not use this setting if you are passing through teletext from the input source to output.',
    ),
  ),
}).describe('Settings specific to Teletext caption sources, including Page number.')

export type TeletextSourceSettings = typeof TeletextSourceSettingsSchema.infer

export const TrackSourceSettingsSchema = type({
  'TrackNumber?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Use this setting to select a single captions track from a source. Track numbers correspond to the order in the captions source file. For IMF sources, track numbering is based on the order that the captions appear in the CPL. For example, use 1 to select the captions asset that is listed first in the CPL. To include more than one captions track in your job outputs, create multiple input captions selectors. Specify one track per selector.',
    ),
  ),
}).describe(
  'Settings specific to caption sources that are specified by track number. Currently, this is only IMSC captions in an IMF package. If your caption source is IMSC 1.1 in a separate xml file, use FileSourceSettings instead of TrackSourceSettings.',
)

export type TrackSourceSettings = typeof TrackSourceSettingsSchema.infer

export const WebvttHlsSourceSettingsSchema = type({
  'RenditionGroupId?': type(StringSchema).and(
    type('unknown').describe('Optional. Specify alternative group ID'),
  ),
  'RenditionLanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'Optional. Specify ISO 639-2 or ISO 639-3 code in the language property',
    ),
  ),
  'RenditionName?': type(StringSchema).and(
    type('unknown').describe('Optional. Specify media name'),
  ),
}).describe(
  'Settings specific to WebVTT sources in HLS alternative rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique subtitle track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the specified properties, the job fails. If there is only one subtitle track in the rendition group, the settings can be left empty and the default subtitle track will be chosen. If your caption source is a sidecar file, use FileSourceSettings instead of WebvttHlsSourceSettings.',
)

export type WebvttHlsSourceSettings = typeof WebvttHlsSourceSettingsSchema.infer

export const CaptionSourceSettingsSchema = type({
  'AncillarySourceSettings?': type(AncillarySourceSettingsSchema).and(
    type('unknown').describe('Settings for ancillary captions source.'),
  ),
  'DvbSubSourceSettings?': type(DvbSubSourceSettingsSchema).and(
    type('unknown').describe('DVB Sub Source Settings'),
  ),
  'EmbeddedSourceSettings?': type(EmbeddedSourceSettingsSchema).and(
    type('unknown').describe('Settings for embedded captions Source'),
  ),
  'FileSourceSettings?': type(FileSourceSettingsSchema).and(
    type('unknown').describe(
      'If your input captions are SCC, SMI, SRT, STL, TTML, WebVTT, or IMSC 1.1 in an xml file, specify the URI of the input caption source file. If your caption source is IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
    ),
  ),
  'SourceType?': type(CaptionSourceTypeSchema).and(
    type('unknown').describe(
      'Use Source (SourceType) to identify the format of your input captions. The service cannot auto-detect caption format.',
    ),
  ),
  'TeletextSourceSettings?': type(TeletextSourceSettingsSchema).and(
    type('unknown').describe(
      'Settings specific to Teletext caption sources, including Page number.',
    ),
  ),
  'TrackSourceSettings?': type(TrackSourceSettingsSchema).and(
    type('unknown').describe(
      'Settings specific to caption sources that are specified by track number. Currently, this is only IMSC captions in an IMF package. If your caption source is IMSC 1.1 in a separate xml file, use FileSourceSettings instead of TrackSourceSettings.',
    ),
  ),
  'WebvttHlsSourceSettings?': type(WebvttHlsSourceSettingsSchema).and(
    type('unknown').describe(
      'Settings specific to WebVTT sources in HLS alternative rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique subtitle track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the specified properties, the job fails. If there is only one subtitle track in the rendition group, the settings can be left empty and the default subtitle track will be chosen. If your caption source is a sidecar file, use FileSourceSettings instead of WebvttHlsSourceSettings.',
    ),
  ),
}).describe(
  'If your input captions are SCC, TTML, STL, SMI, SRT, or IMSC in an xml file, specify the URI of the input captions source file. If your input captions are IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
)

export type CaptionSourceSettings = typeof CaptionSourceSettingsSchema.infer

export const CaptionSelectorSchema = type({
  'CustomLanguageCode?': type(StringMin3Max3PatternAZaZ3Schema).and(
    type('unknown').describe(
      'The specific language to extract from source, using the ISO 639-2 or ISO 639-3 three-letter language code. If input is SCTE-27, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub and output is Burn-in or SMPTE-TT, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub that is being passed through, omit this field (and PID field); there is no way to extract a specific language with pass-through captions.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The specific language to extract from source. If input is SCTE-27, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub and output is Burn-in or SMPTE-TT, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub that is being passed through, omit this field (and PID field); there is no way to extract a specific language with pass-through captions.',
    ),
  ),
  'SourceSettings?': type(CaptionSourceSettingsSchema).and(
    type('unknown').describe(
      'If your input captions are SCC, TTML, STL, SMI, SRT, or IMSC in an xml file, specify the URI of the input captions source file. If your input captions are IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
    ),
  ),
}).describe(
  'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
)

export type CaptionSelector = typeof CaptionSelectorSchema.infer

export const MapOfCaptionSelectorSchema = type({ '[string]': CaptionSelectorSchema })

export type MapOfCaptionSelector = typeof MapOfCaptionSelectorSchema.infer

export const IntegerMin2Max2147483647Schema = type(
  'number.integer >= 2 & number.integer <= 2147483647',
)

export type IntegerMin2Max2147483647 = typeof IntegerMin2Max2147483647Schema.infer

export const IntegerMin0Max2147483647Schema = type(
  'number.integer >= 0 & number.integer <= 2147483647',
)

export type IntegerMin0Max2147483647 = typeof IntegerMin0Max2147483647Schema.infer

export const RectangleSchema = type({
  'Height?': type(IntegerMin2Max2147483647Schema).and(
    type('unknown').describe('Height of rectangle in pixels. Specify only even numbers.'),
  ),
  'Width?': type(IntegerMin2Max2147483647Schema).and(
    type('unknown').describe('Width of rectangle in pixels. Specify only even numbers.'),
  ),
  'X?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'The distance, in pixels, between the rectangle and the left edge of the video frame. Specify only even numbers.',
    ),
  ),
  'Y?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'The distance, in pixels, between the rectangle and the top edge of the video frame. Specify only even numbers.',
    ),
  ),
}).describe('Use Rectangle to identify a specific area of the video frame.')

export type Rectangle = typeof RectangleSchema.infer

export const InputDeblockFilterSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
)

export type InputDeblockFilter = typeof InputDeblockFilterSchema.infer

export const DecryptionModeSchema = type("'AES_CTR' | 'AES_CBC' | 'AES_GCM'").describe(
  'Specify the encryption mode that you used to encrypt your input files.',
)

export type DecryptionMode = typeof DecryptionModeSchema.infer

export const StringMin24Max512PatternAZaZ0902Schema = type('string')
  .and(/^[A-Za-z0-9+\/]+={0,2}$/)
  .narrow((data, ctx) => [...data].length >= 24 || ctx.mustBe('at least 24 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type StringMin24Max512PatternAZaZ0902 = typeof StringMin24Max512PatternAZaZ0902Schema.infer

export const StringMin16Max24PatternAZaZ0922AZaZ0916Schema = type('string')
  .and(/^[A-Za-z0-9+\/]{22}==$|^[A-Za-z0-9+\/]{16}$/)
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))

export type StringMin16Max24PatternAZaZ0922AZaZ0916 =
  typeof StringMin16Max24PatternAZaZ0922AZaZ0916Schema.infer

export const StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema = type('string')
  .and(/^[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}$/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))

export type StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912 =
  typeof StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema.infer

export const InputDecryptionSettingsSchema = type({
  'DecryptionMode?': type(DecryptionModeSchema).and(
    type('unknown').describe(
      'Specify the encryption mode that you used to encrypt your input files.',
    ),
  ),
  'EncryptedDecryptionKey?': type(StringMin24Max512PatternAZaZ0902Schema).and(
    type('unknown').describe(
      "Warning! Don't provide your encryption key in plaintext. Your job settings could be intercepted, making your encrypted content vulnerable. Specify the encrypted version of the data key that you used to encrypt your content. The data key must be encrypted by AWS Key Management Service (KMS). The key can be 128, 192, or 256 bits.",
    ),
  ),
  'InitializationVector?': type(StringMin16Max24PatternAZaZ0922AZaZ0916Schema).and(
    type('unknown').describe(
      'Specify the initialization vector that you used when you encrypted your content before uploading it to Amazon S3. You can use a 16-byte initialization vector with any encryption mode. Or, you can use a 12-byte initialization vector with GCM or CTR. MediaConvert accepts only initialization vectors that are base64-encoded.',
    ),
  ),
  'KmsKeyRegion?': type(StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema).and(
    type('unknown').describe(
      'Specify the AWS Region for AWS Key Management Service (KMS) that you used to encrypt your data key, if that Region is different from the one you are using for AWS Elemental MediaConvert.',
    ),
  ),
}).describe(
  'Settings for decrypting any input files that you encrypt before you upload them to Amazon S3. MediaConvert can decrypt files only when you use AWS Key Management Service (KMS) to encrypt the data key that you use to encrypt your content.',
)

export type InputDecryptionSettings = typeof InputDecryptionSettingsSchema.infer

export const InputDenoiseFilterSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
)

export type InputDenoiseFilter = typeof InputDenoiseFilterSchema.infer

export const StringMin14PatternS3XmlXMLHttpsXmlXMLSchema = type('string')
  .and(
    /^((s3:\/\/(.*?)\.(xml|XML))|(https?:\/\/(.*?)\.(xml|XML)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
  )
  .narrow((data, ctx) => [...data].length >= 14 || ctx.mustBe('at least 14 characters'))

export type StringMin14PatternS3XmlXMLHttpsXmlXML =
  typeof StringMin14PatternS3XmlXMLHttpsXmlXMLSchema.infer

export const InputFilterEnableSchema = type("'AUTO' | 'DISABLE' | 'FORCE'").describe(
  'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
)

export type InputFilterEnable = typeof InputFilterEnableSchema.infer

export const IntegerMin0Max5Schema = type('number.integer >= 0 & number.integer <= 5')

export type IntegerMin0Max5 = typeof IntegerMin0Max5Schema.infer

export const StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema = type('string')
  .and(
    /^((s3:\/\/(.*?)\.(bmp|BMP|png|PNG|tga|TGA))|(https?:\/\/(.*?)\.(bmp|BMP|png|PNG|tga|TGA)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
  )
  .narrow((data, ctx) => [...data].length >= 14 || ctx.mustBe('at least 14 characters'))

export type StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGA =
  typeof StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema.infer

export const IntegerMin0Max99Schema = type('number.integer >= 0 & number.integer <= 99')

export type IntegerMin0Max99 = typeof IntegerMin0Max99Schema.infer

export const IntegerMin0Max100Schema = type('number.integer >= 0 & number.integer <= 100')

export type IntegerMin0Max100 = typeof IntegerMin0Max100Schema.infer

export const StringPattern01D20305D205DSchema = type('string').and(
  /^((([0-1]\d)|(2[0-3]))(:[0-5]\d){2}([:;][0-5]\d))$/,
)

export type StringPattern01D20305D205D = typeof StringPattern01D20305D205DSchema.infer

export const InsertableImageSchema = type({
  'Duration?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the time, in milliseconds, for the image to remain on the output video. This duration includes fade-in time but not fade-out time.',
    ),
  ),
  'FadeIn?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the length of time, in milliseconds, between the Start time that you specify for the image insertion and the time that the image appears at full opacity. Full opacity is the level that you specify for the opacity setting. If you don't specify a value for Fade-in, the image will appear abruptly at the overlay start time.",
    ),
  ),
  'FadeOut?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the length of time, in milliseconds, between the end of the time that you have specified for the image overlay Duration and when the overlaid image has faded to total transparency. If you don't specify a value for Fade-out, the image will disappear abruptly at the end of the inserted image duration.",
    ),
  ),
  'Height?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the height of the inserted image in pixels. If you specify a value that's larger than the video resolution height, the service will crop your overlaid image to fit. To use the native height of the image, keep this setting blank.",
    ),
  ),
  'ImageInserterInput?': type(
    StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema,
  ).and(
    type('unknown').describe(
      'Specify the HTTP, HTTPS, or Amazon S3 location of the image that you want to overlay on the video. Use a PNG or TGA file.',
    ),
  ),
  'ImageX?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the distance, in pixels, between the inserted image and the left edge of the video frame. Required for any image overlay that you specify.',
    ),
  ),
  'ImageY?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the distance, in pixels, between the overlaid image and the top edge of the video frame. Required for any image overlay that you specify.',
    ),
  ),
  'Layer?': type(IntegerMin0Max99Schema).and(
    type('unknown').describe(
      'Specify how overlapping inserted images appear. Images with higher values for Layer appear on top of images with lower values for Layer.',
    ),
  ),
  'Opacity?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Use Opacity (Opacity) to specify how much of the underlying video shows through the inserted image. 0 is transparent and 100 is fully opaque. Default is 50.',
    ),
  ),
  'StartTime?': type(StringPattern01D20305D205DSchema).and(
    type('unknown').describe(
      'Specify the timecode of the frame that you want the overlay to first appear on. This must be in timecode (HH:MM:SS:FF or HH:MM:SS;FF) format. Remember to take into account your timecode source settings.',
    ),
  ),
  'Width?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the width of the inserted image in pixels. If you specify a value that's larger than the video resolution width, the service will crop your overlaid image to fit. To use the native width of the image, keep this setting blank.",
    ),
  ),
}).describe(
  'These settings apply to a specific graphic overlay. You can include multiple overlays in your job.',
)

export type InsertableImage = typeof InsertableImageSchema.infer

export const ListOfInsertableImageSchema = type(InsertableImageSchema).array()

export type ListOfInsertableImage = typeof ListOfInsertableImageSchema.infer

export const IntegerMin100Max1000Schema = type('number.integer >= 100 & number.integer <= 1000')

export type IntegerMin100Max1000 = typeof IntegerMin100Max1000Schema.infer

export const ImageInserterSchema = type({
  'InsertableImages?': type(ListOfInsertableImageSchema).and(
    type('unknown').describe(
      'Specify the images that you want to overlay on your video. The images must be PNG or TGA files.',
    ),
  ),
  'SdrReferenceWhiteLevel?': type(IntegerMin100Max1000Schema).and(
    type('unknown').describe(
      'Specify the reference white level, in nits, for all of your image inserter images. Use to correct brightness levels within HDR10 outputs. For 1,000 nit peak brightness displays, we recommend that you set SDR reference white level to 203 (according to ITU-R BT.2408). Leave blank to use the default value of 100, or specify an integer from 100 to 1000.',
    ),
  ),
}).describe(
  'Use the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input or output individually. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/graphic-overlay.html. This setting is disabled by default.',
)

export type ImageInserter = typeof ImageInserterSchema.infer

export const StringPattern010920405090509092Schema = type('string').and(
  /^([01][0-9]|2[0-4]):[0-5][0-9]:[0-5][0-9][:;][0-9]{2}$/,
)

export type StringPattern010920405090509092 = typeof StringPattern010920405090509092Schema.infer

export const InputClippingSchema = type({
  'EndTimecode?': type(StringPattern010920405090509092Schema).and(
    type('unknown').describe(
      'Set End timecode (EndTimecode) to the end of the portion of the input you are clipping. The frame corresponding to the End timecode value is included in the clip. Start timecode or End timecode may be left blank, but not both. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is the frame number. When choosing this value, take into account your setting for timecode source under input settings (InputTimecodeSource). For example, if you have embedded timecodes that start at 01:00:00:00 and you want your clip to end six minutes into the video, use 01:06:00:00.',
    ),
  ),
  'StartTimecode?': type(StringPattern010920405090509092Schema).and(
    type('unknown').describe(
      'Set Start timecode (StartTimecode) to the beginning of the portion of the input you are clipping. The frame corresponding to the Start timecode value is included in the clip. Start timecode or End timecode may be left blank, but not both. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is the frame number. When choosing this value, take into account your setting for Input timecode source. For example, if you have embedded timecodes that start at 01:00:00:00 and you want your clip to begin five minutes into the video, use 01:05:00:00.',
    ),
  ),
}).describe(
  'To transcode only portions of your input, include one input clip for each part of your input that you want in your output. All input clips that you specify will be included in every output of the job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/assembling-multiple-inputs-and-input-clips.html.',
)

export type InputClipping = typeof InputClippingSchema.infer

export const ListOfInputClippingSchema = type(InputClippingSchema).array()

export type ListOfInputClipping = typeof ListOfInputClippingSchema.infer

export const InputScanTypeSchema = type("'AUTO' | 'PSF'").describe(
  "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
)

export type InputScanType = typeof InputScanTypeSchema.infer

export const InputPsiControlSchema = type("'IGNORE_PSI' | 'USE_PSI'").describe(
  'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
)

export type InputPsiControl = typeof InputPsiControlSchema.infer

export const StringPatternS3ASSETMAPXmlSchema = type('string').and(/^s3:\/\/.*\/(ASSETMAP.xml)?$/)

export type StringPatternS3ASSETMAPXml = typeof StringPatternS3ASSETMAPXmlSchema.infer

export const ListOfStringPatternS3ASSETMAPXmlSchema = type(StringPatternS3ASSETMAPXmlSchema).array()

export type ListOfStringPatternS3ASSETMAPXml = typeof ListOfStringPatternS3ASSETMAPXmlSchema.infer

export const InputTimecodeSourceSchema = type(
  "'EMBEDDED' | 'ZEROBASED' | 'SPECIFIEDSTART'",
).describe(
  "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
)

export type InputTimecodeSource = typeof InputTimecodeSourceSchema.infer

export const StringMin11Max11Pattern01D20305D205DSchema = type('string')
  .and(/^((([0-1]\d)|(2[0-3]))(:[0-5]\d){2}([:;][0-5]\d))$/)
  .narrow((data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'))

export type StringMin11Max11Pattern01D20305D205D =
  typeof StringMin11Max11Pattern01D20305D205DSchema.infer

export const IntegerMin50Max86400000Schema = type(
  'number.integer >= 50 & number.integer <= 86400000',
)

export type IntegerMin50Max86400000 = typeof IntegerMin50Max86400000Schema.infer

export const InputVideoGeneratorSchema = type({
  'Duration?': type(IntegerMin50Max86400000Schema).and(
    type('unknown').describe(
      'Specify an integer value for Black video duration from 50 to 86400000 to generate a black video input for that many milliseconds. Required when you include Video generator.',
    ),
  ),
}).describe(
  'When you include Video generator, MediaConvert creates a video input with black frames. Use this setting if you do not have a video input or if you want to add black video frames before, or after, other inputs. You can specify Video generator, or you can specify an Input file, but you cannot specify both. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-generator.html',
)

export type InputVideoGenerator = typeof InputVideoGeneratorSchema.infer

export const AlphaBehaviorSchema = type("'DISCARD' | 'REMAP_TO_LUMA'").describe(
  'Ignore this setting unless this input is a QuickTime animation with an alpha channel. Use this setting to create separate Key and Fill outputs. In each output, specify which part of the input MediaConvert uses. Leave this setting at the default value DISCARD to delete the alpha channel and preserve the video. Set it to REMAP_TO_LUMA to delete the video and map the alpha channel to the luma channel of your outputs.',
)

export type AlphaBehavior = typeof AlphaBehaviorSchema.infer

export const ColorSpaceSchema = type(
  "'FOLLOW' | 'REC_601' | 'REC_709' | 'HDR10' | 'HLG_2020' | 'P3DCI' | 'P3D65_SDR' | 'P3D65_HDR'",
).describe(
  "If your input video has accurate color space metadata, or if you don't know about color space: Keep the default value, Follow. MediaConvert will automatically detect your input color space. If your input video has metadata indicating the wrong color space, or has missing metadata: Specify the accurate color space here. If your input video is HDR 10 and the SMPTE ST 2086 Mastering Display Color Volume static metadata isn't present in your video stream, or if that metadata is present but not accurate: Choose Force HDR 10. Specify correct values in the input HDR 10 metadata settings. For more information about HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr. When you specify an input color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n * HDR 10: BT.2020, PQ, BT.2020 non-constant\n * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n * P3D65 (SDR): Display P3, sRGB, BT.709\n * P3D65 (HDR): Display P3, PQ, BT.709",
)

export type ColorSpace = typeof ColorSpaceSchema.infer

export const ColorSpaceUsageSchema = type("'FORCE' | 'FALLBACK'").describe(
  "There are two sources for color metadata, the input file and the job input settings Color space (ColorSpace) and HDR master display information settings(Hdr10Metadata). The Color space usage setting determines which takes precedence. Choose Force (FORCE) to use color metadata from the input job settings. If you don't specify values for those settings, the service defaults to using metadata from your input. FALLBACK - Choose Fallback (FALLBACK) to use color metadata from the source when it is present. If there's no color metadata in your input file, the service defaults to using values you specify in the input settings.",
)

export type ColorSpaceUsage = typeof ColorSpaceUsageSchema.infer

export const EmbeddedTimecodeOverrideSchema = type("'NONE' | 'USE_MDPM'").describe(
  'Set Embedded timecode override (embeddedTimecodeOverride) to Use MDPM (USE_MDPM) when your AVCHD input contains timecode tag data in the Modified Digital Video Pack Metadata (MDPM). When you do, we recommend you also set Timecode source (inputTimecodeSource) to Embedded (EMBEDDED). Leave Embedded timecode override blank, or set to None (NONE), when your input does not contain MDPM timecode.',
)

export type EmbeddedTimecodeOverride = typeof EmbeddedTimecodeOverrideSchema.infer

export const IntegerMin0Max50000Schema = type('number.integer >= 0 & number.integer <= 50000')

export type IntegerMin0Max50000 = typeof IntegerMin0Max50000Schema.infer

export const IntegerMin0Max65535Schema = type('number.integer >= 0 & number.integer <= 65535')

export type IntegerMin0Max65535 = typeof IntegerMin0Max65535Schema.infer

export const Hdr10MetadataSchema = type({
  'BluePrimaryX?': type(IntegerMin0Max50000Schema).and(
    type('unknown').describe(
      'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
    ),
  ),
  'BluePrimaryY?': type(IntegerMin0Max50000Schema).and(
    type('unknown').describe(
      'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
    ),
  ),
  'GreenPrimaryX?': type(IntegerMin0Max50000Schema).and(
    type('unknown').describe(
      'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
    ),
  ),
  'GreenPrimaryY?': type(IntegerMin0Max50000Schema).and(
    type('unknown').describe(
      'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
    ),
  ),
  'MaxContentLightLevel?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      "Maximum light level among all samples in the coded video sequence, in units of candelas per square meter. This setting doesn't have a default value; you must specify a value that is suitable for the content.",
    ),
  ),
  'MaxFrameAverageLightLevel?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      "Maximum average light level of any frame in the coded video sequence, in units of candelas per square meter. This setting doesn't have a default value; you must specify a value that is suitable for the content.",
    ),
  ),
  'MaxLuminance?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Nominal maximum mastering display luminance in units of of 0.0001 candelas per square meter.',
    ),
  ),
  'MinLuminance?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Nominal minimum mastering display luminance in units of of 0.0001 candelas per square meter',
    ),
  ),
  'RedPrimaryX?': type(IntegerMin0Max50000Schema).and(
    type('unknown').describe(
      'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
    ),
  ),
  'RedPrimaryY?': type(IntegerMin0Max50000Schema).and(
    type('unknown').describe(
      'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
    ),
  ),
  'WhitePointX?': type(IntegerMin0Max50000Schema).and(
    type('unknown').describe(
      'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
    ),
  ),
  'WhitePointY?': type(IntegerMin0Max50000Schema).and(
    type('unknown').describe(
      'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
    ),
  ),
}).describe(
  "Use these settings to specify static color calibration metadata, as defined by SMPTE ST 2086. These values don't affect the pixel values that are encoded in the video stream. They are intended to help the downstream video player display content in a way that reflects the intentions of the the content creator.",
)

export type Hdr10Metadata = typeof Hdr10MetadataSchema.infer

export const PadVideoSchema = type("'DISABLED' | 'BLACK'").describe(
  "Use this setting if your input has video and audio durations that don't align, and your output or player has strict alignment requirements. Examples: Input audio track has a delayed start. Input video track ends before audio ends. When you set Pad video (padVideo) to Black (BLACK), MediaConvert generates black video frames so that output video and audio durations match. Black video frames are added at the beginning or end, depending on your input. To keep the default behavior and not generate black video, set Pad video to Disabled (DISABLED) or leave blank.",
)

export type PadVideo = typeof PadVideoSchema.infer

export const InputRotateSchema = type(
  "'DEGREE_0' | 'DEGREES_90' | 'DEGREES_180' | 'DEGREES_270' | 'AUTO'",
).describe(
  "Use Rotate (InputRotate) to specify how the service rotates your video. You can choose automatic rotation or specify a rotation. You can specify a clockwise rotation of 0, 90, 180, or 270 degrees. If your input video container is .mov or .mp4 and your input has rotation metadata, you can choose Automatic to have the service rotate your video according to the rotation specified in the metadata. The rotation must be within one degree of 90, 180, or 270 degrees. If the rotation metadata specifies any other rotation, the service will default to no rotation. By default, the service does no rotation, even if your input video has rotation metadata. The service doesn't pass through rotation metadata.",
)

export type InputRotate = typeof InputRotateSchema.infer

export const InputSampleRangeSchema = type("'FOLLOW' | 'FULL_RANGE' | 'LIMITED_RANGE'").describe(
  "If the sample range metadata in your input video is accurate, or if you don't know about sample range, keep the default value, Follow (FOLLOW), for this setting. When you do, the service automatically detects your input sample range. If your input video has metadata indicating the wrong sample range, specify the accurate sample range here. When you do, MediaConvert ignores any sample range information in the input metadata. Regardless of whether MediaConvert uses the input sample range or the sample range that you specify, MediaConvert uses the sample range for transcoding and also writes it to the output metadata.",
)

export type InputSampleRange = typeof InputSampleRangeSchema.infer

export const VideoSelectorSchema = type({
  'AlphaBehavior?': type(AlphaBehaviorSchema).and(
    type('unknown').describe(
      'Ignore this setting unless this input is a QuickTime animation with an alpha channel. Use this setting to create separate Key and Fill outputs. In each output, specify which part of the input MediaConvert uses. Leave this setting at the default value DISCARD to delete the alpha channel and preserve the video. Set it to REMAP_TO_LUMA to delete the video and map the alpha channel to the luma channel of your outputs.',
    ),
  ),
  'ColorSpace?': type(ColorSpaceSchema).and(
    type('unknown').describe(
      "If your input video has accurate color space metadata, or if you don't know about color space: Keep the default value, Follow. MediaConvert will automatically detect your input color space. If your input video has metadata indicating the wrong color space, or has missing metadata: Specify the accurate color space here. If your input video is HDR 10 and the SMPTE ST 2086 Mastering Display Color Volume static metadata isn't present in your video stream, or if that metadata is present but not accurate: Choose Force HDR 10. Specify correct values in the input HDR 10 metadata settings. For more information about HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr. When you specify an input color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n * HDR 10: BT.2020, PQ, BT.2020 non-constant\n * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n * P3D65 (SDR): Display P3, sRGB, BT.709\n * P3D65 (HDR): Display P3, PQ, BT.709",
    ),
  ),
  'ColorSpaceUsage?': type(ColorSpaceUsageSchema).and(
    type('unknown').describe(
      "There are two sources for color metadata, the input file and the job input settings Color space (ColorSpace) and HDR master display information settings(Hdr10Metadata). The Color space usage setting determines which takes precedence. Choose Force (FORCE) to use color metadata from the input job settings. If you don't specify values for those settings, the service defaults to using metadata from your input. FALLBACK - Choose Fallback (FALLBACK) to use color metadata from the source when it is present. If there's no color metadata in your input file, the service defaults to using values you specify in the input settings.",
    ),
  ),
  'EmbeddedTimecodeOverride?': type(EmbeddedTimecodeOverrideSchema).and(
    type('unknown').describe(
      'Set Embedded timecode override (embeddedTimecodeOverride) to Use MDPM (USE_MDPM) when your AVCHD input contains timecode tag data in the Modified Digital Video Pack Metadata (MDPM). When you do, we recommend you also set Timecode source (inputTimecodeSource) to Embedded (EMBEDDED). Leave Embedded timecode override blank, or set to None (NONE), when your input does not contain MDPM timecode.',
    ),
  ),
  'Hdr10Metadata?': type(Hdr10MetadataSchema).and(
    type('unknown').describe(
      'Use these settings to provide HDR 10 metadata that is missing or inaccurate in your input video. Appropriate values vary depending on the input video and must be provided by a color grader. The color grader generates these values during the HDR 10 mastering process. The valid range for each of these settings is 0 to 50,000. Each increment represents 0.00002 in CIE1931 color coordinate. Related settings - When you specify these values, you must also set Color space (ColorSpace) to HDR 10 (HDR10). To specify whether the the values you specify here take precedence over the values in the metadata of your input file, set Color space usage (ColorSpaceUsage). To specify whether color metadata is included in an output, set Color metadata (ColorMetadata). For more information about MediaConvert HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr.',
    ),
  ),
  'PadVideo?': type(PadVideoSchema).and(
    type('unknown').describe(
      "Use this setting if your input has video and audio durations that don't align, and your output or player has strict alignment requirements. Examples: Input audio track has a delayed start. Input video track ends before audio ends. When you set Pad video (padVideo) to Black (BLACK), MediaConvert generates black video frames so that output video and audio durations match. Black video frames are added at the beginning or end, depending on your input. To keep the default behavior and not generate black video, set Pad video to Disabled (DISABLED) or leave blank.",
    ),
  ),
  'Pid?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Use PID (Pid) to select specific video data from an input file. Specify this value as an integer; the system automatically converts it to the hexidecimal value. For example, 257 selects PID 0x101. A PID, or packet identifier, is an identifier for a set of data in an MPEG-2 transport stream container.',
    ),
  ),
  'ProgramNumber?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      'Selects a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported.',
    ),
  ),
  'Rotate?': type(InputRotateSchema).and(
    type('unknown').describe(
      "Use Rotate (InputRotate) to specify how the service rotates your video. You can choose automatic rotation or specify a rotation. You can specify a clockwise rotation of 0, 90, 180, or 270 degrees. If your input video container is .mov or .mp4 and your input has rotation metadata, you can choose Automatic to have the service rotate your video according to the rotation specified in the metadata. The rotation must be within one degree of 90, 180, or 270 degrees. If the rotation metadata specifies any other rotation, the service will default to no rotation. By default, the service does no rotation, even if your input video has rotation metadata. The service doesn't pass through rotation metadata.",
    ),
  ),
  'SampleRange?': type(InputSampleRangeSchema).and(
    type('unknown').describe(
      "If the sample range metadata in your input video is accurate, or if you don't know about sample range, keep the default value, Follow (FOLLOW), for this setting. When you do, the service automatically detects your input sample range. If your input video has metadata indicating the wrong sample range, specify the accurate sample range here. When you do, MediaConvert ignores any sample range information in the input metadata. Regardless of whether MediaConvert uses the input sample range or the sample range that you specify, MediaConvert uses the sample range for transcoding and also writes it to the output metadata.",
    ),
  ),
}).describe(
  'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
)

export type VideoSelector = typeof VideoSelectorSchema.infer

export const InputSchema = type({
  'AudioSelectorGroups?': type(MapOfAudioSelectorGroupSchema).and(
    type('unknown').describe(
      "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
    ),
  ),
  'AudioSelectors?': type(MapOfAudioSelectorSchema).and(
    type('unknown').describe(
      'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
    ),
  ),
  'CaptionSelectors?': type(MapOfCaptionSelectorSchema).and(
    type('unknown').describe(
      'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
    ),
  ),
  'Crop?': type(RectangleSchema).and(
    type('unknown').describe(
      'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame. If you specify a value here, it will override any value that you specify in the output setting Cropping selection (crop).',
    ),
  ),
  'DeblockFilter?': type(InputDeblockFilterSchema).and(
    type('unknown').describe(
      'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
    ),
  ),
  'DecryptionSettings?': type(InputDecryptionSettingsSchema).and(
    type('unknown').describe(
      'Settings for decrypting any input files that you encrypt before you upload them to Amazon S3. MediaConvert can decrypt files only when you use AWS Key Management Service (KMS) to encrypt the data key that you use to encrypt your content.',
    ),
  ),
  'DenoiseFilter?': type(InputDenoiseFilterSchema).and(
    type('unknown').describe(
      'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
    ),
  ),
  'DolbyVisionMetadataXml?': type(StringMin14PatternS3XmlXMLHttpsXmlXMLSchema).and(
    type('unknown').describe(
      'Use this setting only when your video source has Dolby Vision studio mastering metadata that is carried in a separate XML file. Specify the Amazon S3 location for the metadata XML file. MediaConvert uses this file to provide global and frame-level metadata for Dolby Vision preprocessing. When you specify a file here and your input also has interleaved global and frame level metadata, MediaConvert ignores the interleaved metadata and uses only the the metadata from this external XML file. Note that your IAM service role must grant MediaConvert read permissions to this file. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
    ),
  ),
  'FileInput?': type(StringPatternS3HttpsSchema).and(
    type('unknown').describe(
      'Specify the source file for your transcoding job. You can use multiple inputs in a single job. The service concatenates these inputs, in the order that you specify them in the job, to create the outputs. If your input format is IMF, specify your input by providing the path to your CPL. For example, "s3://bucket/vf/cpl.xml". If the CPL is in an incomplete IMP, make sure to use *Supplemental IMPs* (SupplementalImps) to specify any supplemental IMPs that contain assets referenced by the CPL.',
    ),
  ),
  'FilterEnable?': type(InputFilterEnableSchema).and(
    type('unknown').describe(
      'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
    ),
  ),
  'FilterStrength?': type(IntegerMin0Max5Schema).and(
    type('unknown').describe(
      'Use Filter strength (FilterStrength) to adjust the magnitude the input filter settings (Deblock and Denoise). The range is 0 to 5. Default is 0.',
    ),
  ),
  'ImageInserter?': type(ImageInserterSchema).and(
    type('unknown').describe(
      'Enable the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input individually. This setting is disabled by default.',
    ),
  ),
  'InputClippings?': type(ListOfInputClippingSchema).and(
    type('unknown').describe(
      '(InputClippings) contains sets of start and end times that together specify a portion of the input to be used in the outputs. If you provide only a start time, the clip will be the entire input from that point to the end. If you provide only an end time, it will be the entire input up to that point. When you specify more than one input clip, the transcoding service creates the job outputs by stringing the clips together in the order you specify them.',
    ),
  ),
  'InputScanType?': type(InputScanTypeSchema).and(
    type('unknown').describe(
      "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
    ),
  ),
  'Position?': type(RectangleSchema).and(
    type('unknown').describe(
      'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black. If you specify a value here, it will override any value that you specify in the output setting Selection placement (position). If you specify a value here, this will override any AFD values in your input, even if you set Respond to AFD (RespondToAfd) to Respond (RESPOND). If you specify a value here, this will ignore anything that you specify for the setting Scaling Behavior (scalingBehavior).',
    ),
  ),
  'ProgramNumber?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      "Use Program (programNumber) to select a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported. Default is the first program within the transport stream. If the program you specify doesn't exist, the transcoding service will use this default.",
    ),
  ),
  'PsiControl?': type(InputPsiControlSchema).and(
    type('unknown').describe(
      'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
    ),
  ),
  'SupplementalImps?': type(ListOfStringPatternS3ASSETMAPXmlSchema).and(
    type('unknown').describe(
      'Provide a list of any necessary supplemental IMPs. You need supplemental IMPs if the CPL that you\'re using for your input is in an incomplete IMP. Specify either the supplemental IMP directories with a trailing slash or the ASSETMAP.xml files. For example ["s3://bucket/ov/", "s3://bucket/vf2/ASSETMAP.xml"]. You don\'t need to specify the IMP that contains your input CPL, because the service automatically detects it.',
    ),
  ),
  'TimecodeSource?': type(InputTimecodeSourceSchema).and(
    type('unknown').describe(
      "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
    ),
  ),
  'TimecodeStart?': type(StringMin11Max11Pattern01D20305D205DSchema).and(
    type('unknown').describe(
      "Specify the timecode that you want the service to use for this input's initial frame. To use this setting, you must set the Timecode source setting, located under the input settings (InputTimecodeSource), to Specified start (SPECIFIEDSTART). For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
    ),
  ),
  'VideoGenerator?': type(InputVideoGeneratorSchema).and(
    type('unknown').describe(
      'When you include Video generator, MediaConvert creates a video input with black frames. Use this setting if you do not have a video input or if you want to add black video frames before, or after, other inputs. You can specify Video generator, or you can specify an Input file, but you cannot specify both. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-generator.html',
    ),
  ),
  'VideoSelector?': type(VideoSelectorSchema).and(
    type('unknown').describe(
      'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
    ),
  ),
}).describe(
  'Use inputs to define the source files used in your transcoding job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/specify-input-settings.html. You can use multiple video inputs to do input stitching. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/assembling-multiple-inputs-and-input-clips.html',
)

export type Input = typeof InputSchema.infer

export const ListOfInputSchema = type(InputSchema).array()

export type ListOfInput = typeof ListOfInputSchema.infer

export const StringMin1Max20Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type StringMin1Max20 = typeof StringMin1Max20Schema.infer

export const StringMin1Max50PatternAZAZ09Schema = type('string')
  .and(/^[a-zA-Z0-9_\/_+=.@-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type StringMin1Max50PatternAZAZ09 = typeof StringMin1Max50PatternAZAZ09Schema.infer

export const StringMin1Max512PatternAZAZ09Schema = type('string')
  .and(/^[a-zA-Z0-9_\/_+=.@-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type StringMin1Max512PatternAZAZ09 = typeof StringMin1Max512PatternAZAZ09Schema.infer

export const DoubleMin0Schema = type('number')

export type DoubleMin0 = typeof DoubleMin0Schema.infer

export const StringPatternHttpsKantarmediaComSchema = type('string').and(
  /^https:\/\/.*.kantarmedia.com$/,
)

export type StringPatternHttpsKantarmediaCom = typeof StringPatternHttpsKantarmediaComSchema.infer

export const StringPatternS3Schema = type('string').and(/^s3:\/\//)

export type StringPatternS3 = typeof StringPatternS3Schema.infer

export const StringMin1Max50Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type StringMin1Max50 = typeof StringMin1Max50Schema.infer

export const KantarWatermarkSettingsSchema = type({
  'ChannelName?': type(StringMin1Max20Schema).and(
    type('unknown').describe('Provide an audio channel name from your Kantar audio license.'),
  ),
  'ContentReference?': type(StringMin1Max50PatternAZAZ09Schema).and(
    type('unknown').describe(
      'Specify a unique identifier for Kantar to use for this piece of content.',
    ),
  ),
  'CredentialsSecretName?': type(StringMin1Max512PatternAZAZ09Schema).and(
    type('unknown').describe(
      'Provide the name of the AWS Secrets Manager secret where your Kantar credentials are stored. Note that your MediaConvert service role must provide access to this secret. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/granting-permissions-for-mediaconvert-to-access-secrets-manager-secret.html. For instructions on creating a secret, see https://docs.aws.amazon.com/secretsmanager/latest/userguide/tutorials_basic.html, in the AWS Secrets Manager User Guide.',
    ),
  ),
  'FileOffset?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      "Optional. Specify an offset, in whole seconds, from the start of your output and the beginning of the watermarking. When you don't specify an offset, Kantar defaults to zero.",
    ),
  ),
  'KantarLicenseId?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Provide your Kantar license ID number. You should get this number from Kantar.',
    ),
  ),
  'KantarServerUrl?': type(StringPatternHttpsKantarmediaComSchema).and(
    type('unknown').describe(
      'Provide the HTTPS endpoint to the Kantar server. You should get this endpoint from Kantar.',
    ),
  ),
  'LogDestination?': type(StringPatternS3Schema).and(
    type('unknown').describe(
      "Optional. Specify the Amazon S3 bucket where you want MediaConvert to store your Kantar watermark XML logs. When you don't specify a bucket, MediaConvert doesn't save these logs. Note that your MediaConvert service role must provide access to this location. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html",
    ),
  ),
  'Metadata3?': type(StringMin1Max50Schema).and(
    type('unknown').describe(
      'You can optionally use this field to specify the first timestamp that Kantar embeds during watermarking. Kantar suggests that you be very cautious when using this Kantar feature, and that you use it only on channels that are managed specifically for use with this feature by your Audience Measurement Operator. For more information about this feature, contact Kantar technical support.',
    ),
  ),
  'Metadata4?': type(StringMin1Max50Schema).and(
    type('unknown').describe(
      'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
    ),
  ),
  'Metadata5?': type(StringMin1Max50Schema).and(
    type('unknown').describe(
      'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
    ),
  ),
  'Metadata6?': type(StringMin1Max50Schema).and(
    type('unknown').describe(
      'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
    ),
  ),
  'Metadata7?': type(StringMin1Max50Schema).and(
    type('unknown').describe(
      'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
    ),
  ),
  'Metadata8?': type(StringMin1Max50Schema).and(
    type('unknown').describe(
      'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
    ),
  ),
}).describe(
  'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
)

export type KantarWatermarkSettings = typeof KantarWatermarkSettingsSchema.infer

export const IntegerMin1Max17895697Schema = type('number.integer >= 1 & number.integer <= 17895697')

export type IntegerMin1Max17895697 = typeof IntegerMin1Max17895697Schema.infer

export const IntegerMin1Max2147483640Schema = type(
  'number.integer >= 1 & number.integer <= 2147483640',
)

export type IntegerMin1Max2147483640 = typeof IntegerMin1Max2147483640Schema.infer

export const MotionImageInsertionFramerateSchema = type({
  'FramerateDenominator?': type(IntegerMin1Max17895697Schema).and(
    type('unknown').describe(
      'The bottom of the fraction that expresses your overlay frame rate. For example, if your frame rate is 24 fps, set this value to 1.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max2147483640Schema).and(
    type('unknown').describe(
      'The top of the fraction that expresses your overlay frame rate. For example, if your frame rate is 24 fps, set this value to 24.',
    ),
  ),
}).describe(
  "For motion overlays that don't have a built-in frame rate, specify the frame rate of the overlay in frames per second, as a fraction. For example, specify 24 fps as 24/1. The overlay frame rate doesn't need to match the frame rate of the underlying video.",
)

export type MotionImageInsertionFramerate = typeof MotionImageInsertionFramerateSchema.infer

export const StringMin14PatternS3Mov09PngHttpsMov09PngSchema = type('string')
  .and(
    /^((s3:\/\/(.*)(\.mov|[0-9]+\.png))|(https?:\/\/(.*)(\.mov|[0-9]+\.png)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
  )
  .narrow((data, ctx) => [...data].length >= 14 || ctx.mustBe('at least 14 characters'))

export type StringMin14PatternS3Mov09PngHttpsMov09Png =
  typeof StringMin14PatternS3Mov09PngHttpsMov09PngSchema.infer

export const MotionImageInsertionModeSchema = type("'MOV' | 'PNG'").describe(
  'Choose the type of motion graphic asset that you are providing for your overlay. You can choose either a .mov file or a series of .png files.',
)

export type MotionImageInsertionMode = typeof MotionImageInsertionModeSchema.infer

export const MotionImageInsertionOffsetSchema = type({
  'ImageX?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Set the distance, in pixels, between the overlay and the left edge of the video frame.',
    ),
  ),
  'ImageY?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Set the distance, in pixels, between the overlay and the top edge of the video frame.',
    ),
  ),
}).describe(
  'Specify the offset between the upper-left corner of the video frame and the top left corner of the overlay.',
)

export type MotionImageInsertionOffset = typeof MotionImageInsertionOffsetSchema.infer

export const MotionImagePlaybackSchema = type("'ONCE' | 'REPEAT'").describe(
  'Specify whether your motion graphic overlay repeats on a loop or plays only once.',
)

export type MotionImagePlayback = typeof MotionImagePlaybackSchema.infer

export const MotionImageInserterSchema = type({
  'Framerate?': type(MotionImageInsertionFramerateSchema).and(
    type('unknown').describe(
      "If your motion graphic asset is a .mov file, keep this setting unspecified. If your motion graphic asset is a series of .png files, specify the frame rate of the overlay in frames per second, as a fraction. For example, specify 24 fps as 24/1. Make sure that the number of images in your series matches the frame rate and your intended overlay duration. For example, if you want a 30-second overlay at 30 fps, you should have 900 .png images. This overlay frame rate doesn't need to match the frame rate of the underlying video.",
    ),
  ),
  'Input?': type(StringMin14PatternS3Mov09PngHttpsMov09PngSchema).and(
    type('unknown').describe(
      'Specify the .mov file or series of .png files that you want to overlay on your video. For .png files, provide the file name of the first file in the series. Make sure that the names of the .png files end with sequential numbers that specify the order that they are played in. For example, overlay_000.png, overlay_001.png, overlay_002.png, and so on. The sequence must start at zero, and each image file name must have the same number of digits. Pad your initial file names with enough zeros to complete the sequence. For example, if the first image is overlay_0.png, there can be only 10 images in the sequence, with the last image being overlay_9.png. But if the first image is overlay_00.png, there can be 100 images in the sequence.',
    ),
  ),
  'InsertionMode?': type(MotionImageInsertionModeSchema).and(
    type('unknown').describe(
      'Choose the type of motion graphic asset that you are providing for your overlay. You can choose either a .mov file or a series of .png files.',
    ),
  ),
  'Offset?': type(MotionImageInsertionOffsetSchema).and(
    type('unknown').describe(
      "Use Offset to specify the placement of your motion graphic overlay on the video frame. Specify in pixels, from the upper-left corner of the frame. If you don't specify an offset, the service scales your overlay to the full size of the frame. Otherwise, the service inserts the overlay at its native resolution and scales the size up or down with any video scaling.",
    ),
  ),
  'Playback?': type(MotionImagePlaybackSchema).and(
    type('unknown').describe(
      'Specify whether your motion graphic overlay repeats on a loop or plays only once.',
    ),
  ),
  'StartTime?': type(StringMin11Max11Pattern01D20305D205DSchema).and(
    type('unknown').describe(
      "Specify when the motion overlay begins. Use timecode format (HH:MM:SS:FF or HH:MM:SS;FF). Make sure that the timecode you provide here takes into account how you have set up your timecode configuration under both job settings and input settings. The simplest way to do that is to set both to start at 0. If you need to set up your job to follow timecodes embedded in your source that don't start at zero, make sure that you specify a start time that is after the first embedded timecode. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/setting-up-timecode.html Find job-wide and input timecode configuration settings in your JSON job settings specification at settings>timecodeConfig>source and settings>inputs>timecodeSource.",
    ),
  ),
}).describe(
  'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
)

export type MotionImageInserter = typeof MotionImageInserterSchema.infer

export const IntegerMin0Max0Schema = type('number.integer >= 0 & number.integer <= 0')

export type IntegerMin0Max0 = typeof IntegerMin0Max0Schema.infer

export const NielsenConfigurationSchema = type({
  'BreakoutCode?': type(IntegerMin0Max0Schema).and(
    type('unknown').describe(
      'Nielsen has discontinued the use of breakout code functionality. If you must include this property, set the value to zero.',
    ),
  ),
  'DistributorId?': type(StringSchema).and(
    type('unknown').describe(
      'Use Distributor ID (DistributorID) to specify the distributor ID that is assigned to your organization by Neilsen.',
    ),
  ),
}).describe(
  "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
)

export type NielsenConfiguration = typeof NielsenConfigurationSchema.infer

export const NielsenActiveWatermarkProcessTypeSchema = type(
  "'NAES2_AND_NW' | 'CBET' | 'NAES2_AND_NW_AND_CBET'",
).describe(
  'Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and NW (NAES2_AND_NW), you must provide a value for the setting SID (sourceId). When you choose CBET (CBET), you must provide a value for the setting CSID (cbetSourceId). When you choose NAES 2, NW, and CBET (NAES2_AND_NW_AND_CBET), you must provide values for both of these settings.',
)

export type NielsenActiveWatermarkProcessType = typeof NielsenActiveWatermarkProcessTypeSchema.infer

export const StringPattern0xAFaF0908190908Schema = type('string').and(
  /(^0x[A-Fa-f0-9]{0,8}$|^[1-9][0-9]{0,8}$)/,
)

export type StringPattern0xAFaF0908190908 = typeof StringPattern0xAFaF0908190908Schema.infer

export const IntegerMin0Max65534Schema = type('number.integer >= 0 & number.integer <= 65534')

export type IntegerMin0Max65534 = typeof IntegerMin0Max65534Schema.infer

export const NielsenSourceWatermarkStatusTypeSchema = type("'CLEAN' | 'WATERMARKED'").describe(
  "Required. Specify whether your source content already contains Nielsen non-linear watermarks. When you set this value to Watermarked (WATERMARKED), the service fails the job. Nielsen requires that you add non-linear watermarking to only clean content that doesn't already have non-linear Nielsen watermarks.",
)

export type NielsenSourceWatermarkStatusType = typeof NielsenSourceWatermarkStatusTypeSchema.infer

export const StringPatternHttpsSchema = type('string').and(/^https:\/\//)

export type StringPatternHttps = typeof StringPatternHttpsSchema.infer

export const NielsenUniqueTicPerAudioTrackTypeSchema = type(
  "'RESERVE_UNIQUE_TICS_PER_TRACK' | 'SAME_TICS_PER_TRACK'",
).describe(
  'To create assets that have the same TIC values in each audio track, keep the default value Share TICs (SAME_TICS_PER_TRACK). To create assets that have unique TIC values for each audio track, choose Use unique TICs (RESERVE_UNIQUE_TICS_PER_TRACK).',
)

export type NielsenUniqueTicPerAudioTrackType = typeof NielsenUniqueTicPerAudioTrackTypeSchema.infer

export const NielsenNonLinearWatermarkSettingsSchema = type({
  'ActiveWatermarkProcess?': type(NielsenActiveWatermarkProcessTypeSchema).and(
    type('unknown').describe(
      'Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and NW (NAES2_AND_NW), you must provide a value for the setting SID (sourceId). When you choose CBET (CBET), you must provide a value for the setting CSID (cbetSourceId). When you choose NAES 2, NW, and CBET (NAES2_AND_NW_AND_CBET), you must provide values for both of these settings.',
    ),
  ),
  'AdiFilename?': type(StringPatternS3Schema).and(
    type('unknown').describe(
      'Optional. Use this setting when you want the service to include an ADI file in the Nielsen metadata .zip file. To provide an ADI file, store it in Amazon S3 and provide a URL to it here. The URL should be in the following format: S3://bucket/path/ADI-file. For more information about the metadata .zip file, see the setting Metadata destination (metadataDestination).',
    ),
  ),
  'AssetId?': type(StringMin1Max20Schema).and(
    type('unknown').describe(
      'Use the asset ID that you provide to Nielsen to uniquely identify this asset. Required for all Nielsen non-linear watermarking.',
    ),
  ),
  'AssetName?': type(StringMin1Max50Schema).and(
    type('unknown').describe(
      'Use the asset name that you provide to Nielsen for this asset. Required for all Nielsen non-linear watermarking.',
    ),
  ),
  'CbetSourceId?': type(StringPattern0xAFaF0908190908Schema).and(
    type('unknown').describe(
      'Use the CSID that Nielsen provides to you. This CBET source ID should be unique to your Nielsen account but common to all of your output assets that have CBET watermarking. Required when you choose a value for the setting Watermark types (ActiveWatermarkProcess) that includes CBET.',
    ),
  ),
  'EpisodeId?': type(StringMin1Max20Schema).and(
    type('unknown').describe(
      'Optional. If this asset uses an episode ID with Nielsen, provide it here.',
    ),
  ),
  'MetadataDestination?': type(StringPatternS3Schema).and(
    type('unknown').describe(
      "Specify the Amazon S3 location where you want MediaConvert to save your Nielsen non-linear metadata .zip file. This Amazon S3 bucket must be in the same Region as the one where you do your MediaConvert transcoding. If you want to include an ADI file in this .zip file, use the setting ADI file (adiFilename) to specify it. MediaConvert delivers the Nielsen metadata .zip files only to your metadata destination Amazon S3 bucket. It doesn't deliver the .zip files to Nielsen. You are responsible for delivering the metadata .zip files to Nielsen.",
    ),
  ),
  'SourceId?': type(IntegerMin0Max65534Schema).and(
    type('unknown').describe(
      'Use the SID that Nielsen provides to you. This source ID should be unique to your Nielsen account but common to all of your output assets. Required for all Nielsen non-linear watermarking. This ID should be unique to your Nielsen account but common to all of your output assets. Required for all Nielsen non-linear watermarking.',
    ),
  ),
  'SourceWatermarkStatus?': type(NielsenSourceWatermarkStatusTypeSchema).and(
    type('unknown').describe(
      "Required. Specify whether your source content already contains Nielsen non-linear watermarks. When you set this value to Watermarked (WATERMARKED), the service fails the job. Nielsen requires that you add non-linear watermarking to only clean content that doesn't already have non-linear Nielsen watermarks.",
    ),
  ),
  'TicServerUrl?': type(StringPatternHttpsSchema).and(
    type('unknown').describe(
      "Specify the endpoint for the TIC server that you have deployed and configured in the AWS Cloud. Required for all Nielsen non-linear watermarking. MediaConvert can't connect directly to a TIC server. Instead, you must use API Gateway to provide a RESTful interface between MediaConvert and a TIC server that you deploy in your AWS account. For more information on deploying a TIC server in your AWS account and the required API Gateway, contact Nielsen support.",
    ),
  ),
  'UniqueTicPerAudioTrack?': type(NielsenUniqueTicPerAudioTrackTypeSchema).and(
    type('unknown').describe(
      'To create assets that have the same TIC values in each audio track, keep the default value Share TICs (SAME_TICS_PER_TRACK). To create assets that have unique TIC values for each audio track, choose Use unique TICs (RESERVE_UNIQUE_TICS_PER_TRACK).',
    ),
  ),
}).describe(
  'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
)

export type NielsenNonLinearWatermarkSettings = typeof NielsenNonLinearWatermarkSettingsSchema.infer

export const IntegerMin100000Max100000000Schema = type(
  'number.integer >= 100000 & number.integer <= 100000000',
)

export type IntegerMin100000Max100000000 = typeof IntegerMin100000Max100000000Schema.infer

export const IntegerMin3Max15Schema = type('number.integer >= 3 & number.integer <= 15')

export type IntegerMin3Max15 = typeof IntegerMin3Max15Schema.infer

export const IntegerMin32Max8192Schema = type('number.integer >= 32 & number.integer <= 8192')

export type IntegerMin32Max8192 = typeof IntegerMin32Max8192Schema.infer

export const RequiredFlagSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Set to ENABLED to force a rendition to be included.',
)

export type RequiredFlag = typeof RequiredFlagSchema.infer

export const AllowedRenditionSizeSchema = type({
  'Height?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      'Use Height to define the video resolution height, in pixels, for this rule.',
    ),
  ),
  'Required?': type(RequiredFlagSchema).and(
    type('unknown').describe('Set to ENABLED to force a rendition to be included.'),
  ),
  'Width?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      'Use Width to define the video resolution width, in pixels, for this rule.',
    ),
  ),
}).describe(
  'Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
)

export type AllowedRenditionSize = typeof AllowedRenditionSizeSchema.infer

export const ListOfAllowedRenditionSizeSchema = type(AllowedRenditionSizeSchema).array()

export type ListOfAllowedRenditionSize = typeof ListOfAllowedRenditionSizeSchema.infer

export const ForceIncludeRenditionSizeSchema = type({
  'Height?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      'Use Height to define the video resolution height, in pixels, for this rule.',
    ),
  ),
  'Width?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      'Use Width to define the video resolution width, in pixels, for this rule.',
    ),
  ),
}).describe(
  'Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting.',
)

export type ForceIncludeRenditionSize = typeof ForceIncludeRenditionSizeSchema.infer

export const ListOfForceIncludeRenditionSizeSchema = type(ForceIncludeRenditionSizeSchema).array()

export type ListOfForceIncludeRenditionSize = typeof ListOfForceIncludeRenditionSizeSchema.infer

export const MinBottomRenditionSizeSchema = type({
  'Height?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      'Use Height to define the video resolution height, in pixels, for this rule.',
    ),
  ),
  'Width?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      'Use Width to define the video resolution width, in pixels, for this rule.',
    ),
  ),
}).describe(
  'Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size.',
)

export type MinBottomRenditionSize = typeof MinBottomRenditionSizeSchema.infer

export const MinTopRenditionSizeSchema = type({
  'Height?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      'Use Height to define the video resolution height, in pixels, for this rule.',
    ),
  ),
  'Width?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      'Use Width to define the video resolution width, in pixels, for this rule.',
    ),
  ),
}).describe(
  'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution.',
)

export type MinTopRenditionSize = typeof MinTopRenditionSizeSchema.infer

export const RuleTypeSchema = type(
  "'MIN_TOP_RENDITION_SIZE' | 'MIN_BOTTOM_RENDITION_SIZE' | 'FORCE_INCLUDE_RENDITIONS' | 'ALLOWED_RENDITIONS'",
).describe(
  'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution. Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size. Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting. Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * (Required) The number of resolutions that you specify must be equal to, or greater than, the Max renditions setting. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
)

export type RuleType = typeof RuleTypeSchema.infer

export const AutomatedAbrRuleSchema = type({
  'AllowedRenditions?': type(ListOfAllowedRenditionSizeSchema).and(
    type('unknown').describe(
      'When customer adds the allowed renditions rule for auto ABR ladder, they are required to add at leat one rendition to allowedRenditions list',
    ),
  ),
  'ForceIncludeRenditions?': type(ListOfForceIncludeRenditionSizeSchema).and(
    type('unknown').describe(
      'When customer adds the force include renditions rule for auto ABR ladder, they are required to add at leat one rendition to forceIncludeRenditions list',
    ),
  ),
  'MinBottomRenditionSize?': type(MinBottomRenditionSizeSchema).and(
    type('unknown').describe(
      'Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size.',
    ),
  ),
  'MinTopRenditionSize?': type(MinTopRenditionSizeSchema).and(
    type('unknown').describe(
      'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution.',
    ),
  ),
  'Type?': type(RuleTypeSchema).and(
    type('unknown').describe(
      'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution. Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size. Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting. Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * (Required) The number of resolutions that you specify must be equal to, or greater than, the Max renditions setting. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
    ),
  ),
}).describe(
  'Specify one or more Automated ABR rule types. Note: Force include and Allowed renditions are mutually exclusive.',
)

export type AutomatedAbrRule = typeof AutomatedAbrRuleSchema.infer

export const ListOfAutomatedAbrRuleSchema = type(AutomatedAbrRuleSchema).array()

export type ListOfAutomatedAbrRule = typeof ListOfAutomatedAbrRuleSchema.infer

export const AutomatedAbrSettingsSchema = type({
  'MaxAbrBitrate?': type(IntegerMin100000Max100000000Schema).and(
    type('unknown').describe(
      "Optional. The maximum target bit rate used in your automated ABR stack. Use this value to set an upper limit on the bandwidth consumed by the highest-quality rendition. This is the rendition that is delivered to viewers with the fastest internet connections. If you don't specify a value, MediaConvert uses 8,000,000 (8 mb/s) by default.",
    ),
  ),
  'MaxRenditions?': type(IntegerMin3Max15Schema).and(
    type('unknown').describe(
      'Optional. The maximum number of renditions that MediaConvert will create in your automated ABR stack. The number of renditions is determined automatically, based on analysis of each job, but will never exceed this limit. When you set this to Auto in the console, which is equivalent to excluding it from your JSON job specification, MediaConvert defaults to a limit of 15.',
    ),
  ),
  'MinAbrBitrate?': type(IntegerMin100000Max100000000Schema).and(
    type('unknown').describe(
      "Optional. The minimum target bitrate used in your automated ABR stack. Use this value to set a lower limit on the bitrate of video delivered to viewers with slow internet connections. If you don't specify a value, MediaConvert uses 600,000 (600 kb/s) by default.",
    ),
  ),
  'Rules?': type(ListOfAutomatedAbrRuleSchema).and(
    type('unknown').describe(
      'Optional. Use Automated ABR rules to specify restrictions for the rendition sizes MediaConvert will create in your ABR stack. You can use these rules if your ABR workflow has specific rendition size requirements, but you still want MediaConvert to optimize for video quality and overall file size.',
    ),
  ),
}).describe(
  'Use automated ABR to have MediaConvert set up the renditions in your ABR package for you automatically, based on characteristics of your input video. This feature optimizes video quality while minimizing the overall size of your ABR package.',
)

export type AutomatedAbrSettings = typeof AutomatedAbrSettingsSchema.infer

export const AutomatedEncodingSettingsSchema = type({
  'AbrSettings?': type(AutomatedAbrSettingsSchema).and(
    type('unknown').describe(
      'Use automated ABR to have MediaConvert set up the renditions in your ABR package for you automatically, based on characteristics of your input video. This feature optimizes video quality while minimizing the overall size of your ABR package.',
    ),
  ),
}).describe(
  'Use automated encoding to have MediaConvert choose your encoding settings for you, based on characteristics of your input video.',
)

export type AutomatedEncodingSettings = typeof AutomatedEncodingSettingsSchema.infer

export const CmafAdditionalManifestSchema = type({
  'ManifestNameModifier?': type(StringMin1Schema).and(
    type('unknown').describe(
      'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your HLS group is film-name.m3u8. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.m3u8. For HLS output groups, specify a manifestNameModifier that is different from the nameModifier of the output. The service uses the output name modifier to create unique names for the individual variant manifests.',
    ),
  ),
  'SelectedOutputs?': type(ListOfStringMin1Schema).and(
    type('unknown').describe(
      'Specify the outputs that you want this additional top-level manifest to reference.',
    ),
  ),
}).describe(
  'Specify the details for each pair of HLS and DASH additional manifests that you want the service to generate for this CMAF output group. Each pair of manifests can reference a different subset of outputs in the group.',
)

export type CmafAdditionalManifest = typeof CmafAdditionalManifestSchema.infer

export const ListOfCmafAdditionalManifestSchema = type(CmafAdditionalManifestSchema).array()

export type ListOfCmafAdditionalManifest = typeof ListOfCmafAdditionalManifestSchema.infer

export const CmafClientCacheSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
)

export type CmafClientCache = typeof CmafClientCacheSchema.infer

export const CmafCodecSpecificationSchema = type("'RFC_6381' | 'RFC_4281'").describe(
  'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
)

export type CmafCodecSpecification = typeof CmafCodecSpecificationSchema.infer

export const DashManifestStyleSchema = type("'BASIC' | 'COMPACT' | 'DISTINCT'").describe(
  'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
)

export type DashManifestStyle = typeof DashManifestStyleSchema.infer

export const S3ObjectCannedAclSchema = type(
  "'PUBLIC_READ' | 'AUTHENTICATED_READ' | 'BUCKET_OWNER_READ' | 'BUCKET_OWNER_FULL_CONTROL'",
).describe('Choose an Amazon S3 canned ACL for MediaConvert to apply to this output.')

export type S3ObjectCannedAcl = typeof S3ObjectCannedAclSchema.infer

export const S3DestinationAccessControlSchema = type({
  'CannedAcl?': type(S3ObjectCannedAclSchema).and(
    type('unknown').describe(
      'Choose an Amazon S3 canned ACL for MediaConvert to apply to this output.',
    ),
  ),
}).describe(
  "Optional. Have MediaConvert automatically apply Amazon S3 access control for the outputs in this output group. When you don't use this setting, S3 automatically applies the default access control list PRIVATE.",
)

export type S3DestinationAccessControl = typeof S3DestinationAccessControlSchema.infer

export const S3ServerSideEncryptionTypeSchema = type(
  "'SERVER_SIDE_ENCRYPTION_S3' | 'SERVER_SIDE_ENCRYPTION_KMS'",
).describe(
  'Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS also encrypts the data keys themselves, using a customer master key (CMK), and then stores the encrypted data keys alongside your encrypted content. Use this setting to specify which AWS service manages the CMK. For simplest set up, choose Amazon S3 (SERVER_SIDE_ENCRYPTION_S3). If you want your master key to be managed by AWS Key Management Service (KMS), choose AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). By default, when you choose AWS KMS, KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt your data keys. You can optionally choose to specify a different, customer managed CMK. Do so by specifying the Amazon Resource Name (ARN) of the key for the setting KMS ARN (kmsKeyArn).',
)

export type S3ServerSideEncryptionType = typeof S3ServerSideEncryptionTypeSchema.infer

export const StringPatternAZaZ0902Schema = type('string').and(/^[A-Za-z0-9+\/]+={0,2}$/)

export type StringPatternAZaZ0902 = typeof StringPatternAZaZ0902Schema.infer

export const StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema =
  type('string').and(
    /^arn:aws(-us-gov|-cn)?:kms:[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}:\d{12}:key\/([a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|mrk-[a-fA-F0-9]{32})$/,
  )

export type StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932 =
  typeof StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema.infer

export const S3EncryptionSettingsSchema = type({
  'EncryptionType?': type(S3ServerSideEncryptionTypeSchema).and(
    type('unknown').describe(
      'Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS also encrypts the data keys themselves, using a customer master key (CMK), and then stores the encrypted data keys alongside your encrypted content. Use this setting to specify which AWS service manages the CMK. For simplest set up, choose Amazon S3 (SERVER_SIDE_ENCRYPTION_S3). If you want your master key to be managed by AWS Key Management Service (KMS), choose AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). By default, when you choose AWS KMS, KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt your data keys. You can optionally choose to specify a different, customer managed CMK. Do so by specifying the Amazon Resource Name (ARN) of the key for the setting KMS ARN (kmsKeyArn).',
    ),
  ),
  'KmsEncryptionContext?': type(StringPatternAZaZ0902Schema).and(
    type('unknown').describe(
      'Optionally, specify the encryption context that you want to use alongside your KMS key. AWS KMS uses this encryption context as additional authenticated data (AAD) to support authenticated encryption. This value must be a base64-encoded UTF-8 string holding JSON which represents a string-string map. To use this setting, you must also set Server-side encryption (S3ServerSideEncryptionType) to AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). For more information about encryption context, see: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context.',
    ),
  ),
  'KmsKeyArn?': type(
    StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema,
  ).and(
    type('unknown').describe(
      "Optionally, specify the customer master key (CMK) that you want to use to encrypt the data key that AWS uses to encrypt your output content. Enter the Amazon Resource Name (ARN) of the CMK. To use this setting, you must also set Server-side encryption (S3ServerSideEncryptionType) to AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). If you set Server-side encryption to AWS KMS but don't specify a CMK here, AWS uses the AWS managed CMK associated with Amazon S3.",
    ),
  ),
}).describe('Settings for how your job outputs are encrypted as they are uploaded to Amazon S3.')

export type S3EncryptionSettings = typeof S3EncryptionSettingsSchema.infer

export const S3DestinationSettingsSchema = type({
  'AccessControl?': type(S3DestinationAccessControlSchema).and(
    type('unknown').describe(
      "Optional. Have MediaConvert automatically apply Amazon S3 access control for the outputs in this output group. When you don't use this setting, S3 automatically applies the default access control list PRIVATE.",
    ),
  ),
  'Encryption?': type(S3EncryptionSettingsSchema).and(
    type('unknown').describe(
      'Settings for how your job outputs are encrypted as they are uploaded to Amazon S3.',
    ),
  ),
}).describe('Settings associated with S3 destination')

export type S3DestinationSettings = typeof S3DestinationSettingsSchema.infer

export const DestinationSettingsSchema = type({
  'S3Settings?': type(S3DestinationSettingsSchema).and(
    type('unknown').describe('Settings associated with S3 destination'),
  ),
}).describe('Settings associated with the destination. Will vary based on the type of destination')

export type DestinationSettings = typeof DestinationSettingsSchema.infer

export const StringMin32Max32Pattern09aFAF32Schema = type('string')
  .and(/^[0-9a-fA-F]{32}$/)
  .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))

export type StringMin32Max32Pattern09aFAF32 = typeof StringMin32Max32Pattern09aFAF32Schema.infer

export const CmafEncryptionTypeSchema = type("'SAMPLE_AES' | 'AES_CTR'").describe(
  'Specify the encryption scheme that you want the service to use when encrypting your CMAF segments. Choose AES-CBC subsample (SAMPLE-AES) or AES_CTR (AES-CTR).',
)

export type CmafEncryptionType = typeof CmafEncryptionTypeSchema.infer

export const CmafInitializationVectorInManifestSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption initialization vector in the HLS and DASH manifests.',
)

export type CmafInitializationVectorInManifest =
  typeof CmafInitializationVectorInManifestSchema.infer

export const StringPatternArnAwsUsGovAcmSchema = type('string').and(/^arn:aws(-us-gov)?:acm:/)

export type StringPatternArnAwsUsGovAcm = typeof StringPatternArnAwsUsGovAcmSchema.infer

export const StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = type('string')
  .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12 =
  typeof StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema.infer

export const ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = type(
  StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
).array()

export type ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12 =
  typeof ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema.infer

export const StringPatternWSchema = type('string').and(/^[\w-]+$/)

export type StringPatternW = typeof StringPatternWSchema.infer

export const SpekeKeyProviderCmafSchema = type({
  'CertificateArn?': type(StringPatternArnAwsUsGovAcmSchema).and(
    type('unknown').describe(
      "If you want your key provider to encrypt the content keys that it provides to MediaConvert, set up a certificate with a master key using AWS Certificate Manager. Specify the certificate's Amazon Resource Name (ARN) here.",
    ),
  ),
  'DashSignaledSystemIds?': type(
    ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
  ).and(
    type('unknown').describe(
      'Specify the DRM system IDs that you want signaled in the DASH manifest that MediaConvert creates as part of this CMAF package. The DASH manifest can currently signal up to three system IDs. For more information, see https://dashif.org/identifiers/content_protection/.',
    ),
  ),
  'HlsSignaledSystemIds?': type(
    ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
  ).and(
    type('unknown').describe(
      'Specify the DRM system ID that you want signaled in the HLS manifest that MediaConvert creates as part of this CMAF package. The HLS manifest can currently signal only one system ID. For more information, see https://dashif.org/identifiers/content_protection/.',
    ),
  ),
  'ResourceId?': type(StringPatternWSchema).and(
    type('unknown').describe(
      'Specify the resource ID that your SPEKE-compliant key provider uses to identify this content.',
    ),
  ),
  'Url?': type(StringPatternHttpsSchema).and(
    type('unknown').describe(
      'Specify the URL to the key server that your SPEKE-compliant DRM key provider uses to provide keys for encrypting your content.',
    ),
  ),
}).describe(
  'If your output group type is CMAF, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is HLS, DASH, or Microsoft Smooth, use the SpekeKeyProvider settings instead.',
)

export type SpekeKeyProviderCmaf = typeof SpekeKeyProviderCmafSchema.infer

export const StringPatternIdentityAZaZ26AZaZ09163Schema = type('string').and(
  /^(identity|[A-Za-z]{2,6}(\.[A-Za-z0-9-]{1,63})+)$/,
)

export type StringPatternIdentityAZaZ26AZaZ09163 =
  typeof StringPatternIdentityAZaZ26AZaZ09163Schema.infer

export const StringPatternDDSchema = type('string').and(/^(\d+(\/\d+)*)$/)

export type StringPatternDD = typeof StringPatternDDSchema.infer

export const StringPatternAZaZ0932Schema = type('string').and(/^[A-Za-z0-9]{32}$/)

export type StringPatternAZaZ0932 = typeof StringPatternAZaZ0932Schema.infer

export const StaticKeyProviderSchema = type({
  'KeyFormat?': type(StringPatternIdentityAZaZ26AZaZ09163Schema).and(
    type('unknown').describe(
      "Relates to DRM implementation. Sets the value of the KEYFORMAT attribute. Must be 'identity' or a reverse DNS string. May be omitted to indicate an implicit value of 'identity'.",
    ),
  ),
  'KeyFormatVersions?': type(StringPatternDDSchema).and(
    type('unknown').describe(
      'Relates to DRM implementation. Either a single positive integer version value or a slash delimited list of version values (1/2/3).',
    ),
  ),
  'StaticKeyValue?': type(StringPatternAZaZ0932Schema).and(
    type('unknown').describe(
      'Relates to DRM implementation. Use a 32-character hexidecimal string to specify Key Value (StaticKeyValue).',
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      'Relates to DRM implementation. The location of the license server used for protecting content.',
    ),
  ),
}).describe('Use these settings to set up encryption with a static key provider.')

export type StaticKeyProvider = typeof StaticKeyProviderSchema.infer

export const CmafKeyProviderTypeSchema = type("'SPEKE' | 'STATIC_KEY'").describe(
  'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
)

export type CmafKeyProviderType = typeof CmafKeyProviderTypeSchema.infer

export const CmafEncryptionSettingsSchema = type({
  'ConstantInitializationVector?': type(StringMin32Max32Pattern09aFAF32Schema).and(
    type('unknown').describe(
      'This is a 128-bit, 16-byte hex value represented by a 32-character text string. If this parameter is not set then the Initialization Vector will follow the segment number by default.',
    ),
  ),
  'EncryptionMethod?': type(CmafEncryptionTypeSchema).and(
    type('unknown').describe(
      'Specify the encryption scheme that you want the service to use when encrypting your CMAF segments. Choose AES-CBC subsample (SAMPLE-AES) or AES_CTR (AES-CTR).',
    ),
  ),
  'InitializationVectorInManifest?': type(CmafInitializationVectorInManifestSchema).and(
    type('unknown').describe(
      'When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption initialization vector in the HLS and DASH manifests.',
    ),
  ),
  'SpekeKeyProvider?': type(SpekeKeyProviderCmafSchema).and(
    type('unknown').describe(
      'If your output group type is CMAF, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is HLS, DASH, or Microsoft Smooth, use the SpekeKeyProvider settings instead.',
    ),
  ),
  'StaticKeyProvider?': type(StaticKeyProviderSchema).and(
    type('unknown').describe('Use these settings to set up encryption with a static key provider.'),
  ),
  'Type?': type(CmafKeyProviderTypeSchema).and(
    type('unknown').describe(
      'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
    ),
  ),
}).describe('Settings for CMAF encryption')

export type CmafEncryptionSettings = typeof CmafEncryptionSettingsSchema.infer

export const CmafImageBasedTrickPlaySchema = type(
  "'NONE' | 'THUMBNAIL' | 'THUMBNAIL_AND_FULLFRAME' | 'ADVANCED'",
).describe(
  'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. When you enable Write HLS manifest (WriteHlsManifest), MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. When you enable Write DASH manifest (WriteDashManifest), MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
)

export type CmafImageBasedTrickPlay = typeof CmafImageBasedTrickPlaySchema.infer

export const CmafIntervalCadenceSchema = type("'FOLLOW_IFRAME' | 'FOLLOW_CUSTOM'").describe(
  'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
)

export type CmafIntervalCadence = typeof CmafIntervalCadenceSchema.infer

export const IntegerMin2Max4096Schema = type('number.integer >= 2 & number.integer <= 4096')

export type IntegerMin2Max4096 = typeof IntegerMin2Max4096Schema.infer

export const DoubleMin0Max2147483647Schema = type('number')

export type DoubleMin0Max2147483647 = typeof DoubleMin0Max2147483647Schema.infer

export const IntegerMin8Max4096Schema = type('number.integer >= 8 & number.integer <= 4096')

export type IntegerMin8Max4096 = typeof IntegerMin8Max4096Schema.infer

export const IntegerMin1Max2048Schema = type('number.integer >= 1 & number.integer <= 2048')

export type IntegerMin1Max2048 = typeof IntegerMin1Max2048Schema.infer

export const IntegerMin1Max512Schema = type('number.integer >= 1 & number.integer <= 512')

export type IntegerMin1Max512 = typeof IntegerMin1Max512Schema.infer

export const CmafImageBasedTrickPlaySettingsSchema = type({
  'IntervalCadence?': type(CmafIntervalCadenceSchema).and(
    type('unknown').describe(
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
    ),
  ),
  'ThumbnailHeight?': type(IntegerMin2Max4096Schema).and(
    type('unknown').describe(
      'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
    ),
  ),
  'ThumbnailInterval?': type(DoubleMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
    ),
  ),
  'ThumbnailWidth?': type(IntegerMin8Max4096Schema).and(
    type('unknown').describe(
      'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
    ),
  ),
  'TileHeight?': type(IntegerMin1Max2048Schema).and(
    type('unknown').describe(
      'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
    ),
  ),
  'TileWidth?': type(IntegerMin1Max512Schema).and(
    type('unknown').describe(
      'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
    ),
  ),
}).describe('Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED')

export type CmafImageBasedTrickPlaySettings = typeof CmafImageBasedTrickPlaySettingsSchema.infer

export const CmafManifestCompressionSchema = type("'GZIP' | 'NONE'").describe(
  'When set to GZIP, compresses HLS playlist.',
)

export type CmafManifestCompression = typeof CmafManifestCompressionSchema.infer

export const CmafManifestDurationFormatSchema = type("'FLOATING_POINT' | 'INTEGER'").describe(
  'Indicates whether the output manifest should use floating point values for segment duration.',
)

export type CmafManifestDurationFormat = typeof CmafManifestDurationFormatSchema.infer

export const CmafMpdManifestBandwidthTypeSchema = type("'AVERAGE' | 'MAX'").describe(
  'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
)

export type CmafMpdManifestBandwidthType = typeof CmafMpdManifestBandwidthTypeSchema.infer

export const CmafMpdProfileSchema = type("'MAIN_PROFILE' | 'ON_DEMAND_PROFILE'").describe(
  'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
)

export type CmafMpdProfile = typeof CmafMpdProfileSchema.infer

export const CmafPtsOffsetHandlingForBFramesSchema = type(
  "'ZERO_BASED' | 'MATCH_INITIAL_PTS'",
).describe(
  "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
)

export type CmafPtsOffsetHandlingForBFrames = typeof CmafPtsOffsetHandlingForBFramesSchema.infer

export const CmafSegmentControlSchema = type("'SINGLE_FILE' | 'SEGMENTED_FILES'").describe(
  'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
)

export type CmafSegmentControl = typeof CmafSegmentControlSchema.infer

export const CmafSegmentLengthControlSchema = type("'EXACT' | 'GOP_MULTIPLE'").describe(
  'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
)

export type CmafSegmentLengthControl = typeof CmafSegmentLengthControlSchema.infer

export const CmafStreamInfResolutionSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
)

export type CmafStreamInfResolution = typeof CmafStreamInfResolutionSchema.infer

export const CmafTargetDurationCompatibilityModeSchema = type(
  "'LEGACY' | 'SPEC_COMPLIANT'",
).describe(
  'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
)

export type CmafTargetDurationCompatibilityMode =
  typeof CmafTargetDurationCompatibilityModeSchema.infer

export const CmafVideoCompositionOffsetsSchema = type("'SIGNED' | 'UNSIGNED'").describe(
  'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
)

export type CmafVideoCompositionOffsets = typeof CmafVideoCompositionOffsetsSchema.infer

export const CmafWriteDASHManifestSchema = type("'DISABLED' | 'ENABLED'").describe(
  'When set to ENABLED, a DASH MPD manifest will be generated for this output.',
)

export type CmafWriteDASHManifest = typeof CmafWriteDASHManifestSchema.infer

export const CmafWriteHLSManifestSchema = type("'DISABLED' | 'ENABLED'").describe(
  'When set to ENABLED, an Apple HLS manifest will be generated for this output.',
)

export type CmafWriteHLSManifest = typeof CmafWriteHLSManifestSchema.infer

export const CmafWriteSegmentTimelineInRepresentationSchema = type(
  "'ENABLED' | 'DISABLED'",
).describe(
  "When you enable Precise segment duration in DASH manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
)

export type CmafWriteSegmentTimelineInRepresentation =
  typeof CmafWriteSegmentTimelineInRepresentationSchema.infer

export const CmafGroupSettingsSchema = type({
  'AdditionalManifests?': type(ListOfCmafAdditionalManifestSchema).and(
    type('unknown').describe(
      'By default, the service creates one top-level .m3u8 HLS manifest and one top -level .mpd DASH manifest for each CMAF output group in your job. These default manifests reference every output in the output group. To create additional top-level manifests that reference a subset of the outputs in the output group, specify a list of them here. For each additional manifest that you specify, the service creates one HLS manifest and one DASH manifest.',
    ),
  ),
  'BaseUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A partial URI prefix that will be put in the manifest file at the top level BaseURL element. Can be used if streams are delivered from a different URL than the manifest file.',
    ),
  ),
  'ClientCache?': type(CmafClientCacheSchema).and(
    type('unknown').describe(
      'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
    ),
  ),
  'CodecSpecification?': type(CmafCodecSpecificationSchema).and(
    type('unknown').describe(
      'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
    ),
  ),
  'DashManifestStyle?': type(DashManifestStyleSchema).and(
    type('unknown').describe(
      'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
    ),
  ),
  'Destination?': type(StringPatternS3Schema).and(
    type('unknown').describe(
      'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
    ),
  ),
  'DestinationSettings?': type(DestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings associated with the destination. Will vary based on the type of destination',
    ),
  ),
  'Encryption?': type(CmafEncryptionSettingsSchema).and(type('unknown').describe('DRM settings.')),
  'FragmentLength?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the length, in whole seconds, of the mp4 fragments. When you don't specify a value, MediaConvert defaults to 2. Related setting: Use Fragment length control (FragmentLengthControl) to specify whether the encoder enforces this value strictly.",
    ),
  ),
  'ImageBasedTrickPlay?': type(CmafImageBasedTrickPlaySchema).and(
    type('unknown').describe(
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. When you enable Write HLS manifest (WriteHlsManifest), MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. When you enable Write DASH manifest (WriteDashManifest), MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
    ),
  ),
  'ImageBasedTrickPlaySettings?': type(CmafImageBasedTrickPlaySettingsSchema).and(
    type('unknown').describe(
      'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
    ),
  ),
  'ManifestCompression?': type(CmafManifestCompressionSchema).and(
    type('unknown').describe('When set to GZIP, compresses HLS playlist.'),
  ),
  'ManifestDurationFormat?': type(CmafManifestDurationFormatSchema).and(
    type('unknown').describe(
      'Indicates whether the output manifest should use floating point values for segment duration.',
    ),
  ),
  'MinBufferTime?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Minimum time of initially buffered media that is needed to ensure smooth playout.',
    ),
  ),
  'MinFinalSegmentLength?': type(DoubleMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
    ),
  ),
  'MpdManifestBandwidthType?': type(CmafMpdManifestBandwidthTypeSchema).and(
    type('unknown').describe(
      'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
    ),
  ),
  'MpdProfile?': type(CmafMpdProfileSchema).and(
    type('unknown').describe(
      'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
    ),
  ),
  'PtsOffsetHandlingForBFrames?': type(CmafPtsOffsetHandlingForBFramesSchema).and(
    type('unknown').describe(
      "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
    ),
  ),
  'SegmentControl?': type(CmafSegmentControlSchema).and(
    type('unknown').describe(
      'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
    ),
  ),
  'SegmentLength?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 10. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (CmafSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
    ),
  ),
  'SegmentLengthControl?': type(CmafSegmentLengthControlSchema).and(
    type('unknown').describe(
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
    ),
  ),
  'StreamInfResolution?': type(CmafStreamInfResolutionSchema).and(
    type('unknown').describe(
      'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
    ),
  ),
  'TargetDurationCompatibilityMode?': type(CmafTargetDurationCompatibilityModeSchema).and(
    type('unknown').describe(
      'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
    ),
  ),
  'VideoCompositionOffsets?': type(CmafVideoCompositionOffsetsSchema).and(
    type('unknown').describe(
      'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
    ),
  ),
  'WriteDashManifest?': type(CmafWriteDASHManifestSchema).and(
    type('unknown').describe(
      'When set to ENABLED, a DASH MPD manifest will be generated for this output.',
    ),
  ),
  'WriteHlsManifest?': type(CmafWriteHLSManifestSchema).and(
    type('unknown').describe(
      'When set to ENABLED, an Apple HLS manifest will be generated for this output.',
    ),
  ),
  'WriteSegmentTimelineInRepresentation?': type(CmafWriteSegmentTimelineInRepresentationSchema).and(
    type('unknown').describe(
      "When you enable Precise segment duration in DASH manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
    ),
  ),
}).describe(
  'Settings related to your CMAF output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to CMAF_GROUP_SETTINGS.',
)

export type CmafGroupSettings = typeof CmafGroupSettingsSchema.infer

export const DashAdditionalManifestSchema = type({
  'ManifestNameModifier?': type(StringMin1Schema).and(
    type('unknown').describe(
      'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your DASH group is film-name.mpd. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.mpd.',
    ),
  ),
  'SelectedOutputs?': type(ListOfStringMin1Schema).and(
    type('unknown').describe(
      'Specify the outputs that you want this additional top-level manifest to reference.',
    ),
  ),
}).describe(
  'Specify the details for each additional DASH manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
)

export type DashAdditionalManifest = typeof DashAdditionalManifestSchema.infer

export const ListOfDashAdditionalManifestSchema = type(DashAdditionalManifestSchema).array()

export type ListOfDashAdditionalManifest = typeof ListOfDashAdditionalManifestSchema.infer

export const DashIsoGroupAudioChannelConfigSchemeIdUriSchema = type(
  "'MPEG_CHANNEL_CONFIGURATION' | 'DOLBY_CHANNEL_CONFIGURATION'",
).describe(
  'Use this setting only when your audio codec is a Dolby one (AC3, EAC3, or Atmos) and your downstream workflow requires that your DASH manifest use the Dolby channel configuration tag, rather than the MPEG one. For example, you might need to use this to make dynamic ad insertion work. Specify which audio channel configuration scheme ID URI MediaConvert writes in your DASH manifest. Keep the default value, MPEG channel configuration (MPEG_CHANNEL_CONFIGURATION), to have MediaConvert write this: urn:mpeg:mpegB:cicp:ChannelConfiguration. Choose Dolby channel configuration (DOLBY_CHANNEL_CONFIGURATION) to have MediaConvert write this instead: tag:dolby.com,2014:dash:audio_channel_configuration:2011.',
)

export type DashIsoGroupAudioChannelConfigSchemeIdUri =
  typeof DashIsoGroupAudioChannelConfigSchemeIdUriSchema.infer

export const DashIsoPlaybackDeviceCompatibilitySchema = type(
  "'CENC_V1' | 'UNENCRYPTED_SEI'",
).describe(
  'This setting can improve the compatibility of your output with video players on obsolete devices. It applies only to DASH H.264 outputs with DRM encryption. Choose Unencrypted SEI (UNENCRYPTED_SEI) only to correct problems with playback on older devices. Otherwise, keep the default setting CENC v1 (CENC_V1). If you choose Unencrypted SEI, for that output, the service will exclude the access unit delimiter and will leave the SEI NAL units unencrypted.',
)

export type DashIsoPlaybackDeviceCompatibility =
  typeof DashIsoPlaybackDeviceCompatibilitySchema.infer

export const StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = type('string').and(
  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
)

export type StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12 =
  typeof StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema.infer

export const ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = type(
  StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
).array()

export type ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12 =
  typeof ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema.infer

export const SpekeKeyProviderSchema = type({
  'CertificateArn?': type(StringPatternArnAwsUsGovAcmSchema).and(
    type('unknown').describe(
      "If you want your key provider to encrypt the content keys that it provides to MediaConvert, set up a certificate with a master key using AWS Certificate Manager. Specify the certificate's Amazon Resource Name (ARN) here.",
    ),
  ),
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'Specify the resource ID that your SPEKE-compliant key provider uses to identify this content.',
    ),
  ),
  'SystemIds?': type(ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema).and(
    type('unknown').describe(
      'Relates to SPEKE implementation. DRM system identifiers. DASH output groups support a max of two system ids. Other group types support one system id. See\n https://dashif.org/identifiers/content_protection/ for more details.',
    ),
  ),
  'Url?': type(StringPatternHttpsSchema).and(
    type('unknown').describe(
      'Specify the URL to the key server that your SPEKE-compliant DRM key provider uses to provide keys for encrypting your content.',
    ),
  ),
}).describe(
  'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
)

export type SpekeKeyProvider = typeof SpekeKeyProviderSchema.infer

export const DashIsoEncryptionSettingsSchema = type({
  'PlaybackDeviceCompatibility?': type(DashIsoPlaybackDeviceCompatibilitySchema).and(
    type('unknown').describe(
      'This setting can improve the compatibility of your output with video players on obsolete devices. It applies only to DASH H.264 outputs with DRM encryption. Choose Unencrypted SEI (UNENCRYPTED_SEI) only to correct problems with playback on older devices. Otherwise, keep the default setting CENC v1 (CENC_V1). If you choose Unencrypted SEI, for that output, the service will exclude the access unit delimiter and will leave the SEI NAL units unencrypted.',
    ),
  ),
  'SpekeKeyProvider?': type(SpekeKeyProviderSchema).and(
    type('unknown').describe(
      'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
    ),
  ),
}).describe('Specifies DRM settings for DASH outputs.')

export type DashIsoEncryptionSettings = typeof DashIsoEncryptionSettingsSchema.infer

export const DashIsoHbbtvComplianceSchema = type("'HBBTV_1_5' | 'NONE'").describe(
  'Supports HbbTV specification as indicated',
)

export type DashIsoHbbtvCompliance = typeof DashIsoHbbtvComplianceSchema.infer

export const DashIsoImageBasedTrickPlaySchema = type(
  "'NONE' | 'THUMBNAIL' | 'THUMBNAIL_AND_FULLFRAME' | 'ADVANCED'",
).describe(
  'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
)

export type DashIsoImageBasedTrickPlay = typeof DashIsoImageBasedTrickPlaySchema.infer

export const DashIsoIntervalCadenceSchema = type("'FOLLOW_IFRAME' | 'FOLLOW_CUSTOM'").describe(
  'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
)

export type DashIsoIntervalCadence = typeof DashIsoIntervalCadenceSchema.infer

export const IntegerMin1Max4096Schema = type('number.integer >= 1 & number.integer <= 4096')

export type IntegerMin1Max4096 = typeof IntegerMin1Max4096Schema.infer

export const DashIsoImageBasedTrickPlaySettingsSchema = type({
  'IntervalCadence?': type(DashIsoIntervalCadenceSchema).and(
    type('unknown').describe(
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
    ),
  ),
  'ThumbnailHeight?': type(IntegerMin1Max4096Schema).and(
    type('unknown').describe(
      'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
    ),
  ),
  'ThumbnailInterval?': type(DoubleMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
    ),
  ),
  'ThumbnailWidth?': type(IntegerMin8Max4096Schema).and(
    type('unknown').describe(
      'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
    ),
  ),
  'TileHeight?': type(IntegerMin1Max2048Schema).and(
    type('unknown').describe(
      'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
    ),
  ),
  'TileWidth?': type(IntegerMin1Max512Schema).and(
    type('unknown').describe(
      'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
    ),
  ),
}).describe('Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED')

export type DashIsoImageBasedTrickPlaySettings =
  typeof DashIsoImageBasedTrickPlaySettingsSchema.infer

export const DashIsoMpdManifestBandwidthTypeSchema = type("'AVERAGE' | 'MAX'").describe(
  'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
)

export type DashIsoMpdManifestBandwidthType = typeof DashIsoMpdManifestBandwidthTypeSchema.infer

export const DashIsoMpdProfileSchema = type("'MAIN_PROFILE' | 'ON_DEMAND_PROFILE'").describe(
  'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
)

export type DashIsoMpdProfile = typeof DashIsoMpdProfileSchema.infer

export const DashIsoPtsOffsetHandlingForBFramesSchema = type(
  "'ZERO_BASED' | 'MATCH_INITIAL_PTS'",
).describe(
  "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
)

export type DashIsoPtsOffsetHandlingForBFrames =
  typeof DashIsoPtsOffsetHandlingForBFramesSchema.infer

export const DashIsoSegmentControlSchema = type("'SINGLE_FILE' | 'SEGMENTED_FILES'").describe(
  'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
)

export type DashIsoSegmentControl = typeof DashIsoSegmentControlSchema.infer

export const DashIsoSegmentLengthControlSchema = type("'EXACT' | 'GOP_MULTIPLE'").describe(
  'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
)

export type DashIsoSegmentLengthControl = typeof DashIsoSegmentLengthControlSchema.infer

export const DashIsoVideoCompositionOffsetsSchema = type("'SIGNED' | 'UNSIGNED'").describe(
  'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
)

export type DashIsoVideoCompositionOffsets = typeof DashIsoVideoCompositionOffsetsSchema.infer

export const DashIsoWriteSegmentTimelineInRepresentationSchema = type(
  "'ENABLED' | 'DISABLED'",
).describe(
  "When you enable Precise segment duration in manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
)

export type DashIsoWriteSegmentTimelineInRepresentation =
  typeof DashIsoWriteSegmentTimelineInRepresentationSchema.infer

export const DashIsoGroupSettingsSchema = type({
  'AdditionalManifests?': type(ListOfDashAdditionalManifestSchema).and(
    type('unknown').describe(
      'By default, the service creates one .mpd DASH manifest for each DASH ISO output group in your job. This default manifest references every output in the output group. To create additional DASH manifests that reference a subset of the outputs in the output group, specify a list of them here.',
    ),
  ),
  'AudioChannelConfigSchemeIdUri?': type(DashIsoGroupAudioChannelConfigSchemeIdUriSchema).and(
    type('unknown').describe(
      'Use this setting only when your audio codec is a Dolby one (AC3, EAC3, or Atmos) and your downstream workflow requires that your DASH manifest use the Dolby channel configuration tag, rather than the MPEG one. For example, you might need to use this to make dynamic ad insertion work. Specify which audio channel configuration scheme ID URI MediaConvert writes in your DASH manifest. Keep the default value, MPEG channel configuration (MPEG_CHANNEL_CONFIGURATION), to have MediaConvert write this: urn:mpeg:mpegB:cicp:ChannelConfiguration. Choose Dolby channel configuration (DOLBY_CHANNEL_CONFIGURATION) to have MediaConvert write this instead: tag:dolby.com,2014:dash:audio_channel_configuration:2011.',
    ),
  ),
  'BaseUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A partial URI prefix that will be put in the manifest (.mpd) file at the top level BaseURL element. Can be used if streams are delivered from a different URL than the manifest file.',
    ),
  ),
  'DashManifestStyle?': type(DashManifestStyleSchema).and(
    type('unknown').describe(
      'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
    ),
  ),
  'Destination?': type(StringPatternS3Schema).and(
    type('unknown').describe(
      'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
    ),
  ),
  'DestinationSettings?': type(DestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings associated with the destination. Will vary based on the type of destination',
    ),
  ),
  'Encryption?': type(DashIsoEncryptionSettingsSchema).and(
    type('unknown').describe('DRM settings.'),
  ),
  'FragmentLength?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Length of fragments to generate (in seconds). Fragment length must be compatible with GOP size and Framerate. Note that fragments will end on the next keyframe after this number of seconds, so actual fragment length may be longer. When Emit Single File is checked, the fragmentation is internal to a single output file and it does not cause the creation of many output files as in other output types.',
    ),
  ),
  'HbbtvCompliance?': type(DashIsoHbbtvComplianceSchema).and(
    type('unknown').describe('Supports HbbTV specification as indicated'),
  ),
  'ImageBasedTrickPlay?': type(DashIsoImageBasedTrickPlaySchema).and(
    type('unknown').describe(
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
    ),
  ),
  'ImageBasedTrickPlaySettings?': type(DashIsoImageBasedTrickPlaySettingsSchema).and(
    type('unknown').describe(
      'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
    ),
  ),
  'MinBufferTime?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Minimum time of initially buffered media that is needed to ensure smooth playout.',
    ),
  ),
  'MinFinalSegmentLength?': type(DoubleMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
    ),
  ),
  'MpdManifestBandwidthType?': type(DashIsoMpdManifestBandwidthTypeSchema).and(
    type('unknown').describe(
      'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
    ),
  ),
  'MpdProfile?': type(DashIsoMpdProfileSchema).and(
    type('unknown').describe(
      'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
    ),
  ),
  'PtsOffsetHandlingForBFrames?': type(DashIsoPtsOffsetHandlingForBFramesSchema).and(
    type('unknown').describe(
      "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
    ),
  ),
  'SegmentControl?': type(DashIsoSegmentControlSchema).and(
    type('unknown').describe(
      'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
    ),
  ),
  'SegmentLength?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 30. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (DashIsoSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
    ),
  ),
  'SegmentLengthControl?': type(DashIsoSegmentLengthControlSchema).and(
    type('unknown').describe(
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
    ),
  ),
  'VideoCompositionOffsets?': type(DashIsoVideoCompositionOffsetsSchema).and(
    type('unknown').describe(
      'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
    ),
  ),
  'WriteSegmentTimelineInRepresentation?': type(
    DashIsoWriteSegmentTimelineInRepresentationSchema,
  ).and(
    type('unknown').describe(
      "If you get an HTTP error in the 400 range when you play back your DASH output, enable this setting and run your transcoding job again. When you enable this setting, the service writes precise segment durations in the DASH manifest. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When you don't enable this setting, the service writes approximate segment durations in your DASH manifest.",
    ),
  ),
}).describe(
  'Settings related to your DASH output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to DASH_ISO_GROUP_SETTINGS.',
)

export type DashIsoGroupSettings = typeof DashIsoGroupSettingsSchema.infer

export const FileGroupSettingsSchema = type({
  'Destination?': type(StringPatternS3Schema).and(
    type('unknown').describe(
      'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
    ),
  ),
  'DestinationSettings?': type(DestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings associated with the destination. Will vary based on the type of destination',
    ),
  ),
}).describe(
  'Settings related to your File output group. MediaConvert uses this group of settings to generate a single standalone file, rather than a streaming package. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to FILE_GROUP_SETTINGS.',
)

export type FileGroupSettings = typeof FileGroupSettingsSchema.infer

export const HlsAdMarkersSchema = type("'ELEMENTAL' | 'ELEMENTAL_SCTE35'").describe(
  'Ad marker for Apple HLS manifest.',
)

export type HlsAdMarkers = typeof HlsAdMarkersSchema.infer

export const ListOfHlsAdMarkersSchema = type(HlsAdMarkersSchema).array()

export type ListOfHlsAdMarkers = typeof ListOfHlsAdMarkersSchema.infer

export const HlsAdditionalManifestSchema = type({
  'ManifestNameModifier?': type(StringMin1Schema).and(
    type('unknown').describe(
      'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your HLS group is film-name.m3u8. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.m3u8. For HLS output groups, specify a manifestNameModifier that is different from the nameModifier of the output. The service uses the output name modifier to create unique names for the individual variant manifests.',
    ),
  ),
  'SelectedOutputs?': type(ListOfStringMin1Schema).and(
    type('unknown').describe(
      'Specify the outputs that you want this additional top-level manifest to reference.',
    ),
  ),
}).describe(
  'Specify the details for each additional HLS manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
)

export type HlsAdditionalManifest = typeof HlsAdditionalManifestSchema.infer

export const ListOfHlsAdditionalManifestSchema = type(HlsAdditionalManifestSchema).array()

export type ListOfHlsAdditionalManifest = typeof ListOfHlsAdditionalManifestSchema.infer

export const HlsAudioOnlyHeaderSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter playback issues. Keep the default value, Include (INCLUDE), to output audio-only headers. Choose Exclude (EXCLUDE) to remove the audio-only headers from your audio segments.',
)

export type HlsAudioOnlyHeader = typeof HlsAudioOnlyHeaderSchema.infer

export const HlsCaptionLanguageMappingSchema = type({
  'CaptionChannel?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe('Caption channel.'),
  ),
  'CustomLanguageCode?': type(StringMin3Max3PatternAZaZ3Schema).and(
    type('unknown').describe(
      'Specify the language for this captions channel, using the ISO 639-2 or ISO 639-3 three-letter language code',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'Specify the language, using the ISO 639-2 three-letter code listed at https://www.loc.gov/standards/iso639-2/php/code_list.php.',
    ),
  ),
  'LanguageDescription?': type(StringSchema).and(
    type('unknown').describe('Caption language description.'),
  ),
}).describe('Caption Language Mapping')

export type HlsCaptionLanguageMapping = typeof HlsCaptionLanguageMappingSchema.infer

export const ListOfHlsCaptionLanguageMappingSchema = type(HlsCaptionLanguageMappingSchema).array()

export type ListOfHlsCaptionLanguageMapping = typeof ListOfHlsCaptionLanguageMappingSchema.infer

export const HlsCaptionLanguageSettingSchema = type("'INSERT' | 'OMIT' | 'NONE'").describe(
  'Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in the manifest. Omit: Omit any CLOSED-CAPTIONS line from the manifest.',
)

export type HlsCaptionLanguageSetting = typeof HlsCaptionLanguageSettingSchema.infer

export const HlsCaptionSegmentLengthControlSchema = type(
  "'LARGE_SEGMENTS' | 'MATCH_VIDEO'",
).describe(
  'Set Caption segment length control (CaptionSegmentLengthControl) to Match video (MATCH_VIDEO) to create caption segments that align with the video segments from the first video output in this output group. For example, if the video segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default setting, Large segments (LARGE_SEGMENTS) to create caption segments that are 300 seconds long.',
)

export type HlsCaptionSegmentLengthControl = typeof HlsCaptionSegmentLengthControlSchema.infer

export const HlsClientCacheSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
)

export type HlsClientCache = typeof HlsClientCacheSchema.infer

export const HlsCodecSpecificationSchema = type("'RFC_6381' | 'RFC_4281'").describe(
  'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
)

export type HlsCodecSpecification = typeof HlsCodecSpecificationSchema.infer

export const HlsDirectoryStructureSchema = type(
  "'SINGLE_DIRECTORY' | 'SUBDIRECTORY_PER_STREAM'",
).describe('Indicates whether segments should be placed in subdirectories.')

export type HlsDirectoryStructure = typeof HlsDirectoryStructureSchema.infer

export const HlsEncryptionTypeSchema = type("'AES128' | 'SAMPLE_AES'").describe(
  "Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting 'Disabled' in the web interface also disables encryption.",
)

export type HlsEncryptionType = typeof HlsEncryptionTypeSchema.infer

export const HlsInitializationVectorInManifestSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise Initialization Vector is not in the manifest.',
)

export type HlsInitializationVectorInManifest = typeof HlsInitializationVectorInManifestSchema.infer

export const HlsOfflineEncryptedSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This allows for offline Apple HLS FairPlay content protection.',
)

export type HlsOfflineEncrypted = typeof HlsOfflineEncryptedSchema.infer

export const HlsKeyProviderTypeSchema = type("'SPEKE' | 'STATIC_KEY'").describe(
  'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
)

export type HlsKeyProviderType = typeof HlsKeyProviderTypeSchema.infer

export const HlsEncryptionSettingsSchema = type({
  'ConstantInitializationVector?': type(StringMin32Max32Pattern09aFAF32Schema).and(
    type('unknown').describe(
      'This is a 128-bit, 16-byte hex value represented by a 32-character text string. If this parameter is not set then the Initialization Vector will follow the segment number by default.',
    ),
  ),
  'EncryptionMethod?': type(HlsEncryptionTypeSchema).and(
    type('unknown').describe(
      "Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting 'Disabled' in the web interface also disables encryption.",
    ),
  ),
  'InitializationVectorInManifest?': type(HlsInitializationVectorInManifestSchema).and(
    type('unknown').describe(
      'The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise Initialization Vector is not in the manifest.',
    ),
  ),
  'OfflineEncrypted?': type(HlsOfflineEncryptedSchema).and(
    type('unknown').describe(
      'Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This allows for offline Apple HLS FairPlay content protection.',
    ),
  ),
  'SpekeKeyProvider?': type(SpekeKeyProviderSchema).and(
    type('unknown').describe(
      'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
    ),
  ),
  'StaticKeyProvider?': type(StaticKeyProviderSchema).and(
    type('unknown').describe('Use these settings to set up encryption with a static key provider.'),
  ),
  'Type?': type(HlsKeyProviderTypeSchema).and(
    type('unknown').describe(
      'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
    ),
  ),
}).describe('Settings for HLS encryption')

export type HlsEncryptionSettings = typeof HlsEncryptionSettingsSchema.infer

export const HlsImageBasedTrickPlaySchema = type(
  "'NONE' | 'THUMBNAIL' | 'THUMBNAIL_AND_FULLFRAME' | 'ADVANCED'",
).describe(
  'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
)

export type HlsImageBasedTrickPlay = typeof HlsImageBasedTrickPlaySchema.infer

export const HlsIntervalCadenceSchema = type("'FOLLOW_IFRAME' | 'FOLLOW_CUSTOM'").describe(
  'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
)

export type HlsIntervalCadence = typeof HlsIntervalCadenceSchema.infer

export const HlsImageBasedTrickPlaySettingsSchema = type({
  'IntervalCadence?': type(HlsIntervalCadenceSchema).and(
    type('unknown').describe(
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
    ),
  ),
  'ThumbnailHeight?': type(IntegerMin2Max4096Schema).and(
    type('unknown').describe(
      'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
    ),
  ),
  'ThumbnailInterval?': type(DoubleMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
    ),
  ),
  'ThumbnailWidth?': type(IntegerMin8Max4096Schema).and(
    type('unknown').describe(
      'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
    ),
  ),
  'TileHeight?': type(IntegerMin1Max2048Schema).and(
    type('unknown').describe(
      'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
    ),
  ),
  'TileWidth?': type(IntegerMin1Max512Schema).and(
    type('unknown').describe(
      'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
    ),
  ),
}).describe('Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED')

export type HlsImageBasedTrickPlaySettings = typeof HlsImageBasedTrickPlaySettingsSchema.infer

export const HlsManifestCompressionSchema = type("'GZIP' | 'NONE'").describe(
  'When set to GZIP, compresses HLS playlist.',
)

export type HlsManifestCompression = typeof HlsManifestCompressionSchema.infer

export const HlsManifestDurationFormatSchema = type("'FLOATING_POINT' | 'INTEGER'").describe(
  'Indicates whether the output manifest should use floating point values for segment duration.',
)

export type HlsManifestDurationFormat = typeof HlsManifestDurationFormatSchema.infer

export const HlsOutputSelectionSchema = type("'MANIFESTS_AND_SEGMENTS' | 'SEGMENTS_ONLY'").describe(
  'Indicates whether the .m3u8 manifest file should be generated for this HLS output group.',
)

export type HlsOutputSelection = typeof HlsOutputSelectionSchema.infer

export const HlsProgramDateTimeSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated as follows: either the program date and time are initialized using the input timecode source, or the time is initialized using the input timecode source and the date is initialized using the timestamp_offset.',
)

export type HlsProgramDateTime = typeof HlsProgramDateTimeSchema.infer

export const IntegerMin0Max3600Schema = type('number.integer >= 0 & number.integer <= 3600')

export type IntegerMin0Max3600 = typeof IntegerMin0Max3600Schema.infer

export const HlsSegmentControlSchema = type("'SINGLE_FILE' | 'SEGMENTED_FILES'").describe(
  'When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses #EXT-X-BYTERANGE tags to index segment for playback.',
)

export type HlsSegmentControl = typeof HlsSegmentControlSchema.infer

export const HlsSegmentLengthControlSchema = type("'EXACT' | 'GOP_MULTIPLE'").describe(
  'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
)

export type HlsSegmentLengthControl = typeof HlsSegmentLengthControlSchema.infer

export const HlsStreamInfResolutionSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
)

export type HlsStreamInfResolution = typeof HlsStreamInfResolutionSchema.infer

export const HlsTargetDurationCompatibilityModeSchema = type(
  "'LEGACY' | 'SPEC_COMPLIANT'",
).describe(
  'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
)

export type HlsTargetDurationCompatibilityMode =
  typeof HlsTargetDurationCompatibilityModeSchema.infer

export const HlsTimedMetadataId3FrameSchema = type("'NONE' | 'PRIV' | 'TDRL'").describe(
  'Specify the type of the ID3 frame (timedMetadataId3Frame) to use for ID3 timestamps (timedMetadataId3Period) in your output. To include ID3 timestamps: Specify PRIV (PRIV) or TDRL (TDRL) and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). To exclude ID3 timestamps: Set ID3 timestamp frame type to None (NONE).',
)

export type HlsTimedMetadataId3Frame = typeof HlsTimedMetadataId3FrameSchema.infer

export const HlsGroupSettingsSchema = type({
  'AdMarkers?': type(ListOfHlsAdMarkersSchema).and(
    type('unknown').describe(
      'Choose one or more ad marker types to decorate your Apple HLS manifest. This setting does not determine whether SCTE-35 markers appear in the outputs themselves.',
    ),
  ),
  'AdditionalManifests?': type(ListOfHlsAdditionalManifestSchema).and(
    type('unknown').describe(
      'By default, the service creates one top-level .m3u8 HLS manifest for each HLS output group in your job. This default manifest references every output in the output group. To create additional top-level manifests that reference a subset of the outputs in the output group, specify a list of them here.',
    ),
  ),
  'AudioOnlyHeader?': type(HlsAudioOnlyHeaderSchema).and(
    type('unknown').describe(
      'Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter playback issues. Keep the default value, Include (INCLUDE), to output audio-only headers. Choose Exclude (EXCLUDE) to remove the audio-only headers from your audio segments.',
    ),
  ),
  'BaseUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
    ),
  ),
  'CaptionLanguageMappings?': type(ListOfHlsCaptionLanguageMappingSchema).and(
    type('unknown').describe('Language to be used on Caption outputs'),
  ),
  'CaptionLanguageSetting?': type(HlsCaptionLanguageSettingSchema).and(
    type('unknown').describe(
      'Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in the manifest. Omit: Omit any CLOSED-CAPTIONS line from the manifest.',
    ),
  ),
  'CaptionSegmentLengthControl?': type(HlsCaptionSegmentLengthControlSchema).and(
    type('unknown').describe(
      'Set Caption segment length control (CaptionSegmentLengthControl) to Match video (MATCH_VIDEO) to create caption segments that align with the video segments from the first video output in this output group. For example, if the video segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default setting, Large segments (LARGE_SEGMENTS) to create caption segments that are 300 seconds long.',
    ),
  ),
  'ClientCache?': type(HlsClientCacheSchema).and(
    type('unknown').describe(
      'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
    ),
  ),
  'CodecSpecification?': type(HlsCodecSpecificationSchema).and(
    type('unknown').describe(
      'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
    ),
  ),
  'Destination?': type(StringPatternS3Schema).and(
    type('unknown').describe(
      'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
    ),
  ),
  'DestinationSettings?': type(DestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings associated with the destination. Will vary based on the type of destination',
    ),
  ),
  'DirectoryStructure?': type(HlsDirectoryStructureSchema).and(
    type('unknown').describe('Indicates whether segments should be placed in subdirectories.'),
  ),
  'Encryption?': type(HlsEncryptionSettingsSchema).and(type('unknown').describe('DRM settings.')),
  'ImageBasedTrickPlay?': type(HlsImageBasedTrickPlaySchema).and(
    type('unknown').describe(
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
    ),
  ),
  'ImageBasedTrickPlaySettings?': type(HlsImageBasedTrickPlaySettingsSchema).and(
    type('unknown').describe(
      'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
    ),
  ),
  'ManifestCompression?': type(HlsManifestCompressionSchema).and(
    type('unknown').describe('When set to GZIP, compresses HLS playlist.'),
  ),
  'ManifestDurationFormat?': type(HlsManifestDurationFormatSchema).and(
    type('unknown').describe(
      'Indicates whether the output manifest should use floating point values for segment duration.',
    ),
  ),
  'MinFinalSegmentLength?': type(DoubleMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
    ),
  ),
  'MinSegmentLength?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'When set, Minimum Segment Size is enforced by looking ahead and back within the specified range for a nearby avail and extending the segment size if needed.',
    ),
  ),
  'OutputSelection?': type(HlsOutputSelectionSchema).and(
    type('unknown').describe(
      'Indicates whether the .m3u8 manifest file should be generated for this HLS output group.',
    ),
  ),
  'ProgramDateTime?': type(HlsProgramDateTimeSchema).and(
    type('unknown').describe(
      'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated as follows: either the program date and time are initialized using the input timecode source, or the time is initialized using the input timecode source and the date is initialized using the timestamp_offset.',
    ),
  ),
  'ProgramDateTimePeriod?': type(IntegerMin0Max3600Schema).and(
    type('unknown').describe('Period of insertion of EXT-X-PROGRAM-DATE-TIME entry, in seconds.'),
  ),
  'SegmentControl?': type(HlsSegmentControlSchema).and(
    type('unknown').describe(
      'When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses #EXT-X-BYTERANGE tags to index segment for playback.',
    ),
  ),
  'SegmentLength?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 10. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (HlsSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
    ),
  ),
  'SegmentLengthControl?': type(HlsSegmentLengthControlSchema).and(
    type('unknown').describe(
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
    ),
  ),
  'SegmentsPerSubdirectory?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Number of segments to write to a subdirectory before starting a new one. directoryStructure must be SINGLE_DIRECTORY for this setting to have an effect.',
    ),
  ),
  'StreamInfResolution?': type(HlsStreamInfResolutionSchema).and(
    type('unknown').describe(
      'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
    ),
  ),
  'TargetDurationCompatibilityMode?': type(HlsTargetDurationCompatibilityModeSchema).and(
    type('unknown').describe(
      'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
    ),
  ),
  'TimedMetadataId3Frame?': type(HlsTimedMetadataId3FrameSchema).and(
    type('unknown').describe(
      'Specify the type of the ID3 frame (timedMetadataId3Frame) to use for ID3 timestamps (timedMetadataId3Period) in your output. To include ID3 timestamps: Specify PRIV (PRIV) or TDRL (TDRL) and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). To exclude ID3 timestamps: Set ID3 timestamp frame type to None (NONE).',
    ),
  ),
  'TimedMetadataId3Period?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the interval in seconds to write ID3 timestamps in your output. The first timestamp starts at the output timecode and date, and increases incrementally with each ID3 timestamp. To use the default interval of 10 seconds: Leave blank. To include this metadata in your output: Set ID3 timestamp frame type (timedMetadataId3Frame) to PRIV (PRIV) or TDRL (TDRL), and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
    ),
  ),
  'TimestampDeltaMilliseconds?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      'Provides an extra millisecond delta offset to fine tune the timestamps.',
    ),
  ),
}).describe(
  'Settings related to your HLS output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to HLS_GROUP_SETTINGS.',
)

export type HlsGroupSettings = typeof HlsGroupSettingsSchema.infer

export const MsSmoothAdditionalManifestSchema = type({
  'ManifestNameModifier?': type(StringMin1Schema).and(
    type('unknown').describe(
      'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your Microsoft Smooth group is film-name.ismv. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.ismv.',
    ),
  ),
  'SelectedOutputs?': type(ListOfStringMin1Schema).and(
    type('unknown').describe(
      'Specify the outputs that you want this additional top-level manifest to reference.',
    ),
  ),
}).describe(
  'Specify the details for each additional Microsoft Smooth Streaming manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
)

export type MsSmoothAdditionalManifest = typeof MsSmoothAdditionalManifestSchema.infer

export const ListOfMsSmoothAdditionalManifestSchema = type(MsSmoothAdditionalManifestSchema).array()

export type ListOfMsSmoothAdditionalManifest = typeof ListOfMsSmoothAdditionalManifestSchema.infer

export const MsSmoothAudioDeduplicationSchema = type(
  "'COMBINE_DUPLICATE_STREAMS' | 'NONE'",
).describe(
  'COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth output group into a single audio stream.',
)

export type MsSmoothAudioDeduplication = typeof MsSmoothAudioDeduplicationSchema.infer

export const MsSmoothEncryptionSettingsSchema = type({
  'SpekeKeyProvider?': type(SpekeKeyProviderSchema).and(
    type('unknown').describe(
      'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
    ),
  ),
}).describe(
  'If you are using DRM, set DRM System (MsSmoothEncryptionSettings) to specify the value SpekeKeyProvider.',
)

export type MsSmoothEncryptionSettings = typeof MsSmoothEncryptionSettingsSchema.infer

export const MsSmoothFragmentLengthControlSchema = type("'EXACT' | 'GOP_MULTIPLE'").describe(
  'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
)

export type MsSmoothFragmentLengthControl = typeof MsSmoothFragmentLengthControlSchema.infer

export const MsSmoothManifestEncodingSchema = type("'UTF8' | 'UTF16'").describe(
  'Use Manifest encoding (MsSmoothManifestEncoding) to specify the encoding format for the server and client manifest. Valid options are utf8 and utf16.',
)

export type MsSmoothManifestEncoding = typeof MsSmoothManifestEncodingSchema.infer

export const MsSmoothGroupSettingsSchema = type({
  'AdditionalManifests?': type(ListOfMsSmoothAdditionalManifestSchema).and(
    type('unknown').describe(
      'By default, the service creates one .ism Microsoft Smooth Streaming manifest for each Microsoft Smooth Streaming output group in your job. This default manifest references every output in the output group. To create additional manifests that reference a subset of the outputs in the output group, specify a list of them here.',
    ),
  ),
  'AudioDeduplication?': type(MsSmoothAudioDeduplicationSchema).and(
    type('unknown').describe(
      'COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth output group into a single audio stream.',
    ),
  ),
  'Destination?': type(StringPatternS3Schema).and(
    type('unknown').describe(
      'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
    ),
  ),
  'DestinationSettings?': type(DestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings associated with the destination. Will vary based on the type of destination',
    ),
  ),
  'Encryption?': type(MsSmoothEncryptionSettingsSchema).and(
    type('unknown').describe(
      'If you are using DRM, set DRM System (MsSmoothEncryptionSettings) to specify the value SpekeKeyProvider.',
    ),
  ),
  'FragmentLength?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
    ),
  ),
  'FragmentLengthControl?': type(MsSmoothFragmentLengthControlSchema).and(
    type('unknown').describe(
      'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
    ),
  ),
  'ManifestEncoding?': type(MsSmoothManifestEncodingSchema).and(
    type('unknown').describe(
      'Use Manifest encoding (MsSmoothManifestEncoding) to specify the encoding format for the server and client manifest. Valid options are utf8 and utf16.',
    ),
  ),
}).describe(
  'Settings related to your Microsoft Smooth Streaming output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to MS_SMOOTH_GROUP_SETTINGS.',
)

export type MsSmoothGroupSettings = typeof MsSmoothGroupSettingsSchema.infer

export const OutputGroupTypeSchema = type(
  "'HLS_GROUP_SETTINGS' | 'DASH_ISO_GROUP_SETTINGS' | 'FILE_GROUP_SETTINGS' | 'MS_SMOOTH_GROUP_SETTINGS' | 'CMAF_GROUP_SETTINGS'",
).describe(
  'Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF)',
)

export type OutputGroupType = typeof OutputGroupTypeSchema.infer

export const OutputGroupSettingsSchema = type({
  'CmafGroupSettings?': type(CmafGroupSettingsSchema).and(
    type('unknown').describe(
      'Settings related to your CMAF output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to CMAF_GROUP_SETTINGS.',
    ),
  ),
  'DashIsoGroupSettings?': type(DashIsoGroupSettingsSchema).and(
    type('unknown').describe(
      'Settings related to your DASH output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to DASH_ISO_GROUP_SETTINGS.',
    ),
  ),
  'FileGroupSettings?': type(FileGroupSettingsSchema).and(
    type('unknown').describe(
      'Settings related to your File output group. MediaConvert uses this group of settings to generate a single standalone file, rather than a streaming package. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to FILE_GROUP_SETTINGS.',
    ),
  ),
  'HlsGroupSettings?': type(HlsGroupSettingsSchema).and(
    type('unknown').describe(
      'Settings related to your HLS output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to HLS_GROUP_SETTINGS.',
    ),
  ),
  'MsSmoothGroupSettings?': type(MsSmoothGroupSettingsSchema).and(
    type('unknown').describe(
      'Settings related to your Microsoft Smooth Streaming output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to MS_SMOOTH_GROUP_SETTINGS.',
    ),
  ),
  'Type?': type(OutputGroupTypeSchema).and(
    type('unknown').describe(
      'Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF)',
    ),
  ),
}).describe('Output Group settings, including type')

export type OutputGroupSettings = typeof OutputGroupSettingsSchema.infer

export const AudioChannelTagSchema = type(
  "'L' | 'R' | 'C' | 'LFE' | 'LS' | 'RS' | 'LC' | 'RC' | 'CS' | 'LSD' | 'RSD' | 'TCS' | 'VHL' | 'VHC' | 'VHR'",
).describe(
  'You can add a tag for this mono-channel audio track to mimic its placement in a multi-channel layout. For example, if this track is the left surround channel, choose Left surround (LS).',
)

export type AudioChannelTag = typeof AudioChannelTagSchema.infer

export const AudioChannelTaggingSettingsSchema = type({
  'ChannelTag?': type(AudioChannelTagSchema).and(
    type('unknown').describe(
      'You can add a tag for this mono-channel audio track to mimic its placement in a multi-channel layout. For example, if this track is the left surround channel, choose Left surround (LS).',
    ),
  ),
}).describe(
  "When you mimic a multi-channel audio layout with multiple mono-channel tracks, you can tag each channel layout manually. For example, you would tag the tracks that contain your left, right, and center audio with Left (L), Right (R), and Center (C), respectively. When you don't specify a value, MediaConvert labels your track as Center (C) by default. To use audio layout tagging, your output must be in a QuickTime (.mov) container; your audio codec must be AAC, WAV, or AIFF; and you must set up your audio track to have only one channel.",
)

export type AudioChannelTaggingSettings = typeof AudioChannelTaggingSettingsSchema.infer

export const AudioNormalizationAlgorithmSchema = type(
  "'ITU_BS_1770_1' | 'ITU_BS_1770_2' | 'ITU_BS_1770_3' | 'ITU_BS_1770_4'",
).describe(
  'Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness. A measurement of ungated average loudness for an entire piece of content, suitable for measurement of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio channels. ITU-R BS.1770-2: Gated loudness. A measurement of gated average loudness compliant with the requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified peak. The same loudness measurement algorithm as 1770-2, with an updated true peak measurement. ITU-R BS.1770-4: Higher channel count. Allows for more audio channels than the other algorithms, including configurations such as 7.1.',
)

export type AudioNormalizationAlgorithm = typeof AudioNormalizationAlgorithmSchema.infer

export const AudioNormalizationAlgorithmControlSchema = type(
  "'CORRECT_AUDIO' | 'MEASURE_ONLY'",
).describe(
  'When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio will be measured but not adjusted.',
)

export type AudioNormalizationAlgorithmControl =
  typeof AudioNormalizationAlgorithmControlSchema.infer

export const IntegerMinNegative70Max0Schema = type('number.integer >= -70 & number.integer <= 0')

export type IntegerMinNegative70Max0 = typeof IntegerMinNegative70Max0Schema.infer

export const AudioNormalizationLoudnessLoggingSchema = type("'LOG' | 'DONT_LOG'").describe(
  "If set to LOG, log each output's audio track loudness to a CSV file.",
)

export type AudioNormalizationLoudnessLogging = typeof AudioNormalizationLoudnessLoggingSchema.infer

export const AudioNormalizationPeakCalculationSchema = type("'TRUE_PEAK' | 'NONE'").describe(
  "If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness.",
)

export type AudioNormalizationPeakCalculation = typeof AudioNormalizationPeakCalculationSchema.infer

export const DoubleMinNegative59Max0Schema = type('number')

export type DoubleMinNegative59Max0 = typeof DoubleMinNegative59Max0Schema.infer

export const DoubleMinNegative20Max0Schema = type('number')

export type DoubleMinNegative20Max0 = typeof DoubleMinNegative20Max0Schema.infer

export const AudioNormalizationSettingsSchema = type({
  'Algorithm?': type(AudioNormalizationAlgorithmSchema).and(
    type('unknown').describe(
      'Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness. A measurement of ungated average loudness for an entire piece of content, suitable for measurement of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio channels. ITU-R BS.1770-2: Gated loudness. A measurement of gated average loudness compliant with the requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified peak. The same loudness measurement algorithm as 1770-2, with an updated true peak measurement. ITU-R BS.1770-4: Higher channel count. Allows for more audio channels than the other algorithms, including configurations such as 7.1.',
    ),
  ),
  'AlgorithmControl?': type(AudioNormalizationAlgorithmControlSchema).and(
    type('unknown').describe(
      'When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio will be measured but not adjusted.',
    ),
  ),
  'CorrectionGateLevel?': type(IntegerMinNegative70Max0Schema).and(
    type('unknown').describe(
      'Content measuring above this level will be corrected to the target level. Content measuring below this level will not be corrected.',
    ),
  ),
  'LoudnessLogging?': type(AudioNormalizationLoudnessLoggingSchema).and(
    type('unknown').describe(
      "If set to LOG, log each output's audio track loudness to a CSV file.",
    ),
  ),
  'PeakCalculation?': type(AudioNormalizationPeakCalculationSchema).and(
    type('unknown').describe(
      "If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness.",
    ),
  ),
  'TargetLkfs?': type(DoubleMinNegative59Max0Schema).and(
    type('unknown').describe(
      "When you use Audio normalization (AudioNormalizationSettings), optionally use this setting to specify a target loudness. If you don't specify a value here, the encoder chooses a value for you, based on the algorithm that you choose for Algorithm (algorithm). If you choose algorithm 1770-1, the encoder will choose -24 LKFS; otherwise, the encoder will choose -23 LKFS.",
    ),
  ),
  'TruePeakLimiterThreshold?': type(DoubleMinNegative20Max0Schema).and(
    type('unknown').describe(
      'Specify the True-peak limiter threshold in decibels relative to full scale (dBFS). The peak inter-audio sample loudness in your output will be limited to the value that you specify, without affecting the overall target LKFS. Enter a value from 0 to -20. Leave blank to use the default value 0.',
    ),
  ),
}).describe(
  'Advanced audio normalization settings. Ignore these settings unless you need to comply with a loudness standard.',
)

export type AudioNormalizationSettings = typeof AudioNormalizationSettingsSchema.infer

export const IntegerMin0Max255Schema = type('number.integer >= 0 & number.integer <= 255')

export type IntegerMin0Max255 = typeof IntegerMin0Max255Schema.infer

export const AudioTypeControlSchema = type("'FOLLOW_INPUT' | 'USE_CONFIGURED'").describe(
  'When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is passed through to the output. If the input contains no ISO 639 audio_type, the value in Audio Type is included in the output. Otherwise the value in Audio Type is included in the output. Note that this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to BROADCASTER_MIXED_AD.',
)

export type AudioTypeControl = typeof AudioTypeControlSchema.infer

export const AacAudioDescriptionBroadcasterMixSchema = type(
  "'BROADCASTER_MIXED_AD' | 'NORMAL'",
).describe(
  'Choose BROADCASTER_MIXED_AD when the input contains pre-mixed main audio + audio description (AD) as a stereo pair. The value for AudioType will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. When you choose BROADCASTER_MIXED_AD, the encoder ignores any values you provide in AudioType and FollowInputAudioType. Choose NORMAL when the input does not contain pre-mixed audio + audio description (AD). In this case, the encoder will use any values you provide for AudioType and FollowInputAudioType.',
)

export type AacAudioDescriptionBroadcasterMix = typeof AacAudioDescriptionBroadcasterMixSchema.infer

export const IntegerMin6000Max1024000Schema = type(
  'number.integer >= 6000 & number.integer <= 1024000',
)

export type IntegerMin6000Max1024000 = typeof IntegerMin6000Max1024000Schema.infer

export const AacCodecProfileSchema = type("'LC' | 'HEV1' | 'HEV2'").describe('AAC Profile.')

export type AacCodecProfile = typeof AacCodecProfileSchema.infer

export const AacCodingModeSchema = type(
  "'AD_RECEIVER_MIX' | 'CODING_MODE_1_0' | 'CODING_MODE_1_1' | 'CODING_MODE_2_0' | 'CODING_MODE_5_1'",
).describe(
  'The Coding mode that you specify determines the number of audio channels and the audio channel layout metadata in your AAC output. Valid coding modes depend on the Rate control mode and Profile that you select. The following list shows the number of audio channels and channel layout for each coding mode. * 1.0 Audio Description (Receiver Mix): One channel, C. Includes audio description data from your stereo input. For more information see ETSI TS 101 154 Annex E. * 1.0 Mono: One channel, C. * 2.0 Stereo: Two channels, L, R. * 5.1 Surround: Five channels, C, L, R, Ls, Rs, LFE.',
)

export type AacCodingMode = typeof AacCodingModeSchema.infer

export const AacRateControlModeSchema = type("'CBR' | 'VBR'").describe('Rate Control Mode.')

export type AacRateControlMode = typeof AacRateControlModeSchema.infer

export const AacRawFormatSchema = type("'LATM_LOAS' | 'NONE'").describe(
  'Enables LATM/LOAS AAC output. Note that if you use LATM/LOAS AAC in an output, you must choose "No container" for the output container.',
)

export type AacRawFormat = typeof AacRawFormatSchema.infer

export const IntegerMin8000Max96000Schema = type('number.integer >= 8000 & number.integer <= 96000')

export type IntegerMin8000Max96000 = typeof IntegerMin8000Max96000Schema.infer

export const AacSpecificationSchema = type("'MPEG2' | 'MPEG4'").describe(
  'Use MPEG-2 AAC instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
)

export type AacSpecification = typeof AacSpecificationSchema.infer

export const AacVbrQualitySchema = type("'LOW' | 'MEDIUM_LOW' | 'MEDIUM_HIGH' | 'HIGH'").describe(
  'VBR Quality Level - Only used if rate_control_mode is VBR.',
)

export type AacVbrQuality = typeof AacVbrQualitySchema.infer

export const AacSettingsSchema = type({
  'AudioDescriptionBroadcasterMix?': type(AacAudioDescriptionBroadcasterMixSchema).and(
    type('unknown').describe(
      'Choose BROADCASTER_MIXED_AD when the input contains pre-mixed main audio + audio description (AD) as a stereo pair. The value for AudioType will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. When you choose BROADCASTER_MIXED_AD, the encoder ignores any values you provide in AudioType and FollowInputAudioType. Choose NORMAL when the input does not contain pre-mixed audio + audio description (AD). In this case, the encoder will use any values you provide for AudioType and FollowInputAudioType.',
    ),
  ),
  'Bitrate?': type(IntegerMin6000Max1024000Schema).and(
    type('unknown').describe(
      'Specify the average bitrate in bits per second. The set of valid values for this setting is: 6000, 8000, 10000, 12000, 14000, 16000, 20000, 24000, 28000, 32000, 40000, 48000, 56000, 64000, 80000, 96000, 112000, 128000, 160000, 192000, 224000, 256000, 288000, 320000, 384000, 448000, 512000, 576000, 640000, 768000, 896000, 1024000. The value you set is also constrained by the values that you choose for Profile (codecProfile), Bitrate control mode (codingMode), and Sample rate (sampleRate). Default values depend on Bitrate control mode and Profile.',
    ),
  ),
  'CodecProfile?': type(AacCodecProfileSchema).and(type('unknown').describe('AAC Profile.')),
  'CodingMode?': type(AacCodingModeSchema).and(
    type('unknown').describe(
      'The Coding mode that you specify determines the number of audio channels and the audio channel layout metadata in your AAC output. Valid coding modes depend on the Rate control mode and Profile that you select. The following list shows the number of audio channels and channel layout for each coding mode. * 1.0 Audio Description (Receiver Mix): One channel, C. Includes audio description data from your stereo input. For more information see ETSI TS 101 154 Annex E. * 1.0 Mono: One channel, C. * 2.0 Stereo: Two channels, L, R. * 5.1 Surround: Five channels, C, L, R, Ls, Rs, LFE.',
    ),
  ),
  'RateControlMode?': type(AacRateControlModeSchema).and(
    type('unknown').describe('Rate Control Mode.'),
  ),
  'RawFormat?': type(AacRawFormatSchema).and(
    type('unknown').describe(
      'Enables LATM/LOAS AAC output. Note that if you use LATM/LOAS AAC in an output, you must choose "No container" for the output container.',
    ),
  ),
  'SampleRate?': type(IntegerMin8000Max96000Schema).and(
    type('unknown').describe(
      'Specify the Sample rate in Hz. Valid sample rates depend on the Profile and Coding mode that you select. The following list shows valid sample rates for each Profile and Coding mode. * LC Profile, Coding mode 1.0, 2.0, and Receiver Mix: 8000, 12000, 16000, 22050, 24000, 32000, 44100, 48000, 88200, 96000. * LC Profile, Coding mode 5.1: 32000, 44100, 48000, 96000. * HEV1 Profile, Coding mode 1.0 and Receiver Mix: 22050, 24000, 32000, 44100, 48000. * HEV1 Profile, Coding mode 2.0 and 5.1: 32000, 44100, 48000, 96000. * HEV2 Profile, Coding mode 2.0: 22050, 24000, 32000, 44100, 48000.',
    ),
  ),
  'Specification?': type(AacSpecificationSchema).and(
    type('unknown').describe(
      'Use MPEG-2 AAC instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
    ),
  ),
  'VbrQuality?': type(AacVbrQualitySchema).and(
    type('unknown').describe('VBR Quality Level - Only used if rate_control_mode is VBR.'),
  ),
}).describe(
  'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AAC. The service accepts one of two mutually exclusive groups of AAC settings--VBR and CBR. To select one of these modes, set the value of Bitrate control mode (rateControlMode) to "VBR" or "CBR". In VBR mode, you control the audio quality with the setting VBR quality (vbrQuality). In CBR mode, you use the setting Bitrate (bitrate). Defaults and valid values depend on the rate control mode.',
)

export type AacSettings = typeof AacSettingsSchema.infer

export const IntegerMin64000Max640000Schema = type(
  'number.integer >= 64000 & number.integer <= 640000',
)

export type IntegerMin64000Max640000 = typeof IntegerMin64000Max640000Schema.infer

export const Ac3BitstreamModeSchema = type(
  "'COMPLETE_MAIN' | 'COMMENTARY' | 'DIALOGUE' | 'EMERGENCY' | 'HEARING_IMPAIRED' | 'MUSIC_AND_EFFECTS' | 'VISUALLY_IMPAIRED' | 'VOICE_OVER'",
).describe(
  'Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information about the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
)

export type Ac3BitstreamMode = typeof Ac3BitstreamModeSchema.infer

export const Ac3CodingModeSchema = type(
  "'CODING_MODE_1_0' | 'CODING_MODE_1_1' | 'CODING_MODE_2_0' | 'CODING_MODE_3_2_LFE'",
).describe('Dolby Digital coding mode. Determines number of channels.')

export type Ac3CodingMode = typeof Ac3CodingModeSchema.infer

export const IntegerMin1Max31Schema = type('number.integer >= 1 & number.integer <= 31')

export type IntegerMin1Max31 = typeof IntegerMin1Max31Schema.infer

export const Ac3DynamicRangeCompressionLineSchema = type(
  "'FILM_STANDARD' | 'FILM_LIGHT' | 'MUSIC_STANDARD' | 'MUSIC_LIGHT' | 'SPEECH' | 'NONE'",
).describe(
  'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
)

export type Ac3DynamicRangeCompressionLine = typeof Ac3DynamicRangeCompressionLineSchema.infer

export const Ac3DynamicRangeCompressionProfileSchema = type("'FILM_STANDARD' | 'NONE'").describe(
  "When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we recommend that you use the mode-specific settings instead of Dynamic range compression profile (DynamicRangeCompressionProfile). The mode-specific settings are Dynamic range compression profile, line mode (dynamicRangeCompressionLine) and Dynamic range compression profile, RF mode (dynamicRangeCompressionRf). Note that when you specify values for all three settings, MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you do use this setting instead of the mode-specific settings, choose None (NONE) to leave out DRC signaling. Keep the default Film standard (FILM_STANDARD) to set the profile to Dolby's film standard profile for all operating modes.",
)

export type Ac3DynamicRangeCompressionProfile = typeof Ac3DynamicRangeCompressionProfileSchema.infer

export const Ac3DynamicRangeCompressionRfSchema = type(
  "'FILM_STANDARD' | 'FILM_LIGHT' | 'MUSIC_STANDARD' | 'MUSIC_LIGHT' | 'SPEECH' | 'NONE'",
).describe(
  'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
)

export type Ac3DynamicRangeCompressionRf = typeof Ac3DynamicRangeCompressionRfSchema.infer

export const Ac3LfeFilterSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
)

export type Ac3LfeFilter = typeof Ac3LfeFilterSchema.infer

export const Ac3MetadataControlSchema = type("'FOLLOW_INPUT' | 'USE_CONFIGURED'").describe(
  'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
)

export type Ac3MetadataControl = typeof Ac3MetadataControlSchema.infer

export const IntegerMin48000Max48000Schema = type(
  'number.integer >= 48000 & number.integer <= 48000',
)

export type IntegerMin48000Max48000 = typeof IntegerMin48000Max48000Schema.infer

export const Ac3SettingsSchema = type({
  'Bitrate?': type(IntegerMin64000Max640000Schema).and(
    type('unknown').describe(
      'Specify the average bitrate in bits per second. The bitrate that you specify must be a multiple of 8000 within the allowed minimum and maximum values. Leave blank to use the default bitrate for the coding mode you select according ETSI TS 102 366. Valid bitrates for coding mode 1/0: Default: 96000. Minimum: 64000. Maximum: 128000. Valid bitrates for coding mode 1/1: Default: 192000. Minimum: 128000. Maximum: 384000. Valid bitrates for coding mode 2/0: Default: 192000. Minimum: 128000. Maximum: 384000. Valid bitrates for coding mode 3/2 with FLE: Default: 384000. Minimum: 384000. Maximum: 640000.',
    ),
  ),
  'BitstreamMode?': type(Ac3BitstreamModeSchema).and(
    type('unknown').describe(
      'Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information about the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
    ),
  ),
  'CodingMode?': type(Ac3CodingModeSchema).and(
    type('unknown').describe('Dolby Digital coding mode. Determines number of channels.'),
  ),
  'Dialnorm?': type(IntegerMin1Max31Schema).and(
    type('unknown').describe(
      'Sets the dialnorm for the output. If blank and input audio is Dolby Digital, dialnorm will be passed through.',
    ),
  ),
  'DynamicRangeCompressionLine?': type(Ac3DynamicRangeCompressionLineSchema).and(
    type('unknown').describe(
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    ),
  ),
  'DynamicRangeCompressionProfile?': type(Ac3DynamicRangeCompressionProfileSchema).and(
    type('unknown').describe(
      "When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we recommend that you use the mode-specific settings instead of Dynamic range compression profile (DynamicRangeCompressionProfile). The mode-specific settings are Dynamic range compression profile, line mode (dynamicRangeCompressionLine) and Dynamic range compression profile, RF mode (dynamicRangeCompressionRf). Note that when you specify values for all three settings, MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you do use this setting instead of the mode-specific settings, choose None (NONE) to leave out DRC signaling. Keep the default Film standard (FILM_STANDARD) to set the profile to Dolby's film standard profile for all operating modes.",
    ),
  ),
  'DynamicRangeCompressionRf?': type(Ac3DynamicRangeCompressionRfSchema).and(
    type('unknown').describe(
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    ),
  ),
  'LfeFilter?': type(Ac3LfeFilterSchema).and(
    type('unknown').describe(
      'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
    ),
  ),
  'MetadataControl?': type(Ac3MetadataControlSchema).and(
    type('unknown').describe(
      'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
    ),
  ),
  'SampleRate?': type(IntegerMin48000Max48000Schema).and(
    type('unknown').describe('This value is always 48000. It represents the sample rate in Hz.'),
  ),
}).describe(
  'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AC3.',
)

export type Ac3Settings = typeof Ac3SettingsSchema.infer

export const IntegerMin16Max24Schema = type('number.integer >= 16 & number.integer <= 24')

export type IntegerMin16Max24 = typeof IntegerMin16Max24Schema.infer

export const IntegerMin8000Max192000Schema = type(
  'number.integer >= 8000 & number.integer <= 192000',
)

export type IntegerMin8000Max192000 = typeof IntegerMin8000Max192000Schema.infer

export const AiffSettingsSchema = type({
  'BitDepth?': type(IntegerMin16Max24Schema).and(
    type('unknown').describe(
      'Specify Bit depth (BitDepth), in bits per sample, to choose the encoding quality for this audio track.',
    ),
  ),
  'Channels?': type(IntegerMin1Max64Schema).and(
    type('unknown').describe(
      'Specify the number of channels in this output audio track. Valid values are 1 and even numbers up to 64. For example, 1, 2, 4, 6, and so on, up to 64.',
    ),
  ),
  'SampleRate?': type(IntegerMin8000Max192000Schema).and(
    type('unknown').describe('Sample rate in hz.'),
  ),
}).describe(
  'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AIFF.',
)

export type AiffSettings = typeof AiffSettingsSchema.infer

export const AudioCodecSchema = type(
  "'AAC' | 'MP2' | 'MP3' | 'WAV' | 'AIFF' | 'AC3' | 'EAC3' | 'EAC3_ATMOS' | 'VORBIS' | 'OPUS' | 'PASSTHROUGH'",
).describe(
  "Choose the audio codec for this output. Note that the option Dolby Digital passthrough (PASSTHROUGH) applies only to Dolby Digital and Dolby Digital Plus audio inputs. Make sure that you choose a codec that's supported with your output container: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio For audio-only outputs, make sure that both your input audio codec and your output audio codec are supported for audio-only workflows. For more information, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers-input.html#reference-codecs-containers-input-audio-only and https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#audio-only-output",
)

export type AudioCodec = typeof AudioCodecSchema.infer

export const IntegerMin384000Max1024000Schema = type(
  'number.integer >= 384000 & number.integer <= 1024000',
)

export type IntegerMin384000Max1024000 = typeof IntegerMin384000Max1024000Schema.infer

export const Eac3AtmosBitstreamModeSchema = type("'COMPLETE_MAIN'").describe(
  'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
)

export type Eac3AtmosBitstreamMode = typeof Eac3AtmosBitstreamModeSchema.infer

export const Eac3AtmosCodingModeSchema = type(
  "'CODING_MODE_AUTO' | 'CODING_MODE_5_1_4' | 'CODING_MODE_7_1_4' | 'CODING_MODE_9_1_6'",
).describe('The coding mode for Dolby Digital Plus JOC (Atmos).')

export type Eac3AtmosCodingMode = typeof Eac3AtmosCodingModeSchema.infer

export const Eac3AtmosDialogueIntelligenceSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis.',
)

export type Eac3AtmosDialogueIntelligence = typeof Eac3AtmosDialogueIntelligenceSchema.infer

export const Eac3AtmosDownmixControlSchema = type(
  "'SPECIFIED' | 'INITIALIZE_FROM_SOURCE'",
).describe(
  "Specify whether MediaConvert should use any downmix metadata from your input file. Keep the default value, Custom (SPECIFIED) to provide downmix values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your downmix values: Left only/Right only surround (LoRoSurroundMixLevel), Left total/Right total surround (LtRtSurroundMixLevel), Left total/Right total center (LtRtCenterMixLevel), Left only/Right only center (LoRoCenterMixLevel), and Stereo downmix (StereoDownmix). When you keep Custom (SPECIFIED) for Downmix control (DownmixControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
)

export type Eac3AtmosDownmixControl = typeof Eac3AtmosDownmixControlSchema.infer

export const Eac3AtmosDynamicRangeCompressionLineSchema = type(
  "'NONE' | 'FILM_STANDARD' | 'FILM_LIGHT' | 'MUSIC_STANDARD' | 'MUSIC_LIGHT' | 'SPEECH'",
).describe(
  'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the line operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression line (DynamicRangeCompressionLine). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
)

export type Eac3AtmosDynamicRangeCompressionLine =
  typeof Eac3AtmosDynamicRangeCompressionLineSchema.infer

export const Eac3AtmosDynamicRangeCompressionRfSchema = type(
  "'NONE' | 'FILM_STANDARD' | 'FILM_LIGHT' | 'MUSIC_STANDARD' | 'MUSIC_LIGHT' | 'SPEECH'",
).describe(
  'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the RF operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression RF (DynamicRangeCompressionRf). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
)

export type Eac3AtmosDynamicRangeCompressionRf =
  typeof Eac3AtmosDynamicRangeCompressionRfSchema.infer

export const Eac3AtmosDynamicRangeControlSchema = type(
  "'SPECIFIED' | 'INITIALIZE_FROM_SOURCE'",
).describe(
  "Specify whether MediaConvert should use any dynamic range control metadata from your input file. Keep the default value, Custom (SPECIFIED), to provide dynamic range control values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your dynamic range control values: Dynamic range compression line (DynamicRangeCompressionLine) and Dynamic range compression RF (DynamicRangeCompressionRf). When you keep the value Custom (SPECIFIED) for Dynamic range control (DynamicRangeControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
)

export type Eac3AtmosDynamicRangeControl = typeof Eac3AtmosDynamicRangeControlSchema.infer

export const DoubleMinNegative6Max3Schema = type('number')

export type DoubleMinNegative6Max3 = typeof DoubleMinNegative6Max3Schema.infer

export const DoubleMinNegative60MaxNegative1Schema = type('number')

export type DoubleMinNegative60MaxNegative1 = typeof DoubleMinNegative60MaxNegative1Schema.infer

export const Eac3AtmosMeteringModeSchema = type(
  "'LEQ_A' | 'ITU_BS_1770_1' | 'ITU_BS_1770_2' | 'ITU_BS_1770_3' | 'ITU_BS_1770_4'",
).describe('Choose how the service meters the loudness of your audio.')

export type Eac3AtmosMeteringMode = typeof Eac3AtmosMeteringModeSchema.infer

export const Eac3AtmosStereoDownmixSchema = type(
  "'NOT_INDICATED' | 'STEREO' | 'SURROUND' | 'DPL2'",
).describe(
  'Choose how the service does stereo downmixing. Default value: Not indicated (ATMOS_STORAGE_DDP_DMIXMOD_NOT_INDICATED) Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Stereo downmix (StereoDownmix).',
)

export type Eac3AtmosStereoDownmix = typeof Eac3AtmosStereoDownmixSchema.infer

export const Eac3AtmosSurroundExModeSchema = type(
  "'NOT_INDICATED' | 'ENABLED' | 'DISABLED'",
).describe(
  'Specify whether your input audio has an additional center rear surround channel matrix encoded into your left and right surround channels.',
)

export type Eac3AtmosSurroundExMode = typeof Eac3AtmosSurroundExModeSchema.infer

export const Eac3AtmosSettingsSchema = type({
  'Bitrate?': type(IntegerMin384000Max1024000Schema).and(
    type('unknown').describe(
      'Specify the average bitrate for this output in bits per second. Valid values: 384k, 448k, 576k, 640k, 768k, 1024k Default value: 448k Note that MediaConvert supports 384k only with channel-based immersive (CBI) 7.1.4 and 5.1.4 inputs. For CBI 9.1.6 and other input types, MediaConvert automatically increases your output bitrate to 448k.',
    ),
  ),
  'BitstreamMode?': type(Eac3AtmosBitstreamModeSchema).and(
    type('unknown').describe(
      'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
    ),
  ),
  'CodingMode?': type(Eac3AtmosCodingModeSchema).and(
    type('unknown').describe('The coding mode for Dolby Digital Plus JOC (Atmos).'),
  ),
  'DialogueIntelligence?': type(Eac3AtmosDialogueIntelligenceSchema).and(
    type('unknown').describe(
      'Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis.',
    ),
  ),
  'DownmixControl?': type(Eac3AtmosDownmixControlSchema).and(
    type('unknown').describe(
      "Specify whether MediaConvert should use any downmix metadata from your input file. Keep the default value, Custom (SPECIFIED) to provide downmix values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your downmix values: Left only/Right only surround (LoRoSurroundMixLevel), Left total/Right total surround (LtRtSurroundMixLevel), Left total/Right total center (LtRtCenterMixLevel), Left only/Right only center (LoRoCenterMixLevel), and Stereo downmix (StereoDownmix). When you keep Custom (SPECIFIED) for Downmix control (DownmixControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
    ),
  ),
  'DynamicRangeCompressionLine?': type(Eac3AtmosDynamicRangeCompressionLineSchema).and(
    type('unknown').describe(
      'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the line operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression line (DynamicRangeCompressionLine). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    ),
  ),
  'DynamicRangeCompressionRf?': type(Eac3AtmosDynamicRangeCompressionRfSchema).and(
    type('unknown').describe(
      'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the RF operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression RF (DynamicRangeCompressionRf). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    ),
  ),
  'DynamicRangeControl?': type(Eac3AtmosDynamicRangeControlSchema).and(
    type('unknown').describe(
      "Specify whether MediaConvert should use any dynamic range control metadata from your input file. Keep the default value, Custom (SPECIFIED), to provide dynamic range control values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your dynamic range control values: Dynamic range compression line (DynamicRangeCompressionLine) and Dynamic range compression RF (DynamicRangeCompressionRf). When you keep the value Custom (SPECIFIED) for Dynamic range control (DynamicRangeControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
    ),
  ),
  'LoRoCenterMixLevel?': type(DoubleMinNegative6Max3Schema).and(
    type('unknown').describe(
      'Specify a value for the following Dolby Atmos setting: Left only/Right only center mix (Lo/Ro center). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, and -6.0. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left only/Right only center (LoRoCenterMixLevel).',
    ),
  ),
  'LoRoSurroundMixLevel?': type(DoubleMinNegative60MaxNegative1Schema).and(
    type('unknown').describe(
      'Specify a value for the following Dolby Atmos setting: Left only/Right only (Lo/Ro surround). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left only/Right only surround (LoRoSurroundMixLevel).',
    ),
  ),
  'LtRtCenterMixLevel?': type(DoubleMinNegative6Max3Schema).and(
    type('unknown').describe(
      'Specify a value for the following Dolby Atmos setting: Left total/Right total center mix (Lt/Rt center). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB) Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, and -6.0. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left total/Right total center (LtRtCenterMixLevel).',
    ),
  ),
  'LtRtSurroundMixLevel?': type(DoubleMinNegative60MaxNegative1Schema).and(
    type('unknown').describe(
      'Specify a value for the following Dolby Atmos setting: Left total/Right total surround mix (Lt/Rt surround). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB) Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, the service ignores Left total/Right total surround (LtRtSurroundMixLevel).',
    ),
  ),
  'MeteringMode?': type(Eac3AtmosMeteringModeSchema).and(
    type('unknown').describe('Choose how the service meters the loudness of your audio.'),
  ),
  'SampleRate?': type(IntegerMin48000Max48000Schema).and(
    type('unknown').describe('This value is always 48000. It represents the sample rate in Hz.'),
  ),
  'SpeechThreshold?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Specify the percentage of audio content, from 0% to 100%, that must be speech in order for the encoder to use the measured speech loudness as the overall program loudness. Default value: 15%',
    ),
  ),
  'StereoDownmix?': type(Eac3AtmosStereoDownmixSchema).and(
    type('unknown').describe(
      'Choose how the service does stereo downmixing. Default value: Not indicated (ATMOS_STORAGE_DDP_DMIXMOD_NOT_INDICATED) Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Stereo downmix (StereoDownmix).',
    ),
  ),
  'SurroundExMode?': type(Eac3AtmosSurroundExModeSchema).and(
    type('unknown').describe(
      'Specify whether your input audio has an additional center rear surround channel matrix encoded into your left and right surround channels.',
    ),
  ),
}).describe(
  'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3_ATMOS.',
)

export type Eac3AtmosSettings = typeof Eac3AtmosSettingsSchema.infer

export const Eac3AttenuationControlSchema = type("'ATTENUATE_3_DB' | 'NONE'").describe(
  'If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
)

export type Eac3AttenuationControl = typeof Eac3AttenuationControlSchema.infer

export const IntegerMin32000Max3024000Schema = type(
  'number.integer >= 32000 & number.integer <= 3024000',
)

export type IntegerMin32000Max3024000 = typeof IntegerMin32000Max3024000Schema.infer

export const Eac3BitstreamModeSchema = type(
  "'COMPLETE_MAIN' | 'COMMENTARY' | 'EMERGENCY' | 'HEARING_IMPAIRED' | 'VISUALLY_IMPAIRED'",
).describe(
  'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
)

export type Eac3BitstreamMode = typeof Eac3BitstreamModeSchema.infer

export const Eac3CodingModeSchema = type(
  "'CODING_MODE_1_0' | 'CODING_MODE_2_0' | 'CODING_MODE_3_2'",
).describe('Dolby Digital Plus coding mode. Determines number of channels.')

export type Eac3CodingMode = typeof Eac3CodingModeSchema.infer

export const Eac3DcFilterSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Activates a DC highpass filter for all input channels.',
)

export type Eac3DcFilter = typeof Eac3DcFilterSchema.infer

export const Eac3DynamicRangeCompressionLineSchema = type(
  "'NONE' | 'FILM_STANDARD' | 'FILM_LIGHT' | 'MUSIC_STANDARD' | 'MUSIC_LIGHT' | 'SPEECH'",
).describe(
  'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
)

export type Eac3DynamicRangeCompressionLine = typeof Eac3DynamicRangeCompressionLineSchema.infer

export const Eac3DynamicRangeCompressionRfSchema = type(
  "'NONE' | 'FILM_STANDARD' | 'FILM_LIGHT' | 'MUSIC_STANDARD' | 'MUSIC_LIGHT' | 'SPEECH'",
).describe(
  'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
)

export type Eac3DynamicRangeCompressionRf = typeof Eac3DynamicRangeCompressionRfSchema.infer

export const Eac3LfeControlSchema = type("'LFE' | 'NO_LFE'").describe(
  'When encoding 3/2 audio, controls whether the LFE channel is enabled',
)

export type Eac3LfeControl = typeof Eac3LfeControlSchema.infer

export const Eac3LfeFilterSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
)

export type Eac3LfeFilter = typeof Eac3LfeFilterSchema.infer

export const DoubleMinNegative60Max3Schema = type('number')

export type DoubleMinNegative60Max3 = typeof DoubleMinNegative60Max3Schema.infer

export const Eac3MetadataControlSchema = type("'FOLLOW_INPUT' | 'USE_CONFIGURED'").describe(
  'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
)

export type Eac3MetadataControl = typeof Eac3MetadataControlSchema.infer

export const Eac3PassthroughControlSchema = type("'WHEN_POSSIBLE' | 'NO_PASSTHROUGH'").describe(
  'When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the input. this detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
)

export type Eac3PassthroughControl = typeof Eac3PassthroughControlSchema.infer

export const Eac3PhaseControlSchema = type("'SHIFT_90_DEGREES' | 'NO_SHIFT'").describe(
  'Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding mode.',
)

export type Eac3PhaseControl = typeof Eac3PhaseControlSchema.infer

export const Eac3StereoDownmixSchema = type(
  "'NOT_INDICATED' | 'LO_RO' | 'LT_RT' | 'DPL2'",
).describe(
  'Choose how the service does stereo downmixing. This setting only applies if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Stereo downmix (Eac3StereoDownmix).',
)

export type Eac3StereoDownmix = typeof Eac3StereoDownmixSchema.infer

export const Eac3SurroundExModeSchema = type("'NOT_INDICATED' | 'ENABLED' | 'DISABLED'").describe(
  'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
)

export type Eac3SurroundExMode = typeof Eac3SurroundExModeSchema.infer

export const Eac3SurroundModeSchema = type("'NOT_INDICATED' | 'ENABLED' | 'DISABLED'").describe(
  'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
)

export type Eac3SurroundMode = typeof Eac3SurroundModeSchema.infer

export const Eac3SettingsSchema = type({
  'AttenuationControl?': type(Eac3AttenuationControlSchema).and(
    type('unknown').describe(
      'If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
    ),
  ),
  'Bitrate?': type(IntegerMin32000Max3024000Schema).and(
    type('unknown').describe(
      'Specify the average bitrate in bits per second. The bitrate that you specify must be a multiple of 8000 within the allowed minimum and maximum values. Leave blank to use the default bitrate for the coding mode you select according ETSI TS 102 366. Valid bitrates for coding mode 1/0: Default: 96000. Minimum: 32000. Maximum: 3024000. Valid bitrates for coding mode 2/0: Default: 192000. Minimum: 96000. Maximum: 3024000. Valid bitrates for coding mode 3/2: Default: 384000. Minimum: 192000. Maximum: 3024000.',
    ),
  ),
  'BitstreamMode?': type(Eac3BitstreamModeSchema).and(
    type('unknown').describe(
      'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
    ),
  ),
  'CodingMode?': type(Eac3CodingModeSchema).and(
    type('unknown').describe('Dolby Digital Plus coding mode. Determines number of channels.'),
  ),
  'DcFilter?': type(Eac3DcFilterSchema).and(
    type('unknown').describe('Activates a DC highpass filter for all input channels.'),
  ),
  'Dialnorm?': type(IntegerMin1Max31Schema).and(
    type('unknown').describe(
      'Sets the dialnorm for the output. If blank and input audio is Dolby Digital Plus, dialnorm will be passed through.',
    ),
  ),
  'DynamicRangeCompressionLine?': type(Eac3DynamicRangeCompressionLineSchema).and(
    type('unknown').describe(
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    ),
  ),
  'DynamicRangeCompressionRf?': type(Eac3DynamicRangeCompressionRfSchema).and(
    type('unknown').describe(
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    ),
  ),
  'LfeControl?': type(Eac3LfeControlSchema).and(
    type('unknown').describe(
      'When encoding 3/2 audio, controls whether the LFE channel is enabled',
    ),
  ),
  'LfeFilter?': type(Eac3LfeFilterSchema).and(
    type('unknown').describe(
      'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
    ),
  ),
  'LoRoCenterMixLevel?': type(DoubleMinNegative60Max3Schema).and(
    type('unknown').describe(
      'Specify a value for the following Dolby Digital Plus setting: Left only/Right only center mix (Lo/Ro center). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left only/Right only center (loRoCenterMixLevel).',
    ),
  ),
  'LoRoSurroundMixLevel?': type(DoubleMinNegative60MaxNegative1Schema).and(
    type('unknown').describe(
      'Specify a value for the following Dolby Digital Plus setting: Left only/Right only (Lo/Ro surround). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left only/Right only surround (loRoSurroundMixLevel).',
    ),
  ),
  'LtRtCenterMixLevel?': type(DoubleMinNegative60Max3Schema).and(
    type('unknown').describe(
      'Specify a value for the following Dolby Digital Plus setting: Left total/Right total center mix (Lt/Rt center). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left total/Right total center (ltRtCenterMixLevel).',
    ),
  ),
  'LtRtSurroundMixLevel?': type(DoubleMinNegative60MaxNegative1Schema).and(
    type('unknown').describe(
      'Specify a value for the following Dolby Digital Plus setting: Left total/Right total surround mix (Lt/Rt surround). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left total/Right total surround (ltRtSurroundMixLevel).',
    ),
  ),
  'MetadataControl?': type(Eac3MetadataControlSchema).and(
    type('unknown').describe(
      'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
    ),
  ),
  'PassthroughControl?': type(Eac3PassthroughControlSchema).and(
    type('unknown').describe(
      'When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the input. this detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
    ),
  ),
  'PhaseControl?': type(Eac3PhaseControlSchema).and(
    type('unknown').describe(
      'Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding mode.',
    ),
  ),
  'SampleRate?': type(IntegerMin48000Max48000Schema).and(
    type('unknown').describe('This value is always 48000. It represents the sample rate in Hz.'),
  ),
  'StereoDownmix?': type(Eac3StereoDownmixSchema).and(
    type('unknown').describe(
      'Choose how the service does stereo downmixing. This setting only applies if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Stereo downmix (Eac3StereoDownmix).',
    ),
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
}).describe(
  'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3.',
)

export type Eac3Settings = typeof Eac3SettingsSchema.infer

export const IntegerMin32000Max384000Schema = type(
  'number.integer >= 32000 & number.integer <= 384000',
)

export type IntegerMin32000Max384000 = typeof IntegerMin32000Max384000Schema.infer

export const IntegerMin1Max2Schema = type('number.integer >= 1 & number.integer <= 2')

export type IntegerMin1Max2 = typeof IntegerMin1Max2Schema.infer

export const IntegerMin32000Max48000Schema = type(
  'number.integer >= 32000 & number.integer <= 48000',
)

export type IntegerMin32000Max48000 = typeof IntegerMin32000Max48000Schema.infer

export const Mp2SettingsSchema = type({
  'Bitrate?': type(IntegerMin32000Max384000Schema).and(
    type('unknown').describe('Specify the average bitrate in bits per second.'),
  ),
  'Channels?': type(IntegerMin1Max2Schema).and(
    type('unknown').describe(
      'Set Channels to specify the number of channels in this output audio track. Choosing Mono in the console will give you 1 output channel; choosing Stereo will give you 2. In the API, valid values are 1 and 2.',
    ),
  ),
  'SampleRate?': type(IntegerMin32000Max48000Schema).and(
    type('unknown').describe('Sample rate in hz.'),
  ),
}).describe(
  'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value MP2.',
)

export type Mp2Settings = typeof Mp2SettingsSchema.infer

export const IntegerMin16000Max320000Schema = type(
  'number.integer >= 16000 & number.integer <= 320000',
)

export type IntegerMin16000Max320000 = typeof IntegerMin16000Max320000Schema.infer

export const Mp3RateControlModeSchema = type("'CBR' | 'VBR'").describe(
  'Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a variable bitrate (VBR).',
)

export type Mp3RateControlMode = typeof Mp3RateControlModeSchema.infer

export const IntegerMin22050Max48000Schema = type(
  'number.integer >= 22050 & number.integer <= 48000',
)

export type IntegerMin22050Max48000 = typeof IntegerMin22050Max48000Schema.infer

export const IntegerMin0Max9Schema = type('number.integer >= 0 & number.integer <= 9')

export type IntegerMin0Max9 = typeof IntegerMin0Max9Schema.infer

export const Mp3SettingsSchema = type({
  'Bitrate?': type(IntegerMin16000Max320000Schema).and(
    type('unknown').describe('Specify the average bitrate in bits per second.'),
  ),
  'Channels?': type(IntegerMin1Max2Schema).and(
    type('unknown').describe(
      'Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2.',
    ),
  ),
  'RateControlMode?': type(Mp3RateControlModeSchema).and(
    type('unknown').describe(
      'Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a variable bitrate (VBR).',
    ),
  ),
  'SampleRate?': type(IntegerMin22050Max48000Schema).and(
    type('unknown').describe('Sample rate in hz.'),
  ),
  'VbrQuality?': type(IntegerMin0Max9Schema).and(
    type('unknown').describe(
      'Required when you set Bitrate control mode (rateControlMode) to VBR. Specify the audio quality of this MP3 output from 0 (highest quality) to 9 (lowest quality).',
    ),
  ),
}).describe('Required when you set Codec, under AudioDescriptions>CodecSettings, to the value MP3.')

export type Mp3Settings = typeof Mp3SettingsSchema.infer

export const IntegerMin32000Max192000Schema = type(
  'number.integer >= 32000 & number.integer <= 192000',
)

export type IntegerMin32000Max192000 = typeof IntegerMin32000Max192000Schema.infer

export const IntegerMin16000Max48000Schema = type(
  'number.integer >= 16000 & number.integer <= 48000',
)

export type IntegerMin16000Max48000 = typeof IntegerMin16000Max48000Schema.infer

export const OpusSettingsSchema = type({
  'Bitrate?': type(IntegerMin32000Max192000Schema).and(
    type('unknown').describe(
      'Optional. Specify the average bitrate in bits per second. Valid values are multiples of 8000, from 32000 through 192000. The default value is 96000, which we recommend for quality and bandwidth.',
    ),
  ),
  'Channels?': type(IntegerMin1Max2Schema).and(
    type('unknown').describe(
      'Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2.',
    ),
  ),
  'SampleRate?': type(IntegerMin16000Max48000Schema).and(
    type('unknown').describe(
      'Optional. Sample rate in hz. Valid values are 16000, 24000, and 48000. The default value is 48000.',
    ),
  ),
}).describe(
  'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value OPUS.',
)

export type OpusSettings = typeof OpusSettingsSchema.infer

export const IntegerMinNegative1Max10Schema = type('number.integer >= -1 & number.integer <= 10')

export type IntegerMinNegative1Max10 = typeof IntegerMinNegative1Max10Schema.infer

export const VorbisSettingsSchema = type({
  'Channels?': type(IntegerMin1Max2Schema).and(
    type('unknown').describe(
      'Optional. Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2. The default value is 2.',
    ),
  ),
  'SampleRate?': type(IntegerMin22050Max48000Schema).and(
    type('unknown').describe(
      'Optional. Specify the audio sample rate in Hz. Valid values are 22050, 32000, 44100, and 48000. The default value is 48000.',
    ),
  ),
  'VbrQuality?': type(IntegerMinNegative1Max10Schema).and(
    type('unknown').describe(
      'Optional. Specify the variable audio quality of this Vorbis output from -1 (lowest quality, ~45 kbit/s) to 10 (highest quality, ~500 kbit/s). The default value is 4 (~128 kbit/s). Values 5 and 6 are approximately 160 and 192 kbit/s, respectively.',
    ),
  ),
}).describe(
  'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value Vorbis.',
)

export type VorbisSettings = typeof VorbisSettingsSchema.infer

export const WavFormatSchema = type("'RIFF' | 'RF64'").describe(
  'The service defaults to using RIFF for WAV outputs. If your output audio is likely to exceed 4 GB in file size, or if you otherwise need the extended support of the RF64 format, set your output WAV file format to RF64.',
)

export type WavFormat = typeof WavFormatSchema.infer

export const WavSettingsSchema = type({
  'BitDepth?': type(IntegerMin16Max24Schema).and(
    type('unknown').describe(
      'Specify Bit depth (BitDepth), in bits per sample, to choose the encoding quality for this audio track.',
    ),
  ),
  'Channels?': type(IntegerMin1Max64Schema).and(
    type('unknown').describe(
      'Specify the number of channels in this output audio track. Valid values are 1 and even numbers up to 64. For example, 1, 2, 4, 6, and so on, up to 64.',
    ),
  ),
  'Format?': type(WavFormatSchema).and(
    type('unknown').describe(
      'The service defaults to using RIFF for WAV outputs. If your output audio is likely to exceed 4 GB in file size, or if you otherwise need the extended support of the RF64 format, set your output WAV file format to RF64.',
    ),
  ),
  'SampleRate?': type(IntegerMin8000Max192000Schema).and(
    type('unknown').describe('Sample rate in Hz.'),
  ),
}).describe(
  'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value WAV.',
)

export type WavSettings = typeof WavSettingsSchema.infer

export const AudioCodecSettingsSchema = type({
  'AacSettings?': type(AacSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AAC. The service accepts one of two mutually exclusive groups of AAC settings--VBR and CBR. To select one of these modes, set the value of Bitrate control mode (rateControlMode) to "VBR" or "CBR". In VBR mode, you control the audio quality with the setting VBR quality (vbrQuality). In CBR mode, you use the setting Bitrate (bitrate). Defaults and valid values depend on the rate control mode.',
    ),
  ),
  'Ac3Settings?': type(Ac3SettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AC3.',
    ),
  ),
  'AiffSettings?': type(AiffSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AIFF.',
    ),
  ),
  'Codec?': type(AudioCodecSchema).and(
    type('unknown').describe(
      "Choose the audio codec for this output. Note that the option Dolby Digital passthrough (PASSTHROUGH) applies only to Dolby Digital and Dolby Digital Plus audio inputs. Make sure that you choose a codec that's supported with your output container: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio For audio-only outputs, make sure that both your input audio codec and your output audio codec are supported for audio-only workflows. For more information, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers-input.html#reference-codecs-containers-input-audio-only and https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#audio-only-output",
    ),
  ),
  'Eac3AtmosSettings?': type(Eac3AtmosSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3_ATMOS.',
    ),
  ),
  'Eac3Settings?': type(Eac3SettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3.',
    ),
  ),
  'Mp2Settings?': type(Mp2SettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value MP2.',
    ),
  ),
  'Mp3Settings?': type(Mp3SettingsSchema).and(
    type('unknown').describe(
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value MP3.',
    ),
  ),
  'OpusSettings?': type(OpusSettingsSchema).and(
    type('unknown').describe(
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value OPUS.',
    ),
  ),
  'VorbisSettings?': type(VorbisSettingsSchema).and(
    type('unknown').describe(
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value Vorbis.',
    ),
  ),
  'WavSettings?': type(WavSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value WAV.',
    ),
  ),
}).describe(
  'Settings related to audio encoding. The settings in this group vary depending on the value that you choose for your audio codec.',
)

export type AudioCodecSettings = typeof AudioCodecSettingsSchema.infer

export const StringPatternAZaZ23AZaZSchema = type('string').and(/^[A-Za-z]{2,3}(-[A-Za-z-]+)?$/)

export type StringPatternAZaZ23AZaZ = typeof StringPatternAZaZ23AZaZSchema.infer

export const AudioLanguageCodeControlSchema = type("'FOLLOW_INPUT' | 'USE_CONFIGURED'").describe(
  "Specify which source for language code takes precedence for this audio track. When you choose Follow input (FOLLOW_INPUT), the service uses the language code from the input track if it's present. If there's no languge code on the input track, the service uses the code that you specify in the setting Language code (languageCode or customLanguageCode). When you choose Use configured (USE_CONFIGURED), the service uses the language code that you specify.",
)

export type AudioLanguageCodeControl = typeof AudioLanguageCodeControlSchema.infer

export const StringPatternWSSchema = type('string').and(/^[\w\s]*$/)

export type StringPatternWS = typeof StringPatternWSSchema.infer

export const AudioDescriptionSchema = type({
  'AudioChannelTaggingSettings?': type(AudioChannelTaggingSettingsSchema).and(
    type('unknown').describe(
      "When you mimic a multi-channel audio layout with multiple mono-channel tracks, you can tag each channel layout manually. For example, you would tag the tracks that contain your left, right, and center audio with Left (L), Right (R), and Center (C), respectively. When you don't specify a value, MediaConvert labels your track as Center (C) by default. To use audio layout tagging, your output must be in a QuickTime (.mov) container; your audio codec must be AAC, WAV, or AIFF; and you must set up your audio track to have only one channel.",
    ),
  ),
  'AudioNormalizationSettings?': type(AudioNormalizationSettingsSchema).and(
    type('unknown').describe(
      'Advanced audio normalization settings. Ignore these settings unless you need to comply with a loudness standard.',
    ),
  ),
  'AudioSourceName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies which audio data to use from each input. In the simplest case, specify an "Audio Selector":#inputs-audio_selector by name based on its order within each input. For example if you specify "Audio Selector 3", then the third audio selector will be used from each input. If an input does not have an "Audio Selector 3", then the audio selector marked as "default" in that input will be used. If there is no audio selector marked as "default", silence will be inserted for the duration of that input. Alternatively, an "Audio Selector Group":#inputs-audio_selector_group name may be specified, with similar default/silence behavior. If no audio_source_name is specified, then "Audio Selector 1" will be chosen automatically.',
    ),
  ),
  'AudioType?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Applies only if Follow Input Audio Type is unchecked (false). A number between 0 and 255. The following are defined in ISO-IEC 13818-1: 0 = Undefined, 1 = Clean Effects, 2 = Hearing Impaired, 3 = Visually Impaired Commentary, 4-255 = Reserved.',
    ),
  ),
  'AudioTypeControl?': type(AudioTypeControlSchema).and(
    type('unknown').describe(
      'When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is passed through to the output. If the input contains no ISO 639 audio_type, the value in Audio Type is included in the output. Otherwise the value in Audio Type is included in the output. Note that this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to BROADCASTER_MIXED_AD.',
    ),
  ),
  'CodecSettings?': type(AudioCodecSettingsSchema).and(
    type('unknown').describe(
      'Settings related to audio encoding. The settings in this group vary depending on the value that you choose for your audio codec.',
    ),
  ),
  'CustomLanguageCode?': type(StringPatternAZaZ23AZaZSchema).and(
    type('unknown').describe(
      "Specify the language for this audio output track. The service puts this language code into your output audio track when you set Language code control (AudioLanguageCodeControl) to Use configured (USE_CONFIGURED). The service also uses your specified custom language code when you set Language code control (AudioLanguageCodeControl) to Follow input (FOLLOW_INPUT), but your input file doesn't specify a language code. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.",
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      "Indicates the language of the audio output track. The ISO 639 language specified in the 'Language Code' drop down will be used when 'Follow Input Language Code' is not selected or when 'Follow Input Language Code' is selected but there is no ISO 639 language code specified by the input.",
    ),
  ),
  'LanguageCodeControl?': type(AudioLanguageCodeControlSchema).and(
    type('unknown').describe(
      "Specify which source for language code takes precedence for this audio track. When you choose Follow input (FOLLOW_INPUT), the service uses the language code from the input track if it's present. If there's no languge code on the input track, the service uses the code that you specify in the setting Language code (languageCode or customLanguageCode). When you choose Use configured (USE_CONFIGURED), the service uses the language code that you specify.",
    ),
  ),
  'RemixSettings?': type(RemixSettingsSchema).and(
    type('unknown').describe('Advanced audio remixing settings.'),
  ),
  'StreamName?': type(StringPatternWSSchema).and(
    type('unknown').describe(
      'Specify a label for this output audio stream. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
    ),
  ),
}).describe(
  'Settings related to one audio tab on the MediaConvert console. In your job JSON, an instance of AudioDescription is equivalent to one audio tab in the console. Usually, one audio tab corresponds to one output audio track. Depending on how you set up your input audio selectors and whether you use audio selector groups, one audio tab can correspond to a group of output audio tracks.',
)

export type AudioDescription = typeof AudioDescriptionSchema.infer

export const ListOfAudioDescriptionSchema = type(AudioDescriptionSchema).array()

export type ListOfAudioDescription = typeof ListOfAudioDescriptionSchema.infer

export const BurninSubtitleAlignmentSchema = type("'CENTERED' | 'LEFT' | 'AUTO'").describe(
  'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates.',
)

export type BurninSubtitleAlignment = typeof BurninSubtitleAlignmentSchema.infer

export const BurninSubtitleApplyFontColorSchema = type("'WHITE_TEXT_ONLY' | 'ALL_TEXT'").describe(
  'Ignore this setting unless Style passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
)

export type BurninSubtitleApplyFontColor = typeof BurninSubtitleApplyFontColorSchema.infer

export const BurninSubtitleBackgroundColorSchema = type(
  "'NONE' | 'BLACK' | 'WHITE' | 'AUTO'",
).describe(
  'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
)

export type BurninSubtitleBackgroundColor = typeof BurninSubtitleBackgroundColorSchema.infer

export const BurninSubtitleFallbackFontSchema = type(
  "'BEST_MATCH' | 'MONOSPACED_SANSSERIF' | 'MONOSPACED_SERIF' | 'PROPORTIONAL_SANSSERIF' | 'PROPORTIONAL_SERIF'",
).describe(
  "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
)

export type BurninSubtitleFallbackFont = typeof BurninSubtitleFallbackFontSchema.infer

export const BurninSubtitleFontColorSchema = type(
  "'WHITE' | 'BLACK' | 'YELLOW' | 'RED' | 'GREEN' | 'BLUE' | 'HEX' | 'AUTO'",
).describe(
  'Specify the color of the burned-in captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present.',
)

export type BurninSubtitleFontColor = typeof BurninSubtitleFontColorSchema.infer

export const IntegerMin96Max600Schema = type('number.integer >= 96 & number.integer <= 600')

export type IntegerMin96Max600 = typeof IntegerMin96Max600Schema.infer

export const FontScriptSchema = type("'AUTOMATIC' | 'HANS' | 'HANT'").describe(
  'Provide the font script, using an ISO 15924 script code, if the LanguageCode is not sufficient for determining the script type. Where LanguageCode or CustomLanguageCode is sufficient, use "AUTOMATIC" or leave unset.',
)

export type FontScript = typeof FontScriptSchema.infer

export const IntegerMin0Max96Schema = type('number.integer >= 0 & number.integer <= 96')

export type IntegerMin0Max96 = typeof IntegerMin0Max96Schema.infer

export const StringMin6Max8Pattern09aFAF609aFAF2Schema = type('string')
  .and(/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type StringMin6Max8Pattern09aFAF609aFAF2 =
  typeof StringMin6Max8Pattern09aFAF609aFAF2Schema.infer

export const BurninSubtitleOutlineColorSchema = type(
  "'BLACK' | 'WHITE' | 'YELLOW' | 'RED' | 'GREEN' | 'BLUE' | 'AUTO'",
).describe(
  'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present.',
)

export type BurninSubtitleOutlineColor = typeof BurninSubtitleOutlineColorSchema.infer

export const IntegerMin0Max10Schema = type('number.integer >= 0 & number.integer <= 10')

export type IntegerMin0Max10 = typeof IntegerMin0Max10Schema.infer

export const BurninSubtitleShadowColorSchema = type("'NONE' | 'BLACK' | 'WHITE' | 'AUTO'").describe(
  'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present.',
)

export type BurninSubtitleShadowColor = typeof BurninSubtitleShadowColorSchema.infer

export const BurnInSubtitleStylePassthroughSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
)

export type BurnInSubtitleStylePassthrough = typeof BurnInSubtitleStylePassthroughSchema.infer

export const BurninSubtitleTeletextSpacingSchema = type(
  "'FIXED_GRID' | 'PROPORTIONAL' | 'AUTO'",
).describe(
  'Specify whether the text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions.',
)

export type BurninSubtitleTeletextSpacing = typeof BurninSubtitleTeletextSpacingSchema.infer

export const BurninDestinationSettingsSchema = type({
  'Alignment?': type(BurninSubtitleAlignmentSchema).and(
    type('unknown').describe(
      'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates.',
    ),
  ),
  'ApplyFontColor?': type(BurninSubtitleApplyFontColorSchema).and(
    type('unknown').describe(
      'Ignore this setting unless Style passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
    ),
  ),
  'BackgroundColor?': type(BurninSubtitleBackgroundColorSchema).and(
    type('unknown').describe(
      'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
    ),
  ),
  'BackgroundOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specify the opacity of the background rectangle. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to enabled, leave blank to pass through the background style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all backgrounds from your output captions.',
    ),
  ),
  'FallbackFont?': type(BurninSubtitleFallbackFontSchema).and(
    type('unknown').describe(
      "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
    ),
  ),
  'FontColor?': type(BurninSubtitleFontColorSchema).and(
    type('unknown').describe(
      'Specify the color of the burned-in captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present.',
    ),
  ),
  'FontOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specify the opacity of the burned-in captions. 255 is opaque; 0 is transparent.',
    ),
  ),
  'FontResolution?': type(IntegerMin96Max600Schema).and(
    type('unknown').describe(
      'Specify the Font resolution (FontResolution) in DPI (dots per inch).',
    ),
  ),
  'FontScript?': type(FontScriptSchema).and(
    type('unknown').describe(
      'Set Font script (FontScript) to Automatically determined (AUTOMATIC), or leave blank, to automatically determine the font script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional Chinese (HANT) if your input font script uses Simplified or Traditional Chinese.',
    ),
  ),
  'FontSize?': type(IntegerMin0Max96Schema).and(
    type('unknown').describe(
      'Specify the Font size (FontSize) in pixels. Must be a positive integer. Set to 0, or leave blank, for automatic font size.',
    ),
  ),
  'HexFontColor?': type(StringMin6Max8Pattern09aFAF609aFAF2Schema).and(
    type('unknown').describe(
      'Ignore this setting unless your Font color is set to Hex. Enter either six or eight hexidecimal digits, representing red, green, and blue, with two optional extra digits for alpha. For example a value of 1122AABB is a red value of 0x11, a green value of 0x22, a blue value of 0xAA, and an alpha value of 0xBB.',
    ),
  ),
  'OutlineColor?': type(BurninSubtitleOutlineColorSchema).and(
    type('unknown').describe(
      'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present.',
    ),
  ),
  'OutlineSize?': type(IntegerMin0Max10Schema).and(
    type('unknown').describe(
      'Specify the Outline size (OutlineSize) of the caption text, in pixels. Leave Outline size blank and set Style passthrough (StylePassthrough) to enabled to use the outline size data from your input captions, if present.',
    ),
  ),
  'ShadowColor?': type(BurninSubtitleShadowColorSchema).and(
    type('unknown').describe(
      'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present.',
    ),
  ),
  'ShadowOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specify the opacity of the shadow. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to Enabled, leave Shadow opacity (ShadowOpacity) blank to pass through the shadow style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all shadows from your output captions.',
    ),
  ),
  'ShadowXOffset?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the horizontal offset of the shadow, relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.',
    ),
  ),
  'ShadowYOffset?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text. Leave Shadow y-offset (ShadowYOffset) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow y-offset data from your input captions, if present.',
    ),
  ),
  'StylePassthrough?': type(BurnInSubtitleStylePassthroughSchema).and(
    type('unknown').describe(
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
    ),
  ),
  'TeletextSpacing?': type(BurninSubtitleTeletextSpacingSchema).and(
    type('unknown').describe(
      'Specify whether the text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions.',
    ),
  ),
  'XPosition?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the horizontal position (XPosition) of the captions, relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit x_position is provided, the horizontal caption position will be determined by the alignment parameter.',
    ),
  ),
  'YPosition?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the vertical position (YPosition) of the captions, relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit y_position is provided, the caption will be positioned towards the bottom of the output.',
    ),
  ),
}).describe(
  'Burn-in is a captions delivery method, rather than a captions format. Burn-in writes the captions directly on your video frames, replacing pixels of video content with the captions. Set up burn-in captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/burn-in-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to BURN_IN.',
)

export type BurninDestinationSettings = typeof BurninDestinationSettingsSchema.infer

export const CaptionDestinationTypeSchema = type(
  "'BURN_IN' | 'DVB_SUB' | 'EMBEDDED' | 'EMBEDDED_PLUS_SCTE20' | 'IMSC' | 'SCTE20_PLUS_EMBEDDED' | 'SCC' | 'SRT' | 'SMI' | 'TELETEXT' | 'TTML' | 'WEBVTT'",
).describe(
  'Specify the format for this set of captions on this output. The default format is embedded without SCTE-20. Note that your choice of video output container constrains your choice of output captions format. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are using SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose SCTE-20 plus embedded (SCTE20_PLUS_EMBEDDED). To create a non-compliant output where the embedded captions come first, choose Embedded plus SCTE-20 (EMBEDDED_PLUS_SCTE20).',
)

export type CaptionDestinationType = typeof CaptionDestinationTypeSchema.infer

export const DvbSubtitleAlignmentSchema = type("'CENTERED' | 'LEFT' | 'AUTO'").describe(
  'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Within your job settings, all of your DVB-Sub settings must be identical.',
)

export type DvbSubtitleAlignment = typeof DvbSubtitleAlignmentSchema.infer

export const DvbSubtitleApplyFontColorSchema = type("'WHITE_TEXT_ONLY' | 'ALL_TEXT'").describe(
  'Ignore this setting unless Style Passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
)

export type DvbSubtitleApplyFontColor = typeof DvbSubtitleApplyFontColorSchema.infer

export const DvbSubtitleBackgroundColorSchema = type(
  "'NONE' | 'BLACK' | 'WHITE' | 'AUTO'",
).describe(
  'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
)

export type DvbSubtitleBackgroundColor = typeof DvbSubtitleBackgroundColorSchema.infer

export const DvbddsHandlingSchema = type("'NONE' | 'SPECIFIED' | 'NO_DISPLAY_WINDOW'").describe(
  "Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you do, also specify the offset coordinates of the display window with DDS x-coordinate and DDS y-coordinate. To include the DDS, but not include display window data: Choose No display window. When you do, you can write position metadata to the page composition segment (PCS) with DDS x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or less, MediaConvert doesn't include the DDS, regardless of the value you choose for DDS handling. All burn-in and DVB-Sub font settings must match.",
)

export type DvbddsHandling = typeof DvbddsHandlingSchema.infer

export const DvbSubSubtitleFallbackFontSchema = type(
  "'BEST_MATCH' | 'MONOSPACED_SANSSERIF' | 'MONOSPACED_SERIF' | 'PROPORTIONAL_SANSSERIF' | 'PROPORTIONAL_SERIF'",
).describe(
  "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
)

export type DvbSubSubtitleFallbackFont = typeof DvbSubSubtitleFallbackFontSchema.infer

export const DvbSubtitleFontColorSchema = type(
  "'WHITE' | 'BLACK' | 'YELLOW' | 'RED' | 'GREEN' | 'BLUE' | 'HEX' | 'AUTO'",
).describe(
  'Specify the color of the captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
)

export type DvbSubtitleFontColor = typeof DvbSubtitleFontColorSchema.infer

export const DvbSubtitleOutlineColorSchema = type(
  "'BLACK' | 'WHITE' | 'YELLOW' | 'RED' | 'GREEN' | 'BLUE' | 'AUTO'",
).describe(
  'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
)

export type DvbSubtitleOutlineColor = typeof DvbSubtitleOutlineColorSchema.infer

export const DvbSubtitleShadowColorSchema = type("'NONE' | 'BLACK' | 'WHITE' | 'AUTO'").describe(
  'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
)

export type DvbSubtitleShadowColor = typeof DvbSubtitleShadowColorSchema.infer

export const DvbSubtitleStylePassthroughSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
)

export type DvbSubtitleStylePassthrough = typeof DvbSubtitleStylePassthroughSchema.infer

export const DvbSubtitlingTypeSchema = type("'HEARING_IMPAIRED' | 'STANDARD'").describe(
  'Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing impaired if your subtitles include audio descriptions and dialogue. Choose standard if your subtitles include only dialogue.',
)

export type DvbSubtitlingType = typeof DvbSubtitlingTypeSchema.infer

export const DvbSubtitleTeletextSpacingSchema = type(
  "'FIXED_GRID' | 'PROPORTIONAL' | 'AUTO'",
).describe(
  'Specify whether the Text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions. Within your job settings, all of your DVB-Sub settings must be identical.',
)

export type DvbSubtitleTeletextSpacing = typeof DvbSubtitleTeletextSpacingSchema.infer

export const DvbSubDestinationSettingsSchema = type({
  'Alignment?': type(DvbSubtitleAlignmentSchema).and(
    type('unknown').describe(
      'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'ApplyFontColor?': type(DvbSubtitleApplyFontColorSchema).and(
    type('unknown').describe(
      'Ignore this setting unless Style Passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
    ),
  ),
  'BackgroundColor?': type(DvbSubtitleBackgroundColorSchema).and(
    type('unknown').describe(
      'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
    ),
  ),
  'BackgroundOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specify the opacity of the background rectangle. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to enabled, leave blank to pass through the background style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all backgrounds from your output captions. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'DdsHandling?': type(DvbddsHandlingSchema).and(
    type('unknown').describe(
      "Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you do, also specify the offset coordinates of the display window with DDS x-coordinate and DDS y-coordinate. To include the DDS, but not include display window data: Choose No display window. When you do, you can write position metadata to the page composition segment (PCS) with DDS x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or less, MediaConvert doesn't include the DDS, regardless of the value you choose for DDS handling. All burn-in and DVB-Sub font settings must match.",
    ),
  ),
  'DdsXCoordinate?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Use this setting, along with DDS y-coordinate (ddsYCoordinate), to specify the upper left corner of the display definition segment (DDS) display window. With this setting, specify the distance, in pixels, between the left side of the frame and the left side of the DDS display window. Keep the default value, 0, to have MediaConvert automatically choose this offset. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). MediaConvert uses these values to determine whether to write page position data to the DDS or to the page composition segment (PCS). All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'DdsYCoordinate?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Use this setting, along with DDS x-coordinate (ddsXCoordinate), to specify the upper left corner of the display definition segment (DDS) display window. With this setting, specify the distance, in pixels, between the top of the frame and the top of the DDS display window. Keep the default value, 0, to have MediaConvert automatically choose this offset. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). MediaConvert uses these values to determine whether to write page position data to the DDS or to the page composition segment (PCS). All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'FallbackFont?': type(DvbSubSubtitleFallbackFontSchema).and(
    type('unknown').describe(
      "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
    ),
  ),
  'FontColor?': type(DvbSubtitleFontColorSchema).and(
    type('unknown').describe(
      'Specify the color of the captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'FontOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specify the opacity of the burned-in captions. 255 is opaque; 0 is transparent.\nWithin your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'FontResolution?': type(IntegerMin96Max600Schema).and(
    type('unknown').describe(
      'Specify the Font resolution (FontResolution) in DPI (dots per inch).\nWithin your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'FontScript?': type(FontScriptSchema).and(
    type('unknown').describe(
      'Set Font script (FontScript) to Automatically determined (AUTOMATIC), or leave blank, to automatically determine the font script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional Chinese (HANT) if your input font script uses Simplified or Traditional Chinese. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'FontSize?': type(IntegerMin0Max96Schema).and(
    type('unknown').describe(
      'Specify the Font size (FontSize) in pixels. Must be a positive integer. Set to 0, or leave blank, for automatic font size. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'Height?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the height, in pixels, of this set of DVB-Sub captions. The default value is 576 pixels. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'HexFontColor?': type(StringMin6Max8Pattern09aFAF609aFAF2Schema).and(
    type('unknown').describe(
      'Ignore this setting unless your Font color is set to Hex. Enter either six or eight hexidecimal digits, representing red, green, and blue, with two optional extra digits for alpha. For example a value of 1122AABB is a red value of 0x11, a green value of 0x22, a blue value of 0xAA, and an alpha value of 0xBB.',
    ),
  ),
  'OutlineColor?': type(DvbSubtitleOutlineColorSchema).and(
    type('unknown').describe(
      'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'OutlineSize?': type(IntegerMin0Max10Schema).and(
    type('unknown').describe(
      'Specify the Outline size (OutlineSize) of the caption text, in pixels. Leave Outline size blank and set Style passthrough (StylePassthrough) to enabled to use the outline size data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'ShadowColor?': type(DvbSubtitleShadowColorSchema).and(
    type('unknown').describe(
      'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'ShadowOpacity?': type(IntegerMin0Max255Schema).and(
    type('unknown').describe(
      'Specify the opacity of the shadow. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to Enabled, leave Shadow opacity (ShadowOpacity) blank to pass through the shadow style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all shadows from your output captions. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'ShadowXOffset?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the horizontal offset of the shadow, relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'ShadowYOffset?': type(IntegerMinNegative2147483648Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text. Leave Shadow y-offset (ShadowYOffset) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow y-offset data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'StylePassthrough?': type(DvbSubtitleStylePassthroughSchema).and(
    type('unknown').describe(
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
    ),
  ),
  'SubtitlingType?': type(DvbSubtitlingTypeSchema).and(
    type('unknown').describe(
      'Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing impaired if your subtitles include audio descriptions and dialogue. Choose standard if your subtitles include only dialogue.',
    ),
  ),
  'TeletextSpacing?': type(DvbSubtitleTeletextSpacingSchema).and(
    type('unknown').describe(
      'Specify whether the Text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'Width?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the width, in pixels, of this set of DVB-Sub captions. The default value is 720 pixels. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). All burn-in and DVB-Sub font settings must match.',
    ),
  ),
  'XPosition?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the horizontal position (XPosition) of the captions, relative to the left side of the outputin pixels. A value of 10 would result in the captions starting 10 pixels from the left ofthe output. If no explicit x_position is provided, the horizontal caption position will bedetermined by the alignment parameter. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
  'YPosition?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the vertical position (YPosition) of the captions, relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit y_position is provided, the caption will be positioned towards the bottom of the output. Within your job settings, all of your DVB-Sub settings must be identical.',
    ),
  ),
}).describe(
  'Settings related to DVB-Sub captions. Set up DVB-Sub captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/dvb-sub-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to DVB_SUB.',
)

export type DvbSubDestinationSettings = typeof DvbSubDestinationSettingsSchema.infer

export const IntegerMin1Max6Schema = type('number.integer >= 1 & number.integer <= 6')

export type IntegerMin1Max6 = typeof IntegerMin1Max6Schema.infer

export const EmbeddedDestinationSettingsSchema = type({
  'Destination608ChannelNumber?': type(IntegerMin1Max4Schema).and(
    type('unknown').describe(
      "Ignore this setting unless your input captions are SCC format and your output captions are embedded in the video stream. Specify a CC number for each captions channel in this output. If you have two channels, choose CC numbers that aren't in the same field. For example, choose 1 and 3. For more information, see https://docs.aws.amazon.com/console/mediaconvert/dual-scc-to-embedded.",
    ),
  ),
  'Destination708ServiceNumber?': type(IntegerMin1Max6Schema).and(
    type('unknown').describe(
      "Ignore this setting unless your input captions are SCC format and you want both 608 and 708 captions embedded in your output stream. Optionally, specify the 708 service number for each output captions channel. Choose a different number for each channel. To use this setting, also set Force 608 to 708 upconvert (Convert608To708) to Upconvert (UPCONVERT) in your input captions selector settings. If you choose to upconvert but don't specify a 708 service number, MediaConvert uses the number that you specify for CC channel number (destination608ChannelNumber) for the 708 service number. For more information, see https://docs.aws.amazon.com/console/mediaconvert/dual-scc-to-embedded.",
    ),
  ),
}).describe(
  'Settings related to CEA/EIA-608 and CEA/EIA-708 (also called embedded or ancillary) captions. Set up embedded captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/embedded-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to EMBEDDED, EMBEDDED_PLUS_SCTE20, or SCTE20_PLUS_EMBEDDED.',
)

export type EmbeddedDestinationSettings = typeof EmbeddedDestinationSettingsSchema.infer

export const ImscAccessibilitySubsSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
)

export type ImscAccessibilitySubs = typeof ImscAccessibilitySubsSchema.infer

export const ImscStylePassthroughSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Keep this setting enabled to have MediaConvert use the font style and position information from the captions source in the output. This option is available only when your input captions are IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.',
)

export type ImscStylePassthrough = typeof ImscStylePassthroughSchema.infer

export const ImscDestinationSettingsSchema = type({
  'Accessibility?': type(ImscAccessibilitySubsSchema).and(
    type('unknown').describe(
      'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
    ),
  ),
  'StylePassthrough?': type(ImscStylePassthroughSchema).and(
    type('unknown').describe(
      'Keep this setting enabled to have MediaConvert use the font style and position information from the captions source in the output. This option is available only when your input captions are IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.',
    ),
  ),
}).describe(
  'Settings related to IMSC captions. IMSC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to IMSC.',
)

export type ImscDestinationSettings = typeof ImscDestinationSettingsSchema.infer

export const SccDestinationFramerateSchema = type(
  "'FRAMERATE_23_97' | 'FRAMERATE_24' | 'FRAMERATE_25' | 'FRAMERATE_29_97_DROPFRAME' | 'FRAMERATE_29_97_NON_DROPFRAME'",
).describe(
  'Set Framerate (SccDestinationFramerate) to make sure that the captions and the video are synchronized in the output. Specify a frame rate that matches the frame rate of the associated video. If the video frame rate is 29.97, choose 29.97 dropframe (FRAMERATE_29_97_DROPFRAME) only if the video has video_insertion=true and drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe (FRAMERATE_29_97_NON_DROPFRAME).',
)

export type SccDestinationFramerate = typeof SccDestinationFramerateSchema.infer

export const SccDestinationSettingsSchema = type({
  'Framerate?': type(SccDestinationFramerateSchema).and(
    type('unknown').describe(
      'Set Framerate (SccDestinationFramerate) to make sure that the captions and the video are synchronized in the output. Specify a frame rate that matches the frame rate of the associated video. If the video frame rate is 29.97, choose 29.97 dropframe (FRAMERATE_29_97_DROPFRAME) only if the video has video_insertion=true and drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe (FRAMERATE_29_97_NON_DROPFRAME).',
    ),
  ),
}).describe(
  'Settings related to SCC captions. SCC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/scc-srt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SCC.',
)

export type SccDestinationSettings = typeof SccDestinationSettingsSchema.infer

export const SrtStylePassthroughSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use simplified output captions.',
)

export type SrtStylePassthrough = typeof SrtStylePassthroughSchema.infer

export const SrtDestinationSettingsSchema = type({
  'StylePassthrough?': type(SrtStylePassthroughSchema).and(
    type('unknown').describe(
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use simplified output captions.',
    ),
  ),
}).describe(
  'Settings related to SRT captions. SRT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SRT.',
)

export type SrtDestinationSettings = typeof SrtDestinationSettingsSchema.infer

export const TeletextPageTypeSchema = type(
  "'PAGE_TYPE_INITIAL' | 'PAGE_TYPE_SUBTITLE' | 'PAGE_TYPE_ADDL_INFO' | 'PAGE_TYPE_PROGRAM_SCHEDULE' | 'PAGE_TYPE_HEARING_IMPAIRED_SUBTITLE'",
).describe('A page type as defined in the standard ETSI EN 300 468, Table 94')

export type TeletextPageType = typeof TeletextPageTypeSchema.infer

export const ListOfTeletextPageTypeSchema = type(TeletextPageTypeSchema).array()

export type ListOfTeletextPageType = typeof ListOfTeletextPageTypeSchema.infer

export const TeletextDestinationSettingsSchema = type({
  'PageNumber?': type(StringMin3Max3Pattern1809aFAF09aEAESchema).and(
    type('unknown').describe(
      'Set pageNumber to the Teletext page number for the destination captions for this output. This value must be a three-digit hexadecimal string; strings ending in -FF are invalid. If you are passing through the entire set of Teletext data, do not use this field.',
    ),
  ),
  'PageTypes?': type(ListOfTeletextPageTypeSchema).and(
    type('unknown').describe(
      "Specify the page types for this Teletext page. If you don't specify a value here, the service sets the page type to the default value Subtitle (PAGE_TYPE_SUBTITLE). If you pass through the entire set of Teletext data, don't use this field. When you pass through a set of Teletext pages, your output has the same page types as your input.",
    ),
  ),
}).describe(
  'Settings related to teletext captions. Set up teletext captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/teletext-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TELETEXT.',
)

export type TeletextDestinationSettings = typeof TeletextDestinationSettingsSchema.infer

export const TtmlStylePassthroughSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Pass through style and position information from a TTML-like input source (TTML, IMSC, SMPTE-TT) to the TTML output.',
)

export type TtmlStylePassthrough = typeof TtmlStylePassthroughSchema.infer

export const TtmlDestinationSettingsSchema = type({
  'StylePassthrough?': type(TtmlStylePassthroughSchema).and(
    type('unknown').describe(
      'Pass through style and position information from a TTML-like input source (TTML, IMSC, SMPTE-TT) to the TTML output.',
    ),
  ),
}).describe(
  'Settings related to TTML captions. TTML is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TTML.',
)

export type TtmlDestinationSettings = typeof TtmlDestinationSettingsSchema.infer

export const WebvttAccessibilitySubsSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
)

export type WebvttAccessibilitySubs = typeof WebvttAccessibilitySubsSchema.infer

export const WebvttStylePassthroughSchema = type("'ENABLED' | 'DISABLED' | 'STRICT'").describe(
  'To use the available style, color, and position information from your input captions: Set Style passthrough (stylePassthrough) to Enabled (ENABLED). MediaConvert uses default settings when style and position information is missing from your input captions. To recreate the input captions exactly: Set Style passthrough to Strict (STRICT). MediaConvert automatically applies timing adjustments, including adjustments for frame rate conversion, ad avails, and input clipping. Your input captions format must be WebVTT. To ignore the style and position information from your input captions and use simplified output captions: Set Style passthrough to Disabled (DISABLED), or leave blank.',
)

export type WebvttStylePassthrough = typeof WebvttStylePassthroughSchema.infer

export const WebvttDestinationSettingsSchema = type({
  'Accessibility?': type(WebvttAccessibilitySubsSchema).and(
    type('unknown').describe(
      'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
    ),
  ),
  'StylePassthrough?': type(WebvttStylePassthroughSchema).and(
    type('unknown').describe(
      'To use the available style, color, and position information from your input captions: Set Style passthrough (stylePassthrough) to Enabled (ENABLED). MediaConvert uses default settings when style and position information is missing from your input captions. To recreate the input captions exactly: Set Style passthrough to Strict (STRICT). MediaConvert automatically applies timing adjustments, including adjustments for frame rate conversion, ad avails, and input clipping. Your input captions format must be WebVTT. To ignore the style and position information from your input captions and use simplified output captions: Set Style passthrough to Disabled (DISABLED), or leave blank.',
    ),
  ),
}).describe(
  'Settings related to WebVTT captions. WebVTT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to WebVTT.',
)

export type WebvttDestinationSettings = typeof WebvttDestinationSettingsSchema.infer

export const CaptionDestinationSettingsSchema = type({
  'BurninDestinationSettings?': type(BurninDestinationSettingsSchema).and(
    type('unknown').describe(
      'Burn-in is a captions delivery method, rather than a captions format. Burn-in writes the captions directly on your video frames, replacing pixels of video content with the captions. Set up burn-in captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/burn-in-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to BURN_IN.',
    ),
  ),
  'DestinationType?': type(CaptionDestinationTypeSchema).and(
    type('unknown').describe(
      'Specify the format for this set of captions on this output. The default format is embedded without SCTE-20. Note that your choice of video output container constrains your choice of output captions format. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are using SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose SCTE-20 plus embedded (SCTE20_PLUS_EMBEDDED). To create a non-compliant output where the embedded captions come first, choose Embedded plus SCTE-20 (EMBEDDED_PLUS_SCTE20).',
    ),
  ),
  'DvbSubDestinationSettings?': type(DvbSubDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to DVB-Sub captions. Set up DVB-Sub captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/dvb-sub-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to DVB_SUB.',
    ),
  ),
  'EmbeddedDestinationSettings?': type(EmbeddedDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to CEA/EIA-608 and CEA/EIA-708 (also called embedded or ancillary) captions. Set up embedded captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/embedded-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to EMBEDDED, EMBEDDED_PLUS_SCTE20, or SCTE20_PLUS_EMBEDDED.',
    ),
  ),
  'ImscDestinationSettings?': type(ImscDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to IMSC captions. IMSC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to IMSC.',
    ),
  ),
  'SccDestinationSettings?': type(SccDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to SCC captions. SCC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/scc-srt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SCC.',
    ),
  ),
  'SrtDestinationSettings?': type(SrtDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to SRT captions. SRT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SRT.',
    ),
  ),
  'TeletextDestinationSettings?': type(TeletextDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to teletext captions. Set up teletext captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/teletext-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TELETEXT.',
    ),
  ),
  'TtmlDestinationSettings?': type(TtmlDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to TTML captions. TTML is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TTML.',
    ),
  ),
  'WebvttDestinationSettings?': type(WebvttDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to WebVTT captions. WebVTT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to WebVTT.',
    ),
  ),
}).describe(
  'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
)

export type CaptionDestinationSettings = typeof CaptionDestinationSettingsSchema.infer

export const CaptionDescriptionSchema = type({
  'CaptionSelectorName?': type(StringMin1Schema).and(
    type('unknown').describe(
      'Specifies which "Caption Selector":#inputs-caption_selector to use from each input when generating captions. The name should be of the format "Caption Selector <N>", which denotes that the Nth Caption Selector will be used from each input.',
    ),
  ),
  'CustomLanguageCode?': type(StringPatternAZaZ23AZaZSchema).and(
    type('unknown').describe(
      'Specify the language for this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information when automatically selecting the font script for rendering the captions text. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.',
    ),
  ),
  'DestinationSettings?': type(CaptionDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'Specify the language of this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information to choose the font language for rendering the captions text.',
    ),
  ),
  'LanguageDescription?': type(StringSchema).and(
    type('unknown').describe(
      'Specify a label for this set of output captions. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
    ),
  ),
}).describe(
  'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
)

export type CaptionDescription = typeof CaptionDescriptionSchema.infer

export const ListOfCaptionDescriptionSchema = type(CaptionDescriptionSchema).array()

export type ListOfCaptionDescription = typeof ListOfCaptionDescriptionSchema.infer

export const CmfcAudioDurationSchema = type(
  "'DEFAULT_CODEC_DURATION' | 'MATCH_VIDEO_DURATION'",
).describe(
  'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
)

export type CmfcAudioDuration = typeof CmfcAudioDurationSchema.infer

export const CmfcAudioTrackTypeSchema = type(
  "'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT' | 'ALTERNATE_AUDIO_AUTO_SELECT' | 'ALTERNATE_AUDIO_NOT_AUTO_SELECT'",
).describe(
  "Use this setting to control the values that MediaConvert puts in your HLS parent playlist to control how the client player selects which audio track to play. The other options for this setting determine the values that MediaConvert writes for the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio variant. For more information about these attributes, see the Apple documentation article https://developer.apple.com/documentation/http_live_streaming/example_playlists_for_http_live_streaming/adding_alternate_media_to_a_playlist. Choose Alternate audio, auto select, default (ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT) to set DEFAULT=YES and AUTOSELECT=YES. Choose this value for only one variant in your output group. Choose Alternate audio, auto select, not default (ALTERNATE_AUDIO_AUTO_SELECT) to set DEFAULT=NO and AUTOSELECT=YES. Choose Alternate Audio, Not Auto Select to set DEFAULT=NO and AUTOSELECT=NO. When you don't specify a value for this setting, MediaConvert defaults to Alternate audio, auto select, default. When there is more than one variant in your output group, you must explicitly choose a value for this setting.",
)

export type CmfcAudioTrackType = typeof CmfcAudioTrackTypeSchema.infer

export const CmfcDescriptiveVideoServiceFlagSchema = type("'DONT_FLAG' | 'FLAG'").describe(
  'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
)

export type CmfcDescriptiveVideoServiceFlag = typeof CmfcDescriptiveVideoServiceFlagSchema.infer

export const CmfcIFrameOnlyManifestSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  "Choose Include (INCLUDE) to have MediaConvert generate an HLS child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
)

export type CmfcIFrameOnlyManifest = typeof CmfcIFrameOnlyManifestSchema.infer

export const CmfcKlvMetadataSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
)

export type CmfcKlvMetadata = typeof CmfcKlvMetadataSchema.infer

export const CmfcManifestMetadataSignalingSchema = type("'ENABLED' | 'DISABLED'").describe(
  'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
)

export type CmfcManifestMetadataSignaling = typeof CmfcManifestMetadataSignalingSchema.infer

export const CmfcScte35EsamSchema = type("'INSERT' | 'NONE'").describe(
  'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
)

export type CmfcScte35Esam = typeof CmfcScte35EsamSchema.infer

export const CmfcScte35SourceSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
)

export type CmfcScte35Source = typeof CmfcScte35SourceSchema.infer

export const CmfcTimedMetadataSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
)

export type CmfcTimedMetadata = typeof CmfcTimedMetadataSchema.infer

export const CmfcTimedMetadataBoxVersionSchema = type("'VERSION_0' | 'VERSION_1'").describe(
  'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
)

export type CmfcTimedMetadataBoxVersion = typeof CmfcTimedMetadataBoxVersionSchema.infer

export const StringMax1000Schema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type StringMax1000 = typeof StringMax1000Schema.infer

export const CmfcSettingsSchema = type({
  'AudioDuration?': type(CmfcAudioDurationSchema).and(
    type('unknown').describe(
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    ),
  ),
  'AudioGroupId?': type(StringSchema).and(
    type('unknown').describe(
      'Specify the audio rendition group for this audio rendition. Specify up to one value for each audio output in your output group. This value appears in your HLS parent manifest in the EXT-X-MEDIA tag of TYPE=AUDIO, as the value for the GROUP-ID attribute. For example, if you specify "audio_aac_1" for Audio group ID, it appears in your manifest like this: #EXT-X-MEDIA:TYPE=AUDIO,GROUP-ID="audio_aac_1". Related setting: To associate the rendition group that this audio track belongs to with a video rendition, include the same value that you provide here for that video output\'s setting Audio rendition sets (audioRenditionSets).',
    ),
  ),
  'AudioRenditionSets?': type(StringSchema).and(
    type('unknown').describe(
      'List the audio rendition groups that you want included with this video rendition. Use a comma-separated list. For example, say you want to include the audio rendition groups that have the audio group IDs "audio_aac_1" and "audio_dolby". Then you would specify this value: "audio_aac_1,audio_dolby". Related setting: The rendition groups that you include in your comma-separated list should all match values that you specify in the setting Audio group ID (AudioGroupId) for audio renditions in the same output group as this video rendition. Default behavior: If you don\'t specify anything here and for Audio group ID, MediaConvert puts each audio variant in its own audio rendition group and associates it with every video variant. Each value in your list appears in your HLS parent manifest in the EXT-X-STREAM-INF tag as the value for the AUDIO attribute. To continue the previous example, say that the file name for the child manifest for your video rendition is "amazing_video_1.m3u8". Then, in your parent manifest, each value will appear on separate lines, like this: #EXT-X-STREAM-INF:AUDIO="audio_aac_1"... amazing_video_1.m3u8 #EXT-X-STREAM-INF:AUDIO="audio_dolby"... amazing_video_1.m3u8',
    ),
  ),
  'AudioTrackType?': type(CmfcAudioTrackTypeSchema).and(
    type('unknown').describe(
      "Use this setting to control the values that MediaConvert puts in your HLS parent playlist to control how the client player selects which audio track to play. The other options for this setting determine the values that MediaConvert writes for the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio variant. For more information about these attributes, see the Apple documentation article https://developer.apple.com/documentation/http_live_streaming/example_playlists_for_http_live_streaming/adding_alternate_media_to_a_playlist. Choose Alternate audio, auto select, default (ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT) to set DEFAULT=YES and AUTOSELECT=YES. Choose this value for only one variant in your output group. Choose Alternate audio, auto select, not default (ALTERNATE_AUDIO_AUTO_SELECT) to set DEFAULT=NO and AUTOSELECT=YES. Choose Alternate Audio, Not Auto Select to set DEFAULT=NO and AUTOSELECT=NO. When you don't specify a value for this setting, MediaConvert defaults to Alternate audio, auto select, default. When there is more than one variant in your output group, you must explicitly choose a value for this setting.",
    ),
  ),
  'DescriptiveVideoServiceFlag?': type(CmfcDescriptiveVideoServiceFlagSchema).and(
    type('unknown').describe(
      'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
    ),
  ),
  'IFrameOnlyManifest?': type(CmfcIFrameOnlyManifestSchema).and(
    type('unknown').describe(
      "Choose Include (INCLUDE) to have MediaConvert generate an HLS child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
    ),
  ),
  'KlvMetadata?': type(CmfcKlvMetadataSchema).and(
    type('unknown').describe(
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
    ),
  ),
  'ManifestMetadataSignaling?': type(CmfcManifestMetadataSignalingSchema).and(
    type('unknown').describe(
      'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
    ),
  ),
  'Scte35Esam?': type(CmfcScte35EsamSchema).and(
    type('unknown').describe(
      'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
    ),
  ),
  'Scte35Source?': type(CmfcScte35SourceSchema).and(
    type('unknown').describe(
      "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
    ),
  ),
  'TimedMetadata?': type(CmfcTimedMetadataSchema).and(
    type('unknown').describe(
      'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
    ),
  ),
  'TimedMetadataBoxVersion?': type(CmfcTimedMetadataBoxVersionSchema).and(
    type('unknown').describe(
      'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
    ),
  ),
  'TimedMetadataSchemeIdUri?': type(StringMax1000Schema).and(
    type('unknown').describe(
      'Specify the event message box (eMSG) scheme ID URI (scheme_id_uri) for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. Leave blank to use the default value: https://aomedia.org/emsg/ID3 When you specify a value for ID3 metadata scheme ID URI, you must also set ID3 metadata (timedMetadata) to Passthrough.',
    ),
  ),
  'TimedMetadataValue?': type(StringMax1000Schema).and(
    type('unknown').describe(
      'Specify the event message box (eMSG) value for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. When you specify a value for ID3 Metadata Value, you must also set ID3 metadata (timedMetadata) to Passthrough.',
    ),
  ),
}).describe(
  'These settings relate to the fragmented MP4 container for the segments in your CMAF outputs.',
)

export type CmfcSettings = typeof CmfcSettingsSchema.infer

export const ContainerTypeSchema = type(
  "'F4V' | 'ISMV' | 'M2TS' | 'M3U8' | 'CMFC' | 'MOV' | 'MP4' | 'MPD' | 'MXF' | 'WEBM' | 'RAW'",
).describe(
  'Container for this output. Some containers require a container settings object. If not specified, the default object will be created.',
)

export type ContainerType = typeof ContainerTypeSchema.infer

export const F4vMoovPlacementSchema = type("'PROGRESSIVE_DOWNLOAD' | 'NORMAL'").describe(
  'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
)

export type F4vMoovPlacement = typeof F4vMoovPlacementSchema.infer

export const F4vSettingsSchema = type({
  'MoovPlacement?': type(F4vMoovPlacementSchema).and(
    type('unknown').describe(
      'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
    ),
  ),
}).describe('Settings for F4v container')

export type F4vSettings = typeof F4vSettingsSchema.infer

export const M2tsAudioBufferModelSchema = type("'DVB' | 'ATSC'").describe(
  'Selects between the DVB and ATSC buffer models for Dolby Digital audio.',
)

export type M2tsAudioBufferModel = typeof M2tsAudioBufferModelSchema.infer

export const M2tsAudioDurationSchema = type(
  "'DEFAULT_CODEC_DURATION' | 'MATCH_VIDEO_DURATION'",
).describe(
  'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
)

export type M2tsAudioDuration = typeof M2tsAudioDurationSchema.infer

export const IntegerMin32Max8182Schema = type('number.integer >= 32 & number.integer <= 8182')

export type IntegerMin32Max8182 = typeof IntegerMin32Max8182Schema.infer

export const ListOfIntegerMin32Max8182Schema = type(IntegerMin32Max8182Schema).array()

export type ListOfIntegerMin32Max8182 = typeof ListOfIntegerMin32Max8182Schema.infer

export const M2tsBufferModelSchema = type("'MULTIPLEX' | 'NONE'").describe(
  'Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be able to play back the stream without interruptions.',
)

export type M2tsBufferModel = typeof M2tsBufferModelSchema.infer

export const M2tsDataPtsControlSchema = type("'AUTO' | 'ALIGN_TO_VIDEO'").describe(
  'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
)

export type M2tsDataPtsControl = typeof M2tsDataPtsControlSchema.infer

export const StringMin1Max256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringMin1Max256 = typeof StringMin1Max256Schema.infer

export const IntegerMin25Max10000Schema = type('number.integer >= 25 & number.integer <= 10000')

export type IntegerMin25Max10000 = typeof IntegerMin25Max10000Schema.infer

export const DvbNitSettingsSchema = type({
  'NetworkId?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe('The numeric value placed in the Network Information Table (NIT).'),
  ),
  'NetworkName?': type(StringMin1Max256Schema).and(
    type('unknown').describe(
      'The network name text placed in the network_name_descriptor inside the Network Information Table. Maximum length is 256 characters.',
    ),
  ),
  'NitInterval?': type(IntegerMin25Max10000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
}).describe(
  'Use these settings to insert a DVB Network Information Table (NIT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
)

export type DvbNitSettings = typeof DvbNitSettingsSchema.infer

export const OutputSdtSchema = type(
  "'SDT_FOLLOW' | 'SDT_FOLLOW_IF_PRESENT' | 'SDT_MANUAL' | 'SDT_NONE'",
).describe(
  'Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT information from input stream to output stream. "Follow input SDT if present" copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will enter the SDT information. "No SDT" means output stream will not contain SDT information.',
)

export type OutputSdt = typeof OutputSdtSchema.infer

export const IntegerMin25Max2000Schema = type('number.integer >= 25 & number.integer <= 2000')

export type IntegerMin25Max2000 = typeof IntegerMin25Max2000Schema.infer

export const DvbSdtSettingsSchema = type({
  'OutputSdt?': type(OutputSdtSchema).and(
    type('unknown').describe(
      'Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT information from input stream to output stream. "Follow input SDT if present" copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will enter the SDT information. "No SDT" means output stream will not contain SDT information.',
    ),
  ),
  'SdtInterval?': type(IntegerMin25Max2000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
  'ServiceName?': type(StringMin1Max256Schema).and(
    type('unknown').describe(
      'The service name placed in the service_descriptor in the Service Description Table. Maximum length is 256 characters.',
    ),
  ),
  'ServiceProviderName?': type(StringMin1Max256Schema).and(
    type('unknown').describe(
      'The service provider name placed in the service_descriptor in the Service Description Table. Maximum length is 256 characters.',
    ),
  ),
}).describe(
  'Use these settings to insert a DVB Service Description Table (SDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
)

export type DvbSdtSettings = typeof DvbSdtSettingsSchema.infer

export const IntegerMin1000Max30000Schema = type('number.integer >= 1000 & number.integer <= 30000')

export type IntegerMin1000Max30000 = typeof IntegerMin1000Max30000Schema.infer

export const DvbTdtSettingsSchema = type({
  'TdtInterval?': type(IntegerMin1000Max30000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
}).describe(
  'Use these settings to insert a DVB Time and Date Table (TDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
)

export type DvbTdtSettings = typeof DvbTdtSettingsSchema.infer

export const M2tsEbpAudioIntervalSchema = type(
  "'VIDEO_AND_FIXED_INTERVALS' | 'VIDEO_INTERVAL'",
).describe(
  'When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
)

export type M2tsEbpAudioInterval = typeof M2tsEbpAudioIntervalSchema.infer

export const M2tsEbpPlacementSchema = type("'VIDEO_AND_AUDIO_PIDS' | 'VIDEO_PID'").describe(
  'Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
)

export type M2tsEbpPlacement = typeof M2tsEbpPlacementSchema.infer

export const M2tsEsRateInPesSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'Controls whether to include the ES Rate field in the PES header.',
)

export type M2tsEsRateInPes = typeof M2tsEsRateInPesSchema.infer

export const M2tsForceTsVideoEbpOrderSchema = type("'FORCE' | 'DEFAULT'").describe(
  'Keep the default value (DEFAULT) unless you know that your audio EBP markers are incorrectly appearing before your video EBP markers. To correct this problem, set this value to Force (FORCE).',
)

export type M2tsForceTsVideoEbpOrder = typeof M2tsForceTsVideoEbpOrderSchema.infer

export const M2tsKlvMetadataSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and passes it through to the output transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
)

export type M2tsKlvMetadata = typeof M2tsKlvMetadataSchema.infer

export const IntegerMin0Max500Schema = type('number.integer >= 0 & number.integer <= 500')

export type IntegerMin0Max500 = typeof IntegerMin0Max500Schema.infer

export const IntegerMin0Max10000Schema = type('number.integer >= 0 & number.integer <= 10000')

export type IntegerMin0Max10000 = typeof IntegerMin0Max10000Schema.infer

export const M2tsNielsenId3Schema = type("'INSERT' | 'NONE'").describe(
  'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
)

export type M2tsNielsenId3 = typeof M2tsNielsenId3Schema.infer

export const IntegerMin0Max1000Schema = type('number.integer >= 0 & number.integer <= 1000')

export type IntegerMin0Max1000 = typeof IntegerMin0Max1000Schema.infer

export const M2tsPcrControlSchema = type(
  "'PCR_EVERY_PES_PACKET' | 'CONFIGURED_PCR_PERIOD'",
).describe(
  'When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same as the video or audio elementary stream.',
)

export type M2tsPcrControl = typeof M2tsPcrControlSchema.infer

export const M2tsRateModeSchema = type("'VBR' | 'CBR'").describe(
  'When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up to that bitrate.',
)

export type M2tsRateMode = typeof M2tsRateModeSchema.infer

export const M2tsScte35EsamSchema = type({
  'Scte35EsamPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the SCTE-35 stream in the transport stream generated by ESAM.',
    ),
  ),
}).describe(
  'Settings for SCTE-35 signals from ESAM. Include this in your job settings to put SCTE-35 markers in your HLS and transport stream outputs at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
)

export type M2tsScte35Esam = typeof M2tsScte35EsamSchema.infer

export const M2tsScte35SourceSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE). Also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml). Also enable ESAM SCTE-35 (include the property scte35Esam).",
)

export type M2tsScte35Source = typeof M2tsScte35SourceSchema.infer

export const M2tsSegmentationMarkersSchema = type(
  "'NONE' | 'RAI_SEGSTART' | 'RAI_ADAPT' | 'PSI_SEGSTART' | 'EBP' | 'EBP_LEGACY'",
).describe(
  'Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
)

export type M2tsSegmentationMarkers = typeof M2tsSegmentationMarkersSchema.infer

export const M2tsSegmentationStyleSchema = type("'MAINTAIN_CADENCE' | 'RESET_CADENCE'").describe(
  'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted. When a segmentation style of "reset_cadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of of $segmentation_time seconds. When a segmentation style of "maintain_cadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentation_time seconds. Note that EBP lookahead is a slight exception to this rule.',
)

export type M2tsSegmentationStyle = typeof M2tsSegmentationStyleSchema.infer

export const M2tsSettingsSchema = type({
  'AudioBufferModel?': type(M2tsAudioBufferModelSchema).and(
    type('unknown').describe(
      'Selects between the DVB and ATSC buffer models for Dolby Digital audio.',
    ),
  ),
  'AudioDuration?': type(M2tsAudioDurationSchema).and(
    type('unknown').describe(
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    ),
  ),
  'AudioFramesPerPes?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe('The number of audio frames to insert for each PES packet.'),
  ),
  'AudioPids?': type(ListOfIntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Specify the packet identifiers (PIDs) for any elementary audio streams you include in this output. Specify multiple PIDs as a JSON array. Default is the range 482-492.',
    ),
  ),
  'Bitrate?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify the output bitrate of the transport stream in bits per second. Setting to 0 lets the muxer automatically determine the appropriate bitrate. Other common values are 3750000, 7500000, and 15000000.',
    ),
  ),
  'BufferModel?': type(M2tsBufferModelSchema).and(
    type('unknown').describe(
      'Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be able to play back the stream without interruptions.',
    ),
  ),
  'DataPTSControl?': type(M2tsDataPtsControlSchema).and(
    type('unknown').describe(
      'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
    ),
  ),
  'DvbNitSettings?': type(DvbNitSettingsSchema).and(
    type('unknown').describe(
      'Use these settings to insert a DVB Network Information Table (NIT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
    ),
  ),
  'DvbSdtSettings?': type(DvbSdtSettingsSchema).and(
    type('unknown').describe(
      'Use these settings to insert a DVB Service Description Table (SDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
    ),
  ),
  'DvbSubPids?': type(ListOfIntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Specify the packet identifiers (PIDs) for DVB subtitle data included in this output. Specify multiple PIDs as a JSON array. Default is the range 460-479.',
    ),
  ),
  'DvbTdtSettings?': type(DvbTdtSettingsSchema).and(
    type('unknown').describe(
      'Use these settings to insert a DVB Time and Date Table (TDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
    ),
  ),
  'DvbTeletextPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Specify the packet identifier (PID) for DVB teletext data you include in this output. Default is 499.',
    ),
  ),
  'EbpAudioInterval?': type(M2tsEbpAudioIntervalSchema).and(
    type('unknown').describe(
      'When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
    ),
  ),
  'EbpPlacement?': type(M2tsEbpPlacementSchema).and(
    type('unknown').describe(
      'Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
    ),
  ),
  'EsRateInPes?': type(M2tsEsRateInPesSchema).and(
    type('unknown').describe('Controls whether to include the ES Rate field in the PES header.'),
  ),
  'ForceTsVideoEbpOrder?': type(M2tsForceTsVideoEbpOrderSchema).and(
    type('unknown').describe(
      'Keep the default value (DEFAULT) unless you know that your audio EBP markers are incorrectly appearing before your video EBP markers. To correct this problem, set this value to Force (FORCE).',
    ),
  ),
  'FragmentTime?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'The length, in seconds, of each fragment. Only used with EBP markers.',
    ),
  ),
  'KlvMetadata?': type(M2tsKlvMetadataSchema).and(
    type('unknown').describe(
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and passes it through to the output transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
    ),
  ),
  'MaxPcrInterval?': type(IntegerMin0Max500Schema).and(
    type('unknown').describe(
      'Specify the maximum time, in milliseconds, between Program Clock References (PCRs) inserted into the transport stream.',
    ),
  ),
  'MinEbpInterval?': type(IntegerMin0Max10000Schema).and(
    type('unknown').describe(
      'When set, enforces that Encoder Boundary Points do not come within the specified time interval of each other by looking ahead at input video. If another EBP is going to come in within the specified time interval, the current EBP is not emitted, and the segment is "stretched" to the next marker. The lookahead value does not add latency to the system. The Live Event must be configured elsewhere to create sufficient latency to make the lookahead accurate.',
    ),
  ),
  'NielsenId3?': type(M2tsNielsenId3Schema).and(
    type('unknown').describe(
      'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
    ),
  ),
  'NullPacketBitrate?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'Value in bits per second of extra null packets to insert into the transport stream. This can be used if a downstream encryption system requires periodic null packets.',
    ),
  ),
  'PatInterval?': type(IntegerMin0Max1000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
  'PcrControl?': type(M2tsPcrControlSchema).and(
    type('unknown').describe(
      'When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same as the video or audio elementary stream.',
    ),
  ),
  'PcrPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Specify the packet identifier (PID) for the program clock reference (PCR) in this output. If you do not specify a value, the service will use the value for Video PID (VideoPid).',
    ),
  ),
  'PmtInterval?': type(IntegerMin0Max1000Schema).and(
    type('unknown').describe(
      'Specify the number of milliseconds between instances of the program map table (PMT) in the output transport stream.',
    ),
  ),
  'PmtPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Specify the packet identifier (PID) for the program map table (PMT) itself. Default is 480.',
    ),
  ),
  'PrivateMetadataPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Specify the packet identifier (PID) of the private metadata stream. Default is 503.',
    ),
  ),
  'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      'Use Program number (programNumber) to specify the program number used in the program map table (PMT) for this output. Default is 1. Program numbers and program map tables are parts of MPEG-2 transport stream containers, used for organizing data.',
    ),
  ),
  'RateMode?': type(M2tsRateModeSchema).and(
    type('unknown').describe(
      'When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up to that bitrate.',
    ),
  ),
  'Scte35Esam?': type(M2tsScte35EsamSchema).and(
    type('unknown').describe(
      'Include this in your job settings to put SCTE-35 markers in your HLS and transport stream outputs at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
    ),
  ),
  'Scte35Pid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Specify the packet identifier (PID) of the SCTE-35 stream in the transport stream.',
    ),
  ),
  'Scte35Source?': type(M2tsScte35SourceSchema).and(
    type('unknown').describe(
      "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE). Also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml). Also enable ESAM SCTE-35 (include the property scte35Esam).",
    ),
  ),
  'SegmentationMarkers?': type(M2tsSegmentationMarkersSchema).and(
    type('unknown').describe(
      'Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
    ),
  ),
  'SegmentationStyle?': type(M2tsSegmentationStyleSchema).and(
    type('unknown').describe(
      'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted. When a segmentation style of "reset_cadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of of $segmentation_time seconds. When a segmentation style of "maintain_cadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentation_time seconds. Note that EBP lookahead is a slight exception to this rule.',
    ),
  ),
  'SegmentationTime?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'Specify the length, in seconds, of each segment. Required unless markers is set to _none_.',
    ),
  ),
  'TimedMetadataPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the ID3 metadata stream in the transport stream.',
    ),
  ),
  'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      'Specify the ID for the transport stream itself in the program map table for this output. Transport stream IDs and program map tables are parts of MPEG-2 transport stream containers, used for organizing data.',
    ),
  ),
  'VideoPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Specify the packet identifier (PID) of the elementary video stream in the transport stream.',
    ),
  ),
}).describe(
  "MPEG-2 TS container settings. These apply to outputs in a File output group when the output's container (ContainerType) is MPEG-2 Transport Stream (M2TS). In these assets, data is organized by the program map table (PMT). Each transport stream program contains subsets of data, including audio, video, and metadata. Each of these subsets of data has a numerical label called a packet identifier (PID). Each transport stream program corresponds to one MediaConvert output. The PMT lists the types of data in a program along with their PID. Downstream systems and players use the program map table to look up the PID for each type of data it accesses and then uses the PIDs to locate specific data within the asset.",
)

export type M2tsSettings = typeof M2tsSettingsSchema.infer

export const M3u8AudioDurationSchema = type(
  "'DEFAULT_CODEC_DURATION' | 'MATCH_VIDEO_DURATION'",
).describe(
  'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
)

export type M3u8AudioDuration = typeof M3u8AudioDurationSchema.infer

export const M3u8DataPtsControlSchema = type("'AUTO' | 'ALIGN_TO_VIDEO'").describe(
  'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
)

export type M3u8DataPtsControl = typeof M3u8DataPtsControlSchema.infer

export const M3u8NielsenId3Schema = type("'INSERT' | 'NONE'").describe(
  'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
)

export type M3u8NielsenId3 = typeof M3u8NielsenId3Schema.infer

export const M3u8PcrControlSchema = type(
  "'PCR_EVERY_PES_PACKET' | 'CONFIGURED_PCR_PERIOD'",
).describe(
  'When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
)

export type M3u8PcrControl = typeof M3u8PcrControlSchema.infer

export const M3u8Scte35SourceSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE) if you don't want manifest conditioning. Choose Passthrough (PASSTHROUGH) and choose Ad markers (adMarkers) if you do want manifest conditioning. In both cases, also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml).",
)

export type M3u8Scte35Source = typeof M3u8Scte35SourceSchema.infer

export const TimedMetadataSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  'Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH) to include ID3 metadata in this output. This includes ID3 metadata from the following features: ID3 timestamp period (timedMetadataId3Period), and Custom ID3 metadata inserter (timedMetadataInsertion). To exclude this ID3 metadata in this output: set ID3 metadata to None (NONE) or leave blank.',
)

export type TimedMetadata = typeof TimedMetadataSchema.infer

export const M3u8SettingsSchema = type({
  'AudioDuration?': type(M3u8AudioDurationSchema).and(
    type('unknown').describe(
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    ),
  ),
  'AudioFramesPerPes?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe('The number of audio frames to insert for each PES packet.'),
  ),
  'AudioPids?': type(ListOfIntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation.',
    ),
  ),
  'DataPTSControl?': type(M3u8DataPtsControlSchema).and(
    type('unknown').describe(
      'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
    ),
  ),
  'MaxPcrInterval?': type(IntegerMin0Max500Schema).and(
    type('unknown').describe(
      'Specify the maximum time, in milliseconds, between Program Clock References (PCRs) inserted into the transport stream.',
    ),
  ),
  'NielsenId3?': type(M3u8NielsenId3Schema).and(
    type('unknown').describe(
      'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
    ),
  ),
  'PatInterval?': type(IntegerMin0Max1000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
  'PcrControl?': type(M3u8PcrControlSchema).and(
    type('unknown').describe(
      'When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
    ),
  ),
  'PcrPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID.',
    ),
  ),
  'PmtInterval?': type(IntegerMin0Max1000Schema).and(
    type('unknown').describe(
      'The number of milliseconds between instances of this table in the output transport stream.',
    ),
  ),
  'PmtPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream.',
    ),
  ),
  'PrivateMetadataPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the private metadata stream in the transport stream.',
    ),
  ),
  'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe('The value of the program number field in the Program Map Table.'),
  ),
  'Scte35Pid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the SCTE-35 stream in the transport stream.',
    ),
  ),
  'Scte35Source?': type(M3u8Scte35SourceSchema).and(
    type('unknown').describe(
      "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE) if you don't want manifest conditioning. Choose Passthrough (PASSTHROUGH) and choose Ad markers (adMarkers) if you do want manifest conditioning. In both cases, also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml).",
    ),
  ),
  'TimedMetadata?': type(TimedMetadataSchema).and(
    type('unknown').describe(
      'Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH) to include ID3 metadata in this output. This includes ID3 metadata from the following features: ID3 timestamp period (timedMetadataId3Period), and Custom ID3 metadata inserter (timedMetadataInsertion). To exclude this ID3 metadata in this output: set ID3 metadata to None (NONE) or leave blank.',
    ),
  ),
  'TimedMetadataPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the ID3 metadata stream in the transport stream.',
    ),
  ),
  'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      'The value of the transport stream ID field in the Program Map Table.',
    ),
  ),
  'VideoPid?': type(IntegerMin32Max8182Schema).and(
    type('unknown').describe(
      'Packet Identifier (PID) of the elementary video stream in the transport stream.',
    ),
  ),
}).describe(
  'These settings relate to the MPEG-2 transport stream (MPEG2-TS) container for the MPEG2-TS segments in your HLS outputs.',
)

export type M3u8Settings = typeof M3u8SettingsSchema.infer

export const MovClapAtomSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  "When enabled, include 'clap' atom if appropriate for the video output settings.",
)

export type MovClapAtom = typeof MovClapAtomSchema.infer

export const MovCslgAtomSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
)

export type MovCslgAtom = typeof MovCslgAtomSchema.infer

export const MovMpeg2FourCCControlSchema = type("'XDCAM' | 'MPEG'").describe(
  'When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes. This increases compatibility with Apple editors and players, but may decrease compatibility with other players. Only applicable when the video codec is MPEG2.',
)

export type MovMpeg2FourCCControl = typeof MovMpeg2FourCCControlSchema.infer

export const MovPaddingControlSchema = type("'OMNEON' | 'NONE'").describe(
  "Unless you need Omneon compatibility: Keep the default value, None. To make this output compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the 'elst' edit list atom. Note that this might cause file rejections when a recipient of the output file doesn't expect this extra padding.",
)

export type MovPaddingControl = typeof MovPaddingControlSchema.infer

export const MovReferenceSchema = type("'SELF_CONTAINED' | 'EXTERNAL'").describe(
  'Always keep the default value (SELF_CONTAINED) for this setting.',
)

export type MovReference = typeof MovReferenceSchema.infer

export const MovSettingsSchema = type({
  'ClapAtom?': type(MovClapAtomSchema).and(
    type('unknown').describe(
      "When enabled, include 'clap' atom if appropriate for the video output settings.",
    ),
  ),
  'CslgAtom?': type(MovCslgAtomSchema).and(
    type('unknown').describe(
      "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
    ),
  ),
  'Mpeg2FourCCControl?': type(MovMpeg2FourCCControlSchema).and(
    type('unknown').describe(
      'When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes. This increases compatibility with Apple editors and players, but may decrease compatibility with other players. Only applicable when the video codec is MPEG2.',
    ),
  ),
  'PaddingControl?': type(MovPaddingControlSchema).and(
    type('unknown').describe(
      "Unless you need Omneon compatibility: Keep the default value, None. To make this output compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the 'elst' edit list atom. Note that this might cause file rejections when a recipient of the output file doesn't expect this extra padding.",
    ),
  ),
  'Reference?': type(MovReferenceSchema).and(
    type('unknown').describe('Always keep the default value (SELF_CONTAINED) for this setting.'),
  ),
}).describe('These settings relate to your QuickTime MOV output container.')

export type MovSettings = typeof MovSettingsSchema.infer

export const Mp4CslgAtomSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
)

export type Mp4CslgAtom = typeof Mp4CslgAtomSchema.infer

export const IntegerMin0Max1Schema = type('number.integer >= 0 & number.integer <= 1')

export type IntegerMin0Max1 = typeof IntegerMin0Max1Schema.infer

export const Mp4FreeSpaceBoxSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'Inserts a free-space box immediately after the moov box.',
)

export type Mp4FreeSpaceBox = typeof Mp4FreeSpaceBoxSchema.infer

export const Mp4MoovPlacementSchema = type("'PROGRESSIVE_DOWNLOAD' | 'NORMAL'").describe(
  'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
)

export type Mp4MoovPlacement = typeof Mp4MoovPlacementSchema.infer

export const Mp4SettingsSchema = type({
  'AudioDuration?': type(CmfcAudioDurationSchema).and(
    type('unknown').describe(
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    ),
  ),
  'CslgAtom?': type(Mp4CslgAtomSchema).and(
    type('unknown').describe(
      "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
    ),
  ),
  'CttsVersion?': type(IntegerMin0Max1Schema).and(
    type('unknown').describe(
      'Ignore this setting unless compliance to the CTTS box version specification matters in your workflow. Specify a value of 1 to set your CTTS box version to 1 and make your output compliant with the specification. When you specify a value of 1, you must also set CSLG atom (cslgAtom) to the value INCLUDE. Keep the default value 0 to set your CTTS box version to 0. This can provide backward compatibility for some players and packagers.',
    ),
  ),
  'FreeSpaceBox?': type(Mp4FreeSpaceBoxSchema).and(
    type('unknown').describe('Inserts a free-space box immediately after the moov box.'),
  ),
  'MoovPlacement?': type(Mp4MoovPlacementSchema).and(
    type('unknown').describe(
      'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
    ),
  ),
  'Mp4MajorBrand?': type(StringSchema).and(
    type('unknown').describe(
      'Overrides the "Major Brand" field in the output file. Usually not necessary to specify.',
    ),
  ),
}).describe(
  'These settings relate to your MP4 output container. You can create audio only outputs with this container. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/supported-codecs-containers-audio-only.html#output-codecs-and-containers-supported-for-audio-only.',
)

export type Mp4Settings = typeof Mp4SettingsSchema.infer

export const MpdAccessibilityCaptionHintsSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  'Optional. Choose Include (INCLUDE) to have MediaConvert mark up your DASH manifest with <Accessibility> elements for embedded 608 captions. This markup isn\'t generally required, but some video players require it to discover and play embedded 608 captions. Keep the default value, Exclude (EXCLUDE), to leave these elements out. When you enable this setting, this is the markup that MediaConvert includes in your manifest: <Accessibility schemeIdUri="urn:scte:dash:cc:cea-608:2015" value="CC1=eng"/>',
)

export type MpdAccessibilityCaptionHints = typeof MpdAccessibilityCaptionHintsSchema.infer

export const MpdAudioDurationSchema = type(
  "'DEFAULT_CODEC_DURATION' | 'MATCH_VIDEO_DURATION'",
).describe(
  'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
)

export type MpdAudioDuration = typeof MpdAudioDurationSchema.infer

export const MpdCaptionContainerTypeSchema = type("'RAW' | 'FRAGMENTED_MP4'").describe(
  'Use this setting only in DASH output groups that include sidecar TTML or IMSC captions. You specify sidecar captions in a separate output from your audio and video. Choose Raw (RAW) for captions in a single XML file in a raw container. Choose Fragmented MPEG-4 (FRAGMENTED_MP4) for captions in XML format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from your video and audio fragmented MP4 files.',
)

export type MpdCaptionContainerType = typeof MpdCaptionContainerTypeSchema.infer

export const MpdKlvMetadataSchema = type("'NONE' | 'PASSTHROUGH'").describe(
  'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
)

export type MpdKlvMetadata = typeof MpdKlvMetadataSchema.infer

export const MpdManifestMetadataSignalingSchema = type("'ENABLED' | 'DISABLED'").describe(
  'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
)

export type MpdManifestMetadataSignaling = typeof MpdManifestMetadataSignalingSchema.infer

export const MpdScte35EsamSchema = type("'INSERT' | 'NONE'").describe(
  'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
)

export type MpdScte35Esam = typeof MpdScte35EsamSchema.infer

export const MpdScte35SourceSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
)

export type MpdScte35Source = typeof MpdScte35SourceSchema.infer

export const MpdTimedMetadataSchema = type("'PASSTHROUGH' | 'NONE'").describe(
  'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
)

export type MpdTimedMetadata = typeof MpdTimedMetadataSchema.infer

export const MpdTimedMetadataBoxVersionSchema = type("'VERSION_0' | 'VERSION_1'").describe(
  'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
)

export type MpdTimedMetadataBoxVersion = typeof MpdTimedMetadataBoxVersionSchema.infer

export const MpdSettingsSchema = type({
  'AccessibilityCaptionHints?': type(MpdAccessibilityCaptionHintsSchema).and(
    type('unknown').describe(
      'Optional. Choose Include (INCLUDE) to have MediaConvert mark up your DASH manifest with <Accessibility> elements for embedded 608 captions. This markup isn\'t generally required, but some video players require it to discover and play embedded 608 captions. Keep the default value, Exclude (EXCLUDE), to leave these elements out. When you enable this setting, this is the markup that MediaConvert includes in your manifest: <Accessibility schemeIdUri="urn:scte:dash:cc:cea-608:2015" value="CC1=eng"/>',
    ),
  ),
  'AudioDuration?': type(MpdAudioDurationSchema).and(
    type('unknown').describe(
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    ),
  ),
  'CaptionContainerType?': type(MpdCaptionContainerTypeSchema).and(
    type('unknown').describe(
      'Use this setting only in DASH output groups that include sidecar TTML or IMSC captions. You specify sidecar captions in a separate output from your audio and video. Choose Raw (RAW) for captions in a single XML file in a raw container. Choose Fragmented MPEG-4 (FRAGMENTED_MP4) for captions in XML format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from your video and audio fragmented MP4 files.',
    ),
  ),
  'KlvMetadata?': type(MpdKlvMetadataSchema).and(
    type('unknown').describe(
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
    ),
  ),
  'ManifestMetadataSignaling?': type(MpdManifestMetadataSignalingSchema).and(
    type('unknown').describe(
      'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
    ),
  ),
  'Scte35Esam?': type(MpdScte35EsamSchema).and(
    type('unknown').describe(
      'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
    ),
  ),
  'Scte35Source?': type(MpdScte35SourceSchema).and(
    type('unknown').describe(
      "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
    ),
  ),
  'TimedMetadata?': type(MpdTimedMetadataSchema).and(
    type('unknown').describe(
      'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
    ),
  ),
  'TimedMetadataBoxVersion?': type(MpdTimedMetadataBoxVersionSchema).and(
    type('unknown').describe(
      'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
    ),
  ),
  'TimedMetadataSchemeIdUri?': type(StringMax1000Schema).and(
    type('unknown').describe(
      'Specify the event message box (eMSG) scheme ID URI (scheme_id_uri) for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. Leave blank to use the default value: https://aomedia.org/emsg/ID3 When you specify a value for ID3 metadata scheme ID URI, you must also set ID3 metadata (timedMetadata) to Passthrough.',
    ),
  ),
  'TimedMetadataValue?': type(StringMax1000Schema).and(
    type('unknown').describe(
      'Specify the event message box (eMSG) value for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. When you specify a value for ID3 Metadata Value, you must also set ID3 metadata (timedMetadata) to Passthrough.',
    ),
  ),
}).describe(
  'These settings relate to the fragmented MP4 container for the segments in your DASH outputs.',
)

export type MpdSettings = typeof MpdSettingsSchema.infer

export const MxfAfdSignalingSchema = type("'NO_COPY' | 'COPY_FROM_VIDEO'").describe(
  "Optional. When you have AFD signaling set up in your output video stream, use this setting to choose whether to also include it in the MXF wrapper. Choose Don't copy (NO_COPY) to exclude AFD signaling from the MXF wrapper. Choose Copy from video stream (COPY_FROM_VIDEO) to copy the AFD values from the video stream for this output to the MXF wrapper. Regardless of which option you choose, the AFD values remain in the video stream. Related settings: To set up your output to include or exclude AFD values, see AfdSignaling, under VideoDescription. On the console, find AFD signaling under the output's video encoding settings.",
)

export type MxfAfdSignaling = typeof MxfAfdSignalingSchema.infer

export const MxfProfileSchema = type("'D_10' | 'XDCAM' | 'OP1A' | 'XAVC'").describe(
  'Specify the MXF profile, also called shim, for this output. When you choose Auto, MediaConvert chooses a profile based on the video codec and resolution. For a list of codecs supported with each MXF profile, see https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html. For more information about the automatic selection behavior, see https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.',
)

export type MxfProfile = typeof MxfProfileSchema.infer

export const MxfXavcDurationModeSchema = type(
  "'ALLOW_ANY_DURATION' | 'DROP_FRAMES_FOR_COMPLIANCE'",
).describe(
  'To create an output that complies with the XAVC file format guidelines for interoperability, keep the default value, Drop frames for compliance (DROP_FRAMES_FOR_COMPLIANCE). To include all frames from your input in this output, keep the default setting, Allow any duration (ALLOW_ANY_DURATION). The number of frames that MediaConvert excludes when you set this to Drop frames for compliance depends on the output frame rate and duration.',
)

export type MxfXavcDurationMode = typeof MxfXavcDurationModeSchema.infer

export const MxfXavcProfileSettingsSchema = type({
  'DurationMode?': type(MxfXavcDurationModeSchema).and(
    type('unknown').describe(
      'To create an output that complies with the XAVC file format guidelines for interoperability, keep the default value, Drop frames for compliance (DROP_FRAMES_FOR_COMPLIANCE). To include all frames from your input in this output, keep the default setting, Allow any duration (ALLOW_ANY_DURATION). The number of frames that MediaConvert excludes when you set this to Drop frames for compliance depends on the output frame rate and duration.',
    ),
  ),
  'MaxAncDataSize?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Specify a value for this setting only for outputs that you set up with one of these two XAVC profiles: XAVC HD Intra CBG (XAVC_HD_INTRA_CBG) or XAVC 4K Intra CBG (XAVC_4K_INTRA_CBG). Specify the amount of space in each frame that the service reserves for ancillary data, such as teletext captions. The default value for this setting is 1492 bytes per frame. This should be sufficient to prevent overflow unless you have multiple pages of teletext captions data. If you have a large amount of teletext data, specify a larger number.',
    ),
  ),
}).describe(
  'Specify the XAVC profile settings for MXF outputs when you set your MXF profile to XAVC.',
)

export type MxfXavcProfileSettings = typeof MxfXavcProfileSettingsSchema.infer

export const MxfSettingsSchema = type({
  'AfdSignaling?': type(MxfAfdSignalingSchema).and(
    type('unknown').describe(
      "Optional. When you have AFD signaling set up in your output video stream, use this setting to choose whether to also include it in the MXF wrapper. Choose Don't copy (NO_COPY) to exclude AFD signaling from the MXF wrapper. Choose Copy from video stream (COPY_FROM_VIDEO) to copy the AFD values from the video stream for this output to the MXF wrapper. Regardless of which option you choose, the AFD values remain in the video stream. Related settings: To set up your output to include or exclude AFD values, see AfdSignaling, under VideoDescription. On the console, find AFD signaling under the output's video encoding settings.",
    ),
  ),
  'Profile?': type(MxfProfileSchema).and(
    type('unknown').describe(
      'Specify the MXF profile, also called shim, for this output. When you choose Auto, MediaConvert chooses a profile based on the video codec and resolution. For a list of codecs supported with each MXF profile, see https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html. For more information about the automatic selection behavior, see https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.',
    ),
  ),
  'XavcProfileSettings?': type(MxfXavcProfileSettingsSchema).and(
    type('unknown').describe(
      'Specify the XAVC profile settings for MXF outputs when you set your MXF profile to XAVC.',
    ),
  ),
}).describe('These settings relate to your MXF output container.')

export type MxfSettings = typeof MxfSettingsSchema.infer

export const ContainerSettingsSchema = type({
  'CmfcSettings?': type(CmfcSettingsSchema).and(
    type('unknown').describe(
      'These settings relate to the fragmented MP4 container for the segments in your CMAF outputs.',
    ),
  ),
  'Container?': type(ContainerTypeSchema).and(
    type('unknown').describe(
      'Container for this output. Some containers require a container settings object. If not specified, the default object will be created.',
    ),
  ),
  'F4vSettings?': type(F4vSettingsSchema).and(
    type('unknown').describe('Settings for F4v container'),
  ),
  'M2tsSettings?': type(M2tsSettingsSchema).and(
    type('unknown').describe(
      "MPEG-2 TS container settings. These apply to outputs in a File output group when the output's container (ContainerType) is MPEG-2 Transport Stream (M2TS). In these assets, data is organized by the program map table (PMT). Each transport stream program contains subsets of data, including audio, video, and metadata. Each of these subsets of data has a numerical label called a packet identifier (PID). Each transport stream program corresponds to one MediaConvert output. The PMT lists the types of data in a program along with their PID. Downstream systems and players use the program map table to look up the PID for each type of data it accesses and then uses the PIDs to locate specific data within the asset.",
    ),
  ),
  'M3u8Settings?': type(M3u8SettingsSchema).and(
    type('unknown').describe(
      'These settings relate to the MPEG-2 transport stream (MPEG2-TS) container for the MPEG2-TS segments in your HLS outputs.',
    ),
  ),
  'MovSettings?': type(MovSettingsSchema).and(
    type('unknown').describe('These settings relate to your QuickTime MOV output container.'),
  ),
  'Mp4Settings?': type(Mp4SettingsSchema).and(
    type('unknown').describe(
      'These settings relate to your MP4 output container. You can create audio only outputs with this container. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/supported-codecs-containers-audio-only.html#output-codecs-and-containers-supported-for-audio-only.',
    ),
  ),
  'MpdSettings?': type(MpdSettingsSchema).and(
    type('unknown').describe(
      'These settings relate to the fragmented MP4 container for the segments in your DASH outputs.',
    ),
  ),
  'MxfSettings?': type(MxfSettingsSchema).and(
    type('unknown').describe('These settings relate to your MXF output container.'),
  ),
}).describe('Container specific settings.')

export type ContainerSettings = typeof ContainerSettingsSchema.infer

export const HlsAudioOnlyContainerSchema = type("'AUTOMATIC' | 'M2TS'").describe(
  'Use this setting only in audio-only outputs. Choose MPEG-2 Transport Stream (M2TS) to create a file in an MPEG2-TS container. Keep the default value Automatic (AUTOMATIC) to create a raw audio-only file with no container. Regardless of the value that you specify here, if this output has video, the service will place outputs into an MPEG2-TS container.',
)

export type HlsAudioOnlyContainer = typeof HlsAudioOnlyContainerSchema.infer

export const HlsAudioTrackTypeSchema = type(
  "'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT' | 'ALTERNATE_AUDIO_AUTO_SELECT' | 'ALTERNATE_AUDIO_NOT_AUTO_SELECT' | 'AUDIO_ONLY_VARIANT_STREAM'",
).describe(
  'Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES Alternate Audio, not Auto Select Alternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
)

export type HlsAudioTrackType = typeof HlsAudioTrackTypeSchema.infer

export const HlsDescriptiveVideoServiceFlagSchema = type("'DONT_FLAG' | 'FLAG'").describe(
  'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
)

export type HlsDescriptiveVideoServiceFlag = typeof HlsDescriptiveVideoServiceFlagSchema.infer

export const HlsIFrameOnlyManifestSchema = type("'INCLUDE' | 'EXCLUDE'").describe(
  "Choose Include (INCLUDE) to have MediaConvert generate a child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
)

export type HlsIFrameOnlyManifest = typeof HlsIFrameOnlyManifestSchema.infer

export const HlsSettingsSchema = type({
  'AudioGroupId?': type(StringSchema).and(
    type('unknown').describe('Specifies the group to which the audio rendition belongs.'),
  ),
  'AudioOnlyContainer?': type(HlsAudioOnlyContainerSchema).and(
    type('unknown').describe(
      'Use this setting only in audio-only outputs. Choose MPEG-2 Transport Stream (M2TS) to create a file in an MPEG2-TS container. Keep the default value Automatic (AUTOMATIC) to create an audio-only file in a raw container. Regardless of the value that you specify here, if this output has video, the service will place the output into an MPEG2-TS container.',
    ),
  ),
  'AudioRenditionSets?': type(StringSchema).and(
    type('unknown').describe(
      "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
    ),
  ),
  'AudioTrackType?': type(HlsAudioTrackTypeSchema).and(
    type('unknown').describe(
      'Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES Alternate Audio, not Auto Select Alternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
    ),
  ),
  'DescriptiveVideoServiceFlag?': type(HlsDescriptiveVideoServiceFlagSchema).and(
    type('unknown').describe(
      'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
    ),
  ),
  'IFrameOnlyManifest?': type(HlsIFrameOnlyManifestSchema).and(
    type('unknown').describe(
      "Choose Include (INCLUDE) to have MediaConvert generate a child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
    ),
  ),
  'SegmentModifier?': type(StringSchema).and(
    type('unknown').describe(
      'Use this setting to add an identifying string to the filename of each segment. The service adds this string between the name modifier and segment index number. You can use format identifiers in the string. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/using-variables-in-your-job-settings.html',
    ),
  ),
}).describe('Settings for HLS output groups')

export type HlsSettings = typeof HlsSettingsSchema.infer

export const OutputSettingsSchema = type({
  'HlsSettings?': type(HlsSettingsSchema).and(
    type('unknown').describe('Settings for HLS output groups'),
  ),
}).describe('Specific settings for this type of output.')

export type OutputSettings = typeof OutputSettingsSchema.infer

export const StringMin0Schema = type('string').narrow(
  (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
)

export type StringMin0 = typeof StringMin0Schema.infer

export const AfdSignalingSchema = type("'NONE' | 'AUTO' | 'FIXED'").describe(
  'This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling (AfdSignaling) to specify whether the service includes AFD values in the output video data and what those values are. * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input AFD values and instead encode the value specified in the job. * Choose Auto to calculate output AFD values based on the input AFD scaler data.',
)

export type AfdSignaling = typeof AfdSignalingSchema.infer

export const AntiAliasSchema = type("'DISABLED' | 'ENABLED'").describe(
  'The anti-alias filter is automatically applied to all outputs. The service no longer accepts the value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the setting.',
)

export type AntiAlias = typeof AntiAliasSchema.infer

export const Av1AdaptiveQuantizationSchema = type(
  "'OFF' | 'LOW' | 'MEDIUM' | 'HIGH' | 'HIGHER' | 'MAX'",
).describe(
  'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to Spatial adaptive quantization (spatialAdaptiveQuantization).',
)

export type Av1AdaptiveQuantization = typeof Av1AdaptiveQuantizationSchema.infer

export const Av1BitDepthSchema = type("'BIT_8' | 'BIT_10'").describe(
  'Specify the Bit depth (Av1BitDepth). You can choose 8-bit (BIT_8) or 10-bit (BIT_10).',
)

export type Av1BitDepth = typeof Av1BitDepthSchema.infer

export const Av1FramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type Av1FramerateControl = typeof Av1FramerateControlSchema.infer

export const Av1FramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type Av1FramerateConversionAlgorithm = typeof Av1FramerateConversionAlgorithmSchema.infer

export const IntegerMin1000Max1152000000Schema = type(
  'number.integer >= 1000 & number.integer <= 1152000000',
)

export type IntegerMin1000Max1152000000 = typeof IntegerMin1000Max1152000000Schema.infer

export const IntegerMin0Max15Schema = type('number.integer >= 0 & number.integer <= 15')

export type IntegerMin0Max15 = typeof IntegerMin0Max15Schema.infer

export const IntegerMin1Max10Schema = type('number.integer >= 1 & number.integer <= 10')

export type IntegerMin1Max10 = typeof IntegerMin1Max10Schema.infer

export const DoubleMin0Max1Schema = type('number')

export type DoubleMin0Max1 = typeof DoubleMin0Max1Schema.infer

export const Av1QvbrSettingsSchema = type({
  'QvbrQualityLevel?': type(IntegerMin1Max10Schema).and(
    type('unknown').describe(
      'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
    ),
  ),
  'QvbrQualityLevelFineTune?': type(DoubleMin0Max1Schema).and(
    type('unknown').describe(
      'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
    ),
  ),
}).describe(
  'Settings for quality-defined variable bitrate encoding with the AV1 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
)

export type Av1QvbrSettings = typeof Av1QvbrSettingsSchema.infer

export const Av1RateControlModeSchema = type("'QVBR'").describe(
  "'With AV1 outputs, for rate control mode, MediaConvert supports only quality-defined variable bitrate (QVBR). You can''t use CBR or VBR.'",
)

export type Av1RateControlMode = typeof Av1RateControlModeSchema.infer

export const IntegerMin1Max32Schema = type('number.integer >= 1 & number.integer <= 32')

export type IntegerMin1Max32 = typeof IntegerMin1Max32Schema.infer

export const Av1SpatialAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
)

export type Av1SpatialAdaptiveQuantization = typeof Av1SpatialAdaptiveQuantizationSchema.infer

export const Av1SettingsSchema = type({
  'AdaptiveQuantization?': type(Av1AdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to Spatial adaptive quantization (spatialAdaptiveQuantization).',
    ),
  ),
  'BitDepth?': type(Av1BitDepthSchema).and(
    type('unknown').describe(
      'Specify the Bit depth (Av1BitDepth). You can choose 8-bit (BIT_8) or 10-bit (BIT_10).',
    ),
  ),
  'FramerateControl?': type(Av1FramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(Av1FramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'GopSize?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      "Specify the GOP length (keyframe interval) in frames. With AV1, MediaConvert doesn't support GOP length in seconds. This value must be greater than zero and preferably equal to 1 + ((numberBFrames + 1) * x), where x is an integer value.",
    ),
  ),
  'MaxBitrate?': type(IntegerMin1000Max1152000000Schema).and(
    type('unknown').describe(
      'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
    ),
  ),
  'NumberBFramesBetweenReferenceFrames?': type(IntegerMin0Max15Schema).and(
    type('unknown').describe(
      'Specify from the number of B-frames, in the range of 0-15. For AV1 encoding, we recommend using 7 or 15. Choose a larger number for a lower bitrate and smaller file size; choose a smaller number for better video quality.',
    ),
  ),
  'QvbrSettings?': type(Av1QvbrSettingsSchema).and(
    type('unknown').describe(
      'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
    ),
  ),
  'RateControlMode?': type(Av1RateControlModeSchema).and(
    type('unknown').describe(
      "'With AV1 outputs, for rate control mode, MediaConvert supports only quality-defined variable bitrate (QVBR). You can''t use CBR or VBR.'",
    ),
  ),
  'Slices?': type(IntegerMin1Max32Schema).and(
    type('unknown').describe(
      'Specify the number of slices per picture. This value must be 1, 2, 4, 8, 16, or 32. For progressive pictures, this value must be less than or equal to the number of macroblock rows. For interlaced pictures, this value must be less than or equal to half the number of macroblock rows.',
    ),
  ),
  'SpatialAdaptiveQuantization?': type(Av1SpatialAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
    ),
  ),
}).describe('Required when you set Codec, under VideoDescription>CodecSettings to the value AV1.')

export type Av1Settings = typeof Av1SettingsSchema.infer

export const AvcIntraClassSchema = type(
  "'CLASS_50' | 'CLASS_100' | 'CLASS_200' | 'CLASS_4K_2K'",
).describe(
  'Specify the AVC-Intra class of your output. The AVC-Intra class selection determines the output video bit rate depending on the frame rate of the output. Outputs with higher class values have higher bitrates and improved image quality. Note that for Class 4K/2K, MediaConvert supports only 4:2:2 chroma subsampling.',
)

export type AvcIntraClass = typeof AvcIntraClassSchema.infer

export const AvcIntraUhdQualityTuningLevelSchema = type("'SINGLE_PASS' | 'MULTI_PASS'").describe(
  'Optional. Use Quality tuning level (qualityTuningLevel) to choose how many transcoding passes MediaConvert does with your video. When you choose Multi-pass (MULTI_PASS), your video quality is better and your output bitrate is more accurate. That is, the actual bitrate of your output is closer to the target bitrate defined in the specification. When you choose Single-pass (SINGLE_PASS), your encoding time is faster. The default behavior is Single-pass (SINGLE_PASS).',
)

export type AvcIntraUhdQualityTuningLevel = typeof AvcIntraUhdQualityTuningLevelSchema.infer

export const AvcIntraUhdSettingsSchema = type({
  'QualityTuningLevel?': type(AvcIntraUhdQualityTuningLevelSchema).and(
    type('unknown').describe(
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how many transcoding passes MediaConvert does with your video. When you choose Multi-pass (MULTI_PASS), your video quality is better and your output bitrate is more accurate. That is, the actual bitrate of your output is closer to the target bitrate defined in the specification. When you choose Single-pass (SINGLE_PASS), your encoding time is faster. The default behavior is Single-pass (SINGLE_PASS).',
    ),
  ),
}).describe(
  "Optional when you set AVC-Intra class (avcIntraClass) to Class 4K/2K (CLASS_4K_2K). When you set AVC-Intra class to a different value, this object isn't allowed.",
)

export type AvcIntraUhdSettings = typeof AvcIntraUhdSettingsSchema.infer

export const AvcIntraFramerateControlSchema = type(
  "'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'",
).describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type AvcIntraFramerateControl = typeof AvcIntraFramerateControlSchema.infer

export const AvcIntraFramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type AvcIntraFramerateConversionAlgorithm =
  typeof AvcIntraFramerateConversionAlgorithmSchema.infer

export const IntegerMin24Max60000Schema = type('number.integer >= 24 & number.integer <= 60000')

export type IntegerMin24Max60000 = typeof IntegerMin24Max60000Schema.infer

export const AvcIntraInterlaceModeSchema = type(
  "'PROGRESSIVE' | 'TOP_FIELD' | 'BOTTOM_FIELD' | 'FOLLOW_TOP_FIELD' | 'FOLLOW_BOTTOM_FIELD'",
).describe(
  "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
)

export type AvcIntraInterlaceMode = typeof AvcIntraInterlaceModeSchema.infer

export const AvcIntraScanTypeConversionModeSchema = type(
  "'INTERLACED' | 'INTERLACED_OPTIMIZE'",
).describe(
  "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
)

export type AvcIntraScanTypeConversionMode = typeof AvcIntraScanTypeConversionModeSchema.infer

export const AvcIntraSlowPalSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
)

export type AvcIntraSlowPal = typeof AvcIntraSlowPalSchema.infer

export const AvcIntraTelecineSchema = type("'NONE' | 'HARD'").describe(
  'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
)

export type AvcIntraTelecine = typeof AvcIntraTelecineSchema.infer

export const AvcIntraSettingsSchema = type({
  'AvcIntraClass?': type(AvcIntraClassSchema).and(
    type('unknown').describe(
      'Specify the AVC-Intra class of your output. The AVC-Intra class selection determines the output video bit rate depending on the frame rate of the output. Outputs with higher class values have higher bitrates and improved image quality. Note that for Class 4K/2K, MediaConvert supports only 4:2:2 chroma subsampling.',
    ),
  ),
  'AvcIntraUhdSettings?': type(AvcIntraUhdSettingsSchema).and(
    type('unknown').describe(
      "Optional when you set AVC-Intra class (avcIntraClass) to Class 4K/2K (CLASS_4K_2K). When you set AVC-Intra class to a different value, this object isn't allowed.",
    ),
  ),
  'FramerateControl?': type(AvcIntraFramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(AvcIntraFramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max1001Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin24Max60000Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'InterlaceMode?': type(AvcIntraInterlaceModeSchema).and(
    type('unknown').describe(
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    ),
  ),
  'ScanTypeConversionMode?': type(AvcIntraScanTypeConversionModeSchema).and(
    type('unknown').describe(
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    ),
  ),
  'SlowPal?': type(AvcIntraSlowPalSchema).and(
    type('unknown').describe(
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
    ),
  ),
  'Telecine?': type(AvcIntraTelecineSchema).and(
    type('unknown').describe(
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
    ),
  ),
}).describe(
  'Required when you choose AVC-Intra for your output video codec. For more information about the AVC-Intra settings, see the relevant specification. For detailed information about SD and HD in AVC-Intra, see https://ieeexplore.ieee.org/document/7290936. For information about 4K/2K in AVC-Intra, see https://pro-av.panasonic.net/en/avc-ultra/AVC-ULTRAoverview.pdf.',
)

export type AvcIntraSettings = typeof AvcIntraSettingsSchema.infer

export const VideoCodecSchema = type(
  "'AV1' | 'AVC_INTRA' | 'FRAME_CAPTURE' | 'H_264' | 'H_265' | 'MPEG2' | 'PRORES' | 'VC3' | 'VP8' | 'VP9' | 'XAVC'",
).describe('Type of video codec')

export type VideoCodec = typeof VideoCodecSchema.infer

export const IntegerMin1Max10000000Schema = type('number.integer >= 1 & number.integer <= 10000000')

export type IntegerMin1Max10000000 = typeof IntegerMin1Max10000000Schema.infer

export const IntegerMin1Max100Schema = type('number.integer >= 1 & number.integer <= 100')

export type IntegerMin1Max100 = typeof IntegerMin1Max100Schema.infer

export const FrameCaptureSettingsSchema = type({
  'FramerateDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Frame capture will encode the first frame of the output stream, then one frame every framerateDenominator/framerateNumerator seconds. For example, settings of framerateNumerator = 1 and framerateDenominator = 3 (a rate of 1/3 frame per second) will capture the first frame, then 1 frame every 3s. Files will be named as filename.n.jpg where n is the 0-based sequence number of each Capture.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Frame capture will encode the first frame of the output stream, then one frame every framerateDenominator/framerateNumerator seconds. For example, settings of framerateNumerator = 1 and framerateDenominator = 3 (a rate of 1/3 frame per second) will capture the first frame, then 1 frame every 3s. Files will be named as filename.NNNNNNN.jpg where N is the 0-based frame sequence number zero padded to 7 decimal places.',
    ),
  ),
  'MaxCaptures?': type(IntegerMin1Max10000000Schema).and(
    type('unknown').describe('Maximum number of captures (encoded jpg output files).'),
  ),
  'Quality?': type(IntegerMin1Max100Schema).and(
    type('unknown').describe('JPEG Quality - a higher value equals higher quality.'),
  ),
}).describe(
  'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value FRAME_CAPTURE.',
)

export type FrameCaptureSettings = typeof FrameCaptureSettingsSchema.infer

export const H264AdaptiveQuantizationSchema = type(
  "'OFF' | 'AUTO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'HIGHER' | 'MAX'",
).describe(
  "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set H264AdaptiveQuantization to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization (H264AdaptiveQuantization) to Off (OFF). Related settings: The value that you choose here applies to the following settings: H264FlickerAdaptiveQuantization, H264SpatialAdaptiveQuantization, and H264TemporalAdaptiveQuantization.",
)

export type H264AdaptiveQuantization = typeof H264AdaptiveQuantizationSchema.infer

export const BandwidthReductionFilterSharpeningSchema = type(
  "'LOW' | 'MEDIUM' | 'HIGH' | 'OFF'",
).describe(
  'Optionally specify the level of sharpening to apply when you use the Bandwidth reduction filter.  Sharpening adds contrast to the edges of your video content and can reduce softness. Keep the default value Off to apply no sharpening. Set Sharpening strength to Low to apply a minimal amount of sharpening, or High to apply a maximum amount of sharpening.',
)

export type BandwidthReductionFilterSharpening =
  typeof BandwidthReductionFilterSharpeningSchema.infer

export const BandwidthReductionFilterStrengthSchema = type(
  "'LOW' | 'MEDIUM' | 'HIGH' | 'AUTO' | 'OFF'",
).describe(
  'Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that you choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in video quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth reduction, choose High. We recommend that you choose High for low bitrate outputs. Note that High may incur a slight increase in the softness of your output.',
)

export type BandwidthReductionFilterStrength = typeof BandwidthReductionFilterStrengthSchema.infer

export const BandwidthReductionFilterSchema = type({
  'Sharpening?': type(BandwidthReductionFilterSharpeningSchema).and(
    type('unknown').describe(
      'Optionally specify the level of sharpening to apply when you use the Bandwidth reduction filter.  Sharpening adds contrast to the edges of your video content and can reduce softness. Keep the default value Off to apply no sharpening. Set Sharpening strength to Low to apply a minimal amount of sharpening, or High to apply a maximum amount of sharpening.',
    ),
  ),
  'Strength?': type(BandwidthReductionFilterStrengthSchema).and(
    type('unknown').describe(
      'Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that you choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in video quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth reduction, choose High. We recommend that you choose High for low bitrate outputs. Note that High may incur a slight increase in the softness of your output.',
    ),
  ),
}).describe(
  'The Bandwidth reduction filter increases the video quality of your output relative to its bitrate. Use to lower the bitrate of your constant quality QVBR output, with little or no perceptual decrease in quality. Or, use to increase the video quality of outputs with other rate control modes relative to the bitrate that you specify. Bandwidth reduction increases further when your input is low quality or noisy. Outputs that use this feature incur pro-tier pricing. When you include Bandwidth reduction filter, you cannot include the Noise reducer preprocessor.',
)

export type BandwidthReductionFilter = typeof BandwidthReductionFilterSchema.infer

export const H264CodecLevelSchema = type
  .enumerated(
    'AUTO',
    'LEVEL_1',
    'LEVEL_1_1',
    'LEVEL_1_2',
    'LEVEL_1_3',
    'LEVEL_2',
    'LEVEL_2_1',
    'LEVEL_2_2',
    'LEVEL_3',
    'LEVEL_3_1',
    'LEVEL_3_2',
    'LEVEL_4',
    'LEVEL_4_1',
    'LEVEL_4_2',
    'LEVEL_5',
    'LEVEL_5_1',
    'LEVEL_5_2',
  )
  .describe(
    "Specify an H.264 level that is consistent with your output video settings. If you aren't sure what level to specify, choose Auto (AUTO).",
  )

export type H264CodecLevel = typeof H264CodecLevelSchema.infer

export const H264CodecProfileSchema = type(
  "'BASELINE' | 'HIGH' | 'HIGH_10BIT' | 'HIGH_422' | 'HIGH_422_10BIT' | 'MAIN'",
).describe(
  'H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License.',
)

export type H264CodecProfile = typeof H264CodecProfileSchema.infer

export const H264DynamicSubGopSchema = type("'ADAPTIVE' | 'STATIC'").describe(
  'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
)

export type H264DynamicSubGop = typeof H264DynamicSubGopSchema.infer

export const H264EntropyEncodingSchema = type("'CABAC' | 'CAVLC'").describe(
  'Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC.',
)

export type H264EntropyEncoding = typeof H264EntropyEncodingSchema.infer

export const H264FieldEncodingSchema = type("'PAFF' | 'FORCE_FIELD' | 'MBAFF'").describe(
  'The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have MediaConvert use PAFF encoding for interlaced outputs. Choose Force field (FORCE_FIELD) to disable PAFF encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have MediaConvert use MBAFF encoding for interlaced outputs.',
)

export type H264FieldEncoding = typeof H264FieldEncodingSchema.infer

export const H264FlickerAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264FlickerAdaptiveQuantization is Disabled (DISABLED). Change this value to Enabled (ENABLED) to reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. To manually enable or disable H264FlickerAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.',
)

export type H264FlickerAdaptiveQuantization = typeof H264FlickerAdaptiveQuantizationSchema.infer

export const H264FramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type H264FramerateControl = typeof H264FramerateControlSchema.infer

export const H264FramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type H264FramerateConversionAlgorithm = typeof H264FramerateConversionAlgorithmSchema.infer

export const H264GopBReferenceSchema = type("'DISABLED' | 'ENABLED'").describe(
  'If enable, use reference B frames for GOP structures that have B frames > 1.',
)

export type H264GopBReference = typeof H264GopBReferenceSchema.infer

export const H264GopSizeUnitsSchema = type("'FRAMES' | 'SECONDS' | 'AUTO'").describe(
  "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
)

export type H264GopSizeUnits = typeof H264GopSizeUnitsSchema.infer

export const IntegerMin0Max1152000000Schema = type(
  'number.integer >= 0 & number.integer <= 1152000000',
)

export type IntegerMin0Max1152000000 = typeof IntegerMin0Max1152000000Schema.infer

export const H264InterlaceModeSchema = type(
  "'PROGRESSIVE' | 'TOP_FIELD' | 'BOTTOM_FIELD' | 'FOLLOW_TOP_FIELD' | 'FOLLOW_BOTTOM_FIELD'",
).describe(
  "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
)

export type H264InterlaceMode = typeof H264InterlaceModeSchema.infer

export const IntegerMin0Max30Schema = type('number.integer >= 0 & number.integer <= 30')

export type IntegerMin0Max30 = typeof IntegerMin0Max30Schema.infer

export const IntegerMin0Max7Schema = type('number.integer >= 0 & number.integer <= 7')

export type IntegerMin0Max7 = typeof IntegerMin0Max7Schema.infer

export const H264ParControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
)

export type H264ParControl = typeof H264ParControlSchema.infer

export const H264QualityTuningLevelSchema = type(
  "'SINGLE_PASS' | 'SINGLE_PASS_HQ' | 'MULTI_PASS_HQ'",
).describe(
  'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
)

export type H264QualityTuningLevel = typeof H264QualityTuningLevelSchema.infer

export const H264QvbrSettingsSchema = type({
  'MaxAverageBitrate?': type(IntegerMin1000Max1152000000Schema).and(
    type('unknown').describe(
      'Use this setting only when Rate control mode is QVBR and Quality tuning level is Multi-pass HQ. For Max average bitrate values suited to the complexity of your input video, the service limits the average bitrate of the video part of this output to the value that you choose. That is, the total size of the video element is less than or equal to the value you set multiplied by the number of seconds of encoded output.',
    ),
  ),
  'QvbrQualityLevel?': type(IntegerMin1Max10Schema).and(
    type('unknown').describe(
      'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
    ),
  ),
  'QvbrQualityLevelFineTune?': type(DoubleMin0Max1Schema).and(
    type('unknown').describe(
      'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
    ),
  ),
}).describe(
  'Settings for quality-defined variable bitrate encoding with the H.264 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
)

export type H264QvbrSettings = typeof H264QvbrSettingsSchema.infer

export const H264RateControlModeSchema = type("'VBR' | 'CBR' | 'QVBR'").describe(
  'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
)

export type H264RateControlMode = typeof H264RateControlModeSchema.infer

export const H264RepeatPpsSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Places a PPS header on each encoded picture, even if repeated.',
)

export type H264RepeatPps = typeof H264RepeatPpsSchema.infer

export const H264ScanTypeConversionModeSchema = type(
  "'INTERLACED' | 'INTERLACED_OPTIMIZE'",
).describe(
  "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
)

export type H264ScanTypeConversionMode = typeof H264ScanTypeConversionModeSchema.infer

export const H264SceneChangeDetectSchema = type(
  "'DISABLED' | 'ENABLED' | 'TRANSITION_DETECTION'",
).describe(
  'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
)

export type H264SceneChangeDetect = typeof H264SceneChangeDetectSchema.infer

export const H264SlowPalSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
)

export type H264SlowPal = typeof H264SlowPalSchema.infer

export const IntegerMin0Max128Schema = type('number.integer >= 0 & number.integer <= 128')

export type IntegerMin0Max128 = typeof IntegerMin0Max128Schema.infer

export const H264SpatialAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "Only use this setting when you change the default value, Auto (AUTO), for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264SpatialAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to set H264SpatialAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (H264AdaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher. To manually enable or disable H264SpatialAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
)

export type H264SpatialAdaptiveQuantization = typeof H264SpatialAdaptiveQuantizationSchema.infer

export const H264SyntaxSchema = type("'DEFAULT' | 'RP2027'").describe(
  'Produces a bitstream compliant with SMPTE RP-2027.',
)

export type H264Syntax = typeof H264SyntaxSchema.infer

export const H264TelecineSchema = type("'NONE' | 'SOFT' | 'HARD'").describe(
  'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
)

export type H264Telecine = typeof H264TelecineSchema.infer

export const H264TemporalAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264TemporalAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to set H264TemporalAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization). To manually enable or disable H264TemporalAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
)

export type H264TemporalAdaptiveQuantization = typeof H264TemporalAdaptiveQuantizationSchema.infer

export const H264UnregisteredSeiTimecodeSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
)

export type H264UnregisteredSeiTimecode = typeof H264UnregisteredSeiTimecodeSchema.infer

export const H264SettingsSchema = type({
  'AdaptiveQuantization?': type(H264AdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set H264AdaptiveQuantization to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization (H264AdaptiveQuantization) to Off (OFF). Related settings: The value that you choose here applies to the following settings: H264FlickerAdaptiveQuantization, H264SpatialAdaptiveQuantization, and H264TemporalAdaptiveQuantization.",
    ),
  ),
  'BandwidthReductionFilter?': type(BandwidthReductionFilterSchema).and(
    type('unknown').describe(
      'The Bandwidth reduction filter increases the video quality of your output relative to its bitrate. Use to lower the bitrate of your constant quality QVBR output, with little or no perceptual decrease in quality. Or, use to increase the video quality of outputs with other rate control modes relative to the bitrate that you specify. Bandwidth reduction increases further when your input is low quality or noisy. Outputs that use this feature incur pro-tier pricing. When you include Bandwidth reduction filter, you cannot include the Noise reducer preprocessor.',
    ),
  ),
  'Bitrate?': type(IntegerMin1000Max1152000000Schema).and(
    type('unknown').describe(
      'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
    ),
  ),
  'CodecLevel?': type(H264CodecLevelSchema).and(
    type('unknown').describe(
      "Specify an H.264 level that is consistent with your output video settings. If you aren't sure what level to specify, choose Auto (AUTO).",
    ),
  ),
  'CodecProfile?': type(H264CodecProfileSchema).and(
    type('unknown').describe(
      'H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License.',
    ),
  ),
  'DynamicSubGop?': type(H264DynamicSubGopSchema).and(
    type('unknown').describe(
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
    ),
  ),
  'EntropyEncoding?': type(H264EntropyEncodingSchema).and(
    type('unknown').describe(
      'Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC.',
    ),
  ),
  'FieldEncoding?': type(H264FieldEncodingSchema).and(
    type('unknown').describe(
      'The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have MediaConvert use PAFF encoding for interlaced outputs. Choose Force field (FORCE_FIELD) to disable PAFF encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have MediaConvert use MBAFF encoding for interlaced outputs.',
    ),
  ),
  'FlickerAdaptiveQuantization?': type(H264FlickerAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264FlickerAdaptiveQuantization is Disabled (DISABLED). Change this value to Enabled (ENABLED) to reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. To manually enable or disable H264FlickerAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.',
    ),
  ),
  'FramerateControl?': type(H264FramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(H264FramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'GopBReference?': type(H264GopBReferenceSchema).and(
    type('unknown').describe(
      'If enable, use reference B frames for GOP structures that have B frames > 1.',
    ),
  ),
  'GopClosedCadence?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. If you do explicitly specify a value, for segmented outputs, don't set this value to 0.",
    ),
  ),
  'GopSize?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'Use this setting only when you set GOP mode control (GopSizeUnits) to Specified, frames (FRAMES) or Specified, seconds (SECONDS). Specify the GOP length using a whole number of frames or a decimal value of seconds. MediaConvert will interpret this value as frames or seconds depending on the value you choose for GOP mode control (GopSizeUnits). If you want to allow MediaConvert to automatically determine GOP size, leave GOP size blank and set GOP mode control to Auto (AUTO). If your output group specifies HLS, DASH, or CMAF, leave GOP size blank and set GOP mode control to Auto in each output in your output group.',
    ),
  ),
  'GopSizeUnits?': type(H264GopSizeUnitsSchema).and(
    type('unknown').describe(
      "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
    ),
  ),
  'HrdBufferFinalFillPercentage?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
    ),
  ),
  'HrdBufferInitialFillPercentage?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Percentage of the buffer that should initially be filled (HRD buffer model).',
    ),
  ),
  'HrdBufferSize?': type(IntegerMin0Max1152000000Schema).and(
    type('unknown').describe(
      'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
    ),
  ),
  'InterlaceMode?': type(H264InterlaceModeSchema).and(
    type('unknown').describe(
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    ),
  ),
  'MaxBitrate?': type(IntegerMin1000Max1152000000Schema).and(
    type('unknown').describe(
      'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
    ),
  ),
  'MinIInterval?': type(IntegerMin0Max30Schema).and(
    type('unknown').describe(
      'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. When you explicitly specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
    ),
  ),
  'NumberBFramesBetweenReferenceFrames?': type(IntegerMin0Max7Schema).and(
    type('unknown').describe(
      'This setting to determines the number of B-frames that MediaConvert puts between reference frames in this output. We recommend that you use automatic behavior to allow the transcoder to choose the best value based on characteristics of your input video. In the console, choose AUTO to select this automatic behavior. When you manually edit your JSON job specification, leave this setting out to choose automatic behavior. When you want to specify this number explicitly, choose a whole number from 0 through 7.',
    ),
  ),
  'NumberReferenceFrames?': type(IntegerMin1Max6Schema).and(
    type('unknown').describe(
      'Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.',
    ),
  ),
  'ParControl?': type(H264ParControlSchema).and(
    type('unknown').describe(
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
    ),
  ),
  'ParDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
    ),
  ),
  'ParNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
    ),
  ),
  'QualityTuningLevel?': type(H264QualityTuningLevelSchema).and(
    type('unknown').describe(
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    ),
  ),
  'QvbrSettings?': type(H264QvbrSettingsSchema).and(
    type('unknown').describe(
      'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
    ),
  ),
  'RateControlMode?': type(H264RateControlModeSchema).and(
    type('unknown').describe(
      'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
    ),
  ),
  'RepeatPps?': type(H264RepeatPpsSchema).and(
    type('unknown').describe('Places a PPS header on each encoded picture, even if repeated.'),
  ),
  'ScanTypeConversionMode?': type(H264ScanTypeConversionModeSchema).and(
    type('unknown').describe(
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    ),
  ),
  'SceneChangeDetect?': type(H264SceneChangeDetectSchema).and(
    type('unknown').describe(
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
    ),
  ),
  'Slices?': type(IntegerMin1Max32Schema).and(
    type('unknown').describe(
      'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
    ),
  ),
  'SlowPal?': type(H264SlowPalSchema).and(
    type('unknown').describe(
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
    ),
  ),
  'Softness?': type(IntegerMin0Max128Schema).and(
    type('unknown').describe(
      "Ignore this setting unless you need to comply with a specification that requires a specific value. If you don't have a specification requirement, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, for flat quantization. Choose the value 1 or 16 to use the default JVT softening quantization matricies from the H.264 specification. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.",
    ),
  ),
  'SpatialAdaptiveQuantization?': type(H264SpatialAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Only use this setting when you change the default value, Auto (AUTO), for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264SpatialAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to set H264SpatialAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (H264AdaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher. To manually enable or disable H264SpatialAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
    ),
  ),
  'Syntax?': type(H264SyntaxSchema).and(
    type('unknown').describe('Produces a bitstream compliant with SMPTE RP-2027.'),
  ),
  'Telecine?': type(H264TelecineSchema).and(
    type('unknown').describe(
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
    ),
  ),
  'TemporalAdaptiveQuantization?': type(H264TemporalAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264TemporalAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to set H264TemporalAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization). To manually enable or disable H264TemporalAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
    ),
  ),
  'UnregisteredSeiTimecode?': type(H264UnregisteredSeiTimecodeSchema).and(
    type('unknown').describe(
      'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
    ),
  ),
}).describe(
  'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value H_264.',
)

export type H264Settings = typeof H264SettingsSchema.infer

export const H265AdaptiveQuantizationSchema = type(
  "'OFF' | 'LOW' | 'MEDIUM' | 'HIGH' | 'HIGHER' | 'MAX' | 'AUTO'",
).describe(
  'When you set Adaptive Quantization (H265AdaptiveQuantization) to Auto (AUTO), or leave blank, MediaConvert automatically applies quantization to improve the video quality of your output. Set Adaptive Quantization to Low (LOW), Medium (MEDIUM), High (HIGH), Higher (HIGHER), or Max (MAX) to manually control the strength of the quantization filter. When you do, you can specify a value for Spatial Adaptive Quantization (H265SpatialAdaptiveQuantization), Temporal Adaptive Quantization (H265TemporalAdaptiveQuantization), and Flicker Adaptive Quantization (H265FlickerAdaptiveQuantization), to further control the quantization filter. Set Adaptive Quantization to Off (OFF) to apply no quantization to your output.',
)

export type H265AdaptiveQuantization = typeof H265AdaptiveQuantizationSchema.infer

export const H265AlternateTransferFunctionSeiSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG) Electro-Optical Transfer Function (EOTF).',
)

export type H265AlternateTransferFunctionSei = typeof H265AlternateTransferFunctionSeiSchema.infer

export const IntegerMin1000Max1466400000Schema = type(
  'number.integer >= 1000 & number.integer <= 1466400000',
)

export type IntegerMin1000Max1466400000 = typeof IntegerMin1000Max1466400000Schema.infer

export const H265CodecLevelSchema = type(
  "'AUTO' | 'LEVEL_1' | 'LEVEL_2' | 'LEVEL_2_1' | 'LEVEL_3' | 'LEVEL_3_1' | 'LEVEL_4' | 'LEVEL_4_1' | 'LEVEL_5' | 'LEVEL_5_1' | 'LEVEL_5_2' | 'LEVEL_6' | 'LEVEL_6_1' | 'LEVEL_6_2'",
).describe('H.265 Level.')

export type H265CodecLevel = typeof H265CodecLevelSchema.infer

export const H265CodecProfileSchema = type(
  "'MAIN_MAIN' | 'MAIN_HIGH' | 'MAIN10_MAIN' | 'MAIN10_HIGH' | 'MAIN_422_8BIT_MAIN' | 'MAIN_422_8BIT_HIGH' | 'MAIN_422_10BIT_MAIN' | 'MAIN_422_10BIT_HIGH'",
).describe(
  'Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are only available with the HEVC 4:2:2 License.',
)

export type H265CodecProfile = typeof H265CodecProfileSchema.infer

export const H265DynamicSubGopSchema = type("'ADAPTIVE' | 'STATIC'").describe(
  'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
)

export type H265DynamicSubGop = typeof H265DynamicSubGopSchema.infer

export const H265FlickerAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set adaptiveQuantization to a value other than Off (OFF).',
)

export type H265FlickerAdaptiveQuantization = typeof H265FlickerAdaptiveQuantizationSchema.infer

export const H265FramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type H265FramerateControl = typeof H265FramerateControlSchema.infer

export const H265FramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type H265FramerateConversionAlgorithm = typeof H265FramerateConversionAlgorithmSchema.infer

export const H265GopBReferenceSchema = type("'DISABLED' | 'ENABLED'").describe(
  'If enable, use reference B frames for GOP structures that have B frames > 1.',
)

export type H265GopBReference = typeof H265GopBReferenceSchema.infer

export const H265GopSizeUnitsSchema = type("'FRAMES' | 'SECONDS' | 'AUTO'").describe(
  "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
)

export type H265GopSizeUnits = typeof H265GopSizeUnitsSchema.infer

export const IntegerMin0Max1466400000Schema = type(
  'number.integer >= 0 & number.integer <= 1466400000',
)

export type IntegerMin0Max1466400000 = typeof IntegerMin0Max1466400000Schema.infer

export const H265InterlaceModeSchema = type(
  "'PROGRESSIVE' | 'TOP_FIELD' | 'BOTTOM_FIELD' | 'FOLLOW_TOP_FIELD' | 'FOLLOW_BOTTOM_FIELD'",
).describe(
  "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
)

export type H265InterlaceMode = typeof H265InterlaceModeSchema.infer

export const H265ParControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
)

export type H265ParControl = typeof H265ParControlSchema.infer

export const H265QualityTuningLevelSchema = type(
  "'SINGLE_PASS' | 'SINGLE_PASS_HQ' | 'MULTI_PASS_HQ'",
).describe(
  'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
)

export type H265QualityTuningLevel = typeof H265QualityTuningLevelSchema.infer

export const H265QvbrSettingsSchema = type({
  'MaxAverageBitrate?': type(IntegerMin1000Max1466400000Schema).and(
    type('unknown').describe(
      'Use this setting only when Rate control mode is QVBR and Quality tuning level is Multi-pass HQ. For Max average bitrate values suited to the complexity of your input video, the service limits the average bitrate of the video part of this output to the value that you choose. That is, the total size of the video element is less than or equal to the value you set multiplied by the number of seconds of encoded output.',
    ),
  ),
  'QvbrQualityLevel?': type(IntegerMin1Max10Schema).and(
    type('unknown').describe(
      'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
    ),
  ),
  'QvbrQualityLevelFineTune?': type(DoubleMin0Max1Schema).and(
    type('unknown').describe(
      'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
    ),
  ),
}).describe(
  'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
)

export type H265QvbrSettings = typeof H265QvbrSettingsSchema.infer

export const H265RateControlModeSchema = type("'VBR' | 'CBR' | 'QVBR'").describe(
  'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
)

export type H265RateControlMode = typeof H265RateControlModeSchema.infer

export const H265SampleAdaptiveOffsetFilterModeSchema = type(
  "'DEFAULT' | 'ADAPTIVE' | 'OFF'",
).describe(
  'Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best strength based on content',
)

export type H265SampleAdaptiveOffsetFilterMode =
  typeof H265SampleAdaptiveOffsetFilterModeSchema.infer

export const H265ScanTypeConversionModeSchema = type(
  "'INTERLACED' | 'INTERLACED_OPTIMIZE'",
).describe(
  "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
)

export type H265ScanTypeConversionMode = typeof H265ScanTypeConversionModeSchema.infer

export const H265SceneChangeDetectSchema = type(
  "'DISABLED' | 'ENABLED' | 'TRANSITION_DETECTION'",
).describe(
  'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
)

export type H265SceneChangeDetect = typeof H265SceneChangeDetectSchema.infer

export const H265SlowPalSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
)

export type H265SlowPal = typeof H265SlowPalSchema.infer

export const H265SpatialAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
)

export type H265SpatialAdaptiveQuantization = typeof H265SpatialAdaptiveQuantizationSchema.infer

export const H265TelecineSchema = type("'NONE' | 'SOFT' | 'HARD'").describe(
  'This field applies only if the Streams > Advanced > Framerate (framerate) field is set to 29.970. This field works with the Streams > Advanced > Preprocessors > Deinterlacer field (deinterlace_mode) and the Streams > Advanced > Interlaced Mode field (interlace_mode) to identify the scan type for the output: Progressive, Interlaced, Hard Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. - Soft: produces 23.976; the player converts this output to 29.97i.',
)

export type H265Telecine = typeof H265TelecineSchema.infer

export const H265TemporalAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
)

export type H265TemporalAdaptiveQuantization = typeof H265TemporalAdaptiveQuantizationSchema.infer

export const H265TemporalIdsSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Enables temporal layer identifiers in the encoded bitstream. Up to 3 layers are supported depending on GOP structure: I- and P-frames form one layer, reference B-frames can form a second layer and non-reference b-frames can form a third layer. Decoders can optionally decode only the lower temporal layers to generate a lower frame rate output. For example, given a bitstream with temporal IDs and with b-frames = 1 (i.e. IbPbPb display order), a decoder could decode all the frames for full frame rate output or only the I and P frames (lowest temporal layer) for a half frame rate output.',
)

export type H265TemporalIds = typeof H265TemporalIdsSchema.infer

export const H265TilesSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded pictures.',
)

export type H265Tiles = typeof H265TilesSchema.infer

export const H265UnregisteredSeiTimecodeSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
)

export type H265UnregisteredSeiTimecode = typeof H265UnregisteredSeiTimecodeSchema.infer

export const H265WriteMp4PackagingTypeSchema = type("'HVC1' | 'HEV1'").describe(
  "If the location of parameter set NAL units doesn't matter in your workflow, ignore this setting. Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an MPEG-4 container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample headers but not in the samples directly. For MP4 outputs, when you choose HVC1, your output video might not work properly with some downstream systems and video players. The service defaults to marking your output as HEV1. For these outputs, the service writes parameter set NAL units directly into the samples.",
)

export type H265WriteMp4PackagingType = typeof H265WriteMp4PackagingTypeSchema.infer

export const H265SettingsSchema = type({
  'AdaptiveQuantization?': type(H265AdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'When you set Adaptive Quantization (H265AdaptiveQuantization) to Auto (AUTO), or leave blank, MediaConvert automatically applies quantization to improve the video quality of your output. Set Adaptive Quantization to Low (LOW), Medium (MEDIUM), High (HIGH), Higher (HIGHER), or Max (MAX) to manually control the strength of the quantization filter. When you do, you can specify a value for Spatial Adaptive Quantization (H265SpatialAdaptiveQuantization), Temporal Adaptive Quantization (H265TemporalAdaptiveQuantization), and Flicker Adaptive Quantization (H265FlickerAdaptiveQuantization), to further control the quantization filter. Set Adaptive Quantization to Off (OFF) to apply no quantization to your output.',
    ),
  ),
  'AlternateTransferFunctionSei?': type(H265AlternateTransferFunctionSeiSchema).and(
    type('unknown').describe(
      'Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG) Electro-Optical Transfer Function (EOTF).',
    ),
  ),
  'Bitrate?': type(IntegerMin1000Max1466400000Schema).and(
    type('unknown').describe(
      'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
    ),
  ),
  'CodecLevel?': type(H265CodecLevelSchema).and(type('unknown').describe('H.265 Level.')),
  'CodecProfile?': type(H265CodecProfileSchema).and(
    type('unknown').describe(
      'Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are only available with the HEVC 4:2:2 License.',
    ),
  ),
  'DynamicSubGop?': type(H265DynamicSubGopSchema).and(
    type('unknown').describe(
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
    ),
  ),
  'FlickerAdaptiveQuantization?': type(H265FlickerAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set adaptiveQuantization to a value other than Off (OFF).',
    ),
  ),
  'FramerateControl?': type(H265FramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(H265FramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'GopBReference?': type(H265GopBReferenceSchema).and(
    type('unknown').describe(
      'If enable, use reference B frames for GOP structures that have B frames > 1.',
    ),
  ),
  'GopClosedCadence?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. If you do explicitly specify a value, for segmented outputs, don't set this value to 0.",
    ),
  ),
  'GopSize?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'Use this setting only when you set GOP mode control (GopSizeUnits) to Specified, frames (FRAMES) or Specified, seconds (SECONDS). Specify the GOP length using a whole number of frames or a decimal value of seconds. MediaConvert will interpret this value as frames or seconds depending on the value you choose for GOP mode control (GopSizeUnits). If you want to allow MediaConvert to automatically determine GOP size, leave GOP size blank and set GOP mode control to Auto (AUTO). If your output group specifies HLS, DASH, or CMAF, leave GOP size blank and set GOP mode control to Auto in each output in your output group.',
    ),
  ),
  'GopSizeUnits?': type(H265GopSizeUnitsSchema).and(
    type('unknown').describe(
      "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
    ),
  ),
  'HrdBufferFinalFillPercentage?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
    ),
  ),
  'HrdBufferInitialFillPercentage?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Percentage of the buffer that should initially be filled (HRD buffer model).',
    ),
  ),
  'HrdBufferSize?': type(IntegerMin0Max1466400000Schema).and(
    type('unknown').describe(
      'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
    ),
  ),
  'InterlaceMode?': type(H265InterlaceModeSchema).and(
    type('unknown').describe(
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    ),
  ),
  'MaxBitrate?': type(IntegerMin1000Max1466400000Schema).and(
    type('unknown').describe(
      'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
    ),
  ),
  'MinIInterval?': type(IntegerMin0Max30Schema).and(
    type('unknown').describe(
      'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. When you explicitly specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
    ),
  ),
  'NumberBFramesBetweenReferenceFrames?': type(IntegerMin0Max7Schema).and(
    type('unknown').describe(
      "Specify the number of B-frames that MediaConvert puts between reference frames in this output. Valid values are whole numbers from 0 through 7. When you don't specify a value, MediaConvert defaults to 2.",
    ),
  ),
  'NumberReferenceFrames?': type(IntegerMin1Max6Schema).and(
    type('unknown').describe(
      'Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.',
    ),
  ),
  'ParControl?': type(H265ParControlSchema).and(
    type('unknown').describe(
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
    ),
  ),
  'ParDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
    ),
  ),
  'ParNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
    ),
  ),
  'QualityTuningLevel?': type(H265QualityTuningLevelSchema).and(
    type('unknown').describe(
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    ),
  ),
  'QvbrSettings?': type(H265QvbrSettingsSchema).and(
    type('unknown').describe(
      'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
    ),
  ),
  'RateControlMode?': type(H265RateControlModeSchema).and(
    type('unknown').describe(
      'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
    ),
  ),
  'SampleAdaptiveOffsetFilterMode?': type(H265SampleAdaptiveOffsetFilterModeSchema).and(
    type('unknown').describe(
      'Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best strength based on content',
    ),
  ),
  'ScanTypeConversionMode?': type(H265ScanTypeConversionModeSchema).and(
    type('unknown').describe(
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    ),
  ),
  'SceneChangeDetect?': type(H265SceneChangeDetectSchema).and(
    type('unknown').describe(
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
    ),
  ),
  'Slices?': type(IntegerMin1Max32Schema).and(
    type('unknown').describe(
      'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
    ),
  ),
  'SlowPal?': type(H265SlowPalSchema).and(
    type('unknown').describe(
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
    ),
  ),
  'SpatialAdaptiveQuantization?': type(H265SpatialAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
    ),
  ),
  'Telecine?': type(H265TelecineSchema).and(
    type('unknown').describe(
      'This field applies only if the Streams > Advanced > Framerate (framerate) field is set to 29.970. This field works with the Streams > Advanced > Preprocessors > Deinterlacer field (deinterlace_mode) and the Streams > Advanced > Interlaced Mode field (interlace_mode) to identify the scan type for the output: Progressive, Interlaced, Hard Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. - Soft: produces 23.976; the player converts this output to 29.97i.',
    ),
  ),
  'TemporalAdaptiveQuantization?': type(H265TemporalAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
    ),
  ),
  'TemporalIds?': type(H265TemporalIdsSchema).and(
    type('unknown').describe(
      'Enables temporal layer identifiers in the encoded bitstream. Up to 3 layers are supported depending on GOP structure: I- and P-frames form one layer, reference B-frames can form a second layer and non-reference b-frames can form a third layer. Decoders can optionally decode only the lower temporal layers to generate a lower frame rate output. For example, given a bitstream with temporal IDs and with b-frames = 1 (i.e. IbPbPb display order), a decoder could decode all the frames for full frame rate output or only the I and P frames (lowest temporal layer) for a half frame rate output.',
    ),
  ),
  'Tiles?': type(H265TilesSchema).and(
    type('unknown').describe(
      'Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded pictures.',
    ),
  ),
  'UnregisteredSeiTimecode?': type(H265UnregisteredSeiTimecodeSchema).and(
    type('unknown').describe(
      'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
    ),
  ),
  'WriteMp4PackagingType?': type(H265WriteMp4PackagingTypeSchema).and(
    type('unknown').describe(
      "If the location of parameter set NAL units doesn't matter in your workflow, ignore this setting. Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an MPEG-4 container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample headers but not in the samples directly. For MP4 outputs, when you choose HVC1, your output video might not work properly with some downstream systems and video players. The service defaults to marking your output as HEV1. For these outputs, the service writes parameter set NAL units directly into the samples.",
    ),
  ),
}).describe('Settings for H265 codec')

export type H265Settings = typeof H265SettingsSchema.infer

export const Mpeg2AdaptiveQuantizationSchema = type("'OFF' | 'LOW' | 'MEDIUM' | 'HIGH'").describe(
  'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to the following settings: Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).',
)

export type Mpeg2AdaptiveQuantization = typeof Mpeg2AdaptiveQuantizationSchema.infer

export const IntegerMin1000Max288000000Schema = type(
  'number.integer >= 1000 & number.integer <= 288000000',
)

export type IntegerMin1000Max288000000 = typeof IntegerMin1000Max288000000Schema.infer

export const Mpeg2CodecLevelSchema = type("'AUTO' | 'LOW' | 'MAIN' | 'HIGH1440' | 'HIGH'").describe(
  'Use Level (Mpeg2CodecLevel) to set the MPEG-2 level for the video output.',
)

export type Mpeg2CodecLevel = typeof Mpeg2CodecLevelSchema.infer

export const Mpeg2CodecProfileSchema = type("'MAIN' | 'PROFILE_422'").describe(
  'Use Profile (Mpeg2CodecProfile) to set the MPEG-2 profile for the video output.',
)

export type Mpeg2CodecProfile = typeof Mpeg2CodecProfileSchema.infer

export const Mpeg2DynamicSubGopSchema = type("'ADAPTIVE' | 'STATIC'").describe(
  'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
)

export type Mpeg2DynamicSubGop = typeof Mpeg2DynamicSubGopSchema.infer

export const Mpeg2FramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type Mpeg2FramerateControl = typeof Mpeg2FramerateControlSchema.infer

export const Mpeg2FramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type Mpeg2FramerateConversionAlgorithm = typeof Mpeg2FramerateConversionAlgorithmSchema.infer

export const Mpeg2GopSizeUnitsSchema = type("'FRAMES' | 'SECONDS'").describe(
  "Specify the units for GOP size (GopSize). If you don't specify a value here, by default the encoder measures GOP size in frames.",
)

export type Mpeg2GopSizeUnits = typeof Mpeg2GopSizeUnitsSchema.infer

export const IntegerMin0Max47185920Schema = type('number.integer >= 0 & number.integer <= 47185920')

export type IntegerMin0Max47185920 = typeof IntegerMin0Max47185920Schema.infer

export const Mpeg2InterlaceModeSchema = type(
  "'PROGRESSIVE' | 'TOP_FIELD' | 'BOTTOM_FIELD' | 'FOLLOW_TOP_FIELD' | 'FOLLOW_BOTTOM_FIELD'",
).describe(
  "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
)

export type Mpeg2InterlaceMode = typeof Mpeg2InterlaceModeSchema.infer

export const Mpeg2IntraDcPrecisionSchema = type(
  "'AUTO' | 'INTRA_DC_PRECISION_8' | 'INTRA_DC_PRECISION_9' | 'INTRA_DC_PRECISION_10' | 'INTRA_DC_PRECISION_11'",
).describe(
  'Use Intra DC precision (Mpeg2IntraDcPrecision) to set quantization precision for intra-block DC coefficients. If you choose the value auto, the service will automatically select the precision based on the per-frame compression ratio.',
)

export type Mpeg2IntraDcPrecision = typeof Mpeg2IntraDcPrecisionSchema.infer

export const IntegerMin1000Max300000000Schema = type(
  'number.integer >= 1000 & number.integer <= 300000000',
)

export type IntegerMin1000Max300000000 = typeof IntegerMin1000Max300000000Schema.infer

export const Mpeg2ParControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
)

export type Mpeg2ParControl = typeof Mpeg2ParControlSchema.infer

export const Mpeg2QualityTuningLevelSchema = type("'SINGLE_PASS' | 'MULTI_PASS'").describe(
  'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
)

export type Mpeg2QualityTuningLevel = typeof Mpeg2QualityTuningLevelSchema.infer

export const Mpeg2RateControlModeSchema = type("'VBR' | 'CBR'").describe(
  'Use Rate control mode (Mpeg2RateControlMode) to specify whether the bitrate is variable (vbr) or constant (cbr).',
)

export type Mpeg2RateControlMode = typeof Mpeg2RateControlModeSchema.infer

export const Mpeg2ScanTypeConversionModeSchema = type(
  "'INTERLACED' | 'INTERLACED_OPTIMIZE'",
).describe(
  "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
)

export type Mpeg2ScanTypeConversionMode = typeof Mpeg2ScanTypeConversionModeSchema.infer

export const Mpeg2SceneChangeDetectSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default.',
)

export type Mpeg2SceneChangeDetect = typeof Mpeg2SceneChangeDetectSchema.infer

export const Mpeg2SlowPalSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
)

export type Mpeg2SlowPal = typeof Mpeg2SlowPalSchema.infer

export const Mpeg2SpatialAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
)

export type Mpeg2SpatialAdaptiveQuantization = typeof Mpeg2SpatialAdaptiveQuantizationSchema.infer

export const Mpeg2SyntaxSchema = type("'DEFAULT' | 'D_10'").describe(
  "Specify whether this output's video uses the D10 syntax. Keep the default value to not use the syntax. Related settings: When you choose D10 (D_10) for your MXF profile (profile), you must also set this value to D10 (D_10).",
)

export type Mpeg2Syntax = typeof Mpeg2SyntaxSchema.infer

export const Mpeg2TelecineSchema = type("'NONE' | 'SOFT' | 'HARD'").describe(
  'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
)

export type Mpeg2Telecine = typeof Mpeg2TelecineSchema.infer

export const Mpeg2TemporalAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
)

export type Mpeg2TemporalAdaptiveQuantization = typeof Mpeg2TemporalAdaptiveQuantizationSchema.infer

export const Mpeg2SettingsSchema = type({
  'AdaptiveQuantization?': type(Mpeg2AdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to the following settings: Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).',
    ),
  ),
  'Bitrate?': type(IntegerMin1000Max288000000Schema).and(
    type('unknown').describe(
      'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
    ),
  ),
  'CodecLevel?': type(Mpeg2CodecLevelSchema).and(
    type('unknown').describe(
      'Use Level (Mpeg2CodecLevel) to set the MPEG-2 level for the video output.',
    ),
  ),
  'CodecProfile?': type(Mpeg2CodecProfileSchema).and(
    type('unknown').describe(
      'Use Profile (Mpeg2CodecProfile) to set the MPEG-2 profile for the video output.',
    ),
  ),
  'DynamicSubGop?': type(Mpeg2DynamicSubGopSchema).and(
    type('unknown').describe(
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
    ),
  ),
  'FramerateControl?': type(Mpeg2FramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(Mpeg2FramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max1001Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin24Max60000Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'GopClosedCadence?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. When you create a streaming output, we recommend that you keep the default value, 1, so that players starting mid-stream receive an IDR frame as quickly as possible. Don't set this value to 0; that would break output segmenting.",
    ),
  ),
  'GopSize?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'Specify the interval between keyframes, in seconds or frames, for this output. Default: 12 Related settings: When you specify the GOP size in seconds, set GOP mode control (GopSizeUnits) to Specified, seconds (SECONDS). The default value for GOP mode control (GopSizeUnits) is Frames (FRAMES).',
    ),
  ),
  'GopSizeUnits?': type(Mpeg2GopSizeUnitsSchema).and(
    type('unknown').describe(
      "Specify the units for GOP size (GopSize). If you don't specify a value here, by default the encoder measures GOP size in frames.",
    ),
  ),
  'HrdBufferFinalFillPercentage?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
    ),
  ),
  'HrdBufferInitialFillPercentage?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Percentage of the buffer that should initially be filled (HRD buffer model).',
    ),
  ),
  'HrdBufferSize?': type(IntegerMin0Max47185920Schema).and(
    type('unknown').describe(
      'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
    ),
  ),
  'InterlaceMode?': type(Mpeg2InterlaceModeSchema).and(
    type('unknown').describe(
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    ),
  ),
  'IntraDcPrecision?': type(Mpeg2IntraDcPrecisionSchema).and(
    type('unknown').describe(
      'Use Intra DC precision (Mpeg2IntraDcPrecision) to set quantization precision for intra-block DC coefficients. If you choose the value auto, the service will automatically select the precision based on the per-frame compression ratio.',
    ),
  ),
  'MaxBitrate?': type(IntegerMin1000Max300000000Schema).and(
    type('unknown').describe(
      'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000.',
    ),
  ),
  'MinIInterval?': type(IntegerMin0Max30Schema).and(
    type('unknown').describe(
      'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. When you specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
    ),
  ),
  'NumberBFramesBetweenReferenceFrames?': type(IntegerMin0Max7Schema).and(
    type('unknown').describe(
      "Specify the number of B-frames that MediaConvert puts between reference frames in this output. Valid values are whole numbers from 0 through 7. When you don't specify a value, MediaConvert defaults to 2.",
    ),
  ),
  'ParControl?': type(Mpeg2ParControlSchema).and(
    type('unknown').describe(
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
    ),
  ),
  'ParDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
    ),
  ),
  'ParNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
    ),
  ),
  'QualityTuningLevel?': type(Mpeg2QualityTuningLevelSchema).and(
    type('unknown').describe(
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    ),
  ),
  'RateControlMode?': type(Mpeg2RateControlModeSchema).and(
    type('unknown').describe(
      'Use Rate control mode (Mpeg2RateControlMode) to specify whether the bitrate is variable (vbr) or constant (cbr).',
    ),
  ),
  'ScanTypeConversionMode?': type(Mpeg2ScanTypeConversionModeSchema).and(
    type('unknown').describe(
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    ),
  ),
  'SceneChangeDetect?': type(Mpeg2SceneChangeDetectSchema).and(
    type('unknown').describe(
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default.',
    ),
  ),
  'SlowPal?': type(Mpeg2SlowPalSchema).and(
    type('unknown').describe(
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
    ),
  ),
  'Softness?': type(IntegerMin0Max128Schema).and(
    type('unknown').describe(
      "Ignore this setting unless you need to comply with a specification that requires a specific value. If you don't have a specification requirement, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, to use the AWS Elemental default matrices. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.",
    ),
  ),
  'SpatialAdaptiveQuantization?': type(Mpeg2SpatialAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
    ),
  ),
  'Syntax?': type(Mpeg2SyntaxSchema).and(
    type('unknown').describe(
      "Specify whether this output's video uses the D10 syntax. Keep the default value to not use the syntax. Related settings: When you choose D10 (D_10) for your MXF profile (profile), you must also set this value to D10 (D_10).",
    ),
  ),
  'Telecine?': type(Mpeg2TelecineSchema).and(
    type('unknown').describe(
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
    ),
  ),
  'TemporalAdaptiveQuantization?': type(Mpeg2TemporalAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
    ),
  ),
}).describe(
  'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value MPEG2.',
)

export type Mpeg2Settings = typeof Mpeg2SettingsSchema.infer

export const ProresChromaSamplingSchema = type(
  "'PRESERVE_444_SAMPLING' | 'SUBSAMPLE_TO_422'",
).describe(
  'This setting applies only to ProRes 4444 and ProRes 4444 XQ outputs that you create from inputs that use 4:4:4 chroma sampling. Set Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING) to allow outputs to also use 4:4:4 chroma sampling. You must specify a value for this setting when your output codec profile supports 4:4:4 chroma sampling. Related Settings: When you set Chroma sampling to Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING), you must choose an output codec profile that supports 4:4:4 chroma sampling. These values for Profile (CodecProfile) support 4:4:4 chroma sampling: Apple ProRes 4444 (APPLE_PRORES_4444) or Apple ProRes 4444 XQ (APPLE_PRORES_4444_XQ). When you set Chroma sampling to Preserve 4:4:4 sampling, you must disable all video preprocessors except for Nexguard file marker (PartnerWatermarking). When you set Chroma sampling to Preserve 4:4:4 sampling and use framerate conversion, you must set Frame rate conversion algorithm (FramerateConversionAlgorithm) to Drop duplicate (DUPLICATE_DROP).',
)

export type ProresChromaSampling = typeof ProresChromaSamplingSchema.infer

export const ProresCodecProfileSchema = type(
  "'APPLE_PRORES_422' | 'APPLE_PRORES_422_HQ' | 'APPLE_PRORES_422_LT' | 'APPLE_PRORES_422_PROXY' | 'APPLE_PRORES_4444' | 'APPLE_PRORES_4444_XQ'",
).describe(
  'Use Profile (ProResCodecProfile) to specify the type of Apple ProRes codec to use for this output.',
)

export type ProresCodecProfile = typeof ProresCodecProfileSchema.infer

export const ProresFramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type ProresFramerateControl = typeof ProresFramerateControlSchema.infer

export const ProresFramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type ProresFramerateConversionAlgorithm =
  typeof ProresFramerateConversionAlgorithmSchema.infer

export const ProresInterlaceModeSchema = type(
  "'PROGRESSIVE' | 'TOP_FIELD' | 'BOTTOM_FIELD' | 'FOLLOW_TOP_FIELD' | 'FOLLOW_BOTTOM_FIELD'",
).describe(
  "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
)

export type ProresInterlaceMode = typeof ProresInterlaceModeSchema.infer

export const ProresParControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
)

export type ProresParControl = typeof ProresParControlSchema.infer

export const ProresScanTypeConversionModeSchema = type(
  "'INTERLACED' | 'INTERLACED_OPTIMIZE'",
).describe(
  "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
)

export type ProresScanTypeConversionMode = typeof ProresScanTypeConversionModeSchema.infer

export const ProresSlowPalSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
)

export type ProresSlowPal = typeof ProresSlowPalSchema.infer

export const ProresTelecineSchema = type("'NONE' | 'HARD'").describe(
  'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
)

export type ProresTelecine = typeof ProresTelecineSchema.infer

export const ProresSettingsSchema = type({
  'ChromaSampling?': type(ProresChromaSamplingSchema).and(
    type('unknown').describe(
      'This setting applies only to ProRes 4444 and ProRes 4444 XQ outputs that you create from inputs that use 4:4:4 chroma sampling. Set Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING) to allow outputs to also use 4:4:4 chroma sampling. You must specify a value for this setting when your output codec profile supports 4:4:4 chroma sampling. Related Settings: When you set Chroma sampling to Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING), you must choose an output codec profile that supports 4:4:4 chroma sampling. These values for Profile (CodecProfile) support 4:4:4 chroma sampling: Apple ProRes 4444 (APPLE_PRORES_4444) or Apple ProRes 4444 XQ (APPLE_PRORES_4444_XQ). When you set Chroma sampling to Preserve 4:4:4 sampling, you must disable all video preprocessors except for Nexguard file marker (PartnerWatermarking). When you set Chroma sampling to Preserve 4:4:4 sampling and use framerate conversion, you must set Frame rate conversion algorithm (FramerateConversionAlgorithm) to Drop duplicate (DUPLICATE_DROP).',
    ),
  ),
  'CodecProfile?': type(ProresCodecProfileSchema).and(
    type('unknown').describe(
      'Use Profile (ProResCodecProfile) to specify the type of Apple ProRes codec to use for this output.',
    ),
  ),
  'FramerateControl?': type(ProresFramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(ProresFramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'InterlaceMode?': type(ProresInterlaceModeSchema).and(
    type('unknown').describe(
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    ),
  ),
  'ParControl?': type(ProresParControlSchema).and(
    type('unknown').describe(
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
    ),
  ),
  'ParDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
    ),
  ),
  'ParNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
    ),
  ),
  'ScanTypeConversionMode?': type(ProresScanTypeConversionModeSchema).and(
    type('unknown').describe(
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    ),
  ),
  'SlowPal?': type(ProresSlowPalSchema).and(
    type('unknown').describe(
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
    ),
  ),
  'Telecine?': type(ProresTelecineSchema).and(
    type('unknown').describe(
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
    ),
  ),
}).describe(
  'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value PRORES.',
)

export type ProresSettings = typeof ProresSettingsSchema.infer

export const Vc3FramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type Vc3FramerateControl = typeof Vc3FramerateControlSchema.infer

export const Vc3FramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type Vc3FramerateConversionAlgorithm = typeof Vc3FramerateConversionAlgorithmSchema.infer

export const Vc3InterlaceModeSchema = type("'INTERLACED' | 'PROGRESSIVE'").describe(
  "Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert will create a progressive output.",
)

export type Vc3InterlaceMode = typeof Vc3InterlaceModeSchema.infer

export const Vc3ScanTypeConversionModeSchema = type(
  "'INTERLACED' | 'INTERLACED_OPTIMIZE'",
).describe(
  "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
)

export type Vc3ScanTypeConversionMode = typeof Vc3ScanTypeConversionModeSchema.infer

export const Vc3SlowPalSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
)

export type Vc3SlowPal = typeof Vc3SlowPalSchema.infer

export const Vc3TelecineSchema = type("'NONE' | 'HARD'").describe(
  'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
)

export type Vc3Telecine = typeof Vc3TelecineSchema.infer

export const Vc3ClassSchema = type(
  "'CLASS_145_8BIT' | 'CLASS_220_8BIT' | 'CLASS_220_10BIT'",
).describe(
  'Specify the VC3 class to choose the quality characteristics for this output. VC3 class, together with the settings Framerate (framerateNumerator and framerateDenominator) and Resolution (height and width), determine your output bitrate. For example, say that your video resolution is 1920x1080 and your framerate is 29.97. Then Class 145 (CLASS_145) gives you an output with a bitrate of approximately 145 Mbps and Class 220 (CLASS_220) gives you and output with a bitrate of approximately 220 Mbps. VC3 class also specifies the color bit depth of your output.',
)

export type Vc3Class = typeof Vc3ClassSchema.infer

export const Vc3SettingsSchema = type({
  'FramerateControl?': type(Vc3FramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(Vc3FramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max1001Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin24Max60000Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'InterlaceMode?': type(Vc3InterlaceModeSchema).and(
    type('unknown').describe(
      "Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert will create a progressive output.",
    ),
  ),
  'ScanTypeConversionMode?': type(Vc3ScanTypeConversionModeSchema).and(
    type('unknown').describe(
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    ),
  ),
  'SlowPal?': type(Vc3SlowPalSchema).and(
    type('unknown').describe(
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
    ),
  ),
  'Telecine?': type(Vc3TelecineSchema).and(
    type('unknown').describe(
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
    ),
  ),
  'Vc3Class?': type(Vc3ClassSchema).and(
    type('unknown').describe(
      'Specify the VC3 class to choose the quality characteristics for this output. VC3 class, together with the settings Framerate (framerateNumerator and framerateDenominator) and Resolution (height and width), determine your output bitrate. For example, say that your video resolution is 1920x1080 and your framerate is 29.97. Then Class 145 (CLASS_145) gives you an output with a bitrate of approximately 145 Mbps and Class 220 (CLASS_220) gives you and output with a bitrate of approximately 220 Mbps. VC3 class also specifies the color bit depth of your output.',
    ),
  ),
}).describe(
  'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VC3',
)

export type Vc3Settings = typeof Vc3SettingsSchema.infer

export const Vp8FramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type Vp8FramerateControl = typeof Vp8FramerateControlSchema.infer

export const Vp8FramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type Vp8FramerateConversionAlgorithm = typeof Vp8FramerateConversionAlgorithmSchema.infer

export const Vp8ParControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
)

export type Vp8ParControl = typeof Vp8ParControlSchema.infer

export const Vp8QualityTuningLevelSchema = type("'MULTI_PASS' | 'MULTI_PASS_HQ'").describe(
  'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
)

export type Vp8QualityTuningLevel = typeof Vp8QualityTuningLevelSchema.infer

export const Vp8RateControlModeSchema = type("'VBR'").describe(
  'With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode.',
)

export type Vp8RateControlMode = typeof Vp8RateControlModeSchema.infer

export const Vp8SettingsSchema = type({
  'Bitrate?': type(IntegerMin1000Max1152000000Schema).and(
    type('unknown').describe(
      'Target bitrate in bits/second. For example, enter five megabits per second as 5000000.',
    ),
  ),
  'FramerateControl?': type(Vp8FramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(Vp8FramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'GopSize?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'GOP Length (keyframe interval) in frames. Must be greater than zero.',
    ),
  ),
  'HrdBufferSize?': type(IntegerMin0Max47185920Schema).and(
    type('unknown').describe(
      'Optional. Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
    ),
  ),
  'MaxBitrate?': type(IntegerMin1000Max1152000000Schema).and(
    type('unknown').describe(
      'Ignore this setting unless you set qualityTuningLevel to MULTI_PASS. Optional. Specify the maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. The default behavior uses twice the target bitrate as the maximum bitrate.',
    ),
  ),
  'ParControl?': type(Vp8ParControlSchema).and(
    type('unknown').describe(
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
    ),
  ),
  'ParDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
    ),
  ),
  'ParNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
    ),
  ),
  'QualityTuningLevel?': type(Vp8QualityTuningLevelSchema).and(
    type('unknown').describe(
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
    ),
  ),
  'RateControlMode?': type(Vp8RateControlModeSchema).and(
    type('unknown').describe(
      'With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode.',
    ),
  ),
}).describe(
  'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP8.',
)

export type Vp8Settings = typeof Vp8SettingsSchema.infer

export const IntegerMin1000Max480000000Schema = type(
  'number.integer >= 1000 & number.integer <= 480000000',
)

export type IntegerMin1000Max480000000 = typeof IntegerMin1000Max480000000Schema.infer

export const Vp9FramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type Vp9FramerateControl = typeof Vp9FramerateControlSchema.infer

export const Vp9FramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type Vp9FramerateConversionAlgorithm = typeof Vp9FramerateConversionAlgorithmSchema.infer

export const Vp9ParControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
)

export type Vp9ParControl = typeof Vp9ParControlSchema.infer

export const Vp9QualityTuningLevelSchema = type("'MULTI_PASS' | 'MULTI_PASS_HQ'").describe(
  'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
)

export type Vp9QualityTuningLevel = typeof Vp9QualityTuningLevelSchema.infer

export const Vp9RateControlModeSchema = type("'VBR'").describe(
  'With the VP9 codec, you can use only the variable bitrate (VBR) rate control mode.',
)

export type Vp9RateControlMode = typeof Vp9RateControlModeSchema.infer

export const Vp9SettingsSchema = type({
  'Bitrate?': type(IntegerMin1000Max480000000Schema).and(
    type('unknown').describe(
      'Target bitrate in bits/second. For example, enter five megabits per second as 5000000.',
    ),
  ),
  'FramerateControl?': type(Vp9FramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(Vp9FramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'GopSize?': type(DoubleMin0Schema).and(
    type('unknown').describe(
      'GOP Length (keyframe interval) in frames. Must be greater than zero.',
    ),
  ),
  'HrdBufferSize?': type(IntegerMin0Max47185920Schema).and(
    type('unknown').describe(
      'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
    ),
  ),
  'MaxBitrate?': type(IntegerMin1000Max480000000Schema).and(
    type('unknown').describe(
      'Ignore this setting unless you set qualityTuningLevel to MULTI_PASS. Optional. Specify the maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. The default behavior uses twice the target bitrate as the maximum bitrate.',
    ),
  ),
  'ParControl?': type(Vp9ParControlSchema).and(
    type('unknown').describe(
      'Optional. Specify how the service determines the pixel aspect ratio for this output. The default behavior is to use the same pixel aspect ratio as your input video.',
    ),
  ),
  'ParDenominator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
    ),
  ),
  'ParNumerator?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
    ),
  ),
  'QualityTuningLevel?': type(Vp9QualityTuningLevelSchema).and(
    type('unknown').describe(
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
    ),
  ),
  'RateControlMode?': type(Vp9RateControlModeSchema).and(
    type('unknown').describe(
      'With the VP9 codec, you can use only the variable bitrate (VBR) rate control mode.',
    ),
  ),
}).describe(
  'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP9.',
)

export type Vp9Settings = typeof Vp9SettingsSchema.infer

export const XavcAdaptiveQuantizationSchema = type(
  "'OFF' | 'AUTO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'HIGHER' | 'MAX'",
).describe(
  "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set Adaptive quantization (adaptiveQuantization) to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off (OFF). Related settings: The value that you choose here applies to the following settings: Flicker adaptive quantization (flickerAdaptiveQuantization), Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).",
)

export type XavcAdaptiveQuantization = typeof XavcAdaptiveQuantizationSchema.infer

export const XavcEntropyEncodingSchema = type("'AUTO' | 'CABAC' | 'CAVLC'").describe(
  "Optional. Choose a specific entropy encoding mode only when you want to override XAVC recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file format specifies given this output's operating point.",
)

export type XavcEntropyEncoding = typeof XavcEntropyEncodingSchema.infer

export const XavcFramerateControlSchema = type("'INITIALIZE_FROM_SOURCE' | 'SPECIFIED'").describe(
  'If you are using the console, use the Frame rate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list. The framerates shown in the dropdown list are decimal approximations of fractions. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate that you specify in the settings FramerateNumerator and FramerateDenominator.',
)

export type XavcFramerateControl = typeof XavcFramerateControlSchema.infer

export const XavcFramerateConversionAlgorithmSchema = type(
  "'DUPLICATE_DROP' | 'INTERPOLATE' | 'FRAMEFORMER'",
).describe(
  'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
)

export type XavcFramerateConversionAlgorithm = typeof XavcFramerateConversionAlgorithmSchema.infer

export const XavcProfileSchema = type(
  "'XAVC_HD_INTRA_CBG' | 'XAVC_4K_INTRA_CBG' | 'XAVC_4K_INTRA_VBR' | 'XAVC_HD' | 'XAVC_4K'",
).describe(
  "Specify the XAVC profile for this output. For more information, see the Sony documentation at https://www.xavc-info.org/. Note that MediaConvert doesn't support the interlaced video XAVC operating points for XAVC_HD_INTRA_CBG. To create an interlaced XAVC output, choose the profile XAVC_HD.",
)

export type XavcProfile = typeof XavcProfileSchema.infer

export const XavcSlowPalSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Frame rate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
)

export type XavcSlowPal = typeof XavcSlowPalSchema.infer

export const XavcSpatialAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
)

export type XavcSpatialAdaptiveQuantization = typeof XavcSpatialAdaptiveQuantizationSchema.infer

export const XavcTemporalAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal adaptive quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
)

export type XavcTemporalAdaptiveQuantization = typeof XavcTemporalAdaptiveQuantizationSchema.infer

export const Xavc4kIntraCbgProfileClassSchema = type(
  "'CLASS_100' | 'CLASS_300' | 'CLASS_480'",
).describe(
  'Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
)

export type Xavc4kIntraCbgProfileClass = typeof Xavc4kIntraCbgProfileClassSchema.infer

export const Xavc4kIntraCbgProfileSettingsSchema = type({
  'XavcClass?': type(Xavc4kIntraCbgProfileClassSchema).and(
    type('unknown').describe(
      'Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    ),
  ),
}).describe(
  'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_CBG.',
)

export type Xavc4kIntraCbgProfileSettings = typeof Xavc4kIntraCbgProfileSettingsSchema.infer

export const Xavc4kIntraVbrProfileClassSchema = type(
  "'CLASS_100' | 'CLASS_300' | 'CLASS_480'",
).describe(
  'Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
)

export type Xavc4kIntraVbrProfileClass = typeof Xavc4kIntraVbrProfileClassSchema.infer

export const Xavc4kIntraVbrProfileSettingsSchema = type({
  'XavcClass?': type(Xavc4kIntraVbrProfileClassSchema).and(
    type('unknown').describe(
      'Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    ),
  ),
}).describe(
  'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_VBR.',
)

export type Xavc4kIntraVbrProfileSettings = typeof Xavc4kIntraVbrProfileSettingsSchema.infer

export const Xavc4kProfileBitrateClassSchema = type(
  "'BITRATE_CLASS_100' | 'BITRATE_CLASS_140' | 'BITRATE_CLASS_200'",
).describe(
  'Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
)

export type Xavc4kProfileBitrateClass = typeof Xavc4kProfileBitrateClassSchema.infer

export const Xavc4kProfileCodecProfileSchema = type("'HIGH' | 'HIGH_422'").describe(
  'Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit, 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.',
)

export type Xavc4kProfileCodecProfile = typeof Xavc4kProfileCodecProfileSchema.infer

export const XavcFlickerAdaptiveQuantizationSchema = type("'DISABLED' | 'ENABLED'").describe(
  'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
)

export type XavcFlickerAdaptiveQuantization = typeof XavcFlickerAdaptiveQuantizationSchema.infer

export const XavcGopBReferenceSchema = type("'DISABLED' | 'ENABLED'").describe(
  "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
)

export type XavcGopBReference = typeof XavcGopBReferenceSchema.infer

export const Xavc4kProfileQualityTuningLevelSchema = type(
  "'SINGLE_PASS' | 'SINGLE_PASS_HQ' | 'MULTI_PASS_HQ'",
).describe(
  'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
)

export type Xavc4kProfileQualityTuningLevel = typeof Xavc4kProfileQualityTuningLevelSchema.infer

export const IntegerMin8Max12Schema = type('number.integer >= 8 & number.integer <= 12')

export type IntegerMin8Max12 = typeof IntegerMin8Max12Schema.infer

export const Xavc4kProfileSettingsSchema = type({
  'BitrateClass?': type(Xavc4kProfileBitrateClassSchema).and(
    type('unknown').describe(
      'Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    ),
  ),
  'CodecProfile?': type(Xavc4kProfileCodecProfileSchema).and(
    type('unknown').describe(
      'Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit, 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.',
    ),
  ),
  'FlickerAdaptiveQuantization?': type(XavcFlickerAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
    ),
  ),
  'GopBReference?': type(XavcGopBReferenceSchema).and(
    type('unknown').describe(
      "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
    ),
  ),
  'GopClosedCadence?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
    ),
  ),
  'HrdBufferSize?': type(IntegerMin0Max1152000000Schema).and(
    type('unknown').describe(
      "Specify the size of the buffer that MediaConvert uses in the HRD buffer model for this output. Specify this value in bits; for example, enter five megabits as 5000000. When you don't set this value, or you set it to zero, MediaConvert calculates the default by doubling the bitrate of this output point.",
    ),
  ),
  'QualityTuningLevel?': type(Xavc4kProfileQualityTuningLevelSchema).and(
    type('unknown').describe(
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    ),
  ),
  'Slices?': type(IntegerMin8Max12Schema).and(
    type('unknown').describe(
      'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
    ),
  ),
}).describe(
  'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K.',
)

export type Xavc4kProfileSettings = typeof Xavc4kProfileSettingsSchema.infer

export const XavcHdIntraCbgProfileClassSchema = type(
  "'CLASS_50' | 'CLASS_100' | 'CLASS_200'",
).describe(
  'Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
)

export type XavcHdIntraCbgProfileClass = typeof XavcHdIntraCbgProfileClassSchema.infer

export const XavcHdIntraCbgProfileSettingsSchema = type({
  'XavcClass?': type(XavcHdIntraCbgProfileClassSchema).and(
    type('unknown').describe(
      'Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    ),
  ),
}).describe(
  'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD_INTRA_CBG.',
)

export type XavcHdIntraCbgProfileSettings = typeof XavcHdIntraCbgProfileSettingsSchema.infer

export const XavcHdProfileBitrateClassSchema = type(
  "'BITRATE_CLASS_25' | 'BITRATE_CLASS_35' | 'BITRATE_CLASS_50'",
).describe(
  'Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
)

export type XavcHdProfileBitrateClass = typeof XavcHdProfileBitrateClassSchema.infer

export const XavcInterlaceModeSchema = type(
  "'PROGRESSIVE' | 'TOP_FIELD' | 'BOTTOM_FIELD' | 'FOLLOW_TOP_FIELD' | 'FOLLOW_BOTTOM_FIELD'",
).describe(
  "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
)

export type XavcInterlaceMode = typeof XavcInterlaceModeSchema.infer

export const XavcHdProfileQualityTuningLevelSchema = type(
  "'SINGLE_PASS' | 'SINGLE_PASS_HQ' | 'MULTI_PASS_HQ'",
).describe(
  'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
)

export type XavcHdProfileQualityTuningLevel = typeof XavcHdProfileQualityTuningLevelSchema.infer

export const IntegerMin4Max12Schema = type('number.integer >= 4 & number.integer <= 12')

export type IntegerMin4Max12 = typeof IntegerMin4Max12Schema.infer

export const XavcHdProfileTelecineSchema = type("'NONE' | 'HARD'").describe(
  'Ignore this setting unless you set Frame rate (framerateNumerator divided by framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard (HARD). Otherwise, keep the default value None (NONE). For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.',
)

export type XavcHdProfileTelecine = typeof XavcHdProfileTelecineSchema.infer

export const XavcHdProfileSettingsSchema = type({
  'BitrateClass?': type(XavcHdProfileBitrateClassSchema).and(
    type('unknown').describe(
      'Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    ),
  ),
  'FlickerAdaptiveQuantization?': type(XavcFlickerAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
    ),
  ),
  'GopBReference?': type(XavcGopBReferenceSchema).and(
    type('unknown').describe(
      "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
    ),
  ),
  'GopClosedCadence?': type(IntegerMin0Max2147483647Schema).and(
    type('unknown').describe(
      'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
    ),
  ),
  'HrdBufferSize?': type(IntegerMin0Max1152000000Schema).and(
    type('unknown').describe(
      "Specify the size of the buffer that MediaConvert uses in the HRD buffer model for this output. Specify this value in bits; for example, enter five megabits as 5000000. When you don't set this value, or you set it to zero, MediaConvert calculates the default by doubling the bitrate of this output point.",
    ),
  ),
  'InterlaceMode?': type(XavcInterlaceModeSchema).and(
    type('unknown').describe(
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    ),
  ),
  'QualityTuningLevel?': type(XavcHdProfileQualityTuningLevelSchema).and(
    type('unknown').describe(
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    ),
  ),
  'Slices?': type(IntegerMin4Max12Schema).and(
    type('unknown').describe(
      'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
    ),
  ),
  'Telecine?': type(XavcHdProfileTelecineSchema).and(
    type('unknown').describe(
      'Ignore this setting unless you set Frame rate (framerateNumerator divided by framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard (HARD). Otherwise, keep the default value None (NONE). For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.',
    ),
  ),
}).describe(
  'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD.',
)

export type XavcHdProfileSettings = typeof XavcHdProfileSettingsSchema.infer

export const XavcSettingsSchema = type({
  'AdaptiveQuantization?': type(XavcAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set Adaptive quantization (adaptiveQuantization) to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off (OFF). Related settings: The value that you choose here applies to the following settings: Flicker adaptive quantization (flickerAdaptiveQuantization), Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).",
    ),
  ),
  'EntropyEncoding?': type(XavcEntropyEncodingSchema).and(
    type('unknown').describe(
      "Optional. Choose a specific entropy encoding mode only when you want to override XAVC recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file format specifies given this output's operating point.",
    ),
  ),
  'FramerateControl?': type(XavcFramerateControlSchema).and(
    type('unknown').describe(
      'If you are using the console, use the Frame rate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list. The framerates shown in the dropdown list are decimal approximations of fractions. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate that you specify in the settings FramerateNumerator and FramerateDenominator.',
    ),
  ),
  'FramerateConversionAlgorithm?': type(XavcFramerateConversionAlgorithmSchema).and(
    type('unknown').describe(
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    ),
  ),
  'FramerateDenominator?': type(IntegerMin1Max1001Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Frame rate. In this example, specify 23.976.',
    ),
  ),
  'FramerateNumerator?': type(IntegerMin24Max60000Schema).and(
    type('unknown').describe(
      'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
    ),
  ),
  'Profile?': type(XavcProfileSchema).and(
    type('unknown').describe(
      "Specify the XAVC profile for this output. For more information, see the Sony documentation at https://www.xavc-info.org/. Note that MediaConvert doesn't support the interlaced video XAVC operating points for XAVC_HD_INTRA_CBG. To create an interlaced XAVC output, choose the profile XAVC_HD.",
    ),
  ),
  'SlowPal?': type(XavcSlowPalSchema).and(
    type('unknown').describe(
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Frame rate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
    ),
  ),
  'Softness?': type(IntegerMin0Max128Schema).and(
    type('unknown').describe(
      'Ignore this setting unless your downstream workflow requires that you specify it explicitly. Otherwise, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, for flat quantization. Choose the value 1 or 16 to use the default JVT softening quantization matricies from the H.264 specification. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.',
    ),
  ),
  'SpatialAdaptiveQuantization?': type(XavcSpatialAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
    ),
  ),
  'TemporalAdaptiveQuantization?': type(XavcTemporalAdaptiveQuantizationSchema).and(
    type('unknown').describe(
      "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal adaptive quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
    ),
  ),
  'Xavc4kIntraCbgProfileSettings?': type(Xavc4kIntraCbgProfileSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_CBG.',
    ),
  ),
  'Xavc4kIntraVbrProfileSettings?': type(Xavc4kIntraVbrProfileSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_VBR.',
    ),
  ),
  'Xavc4kProfileSettings?': type(Xavc4kProfileSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K.',
    ),
  ),
  'XavcHdIntraCbgProfileSettings?': type(XavcHdIntraCbgProfileSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD_INTRA_CBG.',
    ),
  ),
  'XavcHdProfileSettings?': type(XavcHdProfileSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD.',
    ),
  ),
}).describe(
  'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value XAVC.',
)

export type XavcSettings = typeof XavcSettingsSchema.infer

export const VideoCodecSettingsSchema = type({
  'Av1Settings?': type(Av1SettingsSchema).and(
    type('unknown').describe(
      'Required when you set Codec, under VideoDescription>CodecSettings to the value AV1.',
    ),
  ),
  'AvcIntraSettings?': type(AvcIntraSettingsSchema).and(
    type('unknown').describe(
      'Required when you choose AVC-Intra for your output video codec. For more information about the AVC-Intra settings, see the relevant specification. For detailed information about SD and HD in AVC-Intra, see https://ieeexplore.ieee.org/document/7290936. For information about 4K/2K in AVC-Intra, see https://pro-av.panasonic.net/en/avc-ultra/AVC-ULTRAoverview.pdf.',
    ),
  ),
  'Codec?': type(VideoCodecSchema).and(
    type('unknown').describe(
      'Specifies the video codec. This must be equal to one of the enum values defined by the object VideoCodec.',
    ),
  ),
  'FrameCaptureSettings?': type(FrameCaptureSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value FRAME_CAPTURE.',
    ),
  ),
  'H264Settings?': type(H264SettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value H_264.',
    ),
  ),
  'H265Settings?': type(H265SettingsSchema).and(
    type('unknown').describe('Settings for H265 codec'),
  ),
  'Mpeg2Settings?': type(Mpeg2SettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value MPEG2.',
    ),
  ),
  'ProresSettings?': type(ProresSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value PRORES.',
    ),
  ),
  'Vc3Settings?': type(Vc3SettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VC3',
    ),
  ),
  'Vp8Settings?': type(Vp8SettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP8.',
    ),
  ),
  'Vp9Settings?': type(Vp9SettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP9.',
    ),
  ),
  'XavcSettings?': type(XavcSettingsSchema).and(
    type('unknown').describe(
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value XAVC.',
    ),
  ),
}).describe(
  'Video codec settings, (CodecSettings) under (VideoDescription), contains the group of settings related to video encoding. The settings in this group vary depending on the value that you choose for Video codec (Codec). For each codec enum that you choose, define the corresponding settings object. The following lists the codec enum, settings object pairs. * AV1, Av1Settings * AVC_INTRA, AvcIntraSettings * FRAME_CAPTURE, FrameCaptureSettings * H_264, H264Settings * H_265, H265Settings * MPEG2, Mpeg2Settings * PRORES, ProresSettings * VC3, Vc3Settings * VP8, Vp8Settings * VP9, Vp9Settings * XAVC, XavcSettings',
)

export type VideoCodecSettings = typeof VideoCodecSettingsSchema.infer

export const ColorMetadataSchema = type("'IGNORE' | 'INSERT'").describe(
  "Choose Insert (INSERT) for this setting to include color metadata in this output. Choose Ignore (IGNORE) to exclude color metadata from this output. If you don't specify a value, the service sets this to Insert by default.",
)

export type ColorMetadata = typeof ColorMetadataSchema.infer

export const DropFrameTimecodeSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Applies only to 29.97 fps outputs. When this feature is enabled, the service will use drop-frame timecode on outputs. If it is not possible to use drop-frame timecode, the system will fall back to non-drop-frame. This setting is enabled by default when Timecode insertion (TimecodeInsertion) is enabled.',
)

export type DropFrameTimecode = typeof DropFrameTimecodeSchema.infer

export const RespondToAfdSchema = type("'NONE' | 'RESPOND' | 'PASSTHROUGH'").describe(
  'Use Respond to AFD (RespondToAfd) to specify how the service changes the video itself in response to AFD values in the input. * Choose Respond to clip the input video frame according to the AFD value, input display aspect ratio, and output display aspect ratio. * Choose Passthrough to include the input AFD values. Do not choose this when AfdSignaling is set to (NONE). A preferred implementation of this workflow is to set RespondToAfd to (NONE) and set AfdSignaling to (AUTO). * Choose None to remove all input AFD values from this output.',
)

export type RespondToAfd = typeof RespondToAfdSchema.infer

export const ScalingBehaviorSchema = type("'DEFAULT' | 'STRETCH_TO_OUTPUT'").describe(
  'Specify how the service handles outputs that have a different aspect ratio from the input aspect ratio. Choose Stretch to output (STRETCH_TO_OUTPUT) to have the service stretch your video image to fit. Keep the setting Default (DEFAULT) to have the service letterbox your video instead. This setting overrides any value that you specify for the setting Selection placement (position) in this output.',
)

export type ScalingBehavior = typeof ScalingBehaviorSchema.infer

export const VideoTimecodeInsertionSchema = type("'DISABLED' | 'PIC_TIMING_SEI'").describe(
  'Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when the input frame rate is identical to the output frame rate. To include timecodes in this output, set Timecode insertion (VideoTimecodeInsertion) to PIC_TIMING_SEI. To leave them out, set it to DISABLED. Default is DISABLED. When the service inserts timecodes in an output, by default, it uses any embedded timecodes from the input. If none are present, the service will set the timecode for the first output frame to zero. To change this default behavior, adjust the settings under Timecode configuration (TimecodeConfig). In the console, these settings are located under Job > Job settings > Timecode configuration. Note - Timecode source under input settings (InputTimecodeSource) does not affect the timecodes that are inserted in the output. Source under Job settings > Timecode configuration (TimecodeSource) does.',
)

export type VideoTimecodeInsertion = typeof VideoTimecodeInsertionSchema.infer

export const IntegerMin90Max105Schema = type('number.integer >= 90 & number.integer <= 105')

export type IntegerMin90Max105 = typeof IntegerMin90Max105Schema.infer

export const IntegerMin920Max1023Schema = type('number.integer >= 920 & number.integer <= 1023')

export type IntegerMin920Max1023 = typeof IntegerMin920Max1023Schema.infer

export const IntegerMinNegative5Max10Schema = type('number.integer >= -5 & number.integer <= 10')

export type IntegerMinNegative5Max10 = typeof IntegerMinNegative5Max10Schema.infer

export const ClipLimitsSchema = type({
  'MaximumRGBTolerance?': type(IntegerMin90Max105Schema).and(
    type('unknown').describe(
      'Specify the Maximum RGB color sample range tolerance for your output. MediaConvert corrects any YUV values that, when converted to RGB, would be outside the upper tolerance that you specify. Enter an integer from 90 to 105 as an offset percentage to the maximum possible value. Leave blank to use the default value 100. When you specify a value for Maximum RGB tolerance, you must set Sample range conversion to Limited range clip.',
    ),
  ),
  'MaximumYUV?': type(IntegerMin920Max1023Schema).and(
    type('unknown').describe(
      'Specify the Maximum YUV color sample limit. MediaConvert conforms any pixels in your input above the value that you specify to typical limited range bounds. Enter an integer from 920 to 1023. Leave blank to use the default value 940. The value that you enter applies to 10-bit ranges. For 8-bit ranges, MediaConvert automatically scales this value down. When you specify a value for Maximum YUV, you must set Sample range conversion to Limited range clip.',
    ),
  ),
  'MinimumRGBTolerance?': type(IntegerMinNegative5Max10Schema).and(
    type('unknown').describe(
      'Specify the Minimum RGB color sample range tolerance for your output. MediaConvert corrects any YUV values that, when converted to RGB, would be outside the lower tolerance that you specify. Enter an integer from -5 to 10 as an offset percentage to the minimum possible value. Leave blank to use the default value 0. When you specify a value for Minimum RGB tolerance, you must set Sample range conversion to Limited range clip.',
    ),
  ),
  'MinimumYUV?': type(IntegerMin0Max128Schema).and(
    type('unknown').describe(
      'Specify the Minimum YUV color sample limit. MediaConvert conforms any pixels in your input below the value that you specify to typical limited range bounds. Enter an integer from 0 to 128. Leave blank to use the default value 64. The value that you enter applies to 10-bit ranges. For 8-bit ranges, MediaConvert automatically scales this value down. When you specify a value for Minumum YUV, you must set Sample range conversion to Limited range clip.',
    ),
  ),
}).describe(
  'Specify YUV limits and RGB tolerances when you set Sample range conversion to Limited range clip.',
)

export type ClipLimits = typeof ClipLimitsSchema.infer

export const ColorSpaceConversionSchema = type(
  "'NONE' | 'FORCE_601' | 'FORCE_709' | 'FORCE_HDR10' | 'FORCE_HLG_2020' | 'FORCE_P3DCI' | 'FORCE_P3D65_SDR' | 'FORCE_P3D65_HDR'",
).describe(
  "Specify the color space you want for this output. The service supports conversion between HDR formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion doesn't upgrade the dynamic range. The converted video has an HDR format, but visually appears the same as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the outcome of manually regrading from HDR to SDR. When you specify an output color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n  * HDR 10: BT.2020, PQ, BT.2020 non-constant\n  * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n  * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n  * P3D65 (SDR): Display P3, sRGB, BT.709\n  * P3D65 (HDR): Display P3, PQ, BT.709",
)

export type ColorSpaceConversion = typeof ColorSpaceConversionSchema.infer

export const HDRToSDRToneMapperSchema = type("'PRESERVE_DETAILS' | 'VIBRANT'").describe(
  'Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The mode that you select represents a creative choice, with different tradeoffs in the details and tones of your output. To maintain details in bright or saturated areas of your output: Choose Preserve details. For some sources, your SDR output may look less bright and less saturated when compared to your HDR source. MediaConvert automatically applies this mode for HLG sources, regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that you choose this mode when any of your source content is HDR10, and for the best results when it is mastered for 1000 nits. You may notice loss of details in bright or saturated areas of your output. HDR to SDR tone mapping has no effect when your input is SDR.',
)

export type HDRToSDRToneMapper = typeof HDRToSDRToneMapperSchema.infer

export const IntegerMinNegative180Max180Schema = type(
  'number.integer >= -180 & number.integer <= 180',
)

export type IntegerMinNegative180Max180 = typeof IntegerMinNegative180Max180Schema.infer

export const SampleRangeConversionSchema = type(
  "'LIMITED_RANGE_SQUEEZE' | 'NONE' | 'LIMITED_RANGE_CLIP'",
).describe(
  'Specify how MediaConvert limits the color sample range for this output. To create a limited range output from a full range input: Choose Limited range squeeze. For full range inputs, MediaConvert performs a linear offset to color samples equally across all pixels and frames. Color samples in 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to 16 through 235. Note: For limited range inputs, values for color samples are passed through to your output unchanged. MediaConvert does not limit the sample range. To correct pixels in your input that are out of range or out of gamut: Choose Limited range clip. Use for broadcast applications. MediaConvert conforms any pixels outside of the values that you specify under Minimum YUV and Maximum YUV to limited range bounds. MediaConvert also corrects any YUV values that, when converted to RGB, would be outside the bounds you specify under Minimum RGB tolerance and Maximum RGB tolerance. With either limited range conversion, MediaConvert writes the sample range metadata in the output.',
)

export type SampleRangeConversion = typeof SampleRangeConversionSchema.infer

export const ColorCorrectorSchema = type({
  'Brightness?': type(IntegerMin1Max100Schema).and(type('unknown').describe('Brightness level.')),
  'ClipLimits?': type(ClipLimitsSchema).and(
    type('unknown').describe(
      'Specify YUV limits and RGB tolerances when you set Sample range conversion to Limited range clip.',
    ),
  ),
  'ColorSpaceConversion?': type(ColorSpaceConversionSchema).and(
    type('unknown').describe(
      "Specify the color space you want for this output. The service supports conversion between HDR formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion doesn't upgrade the dynamic range. The converted video has an HDR format, but visually appears the same as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the outcome of manually regrading from HDR to SDR. When you specify an output color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n  * HDR 10: BT.2020, PQ, BT.2020 non-constant\n  * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n  * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n  * P3D65 (SDR): Display P3, sRGB, BT.709\n  * P3D65 (HDR): Display P3, PQ, BT.709",
    ),
  ),
  'Contrast?': type(IntegerMin1Max100Schema).and(type('unknown').describe('Contrast level.')),
  'Hdr10Metadata?': type(Hdr10MetadataSchema).and(
    type('unknown').describe(
      "Use these settings when you convert to the HDR 10 color space. Specify the SMPTE ST 2086 Mastering Display Color Volume static metadata that you want signaled in the output. These values don't affect the pixel values that are encoded in the video stream. They are intended to help the downstream video player display content in a way that reflects the intentions of the the content creator. When you set Color space conversion (ColorSpaceConversion) to HDR 10 (FORCE_HDR10), these settings are required. You must set values for Max frame average light level (maxFrameAverageLightLevel) and Max content light level (maxContentLightLevel); these settings don't have a default value. The default values for the other HDR 10 metadata settings are defined by the P3D65 color space. For more information about MediaConvert HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr.",
    ),
  ),
  'HdrToSdrToneMapper?': type(HDRToSDRToneMapperSchema).and(
    type('unknown').describe(
      'Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The mode that you select represents a creative choice, with different tradeoffs in the details and tones of your output. To maintain details in bright or saturated areas of your output: Choose Preserve details. For some sources, your SDR output may look less bright and less saturated when compared to your HDR source. MediaConvert automatically applies this mode for HLG sources, regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that you choose this mode when any of your source content is HDR10, and for the best results when it is mastered for 1000 nits. You may notice loss of details in bright or saturated areas of your output. HDR to SDR tone mapping has no effect when your input is SDR.',
    ),
  ),
  'Hue?': type(IntegerMinNegative180Max180Schema).and(type('unknown').describe('Hue in degrees.')),
  'SampleRangeConversion?': type(SampleRangeConversionSchema).and(
    type('unknown').describe(
      'Specify how MediaConvert limits the color sample range for this output. To create a limited range output from a full range input: Choose Limited range squeeze. For full range inputs, MediaConvert performs a linear offset to color samples equally across all pixels and frames. Color samples in 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to 16 through 235. Note: For limited range inputs, values for color samples are passed through to your output unchanged. MediaConvert does not limit the sample range. To correct pixels in your input that are out of range or out of gamut: Choose Limited range clip. Use for broadcast applications. MediaConvert conforms any pixels outside of the values that you specify under Minimum YUV and Maximum YUV to limited range bounds. MediaConvert also corrects any YUV values that, when converted to RGB, would be outside the bounds you specify under Minimum RGB tolerance and Maximum RGB tolerance. With either limited range conversion, MediaConvert writes the sample range metadata in the output.',
    ),
  ),
  'Saturation?': type(IntegerMin1Max100Schema).and(type('unknown').describe('Saturation level.')),
  'SdrReferenceWhiteLevel?': type(IntegerMin100Max1000Schema).and(
    type('unknown').describe(
      'Specify the reference white level, in nits, for all of your SDR inputs. Use to correct brightness levels within HDR10 outputs. The following color metadata must be present in your SDR input: color primaries, transfer characteristics, and matrix coefficients. If your SDR input has missing color metadata, or if you want to correct input color metadata, manually specify a color space in the input video selector. For 1,000 nit peak brightness displays, we recommend that you set SDR reference white level to 203 (according to ITU-R BT.2408). Leave blank to use the default value of 100, or specify an integer from 100 to 1000.',
    ),
  ),
}).describe('Settings for color correction.')

export type ColorCorrector = typeof ColorCorrectorSchema.infer

export const DeinterlaceAlgorithmSchema = type(
  "'INTERPOLATE' | 'INTERPOLATE_TICKER' | 'BLEND' | 'BLEND_TICKER'",
).describe(
  'Only applies when you set Deinterlacer (DeinterlaceMode) to Deinterlace (DEINTERLACE) or Adaptive (ADAPTIVE). Motion adaptive interpolate (INTERPOLATE) produces sharper pictures, while blend (BLEND) produces smoother motion. Use (INTERPOLATE_TICKER) OR (BLEND_TICKER) if your source file includes a ticker, such as a scrolling headline at the bottom of the frame.',
)

export type DeinterlaceAlgorithm = typeof DeinterlaceAlgorithmSchema.infer

export const DeinterlacerControlSchema = type("'FORCE_ALL_FRAMES' | 'NORMAL'").describe(
  '- When set to NORMAL (default), the deinterlacer does not convert frames that are tagged in metadata as progressive. It will only convert those that are tagged as some other type. - When set to FORCE_ALL_FRAMES, the deinterlacer converts every frame to progressive - even those that are already tagged as progressive. Turn Force mode on only if there is a good chance that the metadata has tagged frames as progressive when they are not progressive. Do not turn on otherwise; processing frames that are already progressive into progressive will probably result in lower quality video.',
)

export type DeinterlacerControl = typeof DeinterlacerControlSchema.infer

export const DeinterlacerModeSchema = type(
  "'DEINTERLACE' | 'INVERSE_TELECINE' | 'ADAPTIVE'",
).describe(
  'Use Deinterlacer (DeinterlaceMode) to choose how the service will do deinterlacing. Default is Deinterlace. - Deinterlace converts interlaced to progressive. - Inverse telecine converts Hard Telecine 29.97i to progressive 23.976p. - Adaptive auto-detects and converts to progressive.',
)

export type DeinterlacerMode = typeof DeinterlacerModeSchema.infer

export const DeinterlacerSchema = type({
  'Algorithm?': type(DeinterlaceAlgorithmSchema).and(
    type('unknown').describe(
      'Only applies when you set Deinterlacer (DeinterlaceMode) to Deinterlace (DEINTERLACE) or Adaptive (ADAPTIVE). Motion adaptive interpolate (INTERPOLATE) produces sharper pictures, while blend (BLEND) produces smoother motion. Use (INTERPOLATE_TICKER) OR (BLEND_TICKER) if your source file includes a ticker, such as a scrolling headline at the bottom of the frame.',
    ),
  ),
  'Control?': type(DeinterlacerControlSchema).and(
    type('unknown').describe(
      '- When set to NORMAL (default), the deinterlacer does not convert frames that are tagged in metadata as progressive. It will only convert those that are tagged as some other type. - When set to FORCE_ALL_FRAMES, the deinterlacer converts every frame to progressive - even those that are already tagged as progressive. Turn Force mode on only if there is a good chance that the metadata has tagged frames as progressive when they are not progressive. Do not turn on otherwise; processing frames that are already progressive into progressive will probably result in lower quality video.',
    ),
  ),
  'Mode?': type(DeinterlacerModeSchema).and(
    type('unknown').describe(
      'Use Deinterlacer (DeinterlaceMode) to choose how the service will do deinterlacing. Default is Deinterlace. - Deinterlace converts interlaced to progressive. - Inverse telecine converts Hard Telecine 29.97i to progressive 23.976p. - Adaptive auto-detects and converts to progressive.',
    ),
  ),
}).describe('Settings for deinterlacer')

export type Deinterlacer = typeof DeinterlacerSchema.infer

export const DolbyVisionLevel6MetadataSchema = type({
  'MaxCll?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      'Maximum Content Light Level. Static HDR metadata that corresponds to the brightest pixel in the entire stream. Measured in nits.',
    ),
  ),
  'MaxFall?': type(IntegerMin0Max65535Schema).and(
    type('unknown').describe(
      'Maximum Frame-Average Light Level. Static HDR metadata that corresponds to the highest frame-average brightness in the entire stream. Measured in nits.',
    ),
  ),
}).describe(
  'Use these settings when you set DolbyVisionLevel6Mode to SPECIFY to override the MaxCLL and MaxFALL values in your input with new values.',
)

export type DolbyVisionLevel6Metadata = typeof DolbyVisionLevel6MetadataSchema.infer

export const DolbyVisionLevel6ModeSchema = type(
  "'PASSTHROUGH' | 'RECALCULATE' | 'SPECIFY'",
).describe(
  'Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL properies.',
)

export type DolbyVisionLevel6Mode = typeof DolbyVisionLevel6ModeSchema.infer

export const DolbyVisionMappingSchema = type("'HDR10_NOMAP' | 'HDR10_1000'").describe(
  'Required when you set Dolby Vision Profile to Profile 8.1. When you set Content mapping to None, content mapping is not applied to the HDR10-compatible signal. Depending on the source peak nit level, clipping might occur on HDR devices without Dolby Vision. When you set Content mapping to HDR10 1000, the transcoder creates a 1,000 nits peak HDR10-compatible signal by applying static content mapping to the source. This mode is speed-optimized for PQ10 sources with metadata that is created from analysis. For graded Dolby Vision content, be aware that creative intent might not be guaranteed with extreme 1,000 nits trims.',
)

export type DolbyVisionMapping = typeof DolbyVisionMappingSchema.infer

export const DolbyVisionProfileSchema = type("'PROFILE_5' | 'PROFILE_8_1'").describe(
  'Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in your output. Your input must include Dolby Vision metadata.',
)

export type DolbyVisionProfile = typeof DolbyVisionProfileSchema.infer

export const DolbyVisionSchema = type({
  'L6Metadata?': type(DolbyVisionLevel6MetadataSchema).and(
    type('unknown').describe(
      'Use these settings when you set DolbyVisionLevel6Mode to SPECIFY to override the MaxCLL and MaxFALL values in your input with new values.',
    ),
  ),
  'L6Mode?': type(DolbyVisionLevel6ModeSchema).and(
    type('unknown').describe(
      'Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL properies.',
    ),
  ),
  'Mapping?': type(DolbyVisionMappingSchema).and(
    type('unknown').describe(
      'Required when you set Dolby Vision Profile to Profile 8.1. When you set Content mapping to None, content mapping is not applied to the HDR10-compatible signal. Depending on the source peak nit level, clipping might occur on HDR devices without Dolby Vision. When you set Content mapping to HDR10 1000, the transcoder creates a 1,000 nits peak HDR10-compatible signal by applying static content mapping to the source. This mode is speed-optimized for PQ10 sources with metadata that is created from analysis. For graded Dolby Vision content, be aware that creative intent might not be guaranteed with extreme 1,000 nits trims.',
    ),
  ),
  'Profile?': type(DolbyVisionProfileSchema).and(
    type('unknown').describe(
      'Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in your output. Your input must include Dolby Vision metadata.',
    ),
  ),
}).describe('Create Dolby Vision Profile 5 or Profile 8.1 compatible video output.')

export type DolbyVision = typeof DolbyVisionSchema.infer

export const IntegerMin0Max4000Schema = type('number.integer >= 0 & number.integer <= 4000')

export type IntegerMin0Max4000 = typeof IntegerMin0Max4000Schema.infer

export const Hdr10PlusSchema = type({
  'MasteringMonitorNits?': type(IntegerMin0Max4000Schema).and(
    type('unknown').describe(
      'Specify the HDR10+ mastering display normalized peak luminance, in nits. This is the normalized actual peak luminance of the mastering display, as defined by ST 2094-40.',
    ),
  ),
  'TargetMonitorNits?': type(IntegerMin0Max4000Schema).and(
    type('unknown').describe(
      'Specify the HDR10+ target display nominal peak luminance, in nits. This is the nominal maximum luminance of the target display as defined by ST 2094-40.',
    ),
  ),
}).describe('Setting for HDR10+ metadata insertion')

export type Hdr10Plus = typeof Hdr10PlusSchema.infer

export const NoiseReducerFilterSchema = type(
  "'BILATERAL' | 'MEAN' | 'GAUSSIAN' | 'LANCZOS' | 'SHARPEN' | 'CONSERVE' | 'SPATIAL' | 'TEMPORAL'",
).describe(
  'Use Noise reducer filter (NoiseReducerFilter) to select one of the following spatial image filtering functions. To use this setting, you must also enable Noise reducer (NoiseReducer). * Bilateral preserves edges while reducing noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution filtering. * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering based on JND principles. * Temporal optimizes video quality for complex motion.',
)

export type NoiseReducerFilter = typeof NoiseReducerFilterSchema.infer

export const IntegerMin0Max3Schema = type('number.integer >= 0 & number.integer <= 3')

export type IntegerMin0Max3 = typeof IntegerMin0Max3Schema.infer

export const NoiseReducerFilterSettingsSchema = type({
  'Strength?': type(IntegerMin0Max3Schema).and(
    type('unknown').describe(
      'Relative strength of noise reducing filter. Higher values produce stronger filtering.',
    ),
  ),
}).describe('Settings for a noise reducer filter')

export type NoiseReducerFilterSettings = typeof NoiseReducerFilterSettingsSchema.infer

export const IntegerMinNegative2Max3Schema = type('number.integer >= -2 & number.integer <= 3')

export type IntegerMinNegative2Max3 = typeof IntegerMinNegative2Max3Schema.infer

export const IntegerMin0Max16Schema = type('number.integer >= 0 & number.integer <= 16')

export type IntegerMin0Max16 = typeof IntegerMin0Max16Schema.infer

export const NoiseReducerSpatialFilterSettingsSchema = type({
  'PostFilterSharpenStrength?': type(IntegerMin0Max3Schema).and(
    type('unknown').describe(
      'Specify strength of post noise reduction sharpening filter, with 0 disabling the filter and 3 enabling it at maximum strength.',
    ),
  ),
  'Speed?': type(IntegerMinNegative2Max3Schema).and(
    type('unknown').describe(
      'The speed of the filter, from -2 (lower speed) to 3 (higher speed), with 0 being the nominal value.',
    ),
  ),
  'Strength?': type(IntegerMin0Max16Schema).and(
    type('unknown').describe(
      'Relative strength of noise reducing filter. Higher values produce stronger filtering.',
    ),
  ),
}).describe('Noise reducer filter settings for spatial filter.')

export type NoiseReducerSpatialFilterSettings = typeof NoiseReducerSpatialFilterSettingsSchema.infer

export const IntegerMin0Max4Schema = type('number.integer >= 0 & number.integer <= 4')

export type IntegerMin0Max4 = typeof IntegerMin0Max4Schema.infer

export const NoiseFilterPostTemporalSharpeningSchema = type(
  "'DISABLED' | 'ENABLED' | 'AUTO'",
).describe(
  'When you set Noise reducer (noiseReducer) to Temporal (TEMPORAL), the bandwidth and sharpness of your output is reduced. You can optionally use Post temporal sharpening (postTemporalSharpening) to apply sharpening to the edges of your output. Note that Post temporal sharpening will also make the bandwidth reduction from the Noise reducer smaller. The default behavior, Auto (AUTO), allows the transcoder to determine whether to apply sharpening, depending on your input type and quality. When you set Post temporal sharpening to Enabled (ENABLED), specify how much sharpening is applied using Post temporal sharpening strength (postTemporalSharpeningStrength). Set Post temporal sharpening to Disabled (DISABLED) to not apply sharpening.',
)

export type NoiseFilterPostTemporalSharpening = typeof NoiseFilterPostTemporalSharpeningSchema.infer

export const NoiseFilterPostTemporalSharpeningStrengthSchema = type(
  "'LOW' | 'MEDIUM' | 'HIGH'",
).describe(
  'Use Post temporal sharpening strength (postTemporalSharpeningStrength) to define the amount of sharpening the transcoder applies to your output. Set Post temporal sharpening strength to Low (LOW), Medium (MEDIUM), or High (HIGH) to indicate the amount of sharpening.',
)

export type NoiseFilterPostTemporalSharpeningStrength =
  typeof NoiseFilterPostTemporalSharpeningStrengthSchema.infer

export const IntegerMinNegative1Max3Schema = type('number.integer >= -1 & number.integer <= 3')

export type IntegerMinNegative1Max3 = typeof IntegerMinNegative1Max3Schema.infer

export const NoiseReducerTemporalFilterSettingsSchema = type({
  'AggressiveMode?': type(IntegerMin0Max4Schema).and(
    type('unknown').describe(
      'Use Aggressive mode for content that has complex motion. Higher values produce stronger temporal filtering. This filters highly complex scenes more aggressively and creates better VQ for low bitrate outputs.',
    ),
  ),
  'PostTemporalSharpening?': type(NoiseFilterPostTemporalSharpeningSchema).and(
    type('unknown').describe(
      'When you set Noise reducer (noiseReducer) to Temporal (TEMPORAL), the bandwidth and sharpness of your output is reduced. You can optionally use Post temporal sharpening (postTemporalSharpening) to apply sharpening to the edges of your output. Note that Post temporal sharpening will also make the bandwidth reduction from the Noise reducer smaller. The default behavior, Auto (AUTO), allows the transcoder to determine whether to apply sharpening, depending on your input type and quality. When you set Post temporal sharpening to Enabled (ENABLED), specify how much sharpening is applied using Post temporal sharpening strength (postTemporalSharpeningStrength). Set Post temporal sharpening to Disabled (DISABLED) to not apply sharpening.',
    ),
  ),
  'PostTemporalSharpeningStrength?': type(NoiseFilterPostTemporalSharpeningStrengthSchema).and(
    type('unknown').describe(
      'Use Post temporal sharpening strength (postTemporalSharpeningStrength) to define the amount of sharpening the transcoder applies to your output. Set Post temporal sharpening strength to Low (LOW), Medium (MEDIUM), or High (HIGH) to indicate the amount of sharpening.',
    ),
  ),
  'Speed?': type(IntegerMinNegative1Max3Schema).and(
    type('unknown').describe(
      'The speed of the filter (higher number is faster). Low setting reduces bit rate at the cost of transcode time, high setting improves transcode time at the cost of bit rate.',
    ),
  ),
  'Strength?': type(IntegerMin0Max16Schema).and(
    type('unknown').describe(
      'Specify the strength of the noise reducing filter on this output. Higher values produce stronger filtering. We recommend the following value ranges, depending on the result that you want: * 0-2 for complexity reduction with minimal sharpness loss * 2-8 for complexity reduction with image preservation * 8-16 for a high level of complexity reduction',
    ),
  ),
}).describe('Noise reducer filter settings for temporal filter.')

export type NoiseReducerTemporalFilterSettings =
  typeof NoiseReducerTemporalFilterSettingsSchema.infer

export const NoiseReducerSchema = type({
  'Filter?': type(NoiseReducerFilterSchema).and(
    type('unknown').describe(
      'Use Noise reducer filter (NoiseReducerFilter) to select one of the following spatial image filtering functions. To use this setting, you must also enable Noise reducer (NoiseReducer). * Bilateral preserves edges while reducing noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution filtering. * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering based on JND principles. * Temporal optimizes video quality for complex motion.',
    ),
  ),
  'FilterSettings?': type(NoiseReducerFilterSettingsSchema).and(
    type('unknown').describe('Settings for a noise reducer filter'),
  ),
  'SpatialFilterSettings?': type(NoiseReducerSpatialFilterSettingsSchema).and(
    type('unknown').describe('Noise reducer filter settings for spatial filter.'),
  ),
  'TemporalFilterSettings?': type(NoiseReducerTemporalFilterSettingsSchema).and(
    type('unknown').describe('Noise reducer filter settings for temporal filter.'),
  ),
}).describe(
  'Enable the Noise reducer feature to remove noise from your video output if necessary. Enable or disable this feature for each output individually. This setting is disabled by default. When you enable Noise reducer, you must also select a value for Noise reducer filter. For AVC outputs, when you include Noise reducer, you cannot include the Bandwidth reduction filter.',
)

export type NoiseReducer = typeof NoiseReducerSchema.infer

export const StringMin1Max100000Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type StringMin1Max100000 = typeof StringMin1Max100000Schema.infer

export const IntegerMin0Max4194303Schema = type('number.integer >= 0 & number.integer <= 4194303')

export type IntegerMin0Max4194303 = typeof IntegerMin0Max4194303Schema.infer

export const WatermarkingStrengthSchema = type(
  "'LIGHTEST' | 'LIGHTER' | 'DEFAULT' | 'STRONGER' | 'STRONGEST'",
).describe(
  "Optional. Ignore this setting unless Nagra support directs you to specify a value. When you don't specify a value here, the Nagra NexGuard library uses its default value.",
)

export type WatermarkingStrength = typeof WatermarkingStrengthSchema.infer

export const NexGuardFileMarkerSettingsSchema = type({
  'License?': type(StringMin1Max100000Schema).and(
    type('unknown').describe(
      'Use the base64 license string that Nagra provides you. Enter it directly in your JSON job specification or in the console. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job.',
    ),
  ),
  'Payload?': type(IntegerMin0Max4194303Schema).and(
    type('unknown').describe(
      'Specify the payload ID that you want associated with this output. Valid values vary depending on your Nagra NexGuard forensic watermarking workflow. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job. For PreRelease Content (NGPR/G2), specify an integer from 1 through 4,194,303. You must generate a unique ID for each asset you watermark, and keep a record of which ID you have assigned to each asset. Neither Nagra nor MediaConvert keep track of the relationship between output files and your IDs. For OTT Streaming, create two adaptive bitrate (ABR) stacks for each asset. Do this by setting up two output groups. For one output group, set the value of Payload ID (payload) to 0 in every output. For the other output group, set Payload ID (payload) to 1 in every output.',
    ),
  ),
  'Preset?': type(StringMin1Max256Schema).and(
    type('unknown').describe(
      'Enter one of the watermarking preset strings that Nagra provides you. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job.',
    ),
  ),
  'Strength?': type(WatermarkingStrengthSchema).and(
    type('unknown').describe(
      "Optional. Ignore this setting unless Nagra support directs you to specify a value. When you don't specify a value here, the Nagra NexGuard library uses its default value.",
    ),
  ),
}).describe(
  'For forensic video watermarking, MediaConvert supports Nagra NexGuard File Marker watermarking. MediaConvert supports both PreRelease Content (NGPR/G2) and OTT Streaming workflows.',
)

export type NexGuardFileMarkerSettings = typeof NexGuardFileMarkerSettingsSchema.infer

export const PartnerWatermarkingSchema = type({
  'NexguardFileMarkerSettings?': type(NexGuardFileMarkerSettingsSchema).and(
    type('unknown').describe(
      'For forensic video watermarking, MediaConvert supports Nagra NexGuard File Marker watermarking. MediaConvert supports both PreRelease Content (NGPR/G2) and OTT Streaming workflows.',
    ),
  ),
}).describe(
  'If you work with a third party video watermarking partner, use the group of settings that correspond with your watermarking partner to include watermarks in your output.',
)

export type PartnerWatermarking = typeof PartnerWatermarkingSchema.infer

export const IntegerMin10Max48Schema = type('number.integer >= 10 & number.integer <= 48')

export type IntegerMin10Max48 = typeof IntegerMin10Max48Schema.infer

export const TimecodeBurninPositionSchema = type(
  "'TOP_CENTER' | 'TOP_LEFT' | 'TOP_RIGHT' | 'MIDDLE_LEFT' | 'MIDDLE_CENTER' | 'MIDDLE_RIGHT' | 'BOTTOM_LEFT' | 'BOTTOM_CENTER' | 'BOTTOM_RIGHT'",
).describe(
  'Use Position (Position) under under Timecode burn-in (TimecodeBurnIn) to specify the location the burned-in timecode on output video.',
)

export type TimecodeBurninPosition = typeof TimecodeBurninPositionSchema.infer

export const StringPatternSchema = type('string').and(/^[ -~]+$/)

export type StringPattern = typeof StringPatternSchema.infer

export const TimecodeBurninSchema = type({
  'FontSize?': type(IntegerMin10Max48Schema).and(
    type('unknown').describe(
      'Use Font Size (FontSize) to set the font size of any burned-in timecode. Valid values are 10, 16, 32, 48.',
    ),
  ),
  'Position?': type(TimecodeBurninPositionSchema).and(
    type('unknown').describe(
      'Use Position (Position) under under Timecode burn-in (TimecodeBurnIn) to specify the location the burned-in timecode on output video.',
    ),
  ),
  'Prefix?': type(StringPatternSchema).and(
    type('unknown').describe(
      'Use Prefix (Prefix) to place ASCII characters before any burned-in timecode. For example, a prefix of "EZ-" will result in the timecode "EZ-00:00:00:00". Provide either the characters themselves or the ASCII code equivalents. The supported range of characters is 0x20 through 0x7e. This includes letters, numbers, and all special characters represented on a standard English keyboard.',
    ),
  ),
}).describe('Settings for burning the output timecode and specified prefix into the output.')

export type TimecodeBurnin = typeof TimecodeBurninSchema.infer

export const VideoPreprocessorSchema = type({
  'ColorCorrector?': type(ColorCorrectorSchema).and(
    type('unknown').describe(
      'Use these settings to convert the color space or to modify properties such as hue and contrast for this output. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/converting-the-color-space.html.',
    ),
  ),
  'Deinterlacer?': type(DeinterlacerSchema).and(
    type('unknown').describe(
      'Use the deinterlacer to produce smoother motion and a clearer picture. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-scan-type.html.',
    ),
  ),
  'DolbyVision?': type(DolbyVisionSchema).and(
    type('unknown').describe(
      'Enable Dolby Vision feature to produce Dolby Vision compatible video output.',
    ),
  ),
  'Hdr10Plus?': type(Hdr10PlusSchema).and(
    type('unknown').describe(
      'Enable HDR10+ analyis and metadata injection. Compatible with HEVC only.',
    ),
  ),
  'ImageInserter?': type(ImageInserterSchema).and(
    type('unknown').describe(
      'Enable the Image inserter (ImageInserter) feature to include a graphic overlay on your video. Enable or disable this feature for each output individually. This setting is disabled by default.',
    ),
  ),
  'NoiseReducer?': type(NoiseReducerSchema).and(
    type('unknown').describe(
      'Enable the Noise reducer feature to remove noise from your video output if necessary. Enable or disable this feature for each output individually. This setting is disabled by default. When you enable Noise reducer, you must also select a value for Noise reducer filter. For AVC outputs, when you include Noise reducer, you cannot include the Bandwidth reduction filter.',
    ),
  ),
  'PartnerWatermarking?': type(PartnerWatermarkingSchema).and(
    type('unknown').describe(
      'If you work with a third party video watermarking partner, use the group of settings that correspond with your watermarking partner to include watermarks in your output.',
    ),
  ),
  'TimecodeBurnin?': type(TimecodeBurninSchema).and(
    type('unknown').describe(
      'Settings for burning the output timecode and specified prefix into the output.',
    ),
  ),
}).describe(
  'Find additional transcoding features under Preprocessors (VideoPreprocessors). Enable the features at each output individually. These features are disabled by default.',
)

export type VideoPreprocessor = typeof VideoPreprocessorSchema.infer

export const VideoDescriptionSchema = type({
  'AfdSignaling?': type(AfdSignalingSchema).and(
    type('unknown').describe(
      'This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling (AfdSignaling) to specify whether the service includes AFD values in the output video data and what those values are. * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input AFD values and instead encode the value specified in the job. * Choose Auto to calculate output AFD values based on the input AFD scaler data.',
    ),
  ),
  'AntiAlias?': type(AntiAliasSchema).and(
    type('unknown').describe(
      'The anti-alias filter is automatically applied to all outputs. The service no longer accepts the value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the setting.',
    ),
  ),
  'CodecSettings?': type(VideoCodecSettingsSchema).and(
    type('unknown').describe(
      'Video codec settings, (CodecSettings) under (VideoDescription), contains the group of settings related to video encoding. The settings in this group vary depending on the value that you choose for Video codec (Codec). For each codec enum that you choose, define the corresponding settings object. The following lists the codec enum, settings object pairs. * AV1, Av1Settings * AVC_INTRA, AvcIntraSettings * FRAME_CAPTURE, FrameCaptureSettings * H_264, H264Settings * H_265, H265Settings * MPEG2, Mpeg2Settings * PRORES, ProresSettings * VC3, Vc3Settings * VP8, Vp8Settings * VP9, Vp9Settings * XAVC, XavcSettings',
    ),
  ),
  'ColorMetadata?': type(ColorMetadataSchema).and(
    type('unknown').describe(
      "Choose Insert (INSERT) for this setting to include color metadata in this output. Choose Ignore (IGNORE) to exclude color metadata from this output. If you don't specify a value, the service sets this to Insert by default.",
    ),
  ),
  'Crop?': type(RectangleSchema).and(
    type('unknown').describe(
      'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame.',
    ),
  ),
  'DropFrameTimecode?': type(DropFrameTimecodeSchema).and(
    type('unknown').describe(
      'Applies only to 29.97 fps outputs. When this feature is enabled, the service will use drop-frame timecode on outputs. If it is not possible to use drop-frame timecode, the system will fall back to non-drop-frame. This setting is enabled by default when Timecode insertion (TimecodeInsertion) is enabled.',
    ),
  ),
  'FixedAfd?': type(IntegerMin0Max15Schema).and(
    type('unknown').describe(
      'Applies only if you set AFD Signaling(AfdSignaling) to Fixed (FIXED). Use Fixed (FixedAfd) to specify a four-bit AFD value which the service will write on all frames of this video output.',
    ),
  ),
  'Height?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      "Use the Height (Height) setting to define the video resolution height for this output. Specify in pixels. If you don't provide a value here, the service will use the input height.",
    ),
  ),
  'Position?': type(RectangleSchema).and(
    type('unknown').describe(
      'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black.',
    ),
  ),
  'RespondToAfd?': type(RespondToAfdSchema).and(
    type('unknown').describe(
      'Use Respond to AFD (RespondToAfd) to specify how the service changes the video itself in response to AFD values in the input. * Choose Respond to clip the input video frame according to the AFD value, input display aspect ratio, and output display aspect ratio. * Choose Passthrough to include the input AFD values. Do not choose this when AfdSignaling is set to (NONE). A preferred implementation of this workflow is to set RespondToAfd to (NONE) and set AfdSignaling to (AUTO). * Choose None to remove all input AFD values from this output.',
    ),
  ),
  'ScalingBehavior?': type(ScalingBehaviorSchema).and(
    type('unknown').describe(
      'Specify how the service handles outputs that have a different aspect ratio from the input aspect ratio. Choose Stretch to output (STRETCH_TO_OUTPUT) to have the service stretch your video image to fit. Keep the setting Default (DEFAULT) to have the service letterbox your video instead. This setting overrides any value that you specify for the setting Selection placement (position) in this output.',
    ),
  ),
  'Sharpness?': type(IntegerMin0Max100Schema).and(
    type('unknown').describe(
      'Use Sharpness (Sharpness) setting to specify the strength of anti-aliasing. This setting changes the width of the anti-alias filter kernel used for scaling. Sharpness only applies if your output resolution is different from your input resolution. 0 is the softest setting, 100 the sharpest, and 50 recommended for most content.',
    ),
  ),
  'TimecodeInsertion?': type(VideoTimecodeInsertionSchema).and(
    type('unknown').describe(
      'Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when the input frame rate is identical to the output frame rate. To include timecodes in this output, set Timecode insertion (VideoTimecodeInsertion) to PIC_TIMING_SEI. To leave them out, set it to DISABLED. Default is DISABLED. When the service inserts timecodes in an output, by default, it uses any embedded timecodes from the input. If none are present, the service will set the timecode for the first output frame to zero. To change this default behavior, adjust the settings under Timecode configuration (TimecodeConfig). In the console, these settings are located under Job > Job settings > Timecode configuration. Note - Timecode source under input settings (InputTimecodeSource) does not affect the timecodes that are inserted in the output. Source under Job settings > Timecode configuration (TimecodeSource) does.',
    ),
  ),
  'VideoPreprocessors?': type(VideoPreprocessorSchema).and(
    type('unknown').describe(
      'Find additional transcoding features under Preprocessors (VideoPreprocessors). Enable the features at each output individually. These features are disabled by default.',
    ),
  ),
  'Width?': type(IntegerMin32Max8192Schema).and(
    type('unknown').describe(
      "Use Width (Width) to define the video resolution width, in pixels, for this output. If you don't provide a value here, the service will use the input width.",
    ),
  ),
}).describe(
  'Settings related to video encoding of your output. The specific video settings depend on the video codec that you choose. When you work directly in your JSON job specification, include one instance of Video description (VideoDescription) per output.',
)

export type VideoDescription = typeof VideoDescriptionSchema.infer

export const OutputSchema = type({
  'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and(
    type('unknown').describe(
      '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
    ),
  ),
  'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
    type('unknown').describe(
      '(CaptionDescriptions) contains groups of captions settings. For each output that has captions, include one instance of (CaptionDescriptions). (CaptionDescriptions) can contain multiple groups of captions settings.',
    ),
  ),
  'ContainerSettings?': type(ContainerSettingsSchema).and(
    type('unknown').describe('Container specific settings.'),
  ),
  'Extension?': type(StringSchema).and(
    type('unknown').describe(
      'Use Extension (Extension) to specify the file extension for outputs in File output groups. If you do not specify a value, the service will use default extensions by container type as follows * MPEG-2 transport stream, m2ts * Quicktime, mov * MXF container, mxf * MPEG-4 container, mp4 * WebM container, webm * No Container, the service will use codec extensions (e.g. AAC, H265, H265, AC3)',
    ),
  ),
  'NameModifier?': type(StringMin1Schema).and(
    type('unknown').describe(
      'Use Name modifier (NameModifier) to have the service add a string to the end of each output filename. You specify the base filename as part of your destination URI. When you create multiple outputs in the same output group, Name modifier (NameModifier) is required. Name modifier also accepts format identifiers. For DASH ISO outputs, if you use the format identifiers $Number$ or $Time$ in one output, you must use them in the same way in all outputs of the output group.',
    ),
  ),
  'OutputSettings?': type(OutputSettingsSchema).and(
    type('unknown').describe('Specific settings for this type of output.'),
  ),
  'Preset?': type(StringMin0Schema).and(
    type('unknown').describe(
      'Use Preset (Preset) to specify a preset for your transcoding settings. Provide the system or custom preset name. You can specify either Preset (Preset) or Container settings (ContainerSettings), but not both.',
    ),
  ),
  'VideoDescription?': type(VideoDescriptionSchema).and(
    type('unknown').describe(
      'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
    ),
  ),
}).describe(
  'Each output in your job is a collection of settings that describes how you want MediaConvert to encode a single output file or stream. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/create-outputs.html.',
)

export type Output = typeof OutputSchema.infer

export const ListOfOutputSchema = type(OutputSchema).array()

export type ListOfOutput = typeof ListOfOutputSchema.infer

export const OutputGroupSchema = type({
  'AutomatedEncodingSettings?': type(AutomatedEncodingSettingsSchema).and(
    type('unknown').describe(
      'Use automated encoding to have MediaConvert choose your encoding settings for you, based on characteristics of your input video.',
    ),
  ),
  'CustomName?': type(StringSchema).and(
    type('unknown').describe(
      'Use Custom Group Name (CustomName) to specify a name for the output group. This value is displayed on the console and can make your job settings JSON more human-readable. It does not affect your outputs. Use up to twelve characters that are either letters, numbers, spaces, or underscores.',
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the output group')),
  'OutputGroupSettings?': type(OutputGroupSettingsSchema).and(
    type('unknown').describe('Output Group settings, including type'),
  ),
  'Outputs?': type(ListOfOutputSchema).and(
    type('unknown').describe(
      'This object holds groups of encoding settings, one group of settings per output.',
    ),
  ),
}).describe('Group of outputs')

export type OutputGroup = typeof OutputGroupSchema.infer

export const ListOfOutputGroupSchema = type(OutputGroupSchema).array()

export type ListOfOutputGroup = typeof ListOfOutputGroupSchema.infer

export const TimecodeSourceSchema = type("'EMBEDDED' | 'ZEROBASED' | 'SPECIFIEDSTART'").describe(
  'Use Source (TimecodeSource) to set how timecodes are handled within this job. To make sure that your video, audio, captions, and markers are synchronized and that time-based features, such as image inserter, work correctly, choose the Timecode source option that matches your assets. All timecodes are in a 24-hour format with frame number (HH:MM:SS:FF). * Embedded (EMBEDDED) - Use the timecode that is in the input video. If no embedded timecode is in the source, the service will use Start at 0 (ZEROBASED) instead. * Start at 0 (ZEROBASED) - Set the timecode of the initial frame to 00:00:00:00. * Specified Start (SPECIFIEDSTART) - Set the timecode of the initial frame to a value other than zero. You use Start timecode (Start) to provide this value.',
)

export type TimecodeSource = typeof TimecodeSourceSchema.infer

export const StringPattern0940191020191209301Schema = type('string').and(
  /^([0-9]{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/,
)

export type StringPattern0940191020191209301 = typeof StringPattern0940191020191209301Schema.infer

export const TimecodeConfigSchema = type({
  'Anchor?': type(StringPattern010920405090509092Schema).and(
    type('unknown').describe(
      'If you use an editing platform that relies on an anchor timecode, use Anchor Timecode (Anchor) to specify a timecode that will match the input video frame to the output video frame. Use 24-hour format with frame number, (HH:MM:SS:FF) or (HH:MM:SS;FF). This setting ignores frame rate conversion. System behavior for Anchor Timecode varies depending on your setting for Source (TimecodeSource). * If Source (TimecodeSource) is set to Specified Start (SPECIFIEDSTART), the first input frame is the specified value in Start Timecode (Start). Anchor Timecode (Anchor) and Start Timecode (Start) are used calculate output timecode. * If Source (TimecodeSource) is set to Start at 0 (ZEROBASED) the first frame is 00:00:00:00. * If Source (TimecodeSource) is set to Embedded (EMBEDDED), the first frame is the timecode value on the first input frame of the input.',
    ),
  ),
  'Source?': type(TimecodeSourceSchema).and(
    type('unknown').describe(
      'Use Source (TimecodeSource) to set how timecodes are handled within this job. To make sure that your video, audio, captions, and markers are synchronized and that time-based features, such as image inserter, work correctly, choose the Timecode source option that matches your assets. All timecodes are in a 24-hour format with frame number (HH:MM:SS:FF). * Embedded (EMBEDDED) - Use the timecode that is in the input video. If no embedded timecode is in the source, the service will use Start at 0 (ZEROBASED) instead. * Start at 0 (ZEROBASED) - Set the timecode of the initial frame to 00:00:00:00. * Specified Start (SPECIFIEDSTART) - Set the timecode of the initial frame to a value other than zero. You use Start timecode (Start) to provide this value.',
    ),
  ),
  'Start?': type(StringPattern010920405090509092Schema).and(
    type('unknown').describe(
      'Only use when you set Source (TimecodeSource) to Specified start (SPECIFIEDSTART). Use Start timecode (Start) to specify the timecode for the initial frame. Use 24-hour format with frame number, (HH:MM:SS:FF) or (HH:MM:SS;FF).',
    ),
  ),
  'TimestampOffset?': type(StringPattern0940191020191209301Schema).and(
    type('unknown').describe(
      'Only applies to outputs that support program-date-time stamp. Use Timestamp offset (TimestampOffset) to overwrite the timecode date without affecting the time and frame number. Provide the new date as a string in the format "yyyy-mm-dd". To use Time stamp offset, you must also enable Insert program-date-time (InsertProgramDateTime) in the output settings. For example, if the date part of your timecodes is 2002-1-25 and you want to change it to one year later, set Timestamp offset (TimestampOffset) to 2003-1-25.',
    ),
  ),
}).describe(
  "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
)

export type TimecodeConfig = typeof TimecodeConfigSchema.infer

export const Id3InsertionSchema = type({
  'Id3?': type(StringPatternAZaZ0902Schema).and(
    type('unknown').describe(
      'Use ID3 tag (Id3) to provide a fully formed ID3 tag in base64-encode format.',
    ),
  ),
  'Timecode?': type(StringPattern010920405090509092Schema).and(
    type('unknown').describe('Provide a Timecode (TimeCode) in HH:MM:SS:FF or HH:MM:SS;FF format.'),
  ),
}).describe(
  'To insert ID3 tags in your output, specify two values. Use ID3 tag (Id3) to specify the base 64 encoded string and use Timecode (TimeCode) to specify the time when the tag should be inserted. To insert multiple ID3 tags in your output, create multiple instances of ID3 insertion (Id3Insertion).',
)

export type Id3Insertion = typeof Id3InsertionSchema.infer

export const ListOfId3InsertionSchema = type(Id3InsertionSchema).array()

export type ListOfId3Insertion = typeof ListOfId3InsertionSchema.infer

export const TimedMetadataInsertionSchema = type({
  'Id3Insertions?': type(ListOfId3InsertionSchema).and(
    type('unknown').describe('Id3Insertions contains the array of Id3Insertion instances.'),
  ),
}).describe(
  'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
)

export type TimedMetadataInsertion = typeof TimedMetadataInsertionSchema.infer

export const JobSettingsSchema = type({
  'AdAvailOffset?': type(IntegerMinNegative1000Max1000Schema).and(
    type('unknown').describe(
      'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
    ),
  ),
  'AvailBlanking?': type(AvailBlankingSchema).and(
    type('unknown').describe(
      'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
    ),
  ),
  'Esam?': type(EsamSettingsSchema).and(
    type('unknown').describe(
      "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
    ),
  ),
  'ExtendedDataServices?': type(ExtendedDataServicesSchema).and(
    type('unknown').describe(
      'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
    ),
  ),
  'Inputs?': type(ListOfInputSchema).and(
    type('unknown').describe(
      'Use Inputs (inputs) to define source file used in the transcode job. There can be multiple inputs add in a job. These inputs will be concantenated together to create the output.',
    ),
  ),
  'KantarWatermark?': type(KantarWatermarkSettingsSchema).and(
    type('unknown').describe(
      'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
    ),
  ),
  'MotionImageInserter?': type(MotionImageInserterSchema).and(
    type('unknown').describe(
      'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
    ),
  ),
  'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
    type('unknown').describe(
      "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
    ),
  ),
  'NielsenNonLinearWatermark?': type(NielsenNonLinearWatermarkSettingsSchema).and(
    type('unknown').describe(
      'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
    ),
  ),
  'OutputGroups?': type(ListOfOutputGroupSchema).and(
    type('unknown').describe(
      '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
    ),
  ),
  'TimecodeConfig?': type(TimecodeConfigSchema).and(
    type('unknown').describe(
      "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
    ),
  ),
  'TimedMetadataInsertion?': type(TimedMetadataInsertionSchema).and(
    type('unknown').describe(
      'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
    ),
  ),
}).describe('JobSettings contains all the transcode settings for a job.')

export type JobSettings = typeof JobSettingsSchema.infer

export const SimulateReservedQueueSchema = type("'DISABLED' | 'ENABLED'").describe(
  'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
)

export type SimulateReservedQueue = typeof SimulateReservedQueueSchema.infer

export const JobStatusSchema = type(
  "'SUBMITTED' | 'PROGRESSING' | 'COMPLETE' | 'CANCELED' | 'ERROR'",
).describe("A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.")

export type JobStatus = typeof JobStatusSchema.infer

export const StatusUpdateIntervalSchema = type(
  "'SECONDS_10' | 'SECONDS_12' | 'SECONDS_15' | 'SECONDS_20' | 'SECONDS_30' | 'SECONDS_60' | 'SECONDS_120' | 'SECONDS_180' | 'SECONDS_240' | 'SECONDS_300' | 'SECONDS_360' | 'SECONDS_420' | 'SECONDS_480' | 'SECONDS_540' | 'SECONDS_600'",
).describe(
  'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
)

export type StatusUpdateInterval = typeof StatusUpdateIntervalSchema.infer

export const TimingSchema = type({
  'FinishTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time, in Unix epoch format, that the transcoding job finished'),
  ),
  'StartTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time, in Unix epoch format, that transcoding for the job began.'),
  ),
  'SubmitTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time, in Unix epoch format, that you submitted the job.'),
  ),
}).describe(
  'Information about when jobs are submitted, started, and finished is specified in Unix epoch format in seconds.',
)

export type Timing = typeof TimingSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

export type MapOfString = typeof MapOfStringSchema.infer

export const WarningGroupSchema = type({
  Code: type(IntegerSchema).and(
    type('unknown').describe(
      'Warning code that identifies a specific warning in the job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/warning_codes.html',
    ),
  ),
  Count: type(IntegerSchema).and(
    type('unknown').describe('The number of times this warning occurred in the job.'),
  ),
}).describe('Contains any warning codes and their count for the job.')

export type WarningGroup = typeof WarningGroupSchema.infer

export const ListOfWarningGroupSchema = type(WarningGroupSchema).array()

export type ListOfWarningGroup = typeof ListOfWarningGroupSchema.infer

export const JobSchema = type({
  'AccelerationSettings?': type(AccelerationSettingsSchema).and(
    type('unknown').describe(
      'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
    ),
  ),
  'AccelerationStatus?': type(AccelerationStatusSchema).and(
    type('unknown').describe(
      "Describes whether the current job is running with accelerated transcoding. For jobs that have Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE. For jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED, AccelerationStatus is one of the other states. AccelerationStatus is IN_PROGRESS initially, while the service determines whether the input files and job settings are compatible with accelerated transcoding. If they are, AcclerationStatus is ACCELERATED. If your input files and job settings aren't compatible with accelerated transcoding, the service either fails your job or runs it without accelerated transcoding, depending on how you set Acceleration (AccelerationMode). When the service runs your job without accelerated transcoding, AccelerationStatus is NOT_ACCELERATED.",
    ),
  ),
  'Arn?': type(StringSchema).and(
    type('unknown').describe('An identifier for this resource that is unique within all of AWS.'),
  ),
  'BillingTagsSource?': type(BillingTagsSourceSchema).and(
    type('unknown').describe(
      'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
    ),
  ),
  'ClientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
    ),
  ),
  'CreatedAt?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The time, in Unix epoch format in seconds, when the job got created.',
    ),
  ),
  'CurrentPhase?': type(JobPhaseSchema).and(
    type('unknown').describe("A job's phase can be PROBING, TRANSCODING OR UPLOADING"),
  ),
  'ErrorCode?': type(IntegerSchema).and(type('unknown').describe('Error code for the job')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('Error message of Job')),
  'HopDestinations?': type(ListOfHopDestinationSchema).and(
    type('unknown').describe('Optional list of hop destinations.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      "A portion of the job's ARN, unique within your AWS Elemental MediaConvert resources",
    ),
  ),
  'JobPercentComplete?': type(IntegerSchema).and(
    type('unknown').describe(
      "An estimate of how far your job has progressed. This estimate is shown as a percentage of the total time from when your job leaves its queue to when your output files appear in your output Amazon S3 bucket. AWS Elemental MediaConvert provides jobPercentComplete in CloudWatch STATUS_UPDATE events and in the response to GetJob and ListJobs requests. The jobPercentComplete estimate is reliable for the following input containers: Quicktime, Transport Stream, MP4, and MXF. For some jobs, the service can't provide information about job progress. In those cases, jobPercentComplete returns a null value.",
    ),
  ),
  'JobTemplate?': type(StringSchema).and(
    type('unknown').describe(
      'The job template that the job is created from, if it is created from a job template.',
    ),
  ),
  'Messages?': type(JobMessagesSchema).and(
    type('unknown').describe(
      'Provides messages from the service about jobs that you have already successfully submitted.',
    ),
  ),
  'OutputGroupDetails?': type(ListOfOutputGroupDetailSchema).and(
    type('unknown').describe('List of output group details'),
  ),
  'Priority?': type(IntegerMinNegative50Max50Schema).and(
    type('unknown').describe('Relative priority on the job.'),
  ),
  'Queue?': type(StringSchema).and(
    type('unknown').describe(
      "When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html",
    ),
  ),
  'QueueTransitions?': type(ListOfQueueTransitionSchema).and(
    type('unknown').describe("The job's queue hopping history."),
  ),
  'RetryCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of times that the service automatically attempted to process your job after encountering an error.',
    ),
  ),
  Role: type(StringSchema).and(
    type('unknown').describe(
      'The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html',
    ),
  ),
  Settings: type(JobSettingsSchema).and(
    type('unknown').describe('JobSettings contains all the transcode settings for a job.'),
  ),
  'SimulateReservedQueue?': type(SimulateReservedQueueSchema).and(
    type('unknown').describe(
      'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
    ),
  ),
  'Status?': type(JobStatusSchema).and(
    type('unknown').describe(
      "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
    ),
  ),
  'StatusUpdateInterval?': type(StatusUpdateIntervalSchema).and(
    type('unknown').describe(
      'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
    ),
  ),
  'Timing?': type(TimingSchema).and(
    type('unknown').describe(
      'Information about when jobs are submitted, started, and finished is specified in Unix epoch format in seconds.',
    ),
  ),
  'UserMetadata?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.',
    ),
  ),
  'Warnings?': type(ListOfWarningGroupSchema).and(
    type('unknown').describe(
      'Contains any warning messages for the job. Use to help identify potential issues with your input, output, or job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/warning_codes.html',
    ),
  ),
}).describe(
  'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
)

export type Job = typeof JobSchema.infer

export const CreateJobResponseSchema = type({
  'Job?': type(JobSchema).and(
    type('unknown').describe(
      'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
    ),
  ),
})

export type CreateJobResponse = typeof CreateJobResponseSchema.infer

export const InputTemplateSchema = type({
  'AudioSelectorGroups?': type(MapOfAudioSelectorGroupSchema).and(
    type('unknown').describe(
      "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
    ),
  ),
  'AudioSelectors?': type(MapOfAudioSelectorSchema).and(
    type('unknown').describe(
      'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
    ),
  ),
  'CaptionSelectors?': type(MapOfCaptionSelectorSchema).and(
    type('unknown').describe(
      'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
    ),
  ),
  'Crop?': type(RectangleSchema).and(
    type('unknown').describe(
      'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame. If you specify a value here, it will override any value that you specify in the output setting Cropping selection (crop).',
    ),
  ),
  'DeblockFilter?': type(InputDeblockFilterSchema).and(
    type('unknown').describe(
      'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
    ),
  ),
  'DenoiseFilter?': type(InputDenoiseFilterSchema).and(
    type('unknown').describe(
      'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
    ),
  ),
  'DolbyVisionMetadataXml?': type(StringMin14PatternS3XmlXMLHttpsXmlXMLSchema).and(
    type('unknown').describe(
      'Use this setting only when your video source has Dolby Vision studio mastering metadata that is carried in a separate XML file. Specify the Amazon S3 location for the metadata XML file. MediaConvert uses this file to provide global and frame-level metadata for Dolby Vision preprocessing. When you specify a file here and your input also has interleaved global and frame level metadata, MediaConvert ignores the interleaved metadata and uses only the the metadata from this external XML file. Note that your IAM service role must grant MediaConvert read permissions to this file. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
    ),
  ),
  'FilterEnable?': type(InputFilterEnableSchema).and(
    type('unknown').describe(
      'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
    ),
  ),
  'FilterStrength?': type(IntegerMin0Max5Schema).and(
    type('unknown').describe(
      'Use Filter strength (FilterStrength) to adjust the magnitude the input filter settings (Deblock and Denoise). The range is 0 to 5. Default is 0.',
    ),
  ),
  'ImageInserter?': type(ImageInserterSchema).and(
    type('unknown').describe(
      'Enable the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input individually. This setting is disabled by default.',
    ),
  ),
  'InputClippings?': type(ListOfInputClippingSchema).and(
    type('unknown').describe(
      '(InputClippings) contains sets of start and end times that together specify a portion of the input to be used in the outputs. If you provide only a start time, the clip will be the entire input from that point to the end. If you provide only an end time, it will be the entire input up to that point. When you specify more than one input clip, the transcoding service creates the job outputs by stringing the clips together in the order you specify them.',
    ),
  ),
  'InputScanType?': type(InputScanTypeSchema).and(
    type('unknown').describe(
      "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
    ),
  ),
  'Position?': type(RectangleSchema).and(
    type('unknown').describe(
      'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black. If you specify a value here, it will override any value that you specify in the output setting Selection placement (position). If you specify a value here, this will override any AFD values in your input, even if you set Respond to AFD (RespondToAfd) to Respond (RESPOND). If you specify a value here, this will ignore anything that you specify for the setting Scaling Behavior (scalingBehavior).',
    ),
  ),
  'ProgramNumber?': type(IntegerMin1Max2147483647Schema).and(
    type('unknown').describe(
      "Use Program (programNumber) to select a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported. Default is the first program within the transport stream. If the program you specify doesn't exist, the transcoding service will use this default.",
    ),
  ),
  'PsiControl?': type(InputPsiControlSchema).and(
    type('unknown').describe(
      'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
    ),
  ),
  'TimecodeSource?': type(InputTimecodeSourceSchema).and(
    type('unknown').describe(
      "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
    ),
  ),
  'TimecodeStart?': type(StringMin11Max11Pattern01D20305D205DSchema).and(
    type('unknown').describe(
      "Specify the timecode that you want the service to use for this input's initial frame. To use this setting, you must set the Timecode source setting, located under the input settings (InputTimecodeSource), to Specified start (SPECIFIEDSTART). For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
    ),
  ),
  'VideoSelector?': type(VideoSelectorSchema).and(
    type('unknown').describe(
      'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
    ),
  ),
}).describe('Specified video input in a template.')

export type InputTemplate = typeof InputTemplateSchema.infer

export const ListOfInputTemplateSchema = type(InputTemplateSchema).array()

export type ListOfInputTemplate = typeof ListOfInputTemplateSchema.infer

export const JobTemplateSettingsSchema = type({
  'AdAvailOffset?': type(IntegerMinNegative1000Max1000Schema).and(
    type('unknown').describe(
      'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
    ),
  ),
  'AvailBlanking?': type(AvailBlankingSchema).and(
    type('unknown').describe(
      'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
    ),
  ),
  'Esam?': type(EsamSettingsSchema).and(
    type('unknown').describe(
      "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
    ),
  ),
  'ExtendedDataServices?': type(ExtendedDataServicesSchema).and(
    type('unknown').describe(
      'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
    ),
  ),
  'Inputs?': type(ListOfInputTemplateSchema).and(
    type('unknown').describe(
      'Use Inputs (inputs) to define the source file used in the transcode job. There can only be one input in a job template. Using the API, you can include multiple inputs when referencing a job template.',
    ),
  ),
  'KantarWatermark?': type(KantarWatermarkSettingsSchema).and(
    type('unknown').describe(
      'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
    ),
  ),
  'MotionImageInserter?': type(MotionImageInserterSchema).and(
    type('unknown').describe(
      'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
    ),
  ),
  'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
    type('unknown').describe(
      "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
    ),
  ),
  'NielsenNonLinearWatermark?': type(NielsenNonLinearWatermarkSettingsSchema).and(
    type('unknown').describe(
      'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
    ),
  ),
  'OutputGroups?': type(ListOfOutputGroupSchema).and(
    type('unknown').describe(
      '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
    ),
  ),
  'TimecodeConfig?': type(TimecodeConfigSchema).and(
    type('unknown').describe(
      "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
    ),
  ),
  'TimedMetadataInsertion?': type(TimedMetadataInsertionSchema).and(
    type('unknown').describe(
      'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
    ),
  ),
}).describe(
  'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
)

export type JobTemplateSettings = typeof JobTemplateSettingsSchema.infer

export const TypeSchema = type("'SYSTEM' | 'CUSTOM'")

export type Type = typeof TypeSchema.infer

export const JobTemplateSchema = type({
  'AccelerationSettings?': type(AccelerationSettingsSchema).and(
    type('unknown').describe(
      'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
    ),
  ),
  'Arn?': type(StringSchema).and(
    type('unknown').describe('An identifier for this resource that is unique within all of AWS.'),
  ),
  'Category?': type(StringSchema).and(
    type('unknown').describe('An optional category you create to organize your job templates.'),
  ),
  'CreatedAt?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp in epoch seconds for Job template creation.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('An optional description you create for each job template.'),
  ),
  'HopDestinations?': type(ListOfHopDestinationSchema).and(
    type('unknown').describe('Optional list of hop destinations.'),
  ),
  'LastUpdated?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp in epoch seconds when the Job template was last updated.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'A name you create for each job template. Each name must be unique within your account.',
    ),
  ),
  'Priority?': type(IntegerMinNegative50Max50Schema).and(
    type('unknown').describe('Relative priority on the job.'),
  ),
  'Queue?': type(StringSchema).and(
    type('unknown').describe(
      "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
    ),
  ),
  Settings: type(JobTemplateSettingsSchema).and(
    type('unknown').describe(
      'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
    ),
  ),
  'StatusUpdateInterval?': type(StatusUpdateIntervalSchema).and(
    type('unknown').describe(
      'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
    ),
  ),
  'Type?': type(TypeSchema).and(
    type('unknown').describe(
      "A job template can be of two types: system or custom. System or built-in job templates can't be modified or deleted by the user.",
    ),
  ),
}).describe(
  'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
)

export type JobTemplate = typeof JobTemplateSchema.infer

export const CreateJobTemplateResponseSchema = type({
  'JobTemplate?': type(JobTemplateSchema).and(
    type('unknown').describe(
      'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
    ),
  ),
})

export type CreateJobTemplateResponse = typeof CreateJobTemplateResponseSchema.infer

export const CaptionDescriptionPresetSchema = type({
  'CustomLanguageCode?': type(StringPatternAZaZ23AZaZSchema).and(
    type('unknown').describe(
      'Specify the language for this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information when automatically selecting the font script for rendering the captions text. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.',
    ),
  ),
  'DestinationSettings?': type(CaptionDestinationSettingsSchema).and(
    type('unknown').describe(
      'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'Specify the language of this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information to choose the font language for rendering the captions text.',
    ),
  ),
  'LanguageDescription?': type(StringSchema).and(
    type('unknown').describe(
      'Specify a label for this set of output captions. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
    ),
  ),
}).describe('Caption Description for preset')

export type CaptionDescriptionPreset = typeof CaptionDescriptionPresetSchema.infer

export const ListOfCaptionDescriptionPresetSchema = type(CaptionDescriptionPresetSchema).array()

export type ListOfCaptionDescriptionPreset = typeof ListOfCaptionDescriptionPresetSchema.infer

export const PresetSettingsSchema = type({
  'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and(
    type('unknown').describe(
      '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
    ),
  ),
  'CaptionDescriptions?': type(ListOfCaptionDescriptionPresetSchema).and(
    type('unknown').describe(
      'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
    ),
  ),
  'ContainerSettings?': type(ContainerSettingsSchema).and(
    type('unknown').describe('Container specific settings.'),
  ),
  'VideoDescription?': type(VideoDescriptionSchema).and(
    type('unknown').describe(
      'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
    ),
  ),
}).describe('Settings for preset')

export type PresetSettings = typeof PresetSettingsSchema.infer

export const PresetSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('An identifier for this resource that is unique within all of AWS.'),
  ),
  'Category?': type(StringSchema).and(
    type('unknown').describe('An optional category you create to organize your presets.'),
  ),
  'CreatedAt?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp in epoch seconds for preset creation.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('An optional description you create for each preset.'),
  ),
  'LastUpdated?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp in epoch seconds when the preset was last updated.'),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'A name you create for each preset. Each name must be unique within your account.',
    ),
  ),
  Settings: type(PresetSettingsSchema).and(type('unknown').describe('Settings for preset')),
  'Type?': type(TypeSchema).and(
    type('unknown').describe(
      "A preset can be of two types: system or custom. System or built-in preset can't be modified or deleted by the user.",
    ),
  ),
}).describe(
  'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
)

export type Preset = typeof PresetSchema.infer

export const CreatePresetResponseSchema = type({
  'Preset?': type(PresetSchema).and(
    type('unknown').describe(
      'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
    ),
  ),
})

export type CreatePresetResponse = typeof CreatePresetResponseSchema.infer

export const PricingPlanSchema = type("'ON_DEMAND' | 'RESERVED'").describe(
  'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
)

export type PricingPlan = typeof PricingPlanSchema.infer

export const CommitmentSchema = type("'ONE_YEAR'").describe(
  'The length of the term of your reserved queue pricing plan commitment.',
)

export type Commitment = typeof CommitmentSchema.infer

export const RenewalTypeSchema = type("'AUTO_RENEW' | 'EXPIRE'").describe(
  'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term.',
)

export type RenewalType = typeof RenewalTypeSchema.infer

export const ReservationPlanStatusSchema = type("'ACTIVE' | 'EXPIRED'").describe(
  'Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED.',
)

export type ReservationPlanStatus = typeof ReservationPlanStatusSchema.infer

export const ReservationPlanSchema = type({
  'Commitment?': type(CommitmentSchema).and(
    type('unknown').describe(
      'The length of the term of your reserved queue pricing plan commitment.',
    ),
  ),
  'ExpiresAt?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp in epoch seconds for when the current pricing plan term for this reserved queue expires.',
    ),
  ),
  'PurchasedAt?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp in epoch seconds for when you set up the current pricing plan for this reserved queue.',
    ),
  ),
  'RenewalType?': type(RenewalTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term.',
    ),
  ),
  'ReservedSlots?': type(IntegerSchema).and(
    type('unknown').describe(
      "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. When you increase this number, you extend your existing commitment with a new 12-month commitment for a larger number of RTS. The new commitment begins when you purchase the additional capacity. You can't decrease the number of RTS in your reserved queue.",
    ),
  ),
  'Status?': type(ReservationPlanStatusSchema).and(
    type('unknown').describe(
      'Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED.',
    ),
  ),
}).describe(
  'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
)

export type ReservationPlan = typeof ReservationPlanSchema.infer

export const QueueStatusSchema = type("'ACTIVE' | 'PAUSED'").describe(
  "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
)

export type QueueStatus = typeof QueueStatusSchema.infer

export const QueueSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('An identifier for this resource that is unique within all of AWS.'),
  ),
  'CreatedAt?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp in epoch seconds for when you created the queue.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('An optional description that you create for each queue.'),
  ),
  'LastUpdated?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp in epoch seconds for when you most recently updated the queue.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'A name that you create for each queue. Each name must be unique within your account.',
    ),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
    ),
  ),
  'ProgressingJobsCount?': type(IntegerSchema).and(
    type('unknown').describe('The estimated number of jobs with a PROGRESSING status.'),
  ),
  'ReservationPlan?': type(ReservationPlanSchema).and(
    type('unknown').describe(
      'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
    ),
  ),
  'Status?': type(QueueStatusSchema).and(
    type('unknown').describe(
      "Queues can be ACTIVE or PAUSED. If you pause a queue, the service won't begin processing jobs in that queue. Jobs that are running when you pause the queue continue to run until they finish or result in an error.",
    ),
  ),
  'SubmittedJobsCount?': type(IntegerSchema).and(
    type('unknown').describe('The estimated number of jobs with a SUBMITTED status.'),
  ),
  'Type?': type(TypeSchema).and(
    type('unknown').describe(
      "Specifies whether this on-demand queue is system or custom. System queues are built in. You can't modify or delete system queues. You can create and modify custom queues.",
    ),
  ),
}).describe(
  "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
)

export type Queue = typeof QueueSchema.infer

export const CreateQueueResponseSchema = type({
  'Queue?': type(QueueSchema).and(
    type('unknown').describe(
      "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
    ),
  ),
})

export type CreateQueueResponse = typeof CreateQueueResponseSchema.infer

export const DeleteJobTemplateResponseSchema = type({})

export type DeleteJobTemplateResponse = typeof DeleteJobTemplateResponseSchema.infer

export const DeletePolicyResponseSchema = type({})

export type DeletePolicyResponse = typeof DeletePolicyResponseSchema.infer

export const DeletePresetResponseSchema = type({})

export type DeletePresetResponse = typeof DeletePresetResponseSchema.infer

export const DeleteQueueResponseSchema = type({})

export type DeleteQueueResponse = typeof DeleteQueueResponseSchema.infer

export const EndpointSchema = type({
  'Url?': type(StringSchema).and(type('unknown').describe('URL of endpoint')),
}).describe('Describes an account-specific API endpoint.')

export type Endpoint = typeof EndpointSchema.infer

export const ListOfEndpointSchema = type(EndpointSchema).array()

export type ListOfEndpoint = typeof ListOfEndpointSchema.infer

export const DescribeEndpointsResponseSchema = type({
  'Endpoints?': type(ListOfEndpointSchema).and(type('unknown').describe('List of endpoints')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Use this string to request the next batch of endpoints.'),
  ),
})

export type DescribeEndpointsResponse = typeof DescribeEndpointsResponseSchema.infer

export const DisassociateCertificateResponseSchema = type({})

export type DisassociateCertificateResponse = typeof DisassociateCertificateResponseSchema.infer

export const GetJobResponseSchema = type({
  'Job?': type(JobSchema).and(
    type('unknown').describe(
      'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
    ),
  ),
})

export type GetJobResponse = typeof GetJobResponseSchema.infer

export const GetJobTemplateResponseSchema = type({
  'JobTemplate?': type(JobTemplateSchema).and(
    type('unknown').describe(
      'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
    ),
  ),
})

export type GetJobTemplateResponse = typeof GetJobTemplateResponseSchema.infer

export const InputPolicySchema = type("'ALLOWED' | 'DISALLOWED'").describe(
  'An input policy allows or disallows a job you submit to run based on the conditions that you specify.',
)

export type InputPolicy = typeof InputPolicySchema.infer

export const PolicySchema = type({
  'HttpInputs?': type(InputPolicySchema).and(
    type('unknown').describe('Allow or disallow jobs that specify HTTP inputs.'),
  ),
  'HttpsInputs?': type(InputPolicySchema).and(
    type('unknown').describe('Allow or disallow jobs that specify HTTPS inputs.'),
  ),
  'S3Inputs?': type(InputPolicySchema).and(
    type('unknown').describe('Allow or disallow jobs that specify Amazon S3 inputs.'),
  ),
}).describe(
  'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
)

export type Policy = typeof PolicySchema.infer

export const GetPolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
    ),
  ),
})

export type GetPolicyResponse = typeof GetPolicyResponseSchema.infer

export const GetPresetResponseSchema = type({
  'Preset?': type(PresetSchema).and(
    type('unknown').describe(
      'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
    ),
  ),
})

export type GetPresetResponse = typeof GetPresetResponseSchema.infer

export const GetQueueResponseSchema = type({
  'Queue?': type(QueueSchema).and(
    type('unknown').describe(
      "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
    ),
  ),
})

export type GetQueueResponse = typeof GetQueueResponseSchema.infer

export const ListOfJobTemplateSchema = type(JobTemplateSchema).array()

export type ListOfJobTemplate = typeof ListOfJobTemplateSchema.infer

export const ListJobTemplatesResponseSchema = type({
  'JobTemplates?': type(ListOfJobTemplateSchema).and(
    type('unknown').describe('List of Job templates.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Use this string to request the next batch of job templates.'),
  ),
})

export type ListJobTemplatesResponse = typeof ListJobTemplatesResponseSchema.infer

export const ListOfJobSchema = type(JobSchema).array()

export type ListOfJob = typeof ListOfJobSchema.infer

export const ListJobsResponseSchema = type({
  'Jobs?': type(ListOfJobSchema).and(type('unknown').describe('List of jobs')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Use this string to request the next batch of jobs.'),
  ),
})

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

export const ListOfPresetSchema = type(PresetSchema).array()

export type ListOfPreset = typeof ListOfPresetSchema.infer

export const ListPresetsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Use this string to request the next batch of presets.'),
  ),
  'Presets?': type(ListOfPresetSchema).and(type('unknown').describe('List of presets')),
})

export type ListPresetsResponse = typeof ListPresetsResponseSchema.infer

export const ListOfQueueSchema = type(QueueSchema).array()

export type ListOfQueue = typeof ListOfQueueSchema.infer

export const ListQueuesResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Use this string to request the next batch of queues.'),
  ),
  'Queues?': type(ListOfQueueSchema).and(type('unknown').describe('List of queues.')),
})

export type ListQueuesResponse = typeof ListQueuesResponseSchema.infer

export const ResourceTagsSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Tags?': type(MapOfStringSchema).and(type('unknown').describe('The tags for the resource.')),
}).describe('The Amazon Resource Name (ARN) and tags for an AWS Elemental MediaConvert resource.')

export type ResourceTags = typeof ResourceTagsSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'ResourceTags?': type(ResourceTagsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) and tags for an AWS Elemental MediaConvert resource.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutPolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
    ),
  ),
})

export type PutPolicyResponse = typeof PutPolicyResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateJobTemplateResponseSchema = type({
  'JobTemplate?': type(JobTemplateSchema).and(
    type('unknown').describe(
      'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
    ),
  ),
})

export type UpdateJobTemplateResponse = typeof UpdateJobTemplateResponseSchema.infer

export const UpdatePresetResponseSchema = type({
  'Preset?': type(PresetSchema).and(
    type('unknown').describe(
      'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
    ),
  ),
})

export type UpdatePresetResponse = typeof UpdatePresetResponseSchema.infer

export const UpdateQueueResponseSchema = type({
  'Queue?': type(QueueSchema).and(
    type('unknown').describe(
      "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
    ),
  ),
})

export type UpdateQueueResponse = typeof UpdateQueueResponseSchema.infer

export const AssociateCertificateRequestSchema = type({
  Arn: type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the ACM certificate that you want to associate with your MediaConvert resource.',
    ),
  ),
})

export type AssociateCertificateRequest = typeof AssociateCertificateRequestSchema.infer

export const CancelJobRequestSchema = type({})

export type CancelJobRequest = typeof CancelJobRequestSchema.infer

export const CreateJobRequestSchema = type({
  'AccelerationSettings?': type(AccelerationSettingsSchema).and(
    type('unknown').describe(
      'Optional. Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
    ),
  ),
  'BillingTagsSource?': type(BillingTagsSourceSchema).and(
    type('unknown').describe(
      "Optional. Choose a tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up. Any transcoding outputs that don't have an associated tag will appear in your billing report unsorted. If you don't choose a valid value for this field, your job outputs will appear on the billing report unsorted.",
    ),
  ),
  'ClientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
    ),
  ),
  'HopDestinations?': type(ListOfHopDestinationSchema).and(
    type('unknown').describe(
      'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
    ),
  ),
  'JobTemplate?': type(StringSchema).and(
    type('unknown').describe(
      'Optional. When you create a job, you can either specify a job template or specify the transcoding settings individually.',
    ),
  ),
  'Priority?': type(IntegerMinNegative50Max50Schema).and(
    type('unknown').describe(
      "Optional. Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
    ),
  ),
  'Queue?': type(StringSchema).and(
    type('unknown').describe(
      "Optional. When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html.",
    ),
  ),
  Role: type(StringSchema).and(
    type('unknown').describe(
      'Required. The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
    ),
  ),
  Settings: type(JobSettingsSchema).and(
    type('unknown').describe('JobSettings contains all the transcode settings for a job.'),
  ),
  'SimulateReservedQueue?': type(SimulateReservedQueueSchema).and(
    type('unknown').describe(
      'Optional. Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
    ),
  ),
  'StatusUpdateInterval?': type(StatusUpdateIntervalSchema).and(
    type('unknown').describe(
      'Optional. Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'Optional. The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.  Use standard AWS tags on your job for automatic integration with AWS services and for custom integrations and workflows.',
    ),
  ),
  'UserMetadata?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'Optional. User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.  Use only for existing integrations or workflows that rely on job metadata tags. Otherwise, we recommend that you use standard AWS tags.',
    ),
  ),
})

export type CreateJobRequest = typeof CreateJobRequestSchema.infer

export const CreateJobTemplateRequestSchema = type({
  'AccelerationSettings?': type(AccelerationSettingsSchema).and(
    type('unknown').describe(
      'Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
    ),
  ),
  'Category?': type(StringSchema).and(
    type('unknown').describe('Optional. A category for the job template you are creating'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Optional. A description of the job template you are creating.'),
  ),
  'HopDestinations?': type(ListOfHopDestinationSchema).and(
    type('unknown').describe(
      'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('The name of the job template you are creating.'),
  ),
  'Priority?': type(IntegerMinNegative50Max50Schema).and(
    type('unknown').describe(
      "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
    ),
  ),
  'Queue?': type(StringSchema).and(
    type('unknown').describe(
      "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
    ),
  ),
  Settings: type(JobTemplateSettingsSchema).and(
    type('unknown').describe(
      'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
    ),
  ),
  'StatusUpdateInterval?': type(StatusUpdateIntervalSchema).and(
    type('unknown').describe(
      'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
    ),
  ),
})

export type CreateJobTemplateRequest = typeof CreateJobTemplateRequestSchema.infer

export const CreatePresetRequestSchema = type({
  'Category?': type(StringSchema).and(
    type('unknown').describe('Optional. A category for the preset you are creating.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Optional. A description of the preset you are creating.'),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('The name of the preset you are creating.'),
  ),
  Settings: type(PresetSettingsSchema).and(type('unknown').describe('Settings for preset')),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
    ),
  ),
})

export type CreatePresetRequest = typeof CreatePresetRequestSchema.infer

export const ReservationPlanSettingsSchema = type({
  Commitment: type(CommitmentSchema).and(
    type('unknown').describe(
      'The length of the term of your reserved queue pricing plan commitment.',
    ),
  ),
  RenewalType: type(RenewalTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you extend your commitment by 12 months from the auto renew date. You can cancel this commitment.',
    ),
  ),
  ReservedSlots: type(IntegerSchema).and(
    type('unknown').describe(
      "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. You can't decrease the number of RTS in your reserved queue. You can increase the number of RTS by extending your existing commitment with a new 12-month commitment for the larger number. The new commitment begins when you purchase the additional capacity. You can't cancel your commitment or revert to your original commitment after you increase the capacity.",
    ),
  ),
}).describe(
  'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
)

export type ReservationPlanSettings = typeof ReservationPlanSettingsSchema.infer

export const CreateQueueRequestSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('Optional. A description of the queue that you are creating.'),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('The name of the queue that you are creating.'),
  ),
  'PricingPlan?': type(PricingPlanSchema).and(
    type('unknown').describe(
      'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment. When you use the API to create a queue, the default is on-demand.',
    ),
  ),
  'ReservationPlanSettings?': type(ReservationPlanSettingsSchema).and(
    type('unknown').describe(
      'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
    ),
  ),
  'Status?': type(QueueStatusSchema).and(
    type('unknown').describe(
      "Initial state of the queue. If you create a paused queue, then jobs in that queue won't begin.",
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
    ),
  ),
})

export type CreateQueueRequest = typeof CreateQueueRequestSchema.infer

export const DeleteJobTemplateRequestSchema = type({})

export type DeleteJobTemplateRequest = typeof DeleteJobTemplateRequestSchema.infer

export const DeletePolicyRequestSchema = type({})

export type DeletePolicyRequest = typeof DeletePolicyRequestSchema.infer

export const DeletePresetRequestSchema = type({})

export type DeletePresetRequest = typeof DeletePresetRequestSchema.infer

export const DeleteQueueRequestSchema = type({})

export type DeleteQueueRequest = typeof DeleteQueueRequestSchema.infer

export const DescribeEndpointsModeSchema = type("'DEFAULT' | 'GET_ONLY'").describe(
  "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
)

export type DescribeEndpointsMode = typeof DescribeEndpointsModeSchema.infer

export const DescribeEndpointsRequestSchema = type({
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'Optional. Max number of endpoints, up to twenty, that will be returned at one time.',
    ),
  ),
  'Mode?': type(DescribeEndpointsModeSchema).and(
    type('unknown').describe(
      "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Use this string, provided with the response to a previous request, to request the next batch of endpoints.',
    ),
  ),
}).describe('DescribeEndpointsRequest')

export type DescribeEndpointsRequest = typeof DescribeEndpointsRequestSchema.infer

export const DisassociateCertificateRequestSchema = type({})

export type DisassociateCertificateRequest = typeof DisassociateCertificateRequestSchema.infer

export const GetJobRequestSchema = type({})

export type GetJobRequest = typeof GetJobRequestSchema.infer

export const GetJobTemplateRequestSchema = type({})

export type GetJobTemplateRequest = typeof GetJobTemplateRequestSchema.infer

export const GetPolicyRequestSchema = type({})

export type GetPolicyRequest = typeof GetPolicyRequestSchema.infer

export const GetPresetRequestSchema = type({})

export type GetPresetRequest = typeof GetPresetRequestSchema.infer

export const GetQueueRequestSchema = type({})

export type GetQueueRequest = typeof GetQueueRequestSchema.infer

export const JobTemplateListBySchema = type("'NAME' | 'CREATION_DATE' | 'SYSTEM'").describe(
  "Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
)

export type JobTemplateListBy = typeof JobTemplateListBySchema.infer

export const IntegerMin1Max20Schema = type('number.integer >= 1 & number.integer <= 20')

export type IntegerMin1Max20 = typeof IntegerMin1Max20Schema.infer

export const OrderSchema = type("'ASCENDING' | 'DESCENDING'").describe(
  'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
)

export type Order = typeof OrderSchema.infer

export const ListJobTemplatesRequestSchema = type({})

export type ListJobTemplatesRequest = typeof ListJobTemplatesRequestSchema.infer

export const ListJobsRequestSchema = type({})

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const PresetListBySchema = type("'NAME' | 'CREATION_DATE' | 'SYSTEM'").describe(
  "Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
)

export type PresetListBy = typeof PresetListBySchema.infer

export const ListPresetsRequestSchema = type({})

export type ListPresetsRequest = typeof ListPresetsRequestSchema.infer

export const QueueListBySchema = type("'NAME' | 'CREATION_DATE'").describe(
  "Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date.",
)

export type QueueListBy = typeof QueueListBySchema.infer

export const ListQueuesRequestSchema = type({})

export type ListQueuesRequest = typeof ListQueuesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutPolicyRequestSchema = type({
  Policy: type(PolicySchema).and(
    type('unknown').describe(
      'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
    ),
  ),
})

export type PutPolicyRequest = typeof PutPolicyRequestSchema.infer

export const TagResourceRequestSchema = type({
  Arn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to tag. To get the ARN, send a GET request with the resource name.',
    ),
  ),
  Tags: type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({
  'TagKeys?': type(ListOfStringSchema).and(
    type('unknown').describe('The keys of the tags that you want to remove from the resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateJobTemplateRequestSchema = type({
  'AccelerationSettings?': type(AccelerationSettingsSchema).and(
    type('unknown').describe(
      'Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
    ),
  ),
  'Category?': type(StringSchema).and(
    type('unknown').describe('The new category for the job template, if you are changing it.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The new description for the job template, if you are changing it.'),
  ),
  'HopDestinations?': type(ListOfHopDestinationSchema).and(
    type('unknown').describe('Optional list of hop destinations.'),
  ),
  'Priority?': type(IntegerMinNegative50Max50Schema).and(
    type('unknown').describe(
      "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
    ),
  ),
  'Queue?': type(StringSchema).and(
    type('unknown').describe('The new queue for the job template, if you are changing it.'),
  ),
  'Settings?': type(JobTemplateSettingsSchema).and(
    type('unknown').describe(
      'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
    ),
  ),
  'StatusUpdateInterval?': type(StatusUpdateIntervalSchema).and(
    type('unknown').describe(
      'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
    ),
  ),
})

export type UpdateJobTemplateRequest = typeof UpdateJobTemplateRequestSchema.infer

export const UpdatePresetRequestSchema = type({
  'Category?': type(StringSchema).and(
    type('unknown').describe('The new category for the preset, if you are changing it.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The new description for the preset, if you are changing it.'),
  ),
  'Settings?': type(PresetSettingsSchema).and(type('unknown').describe('Settings for preset')),
})

export type UpdatePresetRequest = typeof UpdatePresetRequestSchema.infer

export const UpdateQueueRequestSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The new description for the queue, if you are changing it.'),
  ),
  'ReservationPlanSettings?': type(ReservationPlanSettingsSchema).and(
    type('unknown').describe(
      "The new details of your pricing plan for your reserved queue. When you set up a new pricing plan to replace an expired one, you enter into another 12-month commitment. When you add capacity to your queue by increasing the number of RTS, you extend the term of your commitment to 12 months from when you add capacity. After you make these commitments, you can't cancel them.",
    ),
  ),
  'Status?': type(QueueStatusSchema).and(
    type('unknown').describe(
      "Pause or activate a queue by changing its status between ACTIVE and PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause the queue continue to run until they finish or result in an error.",
    ),
  ),
})

export type UpdateQueueRequest = typeof UpdateQueueRequestSchema.infer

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

export const post20170829CertificatesHandler = defineHandler({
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
      arn: type('string').describe(
        'The ARN of the ACM certificate that you want to associate with your MediaConvert resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateCertificateResponseSchema['~standard'] },
})

export const get20170829JobsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': GetJobResponseSchema['~standard'] },
})

export const delete20170829JobsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': CancelJobResponseSchema['~standard'] },
})

export const get20170829JobsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'nextToken?': 'string',
      'order?': type("'ASCENDING' | 'DESCENDING'").describe(
        'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
      ),
      'queue?': 'string',
      'status?': type("'SUBMITTED' | 'PROGRESSING' | 'COMPLETE' | 'CANCELED' | 'ERROR'").describe(
        "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
      ),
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
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const post20170829JobsHandler = defineHandler({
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
      'accelerationSettings?': type({
        'Mode?': type(AccelerationModeSchema).and(
          type('unknown').describe(
            'Specify the conditions when the service will run your job with accelerated transcoding.',
          ),
        ),
      }).describe(
        'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
      ),
      'billingTagsSource?': type("'QUEUE' | 'PRESET' | 'JOB_TEMPLATE' | 'JOB'").describe(
        'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
      ),
      'clientRequestToken?': type('string').describe(
        'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
      ),
      'hopDestinations?': type(HopDestinationSchema)
        .array()
        .describe(
          'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
        ),
      'jobTemplate?': type('string').describe(
        'Optional. When you create a job, you can either specify a job template or specify the transcoding settings individually.',
      ),
      'priority?': type('number.integer >= -50 & number.integer <= 50').describe(
        "Optional. Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
      ),
      'queue?': type('string').describe(
        "Optional. When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html.",
      ),
      role: type('string').describe(
        'Required. The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
      ),
      settings: type({
        'AdAvailOffset?': type(IntegerMinNegative1000Max1000Schema).and(
          type('unknown').describe(
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
          ),
        ),
        'AvailBlanking?': type(AvailBlankingSchema).and(
          type('unknown').describe(
            'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
          ),
        ),
        'Esam?': type(EsamSettingsSchema).and(
          type('unknown').describe(
            "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
          ),
        ),
        'ExtendedDataServices?': type(ExtendedDataServicesSchema).and(
          type('unknown').describe(
            'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
          ),
        ),
        'Inputs?': type(ListOfInputSchema).and(
          type('unknown').describe(
            'Use Inputs (inputs) to define source file used in the transcode job. There can be multiple inputs add in a job. These inputs will be concantenated together to create the output.',
          ),
        ),
        'KantarWatermark?': type(KantarWatermarkSettingsSchema).and(
          type('unknown').describe(
            'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
          ),
        ),
        'MotionImageInserter?': type(MotionImageInserterSchema).and(
          type('unknown').describe(
            'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
          ),
        ),
        'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
          type('unknown').describe(
            "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
          ),
        ),
        'NielsenNonLinearWatermark?': type(NielsenNonLinearWatermarkSettingsSchema).and(
          type('unknown').describe(
            'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
          ),
        ),
        'OutputGroups?': type(ListOfOutputGroupSchema).and(
          type('unknown').describe(
            '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
          ),
        ),
        'TimecodeConfig?': type(TimecodeConfigSchema).and(
          type('unknown').describe(
            "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
          ),
        ),
        'TimedMetadataInsertion?': type(TimedMetadataInsertionSchema).and(
          type('unknown').describe(
            'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
          ),
        ),
      }).describe('JobSettings contains all the transcode settings for a job.'),
      'simulateReservedQueue?': type("'DISABLED' | 'ENABLED'").describe(
        'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
      ),
      'statusUpdateInterval?': type(
        "'SECONDS_10' | 'SECONDS_12' | 'SECONDS_15' | 'SECONDS_20' | 'SECONDS_30' | 'SECONDS_60' | 'SECONDS_120' | 'SECONDS_180' | 'SECONDS_240' | 'SECONDS_300' | 'SECONDS_360' | 'SECONDS_420' | 'SECONDS_480' | 'SECONDS_540' | 'SECONDS_600'",
      ).describe(
        'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Optional. The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.  Use standard AWS tags on your job for automatic integration with AWS services and for custom integrations and workflows.',
      ),
      'userMetadata?': type({ '[string]': StringSchema }).describe(
        'Optional. User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.  Use only for existing integrations or workflows that rely on job metadata tags. Otherwise, we recommend that you use standard AWS tags.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateJobResponseSchema['~standard'] },
})

export const get20170829JobTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'category?': 'string',
      'listBy?': type("'NAME' | 'CREATION_DATE' | 'SYSTEM'").describe(
        "Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'nextToken?': 'string',
      'order?': type("'ASCENDING' | 'DESCENDING'").describe(
        'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
      ),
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
  response: { '~standard': ListJobTemplatesResponseSchema['~standard'] },
})

export const post20170829JobTemplatesHandler = defineHandler({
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
      'accelerationSettings?': type({
        'Mode?': type(AccelerationModeSchema).and(
          type('unknown').describe(
            'Specify the conditions when the service will run your job with accelerated transcoding.',
          ),
        ),
      }).describe(
        'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
      ),
      'category?': type('string').describe(
        'Optional. A category for the job template you are creating',
      ),
      'description?': type('string').describe(
        'Optional. A description of the job template you are creating.',
      ),
      'hopDestinations?': type(HopDestinationSchema)
        .array()
        .describe(
          'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
        ),
      name: type('string').describe('The name of the job template you are creating.'),
      'priority?': type('number.integer >= -50 & number.integer <= 50').describe(
        "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
      ),
      'queue?': type('string').describe(
        "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
      ),
      settings: type({
        'AdAvailOffset?': type(IntegerMinNegative1000Max1000Schema).and(
          type('unknown').describe(
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
          ),
        ),
        'AvailBlanking?': type(AvailBlankingSchema).and(
          type('unknown').describe(
            'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
          ),
        ),
        'Esam?': type(EsamSettingsSchema).and(
          type('unknown').describe(
            "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
          ),
        ),
        'ExtendedDataServices?': type(ExtendedDataServicesSchema).and(
          type('unknown').describe(
            'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
          ),
        ),
        'Inputs?': type(ListOfInputTemplateSchema).and(
          type('unknown').describe(
            'Use Inputs (inputs) to define the source file used in the transcode job. There can only be one input in a job template. Using the API, you can include multiple inputs when referencing a job template.',
          ),
        ),
        'KantarWatermark?': type(KantarWatermarkSettingsSchema).and(
          type('unknown').describe(
            'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
          ),
        ),
        'MotionImageInserter?': type(MotionImageInserterSchema).and(
          type('unknown').describe(
            'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
          ),
        ),
        'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
          type('unknown').describe(
            "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
          ),
        ),
        'NielsenNonLinearWatermark?': type(NielsenNonLinearWatermarkSettingsSchema).and(
          type('unknown').describe(
            'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
          ),
        ),
        'OutputGroups?': type(ListOfOutputGroupSchema).and(
          type('unknown').describe(
            '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
          ),
        ),
        'TimecodeConfig?': type(TimecodeConfigSchema).and(
          type('unknown').describe(
            "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
          ),
        ),
        'TimedMetadataInsertion?': type(TimedMetadataInsertionSchema).and(
          type('unknown').describe(
            'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
          ),
        ),
      }).describe(
        'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
      ),
      'statusUpdateInterval?': type(
        "'SECONDS_10' | 'SECONDS_12' | 'SECONDS_15' | 'SECONDS_20' | 'SECONDS_30' | 'SECONDS_60' | 'SECONDS_120' | 'SECONDS_180' | 'SECONDS_240' | 'SECONDS_300' | 'SECONDS_360' | 'SECONDS_420' | 'SECONDS_480' | 'SECONDS_540' | 'SECONDS_600'",
      ).describe(
        'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateJobTemplateResponseSchema['~standard'] },
})

export const get20170829PresetsHandler = defineHandler({
  query: {
    '~standard': type({
      'category?': 'string',
      'listBy?': type("'NAME' | 'CREATION_DATE' | 'SYSTEM'").describe(
        "Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'nextToken?': 'string',
      'order?': type("'ASCENDING' | 'DESCENDING'").describe(
        'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
      ),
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
  response: { '~standard': ListPresetsResponseSchema['~standard'] },
})

export const post20170829PresetsHandler = defineHandler({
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
      'category?': type('string').describe('Optional. A category for the preset you are creating.'),
      'description?': type('string').describe(
        'Optional. A description of the preset you are creating.',
      ),
      name: type('string').describe('The name of the preset you are creating.'),
      settings: type({
        'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and(
          type('unknown').describe(
            '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
          ),
        ),
        'CaptionDescriptions?': type(ListOfCaptionDescriptionPresetSchema).and(
          type('unknown').describe(
            'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
          ),
        ),
        'ContainerSettings?': type(ContainerSettingsSchema).and(
          type('unknown').describe('Container specific settings.'),
        ),
        'VideoDescription?': type(VideoDescriptionSchema).and(
          type('unknown').describe(
            'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
          ),
        ),
      }).describe('Settings for preset'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreatePresetResponseSchema['~standard'] },
})

export const get20170829QueuesHandler = defineHandler({
  query: {
    '~standard': type({
      'listBy?': type("'NAME' | 'CREATION_DATE'").describe(
        "Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date.",
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'nextToken?': 'string',
      'order?': type("'ASCENDING' | 'DESCENDING'").describe(
        'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
      ),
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
  response: { '~standard': ListQueuesResponseSchema['~standard'] },
})

export const post20170829QueuesHandler = defineHandler({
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
      'description?': type('string').describe(
        'Optional. A description of the queue that you are creating.',
      ),
      name: type('string').describe('The name of the queue that you are creating.'),
      'pricingPlan?': type("'ON_DEMAND' | 'RESERVED'").describe(
        'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
      ),
      'reservationPlanSettings?': type({
        'Commitment?': type(CommitmentSchema).and(
          type('unknown').describe(
            'The length of the term of your reserved queue pricing plan commitment.',
          ),
        ),
        'RenewalType?': type(RenewalTypeSchema).and(
          type('unknown').describe(
            'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you extend your commitment by 12 months from the auto renew date. You can cancel this commitment.',
          ),
        ),
        'ReservedSlots?': type(IntegerSchema).and(
          type('unknown').describe(
            "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. You can't decrease the number of RTS in your reserved queue. You can increase the number of RTS by extending your existing commitment with a new 12-month commitment for the larger number. The new commitment begins when you purchase the additional capacity. You can't cancel your commitment or revert to your original commitment after you increase the capacity.",
          ),
        ),
      }).describe(
        'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
      ),
      'status?': type("'ACTIVE' | 'PAUSED'").describe(
        "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateQueueResponseSchema['~standard'] },
})

export const get20170829JobTemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': GetJobTemplateResponseSchema['~standard'] },
})

export const put20170829JobTemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'accelerationSettings?': type({
        'Mode?': type(AccelerationModeSchema).and(
          type('unknown').describe(
            'Specify the conditions when the service will run your job with accelerated transcoding.',
          ),
        ),
      }).describe(
        'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
      ),
      'category?': type('string').describe(
        'The new category for the job template, if you are changing it.',
      ),
      'description?': type('string').describe(
        'The new description for the job template, if you are changing it.',
      ),
      'hopDestinations?': type(HopDestinationSchema)
        .array()
        .describe('Optional list of hop destinations.'),
      'priority?': type('number.integer >= -50 & number.integer <= 50').describe(
        "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
      ),
      'queue?': type('string').describe(
        'The new queue for the job template, if you are changing it.',
      ),
      'settings?': type({
        'AdAvailOffset?': type(IntegerMinNegative1000Max1000Schema).and(
          type('unknown').describe(
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
          ),
        ),
        'AvailBlanking?': type(AvailBlankingSchema).and(
          type('unknown').describe(
            'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
          ),
        ),
        'Esam?': type(EsamSettingsSchema).and(
          type('unknown').describe(
            "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
          ),
        ),
        'ExtendedDataServices?': type(ExtendedDataServicesSchema).and(
          type('unknown').describe(
            'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
          ),
        ),
        'Inputs?': type(ListOfInputTemplateSchema).and(
          type('unknown').describe(
            'Use Inputs (inputs) to define the source file used in the transcode job. There can only be one input in a job template. Using the API, you can include multiple inputs when referencing a job template.',
          ),
        ),
        'KantarWatermark?': type(KantarWatermarkSettingsSchema).and(
          type('unknown').describe(
            'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
          ),
        ),
        'MotionImageInserter?': type(MotionImageInserterSchema).and(
          type('unknown').describe(
            'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
          ),
        ),
        'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
          type('unknown').describe(
            "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
          ),
        ),
        'NielsenNonLinearWatermark?': type(NielsenNonLinearWatermarkSettingsSchema).and(
          type('unknown').describe(
            'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
          ),
        ),
        'OutputGroups?': type(ListOfOutputGroupSchema).and(
          type('unknown').describe(
            '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
          ),
        ),
        'TimecodeConfig?': type(TimecodeConfigSchema).and(
          type('unknown').describe(
            "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
          ),
        ),
        'TimedMetadataInsertion?': type(TimedMetadataInsertionSchema).and(
          type('unknown').describe(
            'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
          ),
        ),
      }).describe(
        'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
      ),
      'statusUpdateInterval?': type(
        "'SECONDS_10' | 'SECONDS_12' | 'SECONDS_15' | 'SECONDS_20' | 'SECONDS_30' | 'SECONDS_60' | 'SECONDS_120' | 'SECONDS_180' | 'SECONDS_240' | 'SECONDS_300' | 'SECONDS_360' | 'SECONDS_420' | 'SECONDS_480' | 'SECONDS_540' | 'SECONDS_600'",
      ).describe(
        'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateJobTemplateResponseSchema['~standard'] },
})

export const delete20170829JobTemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': DeleteJobTemplateResponseSchema['~standard'] },
})

export const get20170829PolicyHandler = defineHandler({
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
  response: { '~standard': GetPolicyResponseSchema['~standard'] },
})

export const put20170829PolicyHandler = defineHandler({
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
      policy: type({
        'HttpInputs?': type(InputPolicySchema).and(
          type('unknown').describe('Allow or disallow jobs that specify HTTP inputs.'),
        ),
        'HttpsInputs?': type(InputPolicySchema).and(
          type('unknown').describe('Allow or disallow jobs that specify HTTPS inputs.'),
        ),
        'S3Inputs?': type(InputPolicySchema).and(
          type('unknown').describe('Allow or disallow jobs that specify Amazon S3 inputs.'),
        ),
      }).describe(
        'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
      ),
    })['~standard'],
  },
  response: { '~standard': PutPolicyResponseSchema['~standard'] },
})

export const delete20170829PolicyHandler = defineHandler({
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
  response: { '~standard': DeletePolicyResponseSchema['~standard'] },
})

export const get20170829PresetsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': GetPresetResponseSchema['~standard'] },
})

export const put20170829PresetsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'category?': type('string').describe(
        'The new category for the preset, if you are changing it.',
      ),
      'description?': type('string').describe(
        'The new description for the preset, if you are changing it.',
      ),
      'settings?': type({
        'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and(
          type('unknown').describe(
            '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
          ),
        ),
        'CaptionDescriptions?': type(ListOfCaptionDescriptionPresetSchema).and(
          type('unknown').describe(
            'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
          ),
        ),
        'ContainerSettings?': type(ContainerSettingsSchema).and(
          type('unknown').describe('Container specific settings.'),
        ),
        'VideoDescription?': type(VideoDescriptionSchema).and(
          type('unknown').describe(
            'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
          ),
        ),
      }).describe('Settings for preset'),
    })['~standard'],
  },
  response: { '~standard': UpdatePresetResponseSchema['~standard'] },
})

export const delete20170829PresetsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': DeletePresetResponseSchema['~standard'] },
})

export const get20170829QueuesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': GetQueueResponseSchema['~standard'] },
})

export const put20170829QueuesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'description?': type('string').describe(
        'The new description for the queue, if you are changing it.',
      ),
      'reservationPlanSettings?': type({
        'Commitment?': type(CommitmentSchema).and(
          type('unknown').describe(
            'The length of the term of your reserved queue pricing plan commitment.',
          ),
        ),
        'RenewalType?': type(RenewalTypeSchema).and(
          type('unknown').describe(
            'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you extend your commitment by 12 months from the auto renew date. You can cancel this commitment.',
          ),
        ),
        'ReservedSlots?': type(IntegerSchema).and(
          type('unknown').describe(
            "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. You can't decrease the number of RTS in your reserved queue. You can increase the number of RTS by extending your existing commitment with a new 12-month commitment for the larger number. The new commitment begins when you purchase the additional capacity. You can't cancel your commitment or revert to your original commitment after you increase the capacity.",
          ),
        ),
      }).describe(
        'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
      ),
      'status?': type("'ACTIVE' | 'PAUSED'").describe(
        "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateQueueResponseSchema['~standard'] },
})

export const delete20170829QueuesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': DeleteQueueResponseSchema['~standard'] },
})

export const post20170829EndpointsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'maxResults?': type('number.integer').describe(
        'Optional. Max number of endpoints, up to twenty, that will be returned at one time.',
      ),
      'mode?': type("'DEFAULT' | 'GET_ONLY'").describe(
        "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
      ),
      'nextToken?': type('string').describe(
        'Use this string, provided with the response to a previous request, to request the next batch of endpoints.',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeEndpointsResponseSchema['~standard'] },
})

export const delete20170829CertificatesArnHandler = defineHandler({
  param: { '~standard': type({ arn: 'string' })['~standard'] },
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
  response: { '~standard': DisassociateCertificateResponseSchema['~standard'] },
})

export const get20170829TagsArnHandler = defineHandler({
  param: { '~standard': type({ arn: 'string' })['~standard'] },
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

export const put20170829TagsArnHandler = defineHandler({
  param: { '~standard': type({ arn: 'string' })['~standard'] },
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
      'tagKeys?': type(StringSchema)
        .array()
        .describe('The keys of the tags that you want to remove from the resource.'),
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const post20170829TagsHandler = defineHandler({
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
      arn: type('string').describe(
        'The Amazon Resource Name (ARN) of the resource that you want to tag. To get the ARN, send a GET request with the resource name.',
      ),
      tags: type({ '[string]': StringSchema }).describe(
        'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})
