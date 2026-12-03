import { t } from 'elysia'

export const AssociateCertificateResponseSchema = t.Object({})

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const CancelJobResponseSchema = t.Object({})

export const AccelerationModeSchema = t.UnionEnum(['DISABLED', 'ENABLED', 'PREFERRED'], {
  description:
    "Specify whether the service runs your job with accelerated transcoding. Choose DISABLED if you don't want accelerated transcoding. Choose ENABLED if you want your job to run with accelerated transcoding and to fail if your input files or your job settings aren't compatible with accelerated transcoding. Choose PREFERRED if you want your job to run with accelerated transcoding if the job is compatible with the feature and to run at standard speed if it's not.",
  default: undefined,
})

export const AccelerationSettingsSchema = t.Object(
  { Mode: t.Intersect([AccelerationModeSchema, t.Unknown()]) },
  {
    description:
      'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
  },
)

export const AccelerationStatusSchema = t.UnionEnum(
  ['NOT_APPLICABLE', 'IN_PROGRESS', 'ACCELERATED', 'NOT_ACCELERATED'],
  {
    description:
      "Describes whether the current job is running with accelerated transcoding. For jobs that have Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE. For jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED, AccelerationStatus is one of the other states. AccelerationStatus is IN_PROGRESS initially, while the service determines whether the input files and job settings are compatible with accelerated transcoding. If they are, AcclerationStatus is ACCELERATED. If your input files and job settings aren't compatible with accelerated transcoding, the service either fails your job or runs it without accelerated transcoding, depending on how you set Acceleration (AccelerationMode). When the service runs your job without accelerated transcoding, AccelerationStatus is NOT_ACCELERATED.",
    default: undefined,
  },
)

export const StringSchema = t.String()

export const BillingTagsSourceSchema = t.UnionEnum(['QUEUE', 'PRESET', 'JOB_TEMPLATE', 'JOB'], {
  description:
    'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
  default: undefined,
})

export const TimestampUnixSchema = t.Date()

export const JobPhaseSchema = t.UnionEnum(['PROBING', 'TRANSCODING', 'UPLOADING'], {
  description: "A job's phase can be PROBING, TRANSCODING OR UPLOADING",
  default: undefined,
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const IntegerMinNegative50Max50Schema = t.Integer({ minimum: -50, maximum: 50 })

export const HopDestinationSchema = t.Object(
  {
    Priority: t.Optional(t.Intersect([IntegerMinNegative50Max50Schema, t.Unknown()])),
    Queue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WaitMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Optional. Configuration for a destination queue to which the job can hop once a customer-defined minimum wait time has passed.',
  },
)

export const ListOfHopDestinationSchema = t.Array(HopDestinationSchema)

export const ListOfStringSchema = t.Array(StringSchema)

export const JobMessagesSchema = t.Object(
  {
    Info: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Warning: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides messages from the service about jobs that you have already successfully submitted.',
  },
)

export const VideoDetailSchema = t.Object(
  {
    HeightInPx: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    WidthInPx: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: "Contains details about the output's video stream" },
)

export const OutputDetailSchema = t.Object(
  {
    DurationInMs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VideoDetails: t.Optional(t.Intersect([VideoDetailSchema, t.Unknown()])),
  },
  { description: 'Details regarding output' },
)

export const ListOfOutputDetailSchema = t.Array(OutputDetailSchema)

export const OutputGroupDetailSchema = t.Object(
  { OutputDetails: t.Optional(t.Intersect([ListOfOutputDetailSchema, t.Unknown()])) },
  { description: 'Contains details about the output groups specified in the job settings.' },
)

export const ListOfOutputGroupDetailSchema = t.Array(OutputGroupDetailSchema)

export const QueueTransitionSchema = t.Object(
  {
    DestinationQueue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceQueue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  },
  {
    description:
      'Description of the source and destination queues between which the job has moved, along with the timestamp of the move',
  },
)

export const ListOfQueueTransitionSchema = t.Array(QueueTransitionSchema)

export const IntegerMinNegative1000Max1000Schema = t.Integer({ minimum: -1000, maximum: 1000 })

export const StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema = t.String({
  pattern:
    '^((s3://(.*?)\\.(bmp|BMP|png|PNG))|(https?://(.*?)\\.(bmp|BMP|png|PNG)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
  minLength: 14,
})

export const AvailBlankingSchema = t.Object(
  {
    AvailBlankingImage: t.Optional(
      t.Intersect([StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Use ad avail blanking settings to specify your output content during SCTE-35 triggered ad avails. You can blank your video or overlay it with an image. MediaConvert also removes any audio and embedded captions during the ad avail. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ad-avail-blanking.html.',
  },
)

export const StringPatternSNManifestConfirmConditionNotificationNSSchema = t.String({
  pattern: '^\\s*<(.|\\n)*ManifestConfirmConditionNotification(.|\\n)*>\\s*$',
})

export const EsamManifestConfirmConditionNotificationSchema = t.Object(
  {
    MccXml: t.Optional(
      t.Intersect([StringPatternSNManifestConfirmConditionNotificationNSSchema, t.Unknown()]),
    ),
  },
  {
    description: 'ESAM ManifestConfirmConditionNotification defined by OC-SP-ESAM-API-I03-131025.',
  },
)

export const IntegerMin0Max30000Schema = t.Integer({ minimum: 0, maximum: 30000 })

export const StringPatternSNSignalProcessingNotificationNSSchema = t.String({
  pattern: '^\\s*<(.|\\n)*SignalProcessingNotification(.|\\n)*>\\s*$',
})

export const EsamSignalProcessingNotificationSchema = t.Object(
  {
    SccXml: t.Optional(
      t.Intersect([StringPatternSNSignalProcessingNotificationNSSchema, t.Unknown()]),
    ),
  },
  { description: 'ESAM SignalProcessingNotification data defined by OC-SP-ESAM-API-I03-131025.' },
)

export const EsamSettingsSchema = t.Object(
  {
    ManifestConfirmConditionNotification: t.Optional(
      t.Intersect([EsamManifestConfirmConditionNotificationSchema, t.Unknown()]),
    ),
    ResponseSignalPreroll: t.Optional(t.Intersect([IntegerMin0Max30000Schema, t.Unknown()])),
    SignalProcessingNotification: t.Optional(
      t.Intersect([EsamSignalProcessingNotificationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
  },
)

export const CopyProtectionActionSchema = t.UnionEnum(['PASSTHROUGH', 'STRIP'], {
  description:
    'The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
  default: undefined,
})

export const VchipActionSchema = t.UnionEnum(['PASSTHROUGH', 'STRIP'], {
  description:
    'The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
  default: undefined,
})

export const ExtendedDataServicesSchema = t.Object(
  {
    CopyProtectionAction: t.Optional(t.Intersect([CopyProtectionActionSchema, t.Unknown()])),
    VchipAction: t.Optional(t.Intersect([VchipActionSchema, t.Unknown()])),
  },
  {
    description:
      'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
  },
)

export const StringMin1Schema = t.String({ minLength: 1 })

export const ListOfStringMin1Schema = t.Array(StringMin1Schema)

export const AudioSelectorGroupSchema = t.Object(
  { AudioSelectorNames: t.Optional(t.Intersect([ListOfStringMin1Schema, t.Unknown()])) },
  {
    description:
      "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
  },
)

export const MapOfAudioSelectorGroupSchema = t.Record(t.String(), AudioSelectorGroupSchema)

export const AudioDurationCorrectionSchema = t.UnionEnum(['DISABLED', 'AUTO', 'TRACK', 'FRAME'], {
  description:
    'Apply audio timing corrections to help synchronize audio and video in your output. To apply timing corrections, your input must meet the following requirements: * Container: MP4, or MOV, with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following audio timing correction settings: * Disabled (Default): Apply no correction. * Auto: Recommended for most inputs. MediaConvert analyzes the audio timing in your input and determines which correction setting to use, if needed. * Track: Adjust the duration of each audio frame by a constant amount to align the audio track length with STTS duration. Track-level correction does not affect pitch, and is recommended for tonal audio content such as music. * Frame: Adjust the duration of each audio frame by a variable amount to align audio frames with STTS timestamps. No corrections are made to already-aligned frames. Frame-level correction may affect the pitch of corrected frames, and is recommended for atonal audio content such as speech or percussion.',
  default: undefined,
})

export const StringMin3Max3PatternAZaZ3Schema = t.String({
  pattern: '^[A-Za-z]{3}$',
  minLength: 3,
  maxLength: 3,
})

export const AudioDefaultSelectionSchema = t.UnionEnum(['DEFAULT', 'NOT_DEFAULT'], {
  description:
    "Enable this setting on one audio selector to set it as the default for the job. The service uses this default for outputs where it can't find the specified input audio. If you don't set a default, those outputs have no audio.",
  default: undefined,
})

export const StringPatternS3HttpsSchema = t.String({
  pattern: '^s3://([^\\/]+\\/+)+((([^\\/]*)))|^https?://[^\\/].*[^&]$',
})

export const LanguageCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Specify the language, using the ISO 639-2 three-letter code listed at https://www.loc.gov/standards/iso639-2/php/code_list.php.',
    default: undefined,
  },
)

export const HlsRenditionGroupSettingsSchema = t.Object(
  {
    RenditionGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RenditionLanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    RenditionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Settings specific to audio sources in an HLS alternate rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique audio track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the properties provided, the job fails. If no properties in hlsRenditionGroupSettings are specified, the default audio track within the video segment is chosen. If there is no audio within video segment, the alternative audio with DEFAULT=YES is chosen instead.',
  },
)

export const IntegerMinNegative2147483648Max2147483647Schema = t.Integer({
  minimum: -2147483648,
  maximum: 2147483647,
})

export const IntegerMin1Max2147483647Schema = t.Integer({ minimum: 1, maximum: 2147483647 })

export const ListOfIntegerMin1Max2147483647Schema = t.Array(IntegerMin1Max2147483647Schema)

export const IntegerMin0Max8Schema = t.Integer({ minimum: 0, maximum: 8 })

export const IntegerMinNegative60Max6Schema = t.Integer({ minimum: -60, maximum: 6 })

export const ListOfIntegerMinNegative60Max6Schema = t.Array(IntegerMinNegative60Max6Schema)

export const DoubleMinNegative60Max6Schema = t.Number({ format: 'double' })

export const ListOfDoubleMinNegative60Max6Schema = t.Array(DoubleMinNegative60Max6Schema)

export const OutputChannelMappingSchema = t.Object(
  {
    InputChannels: t.Optional(t.Intersect([ListOfIntegerMinNegative60Max6Schema, t.Unknown()])),
    InputChannelsFineTune: t.Optional(
      t.Intersect([ListOfDoubleMinNegative60Max6Schema, t.Unknown()]),
    ),
  },
  { description: 'OutputChannel mapping settings.' },
)

export const ListOfOutputChannelMappingSchema = t.Array(OutputChannelMappingSchema)

export const ChannelMappingSchema = t.Object(
  { OutputChannels: t.Optional(t.Intersect([ListOfOutputChannelMappingSchema, t.Unknown()])) },
  {
    description:
      "Channel mapping (ChannelMapping) contains the group of fields that hold the remixing value for each channel, in dB. Specify remix values to indicate how much of the content from your input audio channel you want in your output audio channels. Each instance of the InputChannels or InputChannelsFineTune array specifies these values for one output channel. Use one instance of this array for each output channel. In the console, each array corresponds to a column in the graphical depiction of the mapping matrix. The rows of the graphical matrix correspond to input channels. Valid values are within the range from -60 (mute) through 6. A setting of 0 passes the input channel unchanged to the output channel (no attenuation or amplification). Use InputChannels or InputChannelsFineTune to specify your remix values. Don't use both.",
  },
)

export const IntegerMin1Max64Schema = t.Integer({ minimum: 1, maximum: 64 })

export const RemixSettingsSchema = t.Object(
  {
    ChannelMapping: t.Optional(t.Intersect([ChannelMappingSchema, t.Unknown()])),
    ChannelsIn: t.Optional(t.Intersect([IntegerMin1Max64Schema, t.Unknown()])),
    ChannelsOut: t.Optional(t.Intersect([IntegerMin1Max64Schema, t.Unknown()])),
  },
  {
    description:
      'Use Manual audio remixing (RemixSettings) to adjust audio levels for each audio channel in each output of your job. With audio remixing, you can output more or fewer audio channels than your input audio source provides.',
  },
)

export const AudioSelectorTypeSchema = t.UnionEnum(
  ['PID', 'TRACK', 'LANGUAGE_CODE', 'HLS_RENDITION_GROUP'],
  { description: 'Specifies the type of the audio selector.', default: undefined },
)

export const AudioSelectorSchema = t.Object(
  {
    AudioDurationCorrection: t.Optional(t.Intersect([AudioDurationCorrectionSchema, t.Unknown()])),
    CustomLanguageCode: t.Optional(t.Intersect([StringMin3Max3PatternAZaZ3Schema, t.Unknown()])),
    DefaultSelection: t.Optional(t.Intersect([AudioDefaultSelectionSchema, t.Unknown()])),
    ExternalAudioFileInput: t.Optional(t.Intersect([StringPatternS3HttpsSchema, t.Unknown()])),
    HlsRenditionGroupSettings: t.Optional(
      t.Intersect([HlsRenditionGroupSettingsSchema, t.Unknown()]),
    ),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    Offset: t.Optional(t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()])),
    Pids: t.Optional(t.Intersect([ListOfIntegerMin1Max2147483647Schema, t.Unknown()])),
    ProgramSelection: t.Optional(t.Intersect([IntegerMin0Max8Schema, t.Unknown()])),
    RemixSettings: t.Optional(t.Intersect([RemixSettingsSchema, t.Unknown()])),
    SelectorType: t.Optional(t.Intersect([AudioSelectorTypeSchema, t.Unknown()])),
    Tracks: t.Optional(t.Intersect([ListOfIntegerMin1Max2147483647Schema, t.Unknown()])),
  },
  {
    description:
      'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
  },
)

export const MapOfAudioSelectorSchema = t.Record(t.String(), AudioSelectorSchema)

export const AncillaryConvert608To708Schema = t.UnionEnum(['UPCONVERT', 'DISABLED'], {
  description:
    'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  default: undefined,
})

export const IntegerMin1Max4Schema = t.Integer({ minimum: 1, maximum: 4 })

export const AncillaryTerminateCaptionsSchema = t.UnionEnum(['END_OF_INPUT', 'DISABLED'], {
  description:
    'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
  default: undefined,
})

export const AncillarySourceSettingsSchema = t.Object(
  {
    Convert608To708: t.Optional(t.Intersect([AncillaryConvert608To708Schema, t.Unknown()])),
    SourceAncillaryChannelNumber: t.Optional(t.Intersect([IntegerMin1Max4Schema, t.Unknown()])),
    TerminateCaptions: t.Optional(t.Intersect([AncillaryTerminateCaptionsSchema, t.Unknown()])),
  },
  { description: 'Settings for ancillary captions source.' },
)

export const DvbSubSourceSettingsSchema = t.Object(
  { Pid: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])) },
  { description: 'DVB Sub Source Settings' },
)

export const EmbeddedConvert608To708Schema = t.UnionEnum(['UPCONVERT', 'DISABLED'], {
  description:
    'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  default: undefined,
})

export const IntegerMin1Max1Schema = t.Integer({ minimum: 1, maximum: 1 })

export const EmbeddedTerminateCaptionsSchema = t.UnionEnum(['END_OF_INPUT', 'DISABLED'], {
  description:
    'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
  default: undefined,
})

export const EmbeddedSourceSettingsSchema = t.Object(
  {
    Convert608To708: t.Optional(t.Intersect([EmbeddedConvert608To708Schema, t.Unknown()])),
    Source608ChannelNumber: t.Optional(t.Intersect([IntegerMin1Max4Schema, t.Unknown()])),
    Source608TrackNumber: t.Optional(t.Intersect([IntegerMin1Max1Schema, t.Unknown()])),
    TerminateCaptions: t.Optional(t.Intersect([EmbeddedTerminateCaptionsSchema, t.Unknown()])),
  },
  { description: 'Settings for embedded captions Source' },
)

export const FileSourceConvert608To708Schema = t.UnionEnum(['UPCONVERT', 'DISABLED'], {
  description:
    'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  default: undefined,
})

export const IntegerMin1Max1001Schema = t.Integer({ minimum: 1, maximum: 1001 })

export const IntegerMin1Max60000Schema = t.Integer({ minimum: 1, maximum: 60000 })

export const CaptionSourceFramerateSchema = t.Object(
  {
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max1001Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max60000Schema, t.Unknown()])),
  },
  {
    description:
      'Ignore this setting unless your input captions format is SCC. To have the service compensate for differing frame rates between your input captions and input video, specify the frame rate of the captions file. Specify this value as a fraction. When you work directly in your JSON job specification, use the settings framerateNumerator and framerateDenominator. For example, you might specify 24 / 1 for 24 fps, 25 / 1 for 25 fps, 24000 / 1001 for 23.976 fps, or 30000 / 1001 for 29.97 fps.',
  },
)

export const StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema =
  t.String({
    pattern:
      '^((s3://(.*?)\\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT))|(https?://(.*?)\\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
    minLength: 14,
  })

export const FileSourceTimeDeltaUnitsSchema = t.UnionEnum(['SECONDS', 'MILLISECONDS'], {
  description:
    "When you use the setting Time delta (TimeDelta) to adjust the sync between your sidecar captions and your video, use this setting to specify the units for the delta that you specify. When you don't specify a value for Time delta units (TimeDeltaUnits), MediaConvert uses seconds by default.",
  default: undefined,
})

export const FileSourceSettingsSchema = t.Object(
  {
    Convert608To708: t.Optional(t.Intersect([FileSourceConvert608To708Schema, t.Unknown()])),
    Framerate: t.Optional(t.Intersect([CaptionSourceFramerateSchema, t.Unknown()])),
    SourceFile: t.Optional(
      t.Intersect([
        StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema,
        t.Unknown(),
      ]),
    ),
    TimeDelta: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
    TimeDeltaUnits: t.Optional(t.Intersect([FileSourceTimeDeltaUnitsSchema, t.Unknown()])),
  },
  {
    description:
      'If your input captions are SCC, SMI, SRT, STL, TTML, WebVTT, or IMSC 1.1 in an xml file, specify the URI of the input caption source file. If your caption source is IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
  },
)

export const CaptionSourceTypeSchema = t.UnionEnum(
  [
    'ANCILLARY',
    'DVB_SUB',
    'EMBEDDED',
    'SCTE20',
    'SCC',
    'TTML',
    'STL',
    'SRT',
    'SMI',
    'SMPTE_TT',
    'TELETEXT',
    'NULL_SOURCE',
    'IMSC',
    'WEBVTT',
  ],
  {
    description:
      'Use Source (SourceType) to identify the format of your input captions. The service cannot auto-detect caption format.',
    default: undefined,
  },
)

export const StringMin3Max3Pattern1809aFAF09aEAESchema = t.String({
  pattern: '^[1-8][0-9a-fA-F][0-9a-eA-E]$',
  minLength: 3,
  maxLength: 3,
})

export const TeletextSourceSettingsSchema = t.Object(
  { PageNumber: t.Optional(t.Intersect([StringMin3Max3Pattern1809aFAF09aEAESchema, t.Unknown()])) },
  { description: 'Settings specific to Teletext caption sources, including Page number.' },
)

export const TrackSourceSettingsSchema = t.Object(
  { TrackNumber: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])) },
  {
    description:
      'Settings specific to caption sources that are specified by track number. Currently, this is only IMSC captions in an IMF package. If your caption source is IMSC 1.1 in a separate xml file, use FileSourceSettings instead of TrackSourceSettings.',
  },
)

export const WebvttHlsSourceSettingsSchema = t.Object(
  {
    RenditionGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RenditionLanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    RenditionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Settings specific to WebVTT sources in HLS alternative rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique subtitle track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the specified properties, the job fails. If there is only one subtitle track in the rendition group, the settings can be left empty and the default subtitle track will be chosen. If your caption source is a sidecar file, use FileSourceSettings instead of WebvttHlsSourceSettings.',
  },
)

export const CaptionSourceSettingsSchema = t.Object(
  {
    AncillarySourceSettings: t.Optional(t.Intersect([AncillarySourceSettingsSchema, t.Unknown()])),
    DvbSubSourceSettings: t.Optional(t.Intersect([DvbSubSourceSettingsSchema, t.Unknown()])),
    EmbeddedSourceSettings: t.Optional(t.Intersect([EmbeddedSourceSettingsSchema, t.Unknown()])),
    FileSourceSettings: t.Optional(t.Intersect([FileSourceSettingsSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([CaptionSourceTypeSchema, t.Unknown()])),
    TeletextSourceSettings: t.Optional(t.Intersect([TeletextSourceSettingsSchema, t.Unknown()])),
    TrackSourceSettings: t.Optional(t.Intersect([TrackSourceSettingsSchema, t.Unknown()])),
    WebvttHlsSourceSettings: t.Optional(t.Intersect([WebvttHlsSourceSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'If your input captions are SCC, TTML, STL, SMI, SRT, or IMSC in an xml file, specify the URI of the input captions source file. If your input captions are IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
  },
)

export const CaptionSelectorSchema = t.Object(
  {
    CustomLanguageCode: t.Optional(t.Intersect([StringMin3Max3PatternAZaZ3Schema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    SourceSettings: t.Optional(t.Intersect([CaptionSourceSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
  },
)

export const MapOfCaptionSelectorSchema = t.Record(t.String(), CaptionSelectorSchema)

export const IntegerMin2Max2147483647Schema = t.Integer({ minimum: 2, maximum: 2147483647 })

export const IntegerMin0Max2147483647Schema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const RectangleSchema = t.Object(
  {
    Height: t.Optional(t.Intersect([IntegerMin2Max2147483647Schema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin2Max2147483647Schema, t.Unknown()])),
    X: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    Y: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
  },
  { description: 'Use Rectangle to identify a specific area of the video frame.' },
)

export const InputDeblockFilterSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
  default: undefined,
})

export const DecryptionModeSchema = t.UnionEnum(['AES_CTR', 'AES_CBC', 'AES_GCM'], {
  description: 'Specify the encryption mode that you used to encrypt your input files.',
  default: undefined,
})

export const StringMin24Max512PatternAZaZ0902Schema = t.String({
  pattern: '^[A-Za-z0-9+\\/]+={0,2}$',
  minLength: 24,
  maxLength: 512,
})

export const StringMin16Max24PatternAZaZ0922AZaZ0916Schema = t.String({
  pattern: '^[A-Za-z0-9+\\/]{22}==$|^[A-Za-z0-9+\\/]{16}$',
  minLength: 16,
  maxLength: 24,
})

export const StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema = t.String({
  pattern: '^[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}$',
  minLength: 9,
  maxLength: 19,
})

export const InputDecryptionSettingsSchema = t.Object(
  {
    DecryptionMode: t.Optional(t.Intersect([DecryptionModeSchema, t.Unknown()])),
    EncryptedDecryptionKey: t.Optional(
      t.Intersect([StringMin24Max512PatternAZaZ0902Schema, t.Unknown()]),
    ),
    InitializationVector: t.Optional(
      t.Intersect([StringMin16Max24PatternAZaZ0922AZaZ0916Schema, t.Unknown()]),
    ),
    KmsKeyRegion: t.Optional(
      t.Intersect([
        StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema,
        t.Unknown(),
      ]),
    ),
  },
  {
    description:
      'Settings for decrypting any input files that you encrypt before you upload them to Amazon S3. MediaConvert can decrypt files only when you use AWS Key Management Service (KMS) to encrypt the data key that you use to encrypt your content.',
  },
)

export const InputDenoiseFilterSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
  default: undefined,
})

export const StringMin14PatternS3XmlXMLHttpsXmlXMLSchema = t.String({
  pattern:
    '^((s3://(.*?)\\.(xml|XML))|(https?://(.*?)\\.(xml|XML)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
  minLength: 14,
})

export const InputFilterEnableSchema = t.UnionEnum(['AUTO', 'DISABLE', 'FORCE'], {
  description:
    'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
  default: undefined,
})

export const IntegerMin0Max5Schema = t.Integer({ minimum: 0, maximum: 5 })

export const StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema = t.String({
  pattern:
    '^((s3://(.*?)\\.(bmp|BMP|png|PNG|tga|TGA))|(https?://(.*?)\\.(bmp|BMP|png|PNG|tga|TGA)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
  minLength: 14,
})

export const IntegerMin0Max99Schema = t.Integer({ minimum: 0, maximum: 99 })

export const IntegerMin0Max100Schema = t.Integer({ minimum: 0, maximum: 100 })

export const StringPattern01D20305D205DSchema = t.String({
  pattern: '^((([0-1]\\d)|(2[0-3]))(:[0-5]\\d){2}([:;][0-5]\\d))$',
})

export const InsertableImageSchema = t.Object(
  {
    Duration: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    FadeIn: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    FadeOut: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    Height: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    ImageInserterInput: t.Optional(
      t.Intersect([
        StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema,
        t.Unknown(),
      ]),
    ),
    ImageX: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    ImageY: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    Layer: t.Optional(t.Intersect([IntegerMin0Max99Schema, t.Unknown()])),
    Opacity: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StringPattern01D20305D205DSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
  },
  {
    description:
      'These settings apply to a specific graphic overlay. You can include multiple overlays in your job.',
  },
)

export const ListOfInsertableImageSchema = t.Array(InsertableImageSchema)

export const IntegerMin100Max1000Schema = t.Integer({ minimum: 100, maximum: 1000 })

export const ImageInserterSchema = t.Object(
  {
    InsertableImages: t.Optional(t.Intersect([ListOfInsertableImageSchema, t.Unknown()])),
    SdrReferenceWhiteLevel: t.Optional(t.Intersect([IntegerMin100Max1000Schema, t.Unknown()])),
  },
  {
    description:
      'Use the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input or output individually. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/graphic-overlay.html. This setting is disabled by default.',
  },
)

export const StringPattern010920405090509092Schema = t.String({
  pattern: '^([01][0-9]|2[0-4]):[0-5][0-9]:[0-5][0-9][:;][0-9]{2}$',
})

export const InputClippingSchema = t.Object(
  {
    EndTimecode: t.Optional(t.Intersect([StringPattern010920405090509092Schema, t.Unknown()])),
    StartTimecode: t.Optional(t.Intersect([StringPattern010920405090509092Schema, t.Unknown()])),
  },
  {
    description:
      'To transcode only portions of your input, include one input clip for each part of your input that you want in your output. All input clips that you specify will be included in every output of the job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/assembling-multiple-inputs-and-input-clips.html.',
  },
)

export const ListOfInputClippingSchema = t.Array(InputClippingSchema)

export const InputScanTypeSchema = t.UnionEnum(['AUTO', 'PSF'], {
  description:
    "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
  default: undefined,
})

export const InputPsiControlSchema = t.UnionEnum(['IGNORE_PSI', 'USE_PSI'], {
  description:
    'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
  default: undefined,
})

export const StringPatternS3ASSETMAPXmlSchema = t.String({
  pattern: '^s3:\\/\\/.*\\/(ASSETMAP.xml)?$',
})

export const ListOfStringPatternS3ASSETMAPXmlSchema = t.Array(StringPatternS3ASSETMAPXmlSchema)

export const InputTimecodeSourceSchema = t.UnionEnum(['EMBEDDED', 'ZEROBASED', 'SPECIFIEDSTART'], {
  description:
    "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
  default: undefined,
})

export const StringMin11Max11Pattern01D20305D205DSchema = t.String({
  pattern: '^((([0-1]\\d)|(2[0-3]))(:[0-5]\\d){2}([:;][0-5]\\d))$',
  minLength: 11,
  maxLength: 11,
})

export const IntegerMin50Max86400000Schema = t.Integer({ minimum: 50, maximum: 86400000 })

export const InputVideoGeneratorSchema = t.Object(
  { Duration: t.Optional(t.Intersect([IntegerMin50Max86400000Schema, t.Unknown()])) },
  {
    description:
      'When you include Video generator, MediaConvert creates a video input with black frames. Use this setting if you do not have a video input or if you want to add black video frames before, or after, other inputs. You can specify Video generator, or you can specify an Input file, but you cannot specify both. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-generator.html',
  },
)

export const AlphaBehaviorSchema = t.UnionEnum(['DISCARD', 'REMAP_TO_LUMA'], {
  description:
    'Ignore this setting unless this input is a QuickTime animation with an alpha channel. Use this setting to create separate Key and Fill outputs. In each output, specify which part of the input MediaConvert uses. Leave this setting at the default value DISCARD to delete the alpha channel and preserve the video. Set it to REMAP_TO_LUMA to delete the video and map the alpha channel to the luma channel of your outputs.',
  default: undefined,
})

export const ColorSpaceSchema = t.UnionEnum(
  ['FOLLOW', 'REC_601', 'REC_709', 'HDR10', 'HLG_2020', 'P3DCI', 'P3D65_SDR', 'P3D65_HDR'],
  {
    description:
      "If your input video has accurate color space metadata, or if you don't know about color space: Keep the default value, Follow. MediaConvert will automatically detect your input color space. If your input video has metadata indicating the wrong color space, or has missing metadata: Specify the accurate color space here. If your input video is HDR 10 and the SMPTE ST 2086 Mastering Display Color Volume static metadata isn't present in your video stream, or if that metadata is present but not accurate: Choose Force HDR 10. Specify correct values in the input HDR 10 metadata settings. For more information about HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr. When you specify an input color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n * HDR 10: BT.2020, PQ, BT.2020 non-constant\n * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n * P3D65 (SDR): Display P3, sRGB, BT.709\n * P3D65 (HDR): Display P3, PQ, BT.709",
    default: undefined,
  },
)

export const ColorSpaceUsageSchema = t.UnionEnum(['FORCE', 'FALLBACK'], {
  description:
    "There are two sources for color metadata, the input file and the job input settings Color space (ColorSpace) and HDR master display information settings(Hdr10Metadata). The Color space usage setting determines which takes precedence. Choose Force (FORCE) to use color metadata from the input job settings. If you don't specify values for those settings, the service defaults to using metadata from your input. FALLBACK - Choose Fallback (FALLBACK) to use color metadata from the source when it is present. If there's no color metadata in your input file, the service defaults to using values you specify in the input settings.",
  default: undefined,
})

export const EmbeddedTimecodeOverrideSchema = t.UnionEnum(['NONE', 'USE_MDPM'], {
  description:
    'Set Embedded timecode override (embeddedTimecodeOverride) to Use MDPM (USE_MDPM) when your AVCHD input contains timecode tag data in the Modified Digital Video Pack Metadata (MDPM). When you do, we recommend you also set Timecode source (inputTimecodeSource) to Embedded (EMBEDDED). Leave Embedded timecode override blank, or set to None (NONE), when your input does not contain MDPM timecode.',
  default: undefined,
})

export const IntegerMin0Max50000Schema = t.Integer({ minimum: 0, maximum: 50000 })

export const IntegerMin0Max65535Schema = t.Integer({ minimum: 0, maximum: 65535 })

export const Hdr10MetadataSchema = t.Object(
  {
    BluePrimaryX: t.Optional(t.Intersect([IntegerMin0Max50000Schema, t.Unknown()])),
    BluePrimaryY: t.Optional(t.Intersect([IntegerMin0Max50000Schema, t.Unknown()])),
    GreenPrimaryX: t.Optional(t.Intersect([IntegerMin0Max50000Schema, t.Unknown()])),
    GreenPrimaryY: t.Optional(t.Intersect([IntegerMin0Max50000Schema, t.Unknown()])),
    MaxContentLightLevel: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    MaxFrameAverageLightLevel: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    MaxLuminance: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    MinLuminance: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    RedPrimaryX: t.Optional(t.Intersect([IntegerMin0Max50000Schema, t.Unknown()])),
    RedPrimaryY: t.Optional(t.Intersect([IntegerMin0Max50000Schema, t.Unknown()])),
    WhitePointX: t.Optional(t.Intersect([IntegerMin0Max50000Schema, t.Unknown()])),
    WhitePointY: t.Optional(t.Intersect([IntegerMin0Max50000Schema, t.Unknown()])),
  },
  {
    description:
      "Use these settings to specify static color calibration metadata, as defined by SMPTE ST 2086. These values don't affect the pixel values that are encoded in the video stream. They are intended to help the downstream video player display content in a way that reflects the intentions of the the content creator.",
  },
)

export const PadVideoSchema = t.UnionEnum(['DISABLED', 'BLACK'], {
  description:
    "Use this setting if your input has video and audio durations that don't align, and your output or player has strict alignment requirements. Examples: Input audio track has a delayed start. Input video track ends before audio ends. When you set Pad video (padVideo) to Black (BLACK), MediaConvert generates black video frames so that output video and audio durations match. Black video frames are added at the beginning or end, depending on your input. To keep the default behavior and not generate black video, set Pad video to Disabled (DISABLED) or leave blank.",
  default: undefined,
})

export const InputRotateSchema = t.UnionEnum(
  ['DEGREE_0', 'DEGREES_90', 'DEGREES_180', 'DEGREES_270', 'AUTO'],
  {
    description:
      "Use Rotate (InputRotate) to specify how the service rotates your video. You can choose automatic rotation or specify a rotation. You can specify a clockwise rotation of 0, 90, 180, or 270 degrees. If your input video container is .mov or .mp4 and your input has rotation metadata, you can choose Automatic to have the service rotate your video according to the rotation specified in the metadata. The rotation must be within one degree of 90, 180, or 270 degrees. If the rotation metadata specifies any other rotation, the service will default to no rotation. By default, the service does no rotation, even if your input video has rotation metadata. The service doesn't pass through rotation metadata.",
    default: undefined,
  },
)

export const InputSampleRangeSchema = t.UnionEnum(['FOLLOW', 'FULL_RANGE', 'LIMITED_RANGE'], {
  description:
    "If the sample range metadata in your input video is accurate, or if you don't know about sample range, keep the default value, Follow (FOLLOW), for this setting. When you do, the service automatically detects your input sample range. If your input video has metadata indicating the wrong sample range, specify the accurate sample range here. When you do, MediaConvert ignores any sample range information in the input metadata. Regardless of whether MediaConvert uses the input sample range or the sample range that you specify, MediaConvert uses the sample range for transcoding and also writes it to the output metadata.",
  default: undefined,
})

export const VideoSelectorSchema = t.Object(
  {
    AlphaBehavior: t.Optional(t.Intersect([AlphaBehaviorSchema, t.Unknown()])),
    ColorSpace: t.Optional(t.Intersect([ColorSpaceSchema, t.Unknown()])),
    ColorSpaceUsage: t.Optional(t.Intersect([ColorSpaceUsageSchema, t.Unknown()])),
    EmbeddedTimecodeOverride: t.Optional(
      t.Intersect([EmbeddedTimecodeOverrideSchema, t.Unknown()]),
    ),
    Hdr10Metadata: t.Optional(t.Intersect([Hdr10MetadataSchema, t.Unknown()])),
    PadVideo: t.Optional(t.Intersect([PadVideoSchema, t.Unknown()])),
    Pid: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ProgramNumber: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
    Rotate: t.Optional(t.Intersect([InputRotateSchema, t.Unknown()])),
    SampleRange: t.Optional(t.Intersect([InputSampleRangeSchema, t.Unknown()])),
  },
  {
    description:
      'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
  },
)

export const InputSchema = t.Object(
  {
    AudioSelectorGroups: t.Optional(t.Intersect([MapOfAudioSelectorGroupSchema, t.Unknown()])),
    AudioSelectors: t.Optional(t.Intersect([MapOfAudioSelectorSchema, t.Unknown()])),
    CaptionSelectors: t.Optional(t.Intersect([MapOfCaptionSelectorSchema, t.Unknown()])),
    Crop: t.Optional(t.Intersect([RectangleSchema, t.Unknown()])),
    DeblockFilter: t.Optional(t.Intersect([InputDeblockFilterSchema, t.Unknown()])),
    DecryptionSettings: t.Optional(t.Intersect([InputDecryptionSettingsSchema, t.Unknown()])),
    DenoiseFilter: t.Optional(t.Intersect([InputDenoiseFilterSchema, t.Unknown()])),
    DolbyVisionMetadataXml: t.Optional(
      t.Intersect([StringMin14PatternS3XmlXMLHttpsXmlXMLSchema, t.Unknown()]),
    ),
    FileInput: t.Optional(t.Intersect([StringPatternS3HttpsSchema, t.Unknown()])),
    FilterEnable: t.Optional(t.Intersect([InputFilterEnableSchema, t.Unknown()])),
    FilterStrength: t.Optional(t.Intersect([IntegerMin0Max5Schema, t.Unknown()])),
    ImageInserter: t.Optional(t.Intersect([ImageInserterSchema, t.Unknown()])),
    InputClippings: t.Optional(t.Intersect([ListOfInputClippingSchema, t.Unknown()])),
    InputScanType: t.Optional(t.Intersect([InputScanTypeSchema, t.Unknown()])),
    Position: t.Optional(t.Intersect([RectangleSchema, t.Unknown()])),
    ProgramNumber: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    PsiControl: t.Optional(t.Intersect([InputPsiControlSchema, t.Unknown()])),
    SupplementalImps: t.Optional(
      t.Intersect([ListOfStringPatternS3ASSETMAPXmlSchema, t.Unknown()]),
    ),
    TimecodeSource: t.Optional(t.Intersect([InputTimecodeSourceSchema, t.Unknown()])),
    TimecodeStart: t.Optional(
      t.Intersect([StringMin11Max11Pattern01D20305D205DSchema, t.Unknown()]),
    ),
    VideoGenerator: t.Optional(t.Intersect([InputVideoGeneratorSchema, t.Unknown()])),
    VideoSelector: t.Optional(t.Intersect([VideoSelectorSchema, t.Unknown()])),
  },
  {
    description:
      'Use inputs to define the source files used in your transcoding job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/specify-input-settings.html. You can use multiple video inputs to do input stitching. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/assembling-multiple-inputs-and-input-clips.html',
  },
)

export const ListOfInputSchema = t.Array(InputSchema)

export const StringMin1Max20Schema = t.String({ minLength: 1, maxLength: 20 })

export const StringMin1Max50PatternAZAZ09Schema = t.String({
  pattern: '^[a-zA-Z0-9_\\/_+=.@-]*$',
  minLength: 1,
  maxLength: 50,
})

export const StringMin1Max512PatternAZAZ09Schema = t.String({
  pattern: '^[a-zA-Z0-9_\\/_+=.@-]*$',
  minLength: 1,
  maxLength: 512,
})

export const DoubleMin0Schema = t.Number({ format: 'double' })

export const StringPatternHttpsKantarmediaComSchema = t.String({
  pattern: '^https:\\/\\/.*.kantarmedia.com$',
})

export const StringPatternS3Schema = t.String({ pattern: '^s3:\\/\\/' })

export const StringMin1Max50Schema = t.String({ minLength: 1, maxLength: 50 })

export const KantarWatermarkSettingsSchema = t.Object(
  {
    ChannelName: t.Optional(t.Intersect([StringMin1Max20Schema, t.Unknown()])),
    ContentReference: t.Optional(t.Intersect([StringMin1Max50PatternAZAZ09Schema, t.Unknown()])),
    CredentialsSecretName: t.Optional(
      t.Intersect([StringMin1Max512PatternAZAZ09Schema, t.Unknown()]),
    ),
    FileOffset: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    KantarLicenseId: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    KantarServerUrl: t.Optional(t.Intersect([StringPatternHttpsKantarmediaComSchema, t.Unknown()])),
    LogDestination: t.Optional(t.Intersect([StringPatternS3Schema, t.Unknown()])),
    Metadata3: t.Optional(t.Intersect([StringMin1Max50Schema, t.Unknown()])),
    Metadata4: t.Optional(t.Intersect([StringMin1Max50Schema, t.Unknown()])),
    Metadata5: t.Optional(t.Intersect([StringMin1Max50Schema, t.Unknown()])),
    Metadata6: t.Optional(t.Intersect([StringMin1Max50Schema, t.Unknown()])),
    Metadata7: t.Optional(t.Intersect([StringMin1Max50Schema, t.Unknown()])),
    Metadata8: t.Optional(t.Intersect([StringMin1Max50Schema, t.Unknown()])),
  },
  {
    description:
      'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
  },
)

export const IntegerMin1Max17895697Schema = t.Integer({ minimum: 1, maximum: 17895697 })

export const IntegerMin1Max2147483640Schema = t.Integer({ minimum: 1, maximum: 2147483640 })

export const MotionImageInsertionFramerateSchema = t.Object(
  {
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max17895697Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483640Schema, t.Unknown()])),
  },
  {
    description:
      "For motion overlays that don't have a built-in frame rate, specify the frame rate of the overlay in frames per second, as a fraction. For example, specify 24 fps as 24/1. The overlay frame rate doesn't need to match the frame rate of the underlying video.",
  },
)

export const StringMin14PatternS3Mov09PngHttpsMov09PngSchema = t.String({
  pattern:
    '^((s3://(.*)(\\.mov|[0-9]+\\.png))|(https?://(.*)(\\.mov|[0-9]+\\.png)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$',
  minLength: 14,
})

export const MotionImageInsertionModeSchema = t.UnionEnum(['MOV', 'PNG'], {
  description:
    'Choose the type of motion graphic asset that you are providing for your overlay. You can choose either a .mov file or a series of .png files.',
  default: undefined,
})

export const MotionImageInsertionOffsetSchema = t.Object(
  {
    ImageX: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    ImageY: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
  },
  {
    description:
      'Specify the offset between the upper-left corner of the video frame and the top left corner of the overlay.',
  },
)

export const MotionImagePlaybackSchema = t.UnionEnum(['ONCE', 'REPEAT'], {
  description: 'Specify whether your motion graphic overlay repeats on a loop or plays only once.',
  default: undefined,
})

export const MotionImageInserterSchema = t.Object(
  {
    Framerate: t.Optional(t.Intersect([MotionImageInsertionFramerateSchema, t.Unknown()])),
    Input: t.Optional(t.Intersect([StringMin14PatternS3Mov09PngHttpsMov09PngSchema, t.Unknown()])),
    InsertionMode: t.Optional(t.Intersect([MotionImageInsertionModeSchema, t.Unknown()])),
    Offset: t.Optional(t.Intersect([MotionImageInsertionOffsetSchema, t.Unknown()])),
    Playback: t.Optional(t.Intersect([MotionImagePlaybackSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StringMin11Max11Pattern01D20305D205DSchema, t.Unknown()])),
  },
  {
    description:
      'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
  },
)

export const IntegerMin0Max0Schema = t.Integer({ minimum: 0, maximum: 0 })

export const NielsenConfigurationSchema = t.Object(
  {
    BreakoutCode: t.Optional(t.Intersect([IntegerMin0Max0Schema, t.Unknown()])),
    DistributorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
  },
)

export const NielsenActiveWatermarkProcessTypeSchema = t.UnionEnum(
  ['NAES2_AND_NW', 'CBET', 'NAES2_AND_NW_AND_CBET'],
  {
    description:
      'Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and NW (NAES2_AND_NW), you must provide a value for the setting SID (sourceId). When you choose CBET (CBET), you must provide a value for the setting CSID (cbetSourceId). When you choose NAES 2, NW, and CBET (NAES2_AND_NW_AND_CBET), you must provide values for both of these settings.',
    default: undefined,
  },
)

export const StringPattern0xAFaF0908190908Schema = t.String({
  pattern: '(^0x[A-Fa-f0-9]{0,8}$|^[1-9][0-9]{0,8}$)',
})

export const IntegerMin0Max65534Schema = t.Integer({ minimum: 0, maximum: 65534 })

export const NielsenSourceWatermarkStatusTypeSchema = t.UnionEnum(['CLEAN', 'WATERMARKED'], {
  description:
    "Required. Specify whether your source content already contains Nielsen non-linear watermarks. When you set this value to Watermarked (WATERMARKED), the service fails the job. Nielsen requires that you add non-linear watermarking to only clean content that doesn't already have non-linear Nielsen watermarks.",
  default: undefined,
})

export const StringPatternHttpsSchema = t.String({ pattern: '^https:\\/\\/' })

export const NielsenUniqueTicPerAudioTrackTypeSchema = t.UnionEnum(
  ['RESERVE_UNIQUE_TICS_PER_TRACK', 'SAME_TICS_PER_TRACK'],
  {
    description:
      'To create assets that have the same TIC values in each audio track, keep the default value Share TICs (SAME_TICS_PER_TRACK). To create assets that have unique TIC values for each audio track, choose Use unique TICs (RESERVE_UNIQUE_TICS_PER_TRACK).',
    default: undefined,
  },
)

export const NielsenNonLinearWatermarkSettingsSchema = t.Object(
  {
    ActiveWatermarkProcess: t.Optional(
      t.Intersect([NielsenActiveWatermarkProcessTypeSchema, t.Unknown()]),
    ),
    AdiFilename: t.Optional(t.Intersect([StringPatternS3Schema, t.Unknown()])),
    AssetId: t.Optional(t.Intersect([StringMin1Max20Schema, t.Unknown()])),
    AssetName: t.Optional(t.Intersect([StringMin1Max50Schema, t.Unknown()])),
    CbetSourceId: t.Optional(t.Intersect([StringPattern0xAFaF0908190908Schema, t.Unknown()])),
    EpisodeId: t.Optional(t.Intersect([StringMin1Max20Schema, t.Unknown()])),
    MetadataDestination: t.Optional(t.Intersect([StringPatternS3Schema, t.Unknown()])),
    SourceId: t.Optional(t.Intersect([IntegerMin0Max65534Schema, t.Unknown()])),
    SourceWatermarkStatus: t.Optional(
      t.Intersect([NielsenSourceWatermarkStatusTypeSchema, t.Unknown()]),
    ),
    TicServerUrl: t.Optional(t.Intersect([StringPatternHttpsSchema, t.Unknown()])),
    UniqueTicPerAudioTrack: t.Optional(
      t.Intersect([NielsenUniqueTicPerAudioTrackTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
  },
)

export const IntegerMin100000Max100000000Schema = t.Integer({ minimum: 100000, maximum: 100000000 })

export const IntegerMin3Max15Schema = t.Integer({ minimum: 3, maximum: 15 })

export const IntegerMin32Max8192Schema = t.Integer({ minimum: 32, maximum: 8192 })

export const RequiredFlagSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description: 'Set to ENABLED to force a rendition to be included.',
  default: undefined,
})

export const AllowedRenditionSizeSchema = t.Object(
  {
    Height: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
    Required: t.Optional(t.Intersect([RequiredFlagSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
  },
  {
    description:
      'Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
  },
)

export const ListOfAllowedRenditionSizeSchema = t.Array(AllowedRenditionSizeSchema)

export const ForceIncludeRenditionSizeSchema = t.Object(
  {
    Height: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
  },
  {
    description:
      'Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting.',
  },
)

export const ListOfForceIncludeRenditionSizeSchema = t.Array(ForceIncludeRenditionSizeSchema)

export const MinBottomRenditionSizeSchema = t.Object(
  {
    Height: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
  },
  {
    description:
      'Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size.',
  },
)

export const MinTopRenditionSizeSchema = t.Object(
  {
    Height: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
  },
  {
    description:
      'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution.',
  },
)

export const RuleTypeSchema = t.UnionEnum(
  [
    'MIN_TOP_RENDITION_SIZE',
    'MIN_BOTTOM_RENDITION_SIZE',
    'FORCE_INCLUDE_RENDITIONS',
    'ALLOWED_RENDITIONS',
  ],
  {
    description:
      'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution. Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size. Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting. Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * (Required) The number of resolutions that you specify must be equal to, or greater than, the Max renditions setting. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
    default: undefined,
  },
)

export const AutomatedAbrRuleSchema = t.Object(
  {
    AllowedRenditions: t.Optional(t.Intersect([ListOfAllowedRenditionSizeSchema, t.Unknown()])),
    ForceIncludeRenditions: t.Optional(
      t.Intersect([ListOfForceIncludeRenditionSizeSchema, t.Unknown()]),
    ),
    MinBottomRenditionSize: t.Optional(t.Intersect([MinBottomRenditionSizeSchema, t.Unknown()])),
    MinTopRenditionSize: t.Optional(t.Intersect([MinTopRenditionSizeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RuleTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Specify one or more Automated ABR rule types. Note: Force include and Allowed renditions are mutually exclusive.',
  },
)

export const ListOfAutomatedAbrRuleSchema = t.Array(AutomatedAbrRuleSchema)

export const AutomatedAbrSettingsSchema = t.Object(
  {
    MaxAbrBitrate: t.Optional(t.Intersect([IntegerMin100000Max100000000Schema, t.Unknown()])),
    MaxRenditions: t.Optional(t.Intersect([IntegerMin3Max15Schema, t.Unknown()])),
    MinAbrBitrate: t.Optional(t.Intersect([IntegerMin100000Max100000000Schema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([ListOfAutomatedAbrRuleSchema, t.Unknown()])),
  },
  {
    description:
      'Use automated ABR to have MediaConvert set up the renditions in your ABR package for you automatically, based on characteristics of your input video. This feature optimizes video quality while minimizing the overall size of your ABR package.',
  },
)

export const AutomatedEncodingSettingsSchema = t.Object(
  { AbrSettings: t.Optional(t.Intersect([AutomatedAbrSettingsSchema, t.Unknown()])) },
  {
    description:
      'Use automated encoding to have MediaConvert choose your encoding settings for you, based on characteristics of your input video.',
  },
)

export const CmafAdditionalManifestSchema = t.Object(
  {
    ManifestNameModifier: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
    SelectedOutputs: t.Optional(t.Intersect([ListOfStringMin1Schema, t.Unknown()])),
  },
  {
    description:
      'Specify the details for each pair of HLS and DASH additional manifests that you want the service to generate for this CMAF output group. Each pair of manifests can reference a different subset of outputs in the group.',
  },
)

export const ListOfCmafAdditionalManifestSchema = t.Array(CmafAdditionalManifestSchema)

export const CmafClientCacheSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
  default: undefined,
})

export const CmafCodecSpecificationSchema = t.UnionEnum(['RFC_6381', 'RFC_4281'], {
  description:
    'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
  default: undefined,
})

export const DashManifestStyleSchema = t.UnionEnum(['BASIC', 'COMPACT', 'DISTINCT'], {
  description:
    'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
  default: undefined,
})

export const S3ObjectCannedAclSchema = t.UnionEnum(
  ['PUBLIC_READ', 'AUTHENTICATED_READ', 'BUCKET_OWNER_READ', 'BUCKET_OWNER_FULL_CONTROL'],
  {
    description: 'Choose an Amazon S3 canned ACL for MediaConvert to apply to this output.',
    default: undefined,
  },
)

export const S3DestinationAccessControlSchema = t.Object(
  { CannedAcl: t.Optional(t.Intersect([S3ObjectCannedAclSchema, t.Unknown()])) },
  {
    description:
      "Optional. Have MediaConvert automatically apply Amazon S3 access control for the outputs in this output group. When you don't use this setting, S3 automatically applies the default access control list PRIVATE.",
  },
)

export const S3ServerSideEncryptionTypeSchema = t.UnionEnum(
  ['SERVER_SIDE_ENCRYPTION_S3', 'SERVER_SIDE_ENCRYPTION_KMS'],
  {
    description:
      'Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS also encrypts the data keys themselves, using a customer master key (CMK), and then stores the encrypted data keys alongside your encrypted content. Use this setting to specify which AWS service manages the CMK. For simplest set up, choose Amazon S3 (SERVER_SIDE_ENCRYPTION_S3). If you want your master key to be managed by AWS Key Management Service (KMS), choose AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). By default, when you choose AWS KMS, KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt your data keys. You can optionally choose to specify a different, customer managed CMK. Do so by specifying the Amazon Resource Name (ARN) of the key for the setting KMS ARN (kmsKeyArn).',
    default: undefined,
  },
)

export const StringPatternAZaZ0902Schema = t.String({ pattern: '^[A-Za-z0-9+\\/]+={0,2}$' })

export const StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema =
  t.String({
    pattern:
      '^arn:aws(-us-gov|-cn)?:kms:[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}:\\d{12}:key/([a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|mrk-[a-fA-F0-9]{32})$',
  })

export const S3EncryptionSettingsSchema = t.Object(
  {
    EncryptionType: t.Optional(t.Intersect([S3ServerSideEncryptionTypeSchema, t.Unknown()])),
    KmsEncryptionContext: t.Optional(t.Intersect([StringPatternAZaZ0902Schema, t.Unknown()])),
    KmsKeyArn: t.Optional(
      t.Intersect([
        StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema,
        t.Unknown(),
      ]),
    ),
  },
  {
    description:
      'Settings for how your job outputs are encrypted as they are uploaded to Amazon S3.',
  },
)

export const S3DestinationSettingsSchema = t.Object(
  {
    AccessControl: t.Optional(t.Intersect([S3DestinationAccessControlSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([S3EncryptionSettingsSchema, t.Unknown()])),
  },
  { description: 'Settings associated with S3 destination' },
)

export const DestinationSettingsSchema = t.Object(
  { S3Settings: t.Optional(t.Intersect([S3DestinationSettingsSchema, t.Unknown()])) },
  {
    description:
      'Settings associated with the destination. Will vary based on the type of destination',
  },
)

export const StringMin32Max32Pattern09aFAF32Schema = t.String({
  pattern: '^[0-9a-fA-F]{32}$',
  minLength: 32,
  maxLength: 32,
})

export const CmafEncryptionTypeSchema = t.UnionEnum(['SAMPLE_AES', 'AES_CTR'], {
  description:
    'Specify the encryption scheme that you want the service to use when encrypting your CMAF segments. Choose AES-CBC subsample (SAMPLE-AES) or AES_CTR (AES-CTR).',
  default: undefined,
})

export const CmafInitializationVectorInManifestSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    'When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption initialization vector in the HLS and DASH manifests.',
  default: undefined,
})

export const StringPatternArnAwsUsGovAcmSchema = t.String({ pattern: '^arn:aws(-us-gov)?:acm:' })

export const StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = t.Array(
  StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
)

export const StringPatternWSchema = t.String({ pattern: '^[\\w-]+$' })

export const SpekeKeyProviderCmafSchema = t.Object(
  {
    CertificateArn: t.Optional(t.Intersect([StringPatternArnAwsUsGovAcmSchema, t.Unknown()])),
    DashSignaledSystemIds: t.Optional(
      t.Intersect([
        ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
        t.Unknown(),
      ]),
    ),
    HlsSignaledSystemIds: t.Optional(
      t.Intersect([
        ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
        t.Unknown(),
      ]),
    ),
    ResourceId: t.Optional(t.Intersect([StringPatternWSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringPatternHttpsSchema, t.Unknown()])),
  },
  {
    description:
      'If your output group type is CMAF, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is HLS, DASH, or Microsoft Smooth, use the SpekeKeyProvider settings instead.',
  },
)

export const StringPatternIdentityAZaZ26AZaZ09163Schema = t.String({
  pattern: '^(identity|[A-Za-z]{2,6}(\\.[A-Za-z0-9-]{1,63})+)$',
})

export const StringPatternDDSchema = t.String({ pattern: '^(\\d+(\\/\\d+)*)$' })

export const StringPatternAZaZ0932Schema = t.String({ pattern: '^[A-Za-z0-9]{32}$' })

export const StaticKeyProviderSchema = t.Object(
  {
    KeyFormat: t.Optional(t.Intersect([StringPatternIdentityAZaZ26AZaZ09163Schema, t.Unknown()])),
    KeyFormatVersions: t.Optional(t.Intersect([StringPatternDDSchema, t.Unknown()])),
    StaticKeyValue: t.Optional(t.Intersect([StringPatternAZaZ0932Schema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Use these settings to set up encryption with a static key provider.' },
)

export const CmafKeyProviderTypeSchema = t.UnionEnum(['SPEKE', 'STATIC_KEY'], {
  description:
    'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
  default: undefined,
})

export const CmafEncryptionSettingsSchema = t.Object(
  {
    ConstantInitializationVector: t.Optional(
      t.Intersect([StringMin32Max32Pattern09aFAF32Schema, t.Unknown()]),
    ),
    EncryptionMethod: t.Optional(t.Intersect([CmafEncryptionTypeSchema, t.Unknown()])),
    InitializationVectorInManifest: t.Optional(
      t.Intersect([CmafInitializationVectorInManifestSchema, t.Unknown()]),
    ),
    SpekeKeyProvider: t.Optional(t.Intersect([SpekeKeyProviderCmafSchema, t.Unknown()])),
    StaticKeyProvider: t.Optional(t.Intersect([StaticKeyProviderSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CmafKeyProviderTypeSchema, t.Unknown()])),
  },
  { description: 'Settings for CMAF encryption' },
)

export const CmafImageBasedTrickPlaySchema = t.UnionEnum(
  ['NONE', 'THUMBNAIL', 'THUMBNAIL_AND_FULLFRAME', 'ADVANCED'],
  {
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. When you enable Write HLS manifest (WriteHlsManifest), MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. When you enable Write DASH manifest (WriteDashManifest), MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
    default: undefined,
  },
)

export const CmafIntervalCadenceSchema = t.UnionEnum(['FOLLOW_IFRAME', 'FOLLOW_CUSTOM'], {
  description:
    'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  default: undefined,
})

export const IntegerMin2Max4096Schema = t.Integer({ minimum: 2, maximum: 4096 })

export const DoubleMin0Max2147483647Schema = t.Number({ format: 'double' })

export const IntegerMin8Max4096Schema = t.Integer({ minimum: 8, maximum: 4096 })

export const IntegerMin1Max2048Schema = t.Integer({ minimum: 1, maximum: 2048 })

export const IntegerMin1Max512Schema = t.Integer({ minimum: 1, maximum: 512 })

export const CmafImageBasedTrickPlaySettingsSchema = t.Object(
  {
    IntervalCadence: t.Optional(t.Intersect([CmafIntervalCadenceSchema, t.Unknown()])),
    ThumbnailHeight: t.Optional(t.Intersect([IntegerMin2Max4096Schema, t.Unknown()])),
    ThumbnailInterval: t.Optional(t.Intersect([DoubleMin0Max2147483647Schema, t.Unknown()])),
    ThumbnailWidth: t.Optional(t.Intersect([IntegerMin8Max4096Schema, t.Unknown()])),
    TileHeight: t.Optional(t.Intersect([IntegerMin1Max2048Schema, t.Unknown()])),
    TileWidth: t.Optional(t.Intersect([IntegerMin1Max512Schema, t.Unknown()])),
  },
  { description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED' },
)

export const CmafManifestCompressionSchema = t.UnionEnum(['GZIP', 'NONE'], {
  description: 'When set to GZIP, compresses HLS playlist.',
  default: undefined,
})

export const CmafManifestDurationFormatSchema = t.UnionEnum(['FLOATING_POINT', 'INTEGER'], {
  description:
    'Indicates whether the output manifest should use floating point values for segment duration.',
  default: undefined,
})

export const CmafMpdManifestBandwidthTypeSchema = t.UnionEnum(['AVERAGE', 'MAX'], {
  description:
    'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
  default: undefined,
})

export const CmafMpdProfileSchema = t.UnionEnum(['MAIN_PROFILE', 'ON_DEMAND_PROFILE'], {
  description:
    'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
  default: undefined,
})

export const CmafPtsOffsetHandlingForBFramesSchema = t.UnionEnum(
  ['ZERO_BASED', 'MATCH_INITIAL_PTS'],
  {
    description:
      "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
    default: undefined,
  },
)

export const CmafSegmentControlSchema = t.UnionEnum(['SINGLE_FILE', 'SEGMENTED_FILES'], {
  description:
    'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
  default: undefined,
})

export const CmafSegmentLengthControlSchema = t.UnionEnum(['EXACT', 'GOP_MULTIPLE'], {
  description:
    'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  default: undefined,
})

export const CmafStreamInfResolutionSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
  default: undefined,
})

export const CmafTargetDurationCompatibilityModeSchema = t.UnionEnum(['LEGACY', 'SPEC_COMPLIANT'], {
  description:
    'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
  default: undefined,
})

export const CmafVideoCompositionOffsetsSchema = t.UnionEnum(['SIGNED', 'UNSIGNED'], {
  description:
    'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
  default: undefined,
})

export const CmafWriteDASHManifestSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'When set to ENABLED, a DASH MPD manifest will be generated for this output.',
  default: undefined,
})

export const CmafWriteHLSManifestSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'When set to ENABLED, an Apple HLS manifest will be generated for this output.',
  default: undefined,
})

export const CmafWriteSegmentTimelineInRepresentationSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    "When you enable Precise segment duration in DASH manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
  default: undefined,
})

export const CmafGroupSettingsSchema = t.Object(
  {
    AdditionalManifests: t.Optional(t.Intersect([ListOfCmafAdditionalManifestSchema, t.Unknown()])),
    BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientCache: t.Optional(t.Intersect([CmafClientCacheSchema, t.Unknown()])),
    CodecSpecification: t.Optional(t.Intersect([CmafCodecSpecificationSchema, t.Unknown()])),
    DashManifestStyle: t.Optional(t.Intersect([DashManifestStyleSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringPatternS3Schema, t.Unknown()])),
    DestinationSettings: t.Optional(t.Intersect([DestinationSettingsSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([CmafEncryptionSettingsSchema, t.Unknown()])),
    FragmentLength: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ImageBasedTrickPlay: t.Optional(t.Intersect([CmafImageBasedTrickPlaySchema, t.Unknown()])),
    ImageBasedTrickPlaySettings: t.Optional(
      t.Intersect([CmafImageBasedTrickPlaySettingsSchema, t.Unknown()]),
    ),
    ManifestCompression: t.Optional(t.Intersect([CmafManifestCompressionSchema, t.Unknown()])),
    ManifestDurationFormat: t.Optional(
      t.Intersect([CmafManifestDurationFormatSchema, t.Unknown()]),
    ),
    MinBufferTime: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    MinFinalSegmentLength: t.Optional(t.Intersect([DoubleMin0Max2147483647Schema, t.Unknown()])),
    MpdManifestBandwidthType: t.Optional(
      t.Intersect([CmafMpdManifestBandwidthTypeSchema, t.Unknown()]),
    ),
    MpdProfile: t.Optional(t.Intersect([CmafMpdProfileSchema, t.Unknown()])),
    PtsOffsetHandlingForBFrames: t.Optional(
      t.Intersect([CmafPtsOffsetHandlingForBFramesSchema, t.Unknown()]),
    ),
    SegmentControl: t.Optional(t.Intersect([CmafSegmentControlSchema, t.Unknown()])),
    SegmentLength: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    SegmentLengthControl: t.Optional(t.Intersect([CmafSegmentLengthControlSchema, t.Unknown()])),
    StreamInfResolution: t.Optional(t.Intersect([CmafStreamInfResolutionSchema, t.Unknown()])),
    TargetDurationCompatibilityMode: t.Optional(
      t.Intersect([CmafTargetDurationCompatibilityModeSchema, t.Unknown()]),
    ),
    VideoCompositionOffsets: t.Optional(
      t.Intersect([CmafVideoCompositionOffsetsSchema, t.Unknown()]),
    ),
    WriteDashManifest: t.Optional(t.Intersect([CmafWriteDASHManifestSchema, t.Unknown()])),
    WriteHlsManifest: t.Optional(t.Intersect([CmafWriteHLSManifestSchema, t.Unknown()])),
    WriteSegmentTimelineInRepresentation: t.Optional(
      t.Intersect([CmafWriteSegmentTimelineInRepresentationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Settings related to your CMAF output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to CMAF_GROUP_SETTINGS.',
  },
)

export const DashAdditionalManifestSchema = t.Object(
  {
    ManifestNameModifier: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
    SelectedOutputs: t.Optional(t.Intersect([ListOfStringMin1Schema, t.Unknown()])),
  },
  {
    description:
      'Specify the details for each additional DASH manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  },
)

export const ListOfDashAdditionalManifestSchema = t.Array(DashAdditionalManifestSchema)

export const DashIsoGroupAudioChannelConfigSchemeIdUriSchema = t.UnionEnum(
  ['MPEG_CHANNEL_CONFIGURATION', 'DOLBY_CHANNEL_CONFIGURATION'],
  {
    description:
      'Use this setting only when your audio codec is a Dolby one (AC3, EAC3, or Atmos) and your downstream workflow requires that your DASH manifest use the Dolby channel configuration tag, rather than the MPEG one. For example, you might need to use this to make dynamic ad insertion work. Specify which audio channel configuration scheme ID URI MediaConvert writes in your DASH manifest. Keep the default value, MPEG channel configuration (MPEG_CHANNEL_CONFIGURATION), to have MediaConvert write this: urn:mpeg:mpegB:cicp:ChannelConfiguration. Choose Dolby channel configuration (DOLBY_CHANNEL_CONFIGURATION) to have MediaConvert write this instead: tag:dolby.com,2014:dash:audio_channel_configuration:2011.',
    default: undefined,
  },
)

export const DashIsoPlaybackDeviceCompatibilitySchema = t.UnionEnum(
  ['CENC_V1', 'UNENCRYPTED_SEI'],
  {
    description:
      'This setting can improve the compatibility of your output with video players on obsolete devices. It applies only to DASH H.264 outputs with DRM encryption. Choose Unencrypted SEI (UNENCRYPTED_SEI) only to correct problems with playback on older devices. Otherwise, keep the default setting CENC v1 (CENC_V1). If you choose Unencrypted SEI, for that output, the service will exclude the access unit delimiter and will leave the SEI NAL units unencrypted.',
    default: undefined,
  },
)

export const StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = t.Array(
  StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
)

export const SpekeKeyProviderSchema = t.Object(
  {
    CertificateArn: t.Optional(t.Intersect([StringPatternArnAwsUsGovAcmSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SystemIds: t.Optional(
      t.Intersect([ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema, t.Unknown()]),
    ),
    Url: t.Optional(t.Intersect([StringPatternHttpsSchema, t.Unknown()])),
  },
  {
    description:
      'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
  },
)

export const DashIsoEncryptionSettingsSchema = t.Object(
  {
    PlaybackDeviceCompatibility: t.Optional(
      t.Intersect([DashIsoPlaybackDeviceCompatibilitySchema, t.Unknown()]),
    ),
    SpekeKeyProvider: t.Optional(t.Intersect([SpekeKeyProviderSchema, t.Unknown()])),
  },
  { description: 'Specifies DRM settings for DASH outputs.' },
)

export const DashIsoHbbtvComplianceSchema = t.UnionEnum(['HBBTV_1_5', 'NONE'], {
  description: 'Supports HbbTV specification as indicated',
  default: undefined,
})

export const DashIsoImageBasedTrickPlaySchema = t.UnionEnum(
  ['NONE', 'THUMBNAIL', 'THUMBNAIL_AND_FULLFRAME', 'ADVANCED'],
  {
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
    default: undefined,
  },
)

export const DashIsoIntervalCadenceSchema = t.UnionEnum(['FOLLOW_IFRAME', 'FOLLOW_CUSTOM'], {
  description:
    'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  default: undefined,
})

export const IntegerMin1Max4096Schema = t.Integer({ minimum: 1, maximum: 4096 })

export const DashIsoImageBasedTrickPlaySettingsSchema = t.Object(
  {
    IntervalCadence: t.Optional(t.Intersect([DashIsoIntervalCadenceSchema, t.Unknown()])),
    ThumbnailHeight: t.Optional(t.Intersect([IntegerMin1Max4096Schema, t.Unknown()])),
    ThumbnailInterval: t.Optional(t.Intersect([DoubleMin0Max2147483647Schema, t.Unknown()])),
    ThumbnailWidth: t.Optional(t.Intersect([IntegerMin8Max4096Schema, t.Unknown()])),
    TileHeight: t.Optional(t.Intersect([IntegerMin1Max2048Schema, t.Unknown()])),
    TileWidth: t.Optional(t.Intersect([IntegerMin1Max512Schema, t.Unknown()])),
  },
  { description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED' },
)

export const DashIsoMpdManifestBandwidthTypeSchema = t.UnionEnum(['AVERAGE', 'MAX'], {
  description:
    'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
  default: undefined,
})

export const DashIsoMpdProfileSchema = t.UnionEnum(['MAIN_PROFILE', 'ON_DEMAND_PROFILE'], {
  description:
    'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
  default: undefined,
})

export const DashIsoPtsOffsetHandlingForBFramesSchema = t.UnionEnum(
  ['ZERO_BASED', 'MATCH_INITIAL_PTS'],
  {
    description:
      "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
    default: undefined,
  },
)

export const DashIsoSegmentControlSchema = t.UnionEnum(['SINGLE_FILE', 'SEGMENTED_FILES'], {
  description:
    'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
  default: undefined,
})

export const DashIsoSegmentLengthControlSchema = t.UnionEnum(['EXACT', 'GOP_MULTIPLE'], {
  description:
    'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  default: undefined,
})

export const DashIsoVideoCompositionOffsetsSchema = t.UnionEnum(['SIGNED', 'UNSIGNED'], {
  description:
    'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
  default: undefined,
})

export const DashIsoWriteSegmentTimelineInRepresentationSchema = t.UnionEnum(
  ['ENABLED', 'DISABLED'],
  {
    description:
      "When you enable Precise segment duration in manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
    default: undefined,
  },
)

export const DashIsoGroupSettingsSchema = t.Object(
  {
    AdditionalManifests: t.Optional(t.Intersect([ListOfDashAdditionalManifestSchema, t.Unknown()])),
    AudioChannelConfigSchemeIdUri: t.Optional(
      t.Intersect([DashIsoGroupAudioChannelConfigSchemeIdUriSchema, t.Unknown()]),
    ),
    BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DashManifestStyle: t.Optional(t.Intersect([DashManifestStyleSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringPatternS3Schema, t.Unknown()])),
    DestinationSettings: t.Optional(t.Intersect([DestinationSettingsSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([DashIsoEncryptionSettingsSchema, t.Unknown()])),
    FragmentLength: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    HbbtvCompliance: t.Optional(t.Intersect([DashIsoHbbtvComplianceSchema, t.Unknown()])),
    ImageBasedTrickPlay: t.Optional(t.Intersect([DashIsoImageBasedTrickPlaySchema, t.Unknown()])),
    ImageBasedTrickPlaySettings: t.Optional(
      t.Intersect([DashIsoImageBasedTrickPlaySettingsSchema, t.Unknown()]),
    ),
    MinBufferTime: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    MinFinalSegmentLength: t.Optional(t.Intersect([DoubleMin0Max2147483647Schema, t.Unknown()])),
    MpdManifestBandwidthType: t.Optional(
      t.Intersect([DashIsoMpdManifestBandwidthTypeSchema, t.Unknown()]),
    ),
    MpdProfile: t.Optional(t.Intersect([DashIsoMpdProfileSchema, t.Unknown()])),
    PtsOffsetHandlingForBFrames: t.Optional(
      t.Intersect([DashIsoPtsOffsetHandlingForBFramesSchema, t.Unknown()]),
    ),
    SegmentControl: t.Optional(t.Intersect([DashIsoSegmentControlSchema, t.Unknown()])),
    SegmentLength: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    SegmentLengthControl: t.Optional(t.Intersect([DashIsoSegmentLengthControlSchema, t.Unknown()])),
    VideoCompositionOffsets: t.Optional(
      t.Intersect([DashIsoVideoCompositionOffsetsSchema, t.Unknown()]),
    ),
    WriteSegmentTimelineInRepresentation: t.Optional(
      t.Intersect([DashIsoWriteSegmentTimelineInRepresentationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Settings related to your DASH output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to DASH_ISO_GROUP_SETTINGS.',
  },
)

export const FileGroupSettingsSchema = t.Object(
  {
    Destination: t.Optional(t.Intersect([StringPatternS3Schema, t.Unknown()])),
    DestinationSettings: t.Optional(t.Intersect([DestinationSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Settings related to your File output group. MediaConvert uses this group of settings to generate a single standalone file, rather than a streaming package. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to FILE_GROUP_SETTINGS.',
  },
)

export const HlsAdMarkersSchema = t.UnionEnum(['ELEMENTAL', 'ELEMENTAL_SCTE35'], {
  description: 'Ad marker for Apple HLS manifest.',
  default: undefined,
})

export const ListOfHlsAdMarkersSchema = t.Array(HlsAdMarkersSchema)

export const HlsAdditionalManifestSchema = t.Object(
  {
    ManifestNameModifier: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
    SelectedOutputs: t.Optional(t.Intersect([ListOfStringMin1Schema, t.Unknown()])),
  },
  {
    description:
      'Specify the details for each additional HLS manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  },
)

export const ListOfHlsAdditionalManifestSchema = t.Array(HlsAdditionalManifestSchema)

export const HlsAudioOnlyHeaderSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    'Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter playback issues. Keep the default value, Include (INCLUDE), to output audio-only headers. Choose Exclude (EXCLUDE) to remove the audio-only headers from your audio segments.',
  default: undefined,
})

export const HlsCaptionLanguageMappingSchema = t.Object(
  {
    CaptionChannel: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
    CustomLanguageCode: t.Optional(t.Intersect([StringMin3Max3PatternAZaZ3Schema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LanguageDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Caption Language Mapping' },
)

export const ListOfHlsCaptionLanguageMappingSchema = t.Array(HlsCaptionLanguageMappingSchema)

export const HlsCaptionLanguageSettingSchema = t.UnionEnum(['INSERT', 'OMIT', 'NONE'], {
  description:
    'Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in the manifest. Omit: Omit any CLOSED-CAPTIONS line from the manifest.',
  default: undefined,
})

export const HlsCaptionSegmentLengthControlSchema = t.UnionEnum(['LARGE_SEGMENTS', 'MATCH_VIDEO'], {
  description:
    'Set Caption segment length control (CaptionSegmentLengthControl) to Match video (MATCH_VIDEO) to create caption segments that align with the video segments from the first video output in this output group. For example, if the video segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default setting, Large segments (LARGE_SEGMENTS) to create caption segments that are 300 seconds long.',
  default: undefined,
})

export const HlsClientCacheSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
  default: undefined,
})

export const HlsCodecSpecificationSchema = t.UnionEnum(['RFC_6381', 'RFC_4281'], {
  description:
    'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
  default: undefined,
})

export const HlsDirectoryStructureSchema = t.UnionEnum(
  ['SINGLE_DIRECTORY', 'SUBDIRECTORY_PER_STREAM'],
  {
    description: 'Indicates whether segments should be placed in subdirectories.',
    default: undefined,
  },
)

export const HlsEncryptionTypeSchema = t.UnionEnum(['AES128', 'SAMPLE_AES'], {
  description:
    "Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting 'Disabled' in the web interface also disables encryption.",
  default: undefined,
})

export const HlsInitializationVectorInManifestSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    'The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise Initialization Vector is not in the manifest.',
  default: undefined,
})

export const HlsOfflineEncryptedSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This allows for offline Apple HLS FairPlay content protection.',
  default: undefined,
})

export const HlsKeyProviderTypeSchema = t.UnionEnum(['SPEKE', 'STATIC_KEY'], {
  description:
    'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
  default: undefined,
})

export const HlsEncryptionSettingsSchema = t.Object(
  {
    ConstantInitializationVector: t.Optional(
      t.Intersect([StringMin32Max32Pattern09aFAF32Schema, t.Unknown()]),
    ),
    EncryptionMethod: t.Optional(t.Intersect([HlsEncryptionTypeSchema, t.Unknown()])),
    InitializationVectorInManifest: t.Optional(
      t.Intersect([HlsInitializationVectorInManifestSchema, t.Unknown()]),
    ),
    OfflineEncrypted: t.Optional(t.Intersect([HlsOfflineEncryptedSchema, t.Unknown()])),
    SpekeKeyProvider: t.Optional(t.Intersect([SpekeKeyProviderSchema, t.Unknown()])),
    StaticKeyProvider: t.Optional(t.Intersect([StaticKeyProviderSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([HlsKeyProviderTypeSchema, t.Unknown()])),
  },
  { description: 'Settings for HLS encryption' },
)

export const HlsImageBasedTrickPlaySchema = t.UnionEnum(
  ['NONE', 'THUMBNAIL', 'THUMBNAIL_AND_FULLFRAME', 'ADVANCED'],
  {
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
    default: undefined,
  },
)

export const HlsIntervalCadenceSchema = t.UnionEnum(['FOLLOW_IFRAME', 'FOLLOW_CUSTOM'], {
  description:
    'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  default: undefined,
})

export const HlsImageBasedTrickPlaySettingsSchema = t.Object(
  {
    IntervalCadence: t.Optional(t.Intersect([HlsIntervalCadenceSchema, t.Unknown()])),
    ThumbnailHeight: t.Optional(t.Intersect([IntegerMin2Max4096Schema, t.Unknown()])),
    ThumbnailInterval: t.Optional(t.Intersect([DoubleMin0Max2147483647Schema, t.Unknown()])),
    ThumbnailWidth: t.Optional(t.Intersect([IntegerMin8Max4096Schema, t.Unknown()])),
    TileHeight: t.Optional(t.Intersect([IntegerMin1Max2048Schema, t.Unknown()])),
    TileWidth: t.Optional(t.Intersect([IntegerMin1Max512Schema, t.Unknown()])),
  },
  { description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED' },
)

export const HlsManifestCompressionSchema = t.UnionEnum(['GZIP', 'NONE'], {
  description: 'When set to GZIP, compresses HLS playlist.',
  default: undefined,
})

export const HlsManifestDurationFormatSchema = t.UnionEnum(['FLOATING_POINT', 'INTEGER'], {
  description:
    'Indicates whether the output manifest should use floating point values for segment duration.',
  default: undefined,
})

export const HlsOutputSelectionSchema = t.UnionEnum(['MANIFESTS_AND_SEGMENTS', 'SEGMENTS_ONLY'], {
  description:
    'Indicates whether the .m3u8 manifest file should be generated for this HLS output group.',
  default: undefined,
})

export const HlsProgramDateTimeSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated as follows: either the program date and time are initialized using the input timecode source, or the time is initialized using the input timecode source and the date is initialized using the timestamp_offset.',
  default: undefined,
})

export const IntegerMin0Max3600Schema = t.Integer({ minimum: 0, maximum: 3600 })

export const HlsSegmentControlSchema = t.UnionEnum(['SINGLE_FILE', 'SEGMENTED_FILES'], {
  description:
    'When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses #EXT-X-BYTERANGE tags to index segment for playback.',
  default: undefined,
})

export const HlsSegmentLengthControlSchema = t.UnionEnum(['EXACT', 'GOP_MULTIPLE'], {
  description:
    'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  default: undefined,
})

export const HlsStreamInfResolutionSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
  default: undefined,
})

export const HlsTargetDurationCompatibilityModeSchema = t.UnionEnum(['LEGACY', 'SPEC_COMPLIANT'], {
  description:
    'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
  default: undefined,
})

export const HlsTimedMetadataId3FrameSchema = t.UnionEnum(['NONE', 'PRIV', 'TDRL'], {
  description:
    'Specify the type of the ID3 frame (timedMetadataId3Frame) to use for ID3 timestamps (timedMetadataId3Period) in your output. To include ID3 timestamps: Specify PRIV (PRIV) or TDRL (TDRL) and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). To exclude ID3 timestamps: Set ID3 timestamp frame type to None (NONE).',
  default: undefined,
})

export const HlsGroupSettingsSchema = t.Object(
  {
    AdMarkers: t.Optional(t.Intersect([ListOfHlsAdMarkersSchema, t.Unknown()])),
    AdditionalManifests: t.Optional(t.Intersect([ListOfHlsAdditionalManifestSchema, t.Unknown()])),
    AudioOnlyHeader: t.Optional(t.Intersect([HlsAudioOnlyHeaderSchema, t.Unknown()])),
    BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CaptionLanguageMappings: t.Optional(
      t.Intersect([ListOfHlsCaptionLanguageMappingSchema, t.Unknown()]),
    ),
    CaptionLanguageSetting: t.Optional(t.Intersect([HlsCaptionLanguageSettingSchema, t.Unknown()])),
    CaptionSegmentLengthControl: t.Optional(
      t.Intersect([HlsCaptionSegmentLengthControlSchema, t.Unknown()]),
    ),
    ClientCache: t.Optional(t.Intersect([HlsClientCacheSchema, t.Unknown()])),
    CodecSpecification: t.Optional(t.Intersect([HlsCodecSpecificationSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringPatternS3Schema, t.Unknown()])),
    DestinationSettings: t.Optional(t.Intersect([DestinationSettingsSchema, t.Unknown()])),
    DirectoryStructure: t.Optional(t.Intersect([HlsDirectoryStructureSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([HlsEncryptionSettingsSchema, t.Unknown()])),
    ImageBasedTrickPlay: t.Optional(t.Intersect([HlsImageBasedTrickPlaySchema, t.Unknown()])),
    ImageBasedTrickPlaySettings: t.Optional(
      t.Intersect([HlsImageBasedTrickPlaySettingsSchema, t.Unknown()]),
    ),
    ManifestCompression: t.Optional(t.Intersect([HlsManifestCompressionSchema, t.Unknown()])),
    ManifestDurationFormat: t.Optional(t.Intersect([HlsManifestDurationFormatSchema, t.Unknown()])),
    MinFinalSegmentLength: t.Optional(t.Intersect([DoubleMin0Max2147483647Schema, t.Unknown()])),
    MinSegmentLength: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    OutputSelection: t.Optional(t.Intersect([HlsOutputSelectionSchema, t.Unknown()])),
    ProgramDateTime: t.Optional(t.Intersect([HlsProgramDateTimeSchema, t.Unknown()])),
    ProgramDateTimePeriod: t.Optional(t.Intersect([IntegerMin0Max3600Schema, t.Unknown()])),
    SegmentControl: t.Optional(t.Intersect([HlsSegmentControlSchema, t.Unknown()])),
    SegmentLength: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    SegmentLengthControl: t.Optional(t.Intersect([HlsSegmentLengthControlSchema, t.Unknown()])),
    SegmentsPerSubdirectory: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    StreamInfResolution: t.Optional(t.Intersect([HlsStreamInfResolutionSchema, t.Unknown()])),
    TargetDurationCompatibilityMode: t.Optional(
      t.Intersect([HlsTargetDurationCompatibilityModeSchema, t.Unknown()]),
    ),
    TimedMetadataId3Frame: t.Optional(t.Intersect([HlsTimedMetadataId3FrameSchema, t.Unknown()])),
    TimedMetadataId3Period: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
    TimestampDeltaMilliseconds: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
  },
  {
    description:
      'Settings related to your HLS output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to HLS_GROUP_SETTINGS.',
  },
)

export const MsSmoothAdditionalManifestSchema = t.Object(
  {
    ManifestNameModifier: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
    SelectedOutputs: t.Optional(t.Intersect([ListOfStringMin1Schema, t.Unknown()])),
  },
  {
    description:
      'Specify the details for each additional Microsoft Smooth Streaming manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  },
)

export const ListOfMsSmoothAdditionalManifestSchema = t.Array(MsSmoothAdditionalManifestSchema)

export const MsSmoothAudioDeduplicationSchema = t.UnionEnum(['COMBINE_DUPLICATE_STREAMS', 'NONE'], {
  description:
    'COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth output group into a single audio stream.',
  default: undefined,
})

export const MsSmoothEncryptionSettingsSchema = t.Object(
  { SpekeKeyProvider: t.Optional(t.Intersect([SpekeKeyProviderSchema, t.Unknown()])) },
  {
    description:
      'If you are using DRM, set DRM System (MsSmoothEncryptionSettings) to specify the value SpekeKeyProvider.',
  },
)

export const MsSmoothFragmentLengthControlSchema = t.UnionEnum(['EXACT', 'GOP_MULTIPLE'], {
  description:
    'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  default: undefined,
})

export const MsSmoothManifestEncodingSchema = t.UnionEnum(['UTF8', 'UTF16'], {
  description:
    'Use Manifest encoding (MsSmoothManifestEncoding) to specify the encoding format for the server and client manifest. Valid options are utf8 and utf16.',
  default: undefined,
})

export const MsSmoothGroupSettingsSchema = t.Object(
  {
    AdditionalManifests: t.Optional(
      t.Intersect([ListOfMsSmoothAdditionalManifestSchema, t.Unknown()]),
    ),
    AudioDeduplication: t.Optional(t.Intersect([MsSmoothAudioDeduplicationSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringPatternS3Schema, t.Unknown()])),
    DestinationSettings: t.Optional(t.Intersect([DestinationSettingsSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([MsSmoothEncryptionSettingsSchema, t.Unknown()])),
    FragmentLength: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    FragmentLengthControl: t.Optional(
      t.Intersect([MsSmoothFragmentLengthControlSchema, t.Unknown()]),
    ),
    ManifestEncoding: t.Optional(t.Intersect([MsSmoothManifestEncodingSchema, t.Unknown()])),
  },
  {
    description:
      'Settings related to your Microsoft Smooth Streaming output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to MS_SMOOTH_GROUP_SETTINGS.',
  },
)

export const OutputGroupTypeSchema = t.UnionEnum(
  [
    'HLS_GROUP_SETTINGS',
    'DASH_ISO_GROUP_SETTINGS',
    'FILE_GROUP_SETTINGS',
    'MS_SMOOTH_GROUP_SETTINGS',
    'CMAF_GROUP_SETTINGS',
  ],
  {
    description:
      'Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF)',
    default: undefined,
  },
)

export const OutputGroupSettingsSchema = t.Object(
  {
    CmafGroupSettings: t.Optional(t.Intersect([CmafGroupSettingsSchema, t.Unknown()])),
    DashIsoGroupSettings: t.Optional(t.Intersect([DashIsoGroupSettingsSchema, t.Unknown()])),
    FileGroupSettings: t.Optional(t.Intersect([FileGroupSettingsSchema, t.Unknown()])),
    HlsGroupSettings: t.Optional(t.Intersect([HlsGroupSettingsSchema, t.Unknown()])),
    MsSmoothGroupSettings: t.Optional(t.Intersect([MsSmoothGroupSettingsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([OutputGroupTypeSchema, t.Unknown()])),
  },
  { description: 'Output Group settings, including type' },
)

export const AudioChannelTagSchema = t.UnionEnum(
  ['L', 'R', 'C', 'LFE', 'LS', 'RS', 'LC', 'RC', 'CS', 'LSD', 'RSD', 'TCS', 'VHL', 'VHC', 'VHR'],
  {
    description:
      'You can add a tag for this mono-channel audio track to mimic its placement in a multi-channel layout. For example, if this track is the left surround channel, choose Left surround (LS).',
    default: undefined,
  },
)

export const AudioChannelTaggingSettingsSchema = t.Object(
  { ChannelTag: t.Optional(t.Intersect([AudioChannelTagSchema, t.Unknown()])) },
  {
    description:
      "When you mimic a multi-channel audio layout with multiple mono-channel tracks, you can tag each channel layout manually. For example, you would tag the tracks that contain your left, right, and center audio with Left (L), Right (R), and Center (C), respectively. When you don't specify a value, MediaConvert labels your track as Center (C) by default. To use audio layout tagging, your output must be in a QuickTime (.mov) container; your audio codec must be AAC, WAV, or AIFF; and you must set up your audio track to have only one channel.",
  },
)

export const AudioNormalizationAlgorithmSchema = t.UnionEnum(
  ['ITU_BS_1770_1', 'ITU_BS_1770_2', 'ITU_BS_1770_3', 'ITU_BS_1770_4'],
  {
    description:
      'Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness. A measurement of ungated average loudness for an entire piece of content, suitable for measurement of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio channels. ITU-R BS.1770-2: Gated loudness. A measurement of gated average loudness compliant with the requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified peak. The same loudness measurement algorithm as 1770-2, with an updated true peak measurement. ITU-R BS.1770-4: Higher channel count. Allows for more audio channels than the other algorithms, including configurations such as 7.1.',
    default: undefined,
  },
)

export const AudioNormalizationAlgorithmControlSchema = t.UnionEnum(
  ['CORRECT_AUDIO', 'MEASURE_ONLY'],
  {
    description:
      'When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio will be measured but not adjusted.',
    default: undefined,
  },
)

export const IntegerMinNegative70Max0Schema = t.Integer({ minimum: -70, maximum: 0 })

export const AudioNormalizationLoudnessLoggingSchema = t.UnionEnum(['LOG', 'DONT_LOG'], {
  description: "If set to LOG, log each output's audio track loudness to a CSV file.",
  default: undefined,
})

export const AudioNormalizationPeakCalculationSchema = t.UnionEnum(['TRUE_PEAK', 'NONE'], {
  description:
    "If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness.",
  default: undefined,
})

export const DoubleMinNegative59Max0Schema = t.Number({ format: 'double' })

export const DoubleMinNegative20Max0Schema = t.Number({ format: 'double' })

export const AudioNormalizationSettingsSchema = t.Object(
  {
    Algorithm: t.Optional(t.Intersect([AudioNormalizationAlgorithmSchema, t.Unknown()])),
    AlgorithmControl: t.Optional(
      t.Intersect([AudioNormalizationAlgorithmControlSchema, t.Unknown()]),
    ),
    CorrectionGateLevel: t.Optional(t.Intersect([IntegerMinNegative70Max0Schema, t.Unknown()])),
    LoudnessLogging: t.Optional(
      t.Intersect([AudioNormalizationLoudnessLoggingSchema, t.Unknown()]),
    ),
    PeakCalculation: t.Optional(
      t.Intersect([AudioNormalizationPeakCalculationSchema, t.Unknown()]),
    ),
    TargetLkfs: t.Optional(t.Intersect([DoubleMinNegative59Max0Schema, t.Unknown()])),
    TruePeakLimiterThreshold: t.Optional(t.Intersect([DoubleMinNegative20Max0Schema, t.Unknown()])),
  },
  {
    description:
      'Advanced audio normalization settings. Ignore these settings unless you need to comply with a loudness standard.',
  },
)

export const IntegerMin0Max255Schema = t.Integer({ minimum: 0, maximum: 255 })

export const AudioTypeControlSchema = t.UnionEnum(['FOLLOW_INPUT', 'USE_CONFIGURED'], {
  description:
    'When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is passed through to the output. If the input contains no ISO 639 audio_type, the value in Audio Type is included in the output. Otherwise the value in Audio Type is included in the output. Note that this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to BROADCASTER_MIXED_AD.',
  default: undefined,
})

export const AacAudioDescriptionBroadcasterMixSchema = t.UnionEnum(
  ['BROADCASTER_MIXED_AD', 'NORMAL'],
  {
    description:
      'Choose BROADCASTER_MIXED_AD when the input contains pre-mixed main audio + audio description (AD) as a stereo pair. The value for AudioType will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. When you choose BROADCASTER_MIXED_AD, the encoder ignores any values you provide in AudioType and FollowInputAudioType. Choose NORMAL when the input does not contain pre-mixed audio + audio description (AD). In this case, the encoder will use any values you provide for AudioType and FollowInputAudioType.',
    default: undefined,
  },
)

export const IntegerMin6000Max1024000Schema = t.Integer({ minimum: 6000, maximum: 1024000 })

export const AacCodecProfileSchema = t.UnionEnum(['LC', 'HEV1', 'HEV2'], {
  description: 'AAC Profile.',
  default: undefined,
})

export const AacCodingModeSchema = t.UnionEnum(
  ['AD_RECEIVER_MIX', 'CODING_MODE_1_0', 'CODING_MODE_1_1', 'CODING_MODE_2_0', 'CODING_MODE_5_1'],
  {
    description:
      'The Coding mode that you specify determines the number of audio channels and the audio channel layout metadata in your AAC output. Valid coding modes depend on the Rate control mode and Profile that you select. The following list shows the number of audio channels and channel layout for each coding mode. * 1.0 Audio Description (Receiver Mix): One channel, C. Includes audio description data from your stereo input. For more information see ETSI TS 101 154 Annex E. * 1.0 Mono: One channel, C. * 2.0 Stereo: Two channels, L, R. * 5.1 Surround: Five channels, C, L, R, Ls, Rs, LFE.',
    default: undefined,
  },
)

export const AacRateControlModeSchema = t.UnionEnum(['CBR', 'VBR'], {
  description: 'Rate Control Mode.',
  default: undefined,
})

export const AacRawFormatSchema = t.UnionEnum(['LATM_LOAS', 'NONE'], {
  description:
    'Enables LATM/LOAS AAC output. Note that if you use LATM/LOAS AAC in an output, you must choose "No container" for the output container.',
  default: undefined,
})

export const IntegerMin8000Max96000Schema = t.Integer({ minimum: 8000, maximum: 96000 })

export const AacSpecificationSchema = t.UnionEnum(['MPEG2', 'MPEG4'], {
  description:
    'Use MPEG-2 AAC instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
  default: undefined,
})

export const AacVbrQualitySchema = t.UnionEnum(['LOW', 'MEDIUM_LOW', 'MEDIUM_HIGH', 'HIGH'], {
  description: 'VBR Quality Level - Only used if rate_control_mode is VBR.',
  default: undefined,
})

export const AacSettingsSchema = t.Object(
  {
    AudioDescriptionBroadcasterMix: t.Optional(
      t.Intersect([AacAudioDescriptionBroadcasterMixSchema, t.Unknown()]),
    ),
    Bitrate: t.Optional(t.Intersect([IntegerMin6000Max1024000Schema, t.Unknown()])),
    CodecProfile: t.Optional(t.Intersect([AacCodecProfileSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([AacCodingModeSchema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([AacRateControlModeSchema, t.Unknown()])),
    RawFormat: t.Optional(t.Intersect([AacRawFormatSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin8000Max96000Schema, t.Unknown()])),
    Specification: t.Optional(t.Intersect([AacSpecificationSchema, t.Unknown()])),
    VbrQuality: t.Optional(t.Intersect([AacVbrQualitySchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AAC. The service accepts one of two mutually exclusive groups of AAC settings--VBR and CBR. To select one of these modes, set the value of Bitrate control mode (rateControlMode) to "VBR" or "CBR". In VBR mode, you control the audio quality with the setting VBR quality (vbrQuality). In CBR mode, you use the setting Bitrate (bitrate). Defaults and valid values depend on the rate control mode.',
  },
)

export const IntegerMin64000Max640000Schema = t.Integer({ minimum: 64000, maximum: 640000 })

export const Ac3BitstreamModeSchema = t.UnionEnum(
  [
    'COMPLETE_MAIN',
    'COMMENTARY',
    'DIALOGUE',
    'EMERGENCY',
    'HEARING_IMPAIRED',
    'MUSIC_AND_EFFECTS',
    'VISUALLY_IMPAIRED',
    'VOICE_OVER',
  ],
  {
    description:
      'Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information about the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
    default: undefined,
  },
)

export const Ac3CodingModeSchema = t.UnionEnum(
  ['CODING_MODE_1_0', 'CODING_MODE_1_1', 'CODING_MODE_2_0', 'CODING_MODE_3_2_LFE'],
  { description: 'Dolby Digital coding mode. Determines number of channels.', default: undefined },
)

export const IntegerMin1Max31Schema = t.Integer({ minimum: 1, maximum: 31 })

export const Ac3DynamicRangeCompressionLineSchema = t.UnionEnum(
  ['FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH', 'NONE'],
  {
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    default: undefined,
  },
)

export const Ac3DynamicRangeCompressionProfileSchema = t.UnionEnum(['FILM_STANDARD', 'NONE'], {
  description:
    "When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we recommend that you use the mode-specific settings instead of Dynamic range compression profile (DynamicRangeCompressionProfile). The mode-specific settings are Dynamic range compression profile, line mode (dynamicRangeCompressionLine) and Dynamic range compression profile, RF mode (dynamicRangeCompressionRf). Note that when you specify values for all three settings, MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you do use this setting instead of the mode-specific settings, choose None (NONE) to leave out DRC signaling. Keep the default Film standard (FILM_STANDARD) to set the profile to Dolby's film standard profile for all operating modes.",
  default: undefined,
})

export const Ac3DynamicRangeCompressionRfSchema = t.UnionEnum(
  ['FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH', 'NONE'],
  {
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    default: undefined,
  },
)

export const Ac3LfeFilterSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
  default: undefined,
})

export const Ac3MetadataControlSchema = t.UnionEnum(['FOLLOW_INPUT', 'USE_CONFIGURED'], {
  description:
    'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
  default: undefined,
})

export const IntegerMin48000Max48000Schema = t.Integer({ minimum: 48000, maximum: 48000 })

export const Ac3SettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([IntegerMin64000Max640000Schema, t.Unknown()])),
    BitstreamMode: t.Optional(t.Intersect([Ac3BitstreamModeSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([Ac3CodingModeSchema, t.Unknown()])),
    Dialnorm: t.Optional(t.Intersect([IntegerMin1Max31Schema, t.Unknown()])),
    DynamicRangeCompressionLine: t.Optional(
      t.Intersect([Ac3DynamicRangeCompressionLineSchema, t.Unknown()]),
    ),
    DynamicRangeCompressionProfile: t.Optional(
      t.Intersect([Ac3DynamicRangeCompressionProfileSchema, t.Unknown()]),
    ),
    DynamicRangeCompressionRf: t.Optional(
      t.Intersect([Ac3DynamicRangeCompressionRfSchema, t.Unknown()]),
    ),
    LfeFilter: t.Optional(t.Intersect([Ac3LfeFilterSchema, t.Unknown()])),
    MetadataControl: t.Optional(t.Intersect([Ac3MetadataControlSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin48000Max48000Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AC3.',
  },
)

export const IntegerMin16Max24Schema = t.Integer({ minimum: 16, maximum: 24 })

export const IntegerMin8000Max192000Schema = t.Integer({ minimum: 8000, maximum: 192000 })

export const AiffSettingsSchema = t.Object(
  {
    BitDepth: t.Optional(t.Intersect([IntegerMin16Max24Schema, t.Unknown()])),
    Channels: t.Optional(t.Intersect([IntegerMin1Max64Schema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin8000Max192000Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AIFF.',
  },
)

export const AudioCodecSchema = t.UnionEnum(
  [
    'AAC',
    'MP2',
    'MP3',
    'WAV',
    'AIFF',
    'AC3',
    'EAC3',
    'EAC3_ATMOS',
    'VORBIS',
    'OPUS',
    'PASSTHROUGH',
  ],
  {
    description:
      "Choose the audio codec for this output. Note that the option Dolby Digital passthrough (PASSTHROUGH) applies only to Dolby Digital and Dolby Digital Plus audio inputs. Make sure that you choose a codec that's supported with your output container: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio For audio-only outputs, make sure that both your input audio codec and your output audio codec are supported for audio-only workflows. For more information, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers-input.html#reference-codecs-containers-input-audio-only and https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#audio-only-output",
    default: undefined,
  },
)

export const IntegerMin384000Max1024000Schema = t.Integer({ minimum: 384000, maximum: 1024000 })

export const Eac3AtmosBitstreamModeSchema = t.Literal('COMPLETE_MAIN', {
  description:
    'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
})

export const Eac3AtmosCodingModeSchema = t.UnionEnum(
  ['CODING_MODE_AUTO', 'CODING_MODE_5_1_4', 'CODING_MODE_7_1_4', 'CODING_MODE_9_1_6'],
  { description: 'The coding mode for Dolby Digital Plus JOC (Atmos).', default: undefined },
)

export const Eac3AtmosDialogueIntelligenceSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description: 'Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis.',
  default: undefined,
})

export const Eac3AtmosDownmixControlSchema = t.UnionEnum(['SPECIFIED', 'INITIALIZE_FROM_SOURCE'], {
  description:
    "Specify whether MediaConvert should use any downmix metadata from your input file. Keep the default value, Custom (SPECIFIED) to provide downmix values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your downmix values: Left only/Right only surround (LoRoSurroundMixLevel), Left total/Right total surround (LtRtSurroundMixLevel), Left total/Right total center (LtRtCenterMixLevel), Left only/Right only center (LoRoCenterMixLevel), and Stereo downmix (StereoDownmix). When you keep Custom (SPECIFIED) for Downmix control (DownmixControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
  default: undefined,
})

export const Eac3AtmosDynamicRangeCompressionLineSchema = t.UnionEnum(
  ['NONE', 'FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH'],
  {
    description:
      'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the line operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression line (DynamicRangeCompressionLine). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    default: undefined,
  },
)

export const Eac3AtmosDynamicRangeCompressionRfSchema = t.UnionEnum(
  ['NONE', 'FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH'],
  {
    description:
      'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the RF operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression RF (DynamicRangeCompressionRf). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    default: undefined,
  },
)

export const Eac3AtmosDynamicRangeControlSchema = t.UnionEnum(
  ['SPECIFIED', 'INITIALIZE_FROM_SOURCE'],
  {
    description:
      "Specify whether MediaConvert should use any dynamic range control metadata from your input file. Keep the default value, Custom (SPECIFIED), to provide dynamic range control values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your dynamic range control values: Dynamic range compression line (DynamicRangeCompressionLine) and Dynamic range compression RF (DynamicRangeCompressionRf). When you keep the value Custom (SPECIFIED) for Dynamic range control (DynamicRangeControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
    default: undefined,
  },
)

export const DoubleMinNegative6Max3Schema = t.Number({ format: 'double' })

export const DoubleMinNegative60MaxNegative1Schema = t.Number({ format: 'double' })

export const Eac3AtmosMeteringModeSchema = t.UnionEnum(
  ['LEQ_A', 'ITU_BS_1770_1', 'ITU_BS_1770_2', 'ITU_BS_1770_3', 'ITU_BS_1770_4'],
  { description: 'Choose how the service meters the loudness of your audio.', default: undefined },
)

export const Eac3AtmosStereoDownmixSchema = t.UnionEnum(
  ['NOT_INDICATED', 'STEREO', 'SURROUND', 'DPL2'],
  {
    description:
      'Choose how the service does stereo downmixing. Default value: Not indicated (ATMOS_STORAGE_DDP_DMIXMOD_NOT_INDICATED) Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Stereo downmix (StereoDownmix).',
    default: undefined,
  },
)

export const Eac3AtmosSurroundExModeSchema = t.UnionEnum(['NOT_INDICATED', 'ENABLED', 'DISABLED'], {
  description:
    'Specify whether your input audio has an additional center rear surround channel matrix encoded into your left and right surround channels.',
  default: undefined,
})

export const Eac3AtmosSettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([IntegerMin384000Max1024000Schema, t.Unknown()])),
    BitstreamMode: t.Optional(t.Intersect([Eac3AtmosBitstreamModeSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([Eac3AtmosCodingModeSchema, t.Unknown()])),
    DialogueIntelligence: t.Optional(
      t.Intersect([Eac3AtmosDialogueIntelligenceSchema, t.Unknown()]),
    ),
    DownmixControl: t.Optional(t.Intersect([Eac3AtmosDownmixControlSchema, t.Unknown()])),
    DynamicRangeCompressionLine: t.Optional(
      t.Intersect([Eac3AtmosDynamicRangeCompressionLineSchema, t.Unknown()]),
    ),
    DynamicRangeCompressionRf: t.Optional(
      t.Intersect([Eac3AtmosDynamicRangeCompressionRfSchema, t.Unknown()]),
    ),
    DynamicRangeControl: t.Optional(t.Intersect([Eac3AtmosDynamicRangeControlSchema, t.Unknown()])),
    LoRoCenterMixLevel: t.Optional(t.Intersect([DoubleMinNegative6Max3Schema, t.Unknown()])),
    LoRoSurroundMixLevel: t.Optional(
      t.Intersect([DoubleMinNegative60MaxNegative1Schema, t.Unknown()]),
    ),
    LtRtCenterMixLevel: t.Optional(t.Intersect([DoubleMinNegative6Max3Schema, t.Unknown()])),
    LtRtSurroundMixLevel: t.Optional(
      t.Intersect([DoubleMinNegative60MaxNegative1Schema, t.Unknown()]),
    ),
    MeteringMode: t.Optional(t.Intersect([Eac3AtmosMeteringModeSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin48000Max48000Schema, t.Unknown()])),
    SpeechThreshold: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    StereoDownmix: t.Optional(t.Intersect([Eac3AtmosStereoDownmixSchema, t.Unknown()])),
    SurroundExMode: t.Optional(t.Intersect([Eac3AtmosSurroundExModeSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3_ATMOS.',
  },
)

export const Eac3AttenuationControlSchema = t.UnionEnum(['ATTENUATE_3_DB', 'NONE'], {
  description:
    'If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
  default: undefined,
})

export const IntegerMin32000Max3024000Schema = t.Integer({ minimum: 32000, maximum: 3024000 })

export const Eac3BitstreamModeSchema = t.UnionEnum(
  ['COMPLETE_MAIN', 'COMMENTARY', 'EMERGENCY', 'HEARING_IMPAIRED', 'VISUALLY_IMPAIRED'],
  {
    description:
      'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
    default: undefined,
  },
)

export const Eac3CodingModeSchema = t.UnionEnum(
  ['CODING_MODE_1_0', 'CODING_MODE_2_0', 'CODING_MODE_3_2'],
  {
    description: 'Dolby Digital Plus coding mode. Determines number of channels.',
    default: undefined,
  },
)

export const Eac3DcFilterSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description: 'Activates a DC highpass filter for all input channels.',
  default: undefined,
})

export const Eac3DynamicRangeCompressionLineSchema = t.UnionEnum(
  ['NONE', 'FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH'],
  {
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    default: undefined,
  },
)

export const Eac3DynamicRangeCompressionRfSchema = t.UnionEnum(
  ['NONE', 'FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH'],
  {
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
    default: undefined,
  },
)

export const Eac3LfeControlSchema = t.UnionEnum(['LFE', 'NO_LFE'], {
  description: 'When encoding 3/2 audio, controls whether the LFE channel is enabled',
  default: undefined,
})

export const Eac3LfeFilterSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
  default: undefined,
})

export const DoubleMinNegative60Max3Schema = t.Number({ format: 'double' })

export const Eac3MetadataControlSchema = t.UnionEnum(['FOLLOW_INPUT', 'USE_CONFIGURED'], {
  description:
    'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
  default: undefined,
})

export const Eac3PassthroughControlSchema = t.UnionEnum(['WHEN_POSSIBLE', 'NO_PASSTHROUGH'], {
  description:
    'When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the input. this detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
  default: undefined,
})

export const Eac3PhaseControlSchema = t.UnionEnum(['SHIFT_90_DEGREES', 'NO_SHIFT'], {
  description:
    'Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding mode.',
  default: undefined,
})

export const Eac3StereoDownmixSchema = t.UnionEnum(['NOT_INDICATED', 'LO_RO', 'LT_RT', 'DPL2'], {
  description:
    'Choose how the service does stereo downmixing. This setting only applies if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Stereo downmix (Eac3StereoDownmix).',
  default: undefined,
})

export const Eac3SurroundExModeSchema = t.UnionEnum(['NOT_INDICATED', 'ENABLED', 'DISABLED'], {
  description:
    'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
  default: undefined,
})

export const Eac3SurroundModeSchema = t.UnionEnum(['NOT_INDICATED', 'ENABLED', 'DISABLED'], {
  description:
    'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
  default: undefined,
})

export const Eac3SettingsSchema = t.Object(
  {
    AttenuationControl: t.Optional(t.Intersect([Eac3AttenuationControlSchema, t.Unknown()])),
    Bitrate: t.Optional(t.Intersect([IntegerMin32000Max3024000Schema, t.Unknown()])),
    BitstreamMode: t.Optional(t.Intersect([Eac3BitstreamModeSchema, t.Unknown()])),
    CodingMode: t.Optional(t.Intersect([Eac3CodingModeSchema, t.Unknown()])),
    DcFilter: t.Optional(t.Intersect([Eac3DcFilterSchema, t.Unknown()])),
    Dialnorm: t.Optional(t.Intersect([IntegerMin1Max31Schema, t.Unknown()])),
    DynamicRangeCompressionLine: t.Optional(
      t.Intersect([Eac3DynamicRangeCompressionLineSchema, t.Unknown()]),
    ),
    DynamicRangeCompressionRf: t.Optional(
      t.Intersect([Eac3DynamicRangeCompressionRfSchema, t.Unknown()]),
    ),
    LfeControl: t.Optional(t.Intersect([Eac3LfeControlSchema, t.Unknown()])),
    LfeFilter: t.Optional(t.Intersect([Eac3LfeFilterSchema, t.Unknown()])),
    LoRoCenterMixLevel: t.Optional(t.Intersect([DoubleMinNegative60Max3Schema, t.Unknown()])),
    LoRoSurroundMixLevel: t.Optional(
      t.Intersect([DoubleMinNegative60MaxNegative1Schema, t.Unknown()]),
    ),
    LtRtCenterMixLevel: t.Optional(t.Intersect([DoubleMinNegative60Max3Schema, t.Unknown()])),
    LtRtSurroundMixLevel: t.Optional(
      t.Intersect([DoubleMinNegative60MaxNegative1Schema, t.Unknown()]),
    ),
    MetadataControl: t.Optional(t.Intersect([Eac3MetadataControlSchema, t.Unknown()])),
    PassthroughControl: t.Optional(t.Intersect([Eac3PassthroughControlSchema, t.Unknown()])),
    PhaseControl: t.Optional(t.Intersect([Eac3PhaseControlSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin48000Max48000Schema, t.Unknown()])),
    StereoDownmix: t.Optional(t.Intersect([Eac3StereoDownmixSchema, t.Unknown()])),
    SurroundExMode: t.Optional(t.Intersect([Eac3SurroundExModeSchema, t.Unknown()])),
    SurroundMode: t.Optional(t.Intersect([Eac3SurroundModeSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3.',
  },
)

export const IntegerMin32000Max384000Schema = t.Integer({ minimum: 32000, maximum: 384000 })

export const IntegerMin1Max2Schema = t.Integer({ minimum: 1, maximum: 2 })

export const IntegerMin32000Max48000Schema = t.Integer({ minimum: 32000, maximum: 48000 })

export const Mp2SettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([IntegerMin32000Max384000Schema, t.Unknown()])),
    Channels: t.Optional(t.Intersect([IntegerMin1Max2Schema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin32000Max48000Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value MP2.',
  },
)

export const IntegerMin16000Max320000Schema = t.Integer({ minimum: 16000, maximum: 320000 })

export const Mp3RateControlModeSchema = t.UnionEnum(['CBR', 'VBR'], {
  description:
    'Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a variable bitrate (VBR).',
  default: undefined,
})

export const IntegerMin22050Max48000Schema = t.Integer({ minimum: 22050, maximum: 48000 })

export const IntegerMin0Max9Schema = t.Integer({ minimum: 0, maximum: 9 })

export const Mp3SettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([IntegerMin16000Max320000Schema, t.Unknown()])),
    Channels: t.Optional(t.Intersect([IntegerMin1Max2Schema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([Mp3RateControlModeSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin22050Max48000Schema, t.Unknown()])),
    VbrQuality: t.Optional(t.Intersect([IntegerMin0Max9Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value MP3.',
  },
)

export const IntegerMin32000Max192000Schema = t.Integer({ minimum: 32000, maximum: 192000 })

export const IntegerMin16000Max48000Schema = t.Integer({ minimum: 16000, maximum: 48000 })

export const OpusSettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([IntegerMin32000Max192000Schema, t.Unknown()])),
    Channels: t.Optional(t.Intersect([IntegerMin1Max2Schema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin16000Max48000Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value OPUS.',
  },
)

export const IntegerMinNegative1Max10Schema = t.Integer({ minimum: -1, maximum: 10 })

export const VorbisSettingsSchema = t.Object(
  {
    Channels: t.Optional(t.Intersect([IntegerMin1Max2Schema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin22050Max48000Schema, t.Unknown()])),
    VbrQuality: t.Optional(t.Intersect([IntegerMinNegative1Max10Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value Vorbis.',
  },
)

export const WavFormatSchema = t.UnionEnum(['RIFF', 'RF64'], {
  description:
    'The service defaults to using RIFF for WAV outputs. If your output audio is likely to exceed 4 GB in file size, or if you otherwise need the extended support of the RF64 format, set your output WAV file format to RF64.',
  default: undefined,
})

export const WavSettingsSchema = t.Object(
  {
    BitDepth: t.Optional(t.Intersect([IntegerMin16Max24Schema, t.Unknown()])),
    Channels: t.Optional(t.Intersect([IntegerMin1Max64Schema, t.Unknown()])),
    Format: t.Optional(t.Intersect([WavFormatSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([IntegerMin8000Max192000Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value WAV.',
  },
)

export const AudioCodecSettingsSchema = t.Object(
  {
    AacSettings: t.Optional(t.Intersect([AacSettingsSchema, t.Unknown()])),
    Ac3Settings: t.Optional(t.Intersect([Ac3SettingsSchema, t.Unknown()])),
    AiffSettings: t.Optional(t.Intersect([AiffSettingsSchema, t.Unknown()])),
    Codec: t.Optional(t.Intersect([AudioCodecSchema, t.Unknown()])),
    Eac3AtmosSettings: t.Optional(t.Intersect([Eac3AtmosSettingsSchema, t.Unknown()])),
    Eac3Settings: t.Optional(t.Intersect([Eac3SettingsSchema, t.Unknown()])),
    Mp2Settings: t.Optional(t.Intersect([Mp2SettingsSchema, t.Unknown()])),
    Mp3Settings: t.Optional(t.Intersect([Mp3SettingsSchema, t.Unknown()])),
    OpusSettings: t.Optional(t.Intersect([OpusSettingsSchema, t.Unknown()])),
    VorbisSettings: t.Optional(t.Intersect([VorbisSettingsSchema, t.Unknown()])),
    WavSettings: t.Optional(t.Intersect([WavSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Settings related to audio encoding. The settings in this group vary depending on the value that you choose for your audio codec.',
  },
)

export const StringPatternAZaZ23AZaZSchema = t.String({ pattern: '^[A-Za-z]{2,3}(-[A-Za-z-]+)?$' })

export const AudioLanguageCodeControlSchema = t.UnionEnum(['FOLLOW_INPUT', 'USE_CONFIGURED'], {
  description:
    "Specify which source for language code takes precedence for this audio track. When you choose Follow input (FOLLOW_INPUT), the service uses the language code from the input track if it's present. If there's no languge code on the input track, the service uses the code that you specify in the setting Language code (languageCode or customLanguageCode). When you choose Use configured (USE_CONFIGURED), the service uses the language code that you specify.",
  default: undefined,
})

export const StringPatternWSSchema = t.String({ pattern: '^[\\w\\s]*$' })

export const AudioDescriptionSchema = t.Object(
  {
    AudioChannelTaggingSettings: t.Optional(
      t.Intersect([AudioChannelTaggingSettingsSchema, t.Unknown()]),
    ),
    AudioNormalizationSettings: t.Optional(
      t.Intersect([AudioNormalizationSettingsSchema, t.Unknown()]),
    ),
    AudioSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AudioType: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    AudioTypeControl: t.Optional(t.Intersect([AudioTypeControlSchema, t.Unknown()])),
    CodecSettings: t.Optional(t.Intersect([AudioCodecSettingsSchema, t.Unknown()])),
    CustomLanguageCode: t.Optional(t.Intersect([StringPatternAZaZ23AZaZSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LanguageCodeControl: t.Optional(t.Intersect([AudioLanguageCodeControlSchema, t.Unknown()])),
    RemixSettings: t.Optional(t.Intersect([RemixSettingsSchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([StringPatternWSSchema, t.Unknown()])),
  },
  {
    description:
      'Settings related to one audio tab on the MediaConvert console. In your job JSON, an instance of AudioDescription is equivalent to one audio tab in the console. Usually, one audio tab corresponds to one output audio track. Depending on how you set up your input audio selectors and whether you use audio selector groups, one audio tab can correspond to a group of output audio tracks.',
  },
)

export const ListOfAudioDescriptionSchema = t.Array(AudioDescriptionSchema)

export const BurninSubtitleAlignmentSchema = t.UnionEnum(['CENTERED', 'LEFT', 'AUTO'], {
  description:
    'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates.',
  default: undefined,
})

export const BurninSubtitleApplyFontColorSchema = t.UnionEnum(['WHITE_TEXT_ONLY', 'ALL_TEXT'], {
  description:
    'Ignore this setting unless Style passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
  default: undefined,
})

export const BurninSubtitleBackgroundColorSchema = t.UnionEnum(['NONE', 'BLACK', 'WHITE', 'AUTO'], {
  description:
    'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
  default: undefined,
})

export const BurninSubtitleFallbackFontSchema = t.UnionEnum(
  [
    'BEST_MATCH',
    'MONOSPACED_SANSSERIF',
    'MONOSPACED_SERIF',
    'PROPORTIONAL_SANSSERIF',
    'PROPORTIONAL_SERIF',
  ],
  {
    description:
      "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
    default: undefined,
  },
)

export const BurninSubtitleFontColorSchema = t.UnionEnum(
  ['WHITE', 'BLACK', 'YELLOW', 'RED', 'GREEN', 'BLUE', 'HEX', 'AUTO'],
  {
    description:
      'Specify the color of the burned-in captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present.',
    default: undefined,
  },
)

export const IntegerMin96Max600Schema = t.Integer({ minimum: 96, maximum: 600 })

export const FontScriptSchema = t.UnionEnum(['AUTOMATIC', 'HANS', 'HANT'], {
  description:
    'Provide the font script, using an ISO 15924 script code, if the LanguageCode is not sufficient for determining the script type. Where LanguageCode or CustomLanguageCode is sufficient, use "AUTOMATIC" or leave unset.',
  default: undefined,
})

export const IntegerMin0Max96Schema = t.Integer({ minimum: 0, maximum: 96 })

export const StringMin6Max8Pattern09aFAF609aFAF2Schema = t.String({
  pattern: '^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$',
  minLength: 6,
  maxLength: 8,
})

export const BurninSubtitleOutlineColorSchema = t.UnionEnum(
  ['BLACK', 'WHITE', 'YELLOW', 'RED', 'GREEN', 'BLUE', 'AUTO'],
  {
    description:
      'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present.',
    default: undefined,
  },
)

export const IntegerMin0Max10Schema = t.Integer({ minimum: 0, maximum: 10 })

export const BurninSubtitleShadowColorSchema = t.UnionEnum(['NONE', 'BLACK', 'WHITE', 'AUTO'], {
  description:
    'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present.',
  default: undefined,
})

export const BurnInSubtitleStylePassthroughSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
  default: undefined,
})

export const BurninSubtitleTeletextSpacingSchema = t.UnionEnum(
  ['FIXED_GRID', 'PROPORTIONAL', 'AUTO'],
  {
    description:
      'Specify whether the text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions.',
    default: undefined,
  },
)

export const BurninDestinationSettingsSchema = t.Object(
  {
    Alignment: t.Optional(t.Intersect([BurninSubtitleAlignmentSchema, t.Unknown()])),
    ApplyFontColor: t.Optional(t.Intersect([BurninSubtitleApplyFontColorSchema, t.Unknown()])),
    BackgroundColor: t.Optional(t.Intersect([BurninSubtitleBackgroundColorSchema, t.Unknown()])),
    BackgroundOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    FallbackFont: t.Optional(t.Intersect([BurninSubtitleFallbackFontSchema, t.Unknown()])),
    FontColor: t.Optional(t.Intersect([BurninSubtitleFontColorSchema, t.Unknown()])),
    FontOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    FontResolution: t.Optional(t.Intersect([IntegerMin96Max600Schema, t.Unknown()])),
    FontScript: t.Optional(t.Intersect([FontScriptSchema, t.Unknown()])),
    FontSize: t.Optional(t.Intersect([IntegerMin0Max96Schema, t.Unknown()])),
    HexFontColor: t.Optional(t.Intersect([StringMin6Max8Pattern09aFAF609aFAF2Schema, t.Unknown()])),
    OutlineColor: t.Optional(t.Intersect([BurninSubtitleOutlineColorSchema, t.Unknown()])),
    OutlineSize: t.Optional(t.Intersect([IntegerMin0Max10Schema, t.Unknown()])),
    ShadowColor: t.Optional(t.Intersect([BurninSubtitleShadowColorSchema, t.Unknown()])),
    ShadowOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    ShadowXOffset: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
    ShadowYOffset: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
    StylePassthrough: t.Optional(t.Intersect([BurnInSubtitleStylePassthroughSchema, t.Unknown()])),
    TeletextSpacing: t.Optional(t.Intersect([BurninSubtitleTeletextSpacingSchema, t.Unknown()])),
    XPosition: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    YPosition: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
  },
  {
    description:
      'Burn-in is a captions delivery method, rather than a captions format. Burn-in writes the captions directly on your video frames, replacing pixels of video content with the captions. Set up burn-in captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/burn-in-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to BURN_IN.',
  },
)

export const CaptionDestinationTypeSchema = t.UnionEnum(
  [
    'BURN_IN',
    'DVB_SUB',
    'EMBEDDED',
    'EMBEDDED_PLUS_SCTE20',
    'IMSC',
    'SCTE20_PLUS_EMBEDDED',
    'SCC',
    'SRT',
    'SMI',
    'TELETEXT',
    'TTML',
    'WEBVTT',
  ],
  {
    description:
      'Specify the format for this set of captions on this output. The default format is embedded without SCTE-20. Note that your choice of video output container constrains your choice of output captions format. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are using SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose SCTE-20 plus embedded (SCTE20_PLUS_EMBEDDED). To create a non-compliant output where the embedded captions come first, choose Embedded plus SCTE-20 (EMBEDDED_PLUS_SCTE20).',
    default: undefined,
  },
)

export const DvbSubtitleAlignmentSchema = t.UnionEnum(['CENTERED', 'LEFT', 'AUTO'], {
  description:
    'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Within your job settings, all of your DVB-Sub settings must be identical.',
  default: undefined,
})

export const DvbSubtitleApplyFontColorSchema = t.UnionEnum(['WHITE_TEXT_ONLY', 'ALL_TEXT'], {
  description:
    'Ignore this setting unless Style Passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
  default: undefined,
})

export const DvbSubtitleBackgroundColorSchema = t.UnionEnum(['NONE', 'BLACK', 'WHITE', 'AUTO'], {
  description:
    'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
  default: undefined,
})

export const DvbddsHandlingSchema = t.UnionEnum(['NONE', 'SPECIFIED', 'NO_DISPLAY_WINDOW'], {
  description:
    "Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you do, also specify the offset coordinates of the display window with DDS x-coordinate and DDS y-coordinate. To include the DDS, but not include display window data: Choose No display window. When you do, you can write position metadata to the page composition segment (PCS) with DDS x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or less, MediaConvert doesn't include the DDS, regardless of the value you choose for DDS handling. All burn-in and DVB-Sub font settings must match.",
  default: undefined,
})

export const DvbSubSubtitleFallbackFontSchema = t.UnionEnum(
  [
    'BEST_MATCH',
    'MONOSPACED_SANSSERIF',
    'MONOSPACED_SERIF',
    'PROPORTIONAL_SANSSERIF',
    'PROPORTIONAL_SERIF',
  ],
  {
    description:
      "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
    default: undefined,
  },
)

export const DvbSubtitleFontColorSchema = t.UnionEnum(
  ['WHITE', 'BLACK', 'YELLOW', 'RED', 'GREEN', 'BLUE', 'HEX', 'AUTO'],
  {
    description:
      'Specify the color of the captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
    default: undefined,
  },
)

export const DvbSubtitleOutlineColorSchema = t.UnionEnum(
  ['BLACK', 'WHITE', 'YELLOW', 'RED', 'GREEN', 'BLUE', 'AUTO'],
  {
    description:
      'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
    default: undefined,
  },
)

export const DvbSubtitleShadowColorSchema = t.UnionEnum(['NONE', 'BLACK', 'WHITE', 'AUTO'], {
  description:
    'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
  default: undefined,
})

export const DvbSubtitleStylePassthroughSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
  default: undefined,
})

export const DvbSubtitlingTypeSchema = t.UnionEnum(['HEARING_IMPAIRED', 'STANDARD'], {
  description:
    'Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing impaired if your subtitles include audio descriptions and dialogue. Choose standard if your subtitles include only dialogue.',
  default: undefined,
})

export const DvbSubtitleTeletextSpacingSchema = t.UnionEnum(
  ['FIXED_GRID', 'PROPORTIONAL', 'AUTO'],
  {
    description:
      'Specify whether the Text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions. Within your job settings, all of your DVB-Sub settings must be identical.',
    default: undefined,
  },
)

export const DvbSubDestinationSettingsSchema = t.Object(
  {
    Alignment: t.Optional(t.Intersect([DvbSubtitleAlignmentSchema, t.Unknown()])),
    ApplyFontColor: t.Optional(t.Intersect([DvbSubtitleApplyFontColorSchema, t.Unknown()])),
    BackgroundColor: t.Optional(t.Intersect([DvbSubtitleBackgroundColorSchema, t.Unknown()])),
    BackgroundOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    DdsHandling: t.Optional(t.Intersect([DvbddsHandlingSchema, t.Unknown()])),
    DdsXCoordinate: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    DdsYCoordinate: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    FallbackFont: t.Optional(t.Intersect([DvbSubSubtitleFallbackFontSchema, t.Unknown()])),
    FontColor: t.Optional(t.Intersect([DvbSubtitleFontColorSchema, t.Unknown()])),
    FontOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    FontResolution: t.Optional(t.Intersect([IntegerMin96Max600Schema, t.Unknown()])),
    FontScript: t.Optional(t.Intersect([FontScriptSchema, t.Unknown()])),
    FontSize: t.Optional(t.Intersect([IntegerMin0Max96Schema, t.Unknown()])),
    Height: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    HexFontColor: t.Optional(t.Intersect([StringMin6Max8Pattern09aFAF609aFAF2Schema, t.Unknown()])),
    OutlineColor: t.Optional(t.Intersect([DvbSubtitleOutlineColorSchema, t.Unknown()])),
    OutlineSize: t.Optional(t.Intersect([IntegerMin0Max10Schema, t.Unknown()])),
    ShadowColor: t.Optional(t.Intersect([DvbSubtitleShadowColorSchema, t.Unknown()])),
    ShadowOpacity: t.Optional(t.Intersect([IntegerMin0Max255Schema, t.Unknown()])),
    ShadowXOffset: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
    ShadowYOffset: t.Optional(
      t.Intersect([IntegerMinNegative2147483648Max2147483647Schema, t.Unknown()]),
    ),
    StylePassthrough: t.Optional(t.Intersect([DvbSubtitleStylePassthroughSchema, t.Unknown()])),
    SubtitlingType: t.Optional(t.Intersect([DvbSubtitlingTypeSchema, t.Unknown()])),
    TeletextSpacing: t.Optional(t.Intersect([DvbSubtitleTeletextSpacingSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    XPosition: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    YPosition: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
  },
  {
    description:
      'Settings related to DVB-Sub captions. Set up DVB-Sub captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/dvb-sub-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to DVB_SUB.',
  },
)

export const IntegerMin1Max6Schema = t.Integer({ minimum: 1, maximum: 6 })

export const EmbeddedDestinationSettingsSchema = t.Object(
  {
    Destination608ChannelNumber: t.Optional(t.Intersect([IntegerMin1Max4Schema, t.Unknown()])),
    Destination708ServiceNumber: t.Optional(t.Intersect([IntegerMin1Max6Schema, t.Unknown()])),
  },
  {
    description:
      'Settings related to CEA/EIA-608 and CEA/EIA-708 (also called embedded or ancillary) captions. Set up embedded captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/embedded-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to EMBEDDED, EMBEDDED_PLUS_SCTE20, or SCTE20_PLUS_EMBEDDED.',
  },
)

export const ImscAccessibilitySubsSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
  default: undefined,
})

export const ImscStylePassthroughSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Keep this setting enabled to have MediaConvert use the font style and position information from the captions source in the output. This option is available only when your input captions are IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.',
  default: undefined,
})

export const ImscDestinationSettingsSchema = t.Object(
  {
    Accessibility: t.Optional(t.Intersect([ImscAccessibilitySubsSchema, t.Unknown()])),
    StylePassthrough: t.Optional(t.Intersect([ImscStylePassthroughSchema, t.Unknown()])),
  },
  {
    description:
      'Settings related to IMSC captions. IMSC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to IMSC.',
  },
)

export const SccDestinationFramerateSchema = t.UnionEnum(
  [
    'FRAMERATE_23_97',
    'FRAMERATE_24',
    'FRAMERATE_25',
    'FRAMERATE_29_97_DROPFRAME',
    'FRAMERATE_29_97_NON_DROPFRAME',
  ],
  {
    description:
      'Set Framerate (SccDestinationFramerate) to make sure that the captions and the video are synchronized in the output. Specify a frame rate that matches the frame rate of the associated video. If the video frame rate is 29.97, choose 29.97 dropframe (FRAMERATE_29_97_DROPFRAME) only if the video has video_insertion=true and drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe (FRAMERATE_29_97_NON_DROPFRAME).',
    default: undefined,
  },
)

export const SccDestinationSettingsSchema = t.Object(
  { Framerate: t.Optional(t.Intersect([SccDestinationFramerateSchema, t.Unknown()])) },
  {
    description:
      'Settings related to SCC captions. SCC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/scc-srt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SCC.',
  },
)

export const SrtStylePassthroughSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use simplified output captions.',
  default: undefined,
})

export const SrtDestinationSettingsSchema = t.Object(
  { StylePassthrough: t.Optional(t.Intersect([SrtStylePassthroughSchema, t.Unknown()])) },
  {
    description:
      'Settings related to SRT captions. SRT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SRT.',
  },
)

export const TeletextPageTypeSchema = t.UnionEnum(
  [
    'PAGE_TYPE_INITIAL',
    'PAGE_TYPE_SUBTITLE',
    'PAGE_TYPE_ADDL_INFO',
    'PAGE_TYPE_PROGRAM_SCHEDULE',
    'PAGE_TYPE_HEARING_IMPAIRED_SUBTITLE',
  ],
  {
    description: 'A page type as defined in the standard ETSI EN 300 468, Table 94',
    default: undefined,
  },
)

export const ListOfTeletextPageTypeSchema = t.Array(TeletextPageTypeSchema)

export const TeletextDestinationSettingsSchema = t.Object(
  {
    PageNumber: t.Optional(t.Intersect([StringMin3Max3Pattern1809aFAF09aEAESchema, t.Unknown()])),
    PageTypes: t.Optional(t.Intersect([ListOfTeletextPageTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Settings related to teletext captions. Set up teletext captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/teletext-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TELETEXT.',
  },
)

export const TtmlStylePassthroughSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Pass through style and position information from a TTML-like input source (TTML, IMSC, SMPTE-TT) to the TTML output.',
  default: undefined,
})

export const TtmlDestinationSettingsSchema = t.Object(
  { StylePassthrough: t.Optional(t.Intersect([TtmlStylePassthroughSchema, t.Unknown()])) },
  {
    description:
      'Settings related to TTML captions. TTML is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TTML.',
  },
)

export const WebvttAccessibilitySubsSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
  default: undefined,
})

export const WebvttStylePassthroughSchema = t.UnionEnum(['ENABLED', 'DISABLED', 'STRICT'], {
  description:
    'To use the available style, color, and position information from your input captions: Set Style passthrough (stylePassthrough) to Enabled (ENABLED). MediaConvert uses default settings when style and position information is missing from your input captions. To recreate the input captions exactly: Set Style passthrough to Strict (STRICT). MediaConvert automatically applies timing adjustments, including adjustments for frame rate conversion, ad avails, and input clipping. Your input captions format must be WebVTT. To ignore the style and position information from your input captions and use simplified output captions: Set Style passthrough to Disabled (DISABLED), or leave blank.',
  default: undefined,
})

export const WebvttDestinationSettingsSchema = t.Object(
  {
    Accessibility: t.Optional(t.Intersect([WebvttAccessibilitySubsSchema, t.Unknown()])),
    StylePassthrough: t.Optional(t.Intersect([WebvttStylePassthroughSchema, t.Unknown()])),
  },
  {
    description:
      'Settings related to WebVTT captions. WebVTT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to WebVTT.',
  },
)

export const CaptionDestinationSettingsSchema = t.Object(
  {
    BurninDestinationSettings: t.Optional(
      t.Intersect([BurninDestinationSettingsSchema, t.Unknown()]),
    ),
    DestinationType: t.Optional(t.Intersect([CaptionDestinationTypeSchema, t.Unknown()])),
    DvbSubDestinationSettings: t.Optional(
      t.Intersect([DvbSubDestinationSettingsSchema, t.Unknown()]),
    ),
    EmbeddedDestinationSettings: t.Optional(
      t.Intersect([EmbeddedDestinationSettingsSchema, t.Unknown()]),
    ),
    ImscDestinationSettings: t.Optional(t.Intersect([ImscDestinationSettingsSchema, t.Unknown()])),
    SccDestinationSettings: t.Optional(t.Intersect([SccDestinationSettingsSchema, t.Unknown()])),
    SrtDestinationSettings: t.Optional(t.Intersect([SrtDestinationSettingsSchema, t.Unknown()])),
    TeletextDestinationSettings: t.Optional(
      t.Intersect([TeletextDestinationSettingsSchema, t.Unknown()]),
    ),
    TtmlDestinationSettings: t.Optional(t.Intersect([TtmlDestinationSettingsSchema, t.Unknown()])),
    WebvttDestinationSettings: t.Optional(
      t.Intersect([WebvttDestinationSettingsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
  },
)

export const CaptionDescriptionSchema = t.Object(
  {
    CaptionSelectorName: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
    CustomLanguageCode: t.Optional(t.Intersect([StringPatternAZaZ23AZaZSchema, t.Unknown()])),
    DestinationSettings: t.Optional(t.Intersect([CaptionDestinationSettingsSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LanguageDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
  },
)

export const ListOfCaptionDescriptionSchema = t.Array(CaptionDescriptionSchema)

export const CmfcAudioDurationSchema = t.UnionEnum(
  ['DEFAULT_CODEC_DURATION', 'MATCH_VIDEO_DURATION'],
  {
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    default: undefined,
  },
)

export const CmfcAudioTrackTypeSchema = t.UnionEnum(
  [
    'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT',
    'ALTERNATE_AUDIO_AUTO_SELECT',
    'ALTERNATE_AUDIO_NOT_AUTO_SELECT',
  ],
  {
    description:
      "Use this setting to control the values that MediaConvert puts in your HLS parent playlist to control how the client player selects which audio track to play. The other options for this setting determine the values that MediaConvert writes for the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio variant. For more information about these attributes, see the Apple documentation article https://developer.apple.com/documentation/http_live_streaming/example_playlists_for_http_live_streaming/adding_alternate_media_to_a_playlist. Choose Alternate audio, auto select, default (ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT) to set DEFAULT=YES and AUTOSELECT=YES. Choose this value for only one variant in your output group. Choose Alternate audio, auto select, not default (ALTERNATE_AUDIO_AUTO_SELECT) to set DEFAULT=NO and AUTOSELECT=YES. Choose Alternate Audio, Not Auto Select to set DEFAULT=NO and AUTOSELECT=NO. When you don't specify a value for this setting, MediaConvert defaults to Alternate audio, auto select, default. When there is more than one variant in your output group, you must explicitly choose a value for this setting.",
    default: undefined,
  },
)

export const CmfcDescriptiveVideoServiceFlagSchema = t.UnionEnum(['DONT_FLAG', 'FLAG'], {
  description:
    'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
  default: undefined,
})

export const CmfcIFrameOnlyManifestSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    "Choose Include (INCLUDE) to have MediaConvert generate an HLS child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
  default: undefined,
})

export const CmfcKlvMetadataSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  default: undefined,
})

export const CmfcManifestMetadataSignalingSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
  default: undefined,
})

export const CmfcScte35EsamSchema = t.UnionEnum(['INSERT', 'NONE'], {
  description:
    'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
  default: undefined,
})

export const CmfcScte35SourceSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
  default: undefined,
})

export const CmfcTimedMetadataSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
  default: undefined,
})

export const CmfcTimedMetadataBoxVersionSchema = t.UnionEnum(['VERSION_0', 'VERSION_1'], {
  description:
    'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
  default: undefined,
})

export const StringMax1000Schema = t.String({ maxLength: 1000 })

export const CmfcSettingsSchema = t.Object(
  {
    AudioDuration: t.Optional(t.Intersect([CmfcAudioDurationSchema, t.Unknown()])),
    AudioGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AudioRenditionSets: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AudioTrackType: t.Optional(t.Intersect([CmfcAudioTrackTypeSchema, t.Unknown()])),
    DescriptiveVideoServiceFlag: t.Optional(
      t.Intersect([CmfcDescriptiveVideoServiceFlagSchema, t.Unknown()]),
    ),
    IFrameOnlyManifest: t.Optional(t.Intersect([CmfcIFrameOnlyManifestSchema, t.Unknown()])),
    KlvMetadata: t.Optional(t.Intersect([CmfcKlvMetadataSchema, t.Unknown()])),
    ManifestMetadataSignaling: t.Optional(
      t.Intersect([CmfcManifestMetadataSignalingSchema, t.Unknown()]),
    ),
    Scte35Esam: t.Optional(t.Intersect([CmfcScte35EsamSchema, t.Unknown()])),
    Scte35Source: t.Optional(t.Intersect([CmfcScte35SourceSchema, t.Unknown()])),
    TimedMetadata: t.Optional(t.Intersect([CmfcTimedMetadataSchema, t.Unknown()])),
    TimedMetadataBoxVersion: t.Optional(
      t.Intersect([CmfcTimedMetadataBoxVersionSchema, t.Unknown()]),
    ),
    TimedMetadataSchemeIdUri: t.Optional(t.Intersect([StringMax1000Schema, t.Unknown()])),
    TimedMetadataValue: t.Optional(t.Intersect([StringMax1000Schema, t.Unknown()])),
  },
  {
    description:
      'These settings relate to the fragmented MP4 container for the segments in your CMAF outputs.',
  },
)

export const ContainerTypeSchema = t.UnionEnum(
  ['F4V', 'ISMV', 'M2TS', 'M3U8', 'CMFC', 'MOV', 'MP4', 'MPD', 'MXF', 'WEBM', 'RAW'],
  {
    description:
      'Container for this output. Some containers require a container settings object. If not specified, the default object will be created.',
    default: undefined,
  },
)

export const F4vMoovPlacementSchema = t.UnionEnum(['PROGRESSIVE_DOWNLOAD', 'NORMAL'], {
  description:
    'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
  default: undefined,
})

export const F4vSettingsSchema = t.Object(
  { MoovPlacement: t.Optional(t.Intersect([F4vMoovPlacementSchema, t.Unknown()])) },
  { description: 'Settings for F4v container' },
)

export const M2tsAudioBufferModelSchema = t.UnionEnum(['DVB', 'ATSC'], {
  description: 'Selects between the DVB and ATSC buffer models for Dolby Digital audio.',
  default: undefined,
})

export const M2tsAudioDurationSchema = t.UnionEnum(
  ['DEFAULT_CODEC_DURATION', 'MATCH_VIDEO_DURATION'],
  {
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    default: undefined,
  },
)

export const IntegerMin32Max8182Schema = t.Integer({ minimum: 32, maximum: 8182 })

export const ListOfIntegerMin32Max8182Schema = t.Array(IntegerMin32Max8182Schema)

export const M2tsBufferModelSchema = t.UnionEnum(['MULTIPLEX', 'NONE'], {
  description:
    'Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be able to play back the stream without interruptions.',
  default: undefined,
})

export const M2tsDataPtsControlSchema = t.UnionEnum(['AUTO', 'ALIGN_TO_VIDEO'], {
  description:
    'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
  default: undefined,
})

export const StringMin1Max256Schema = t.String({ minLength: 1, maxLength: 256 })

export const IntegerMin25Max10000Schema = t.Integer({ minimum: 25, maximum: 10000 })

export const DvbNitSettingsSchema = t.Object(
  {
    NetworkId: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    NetworkName: t.Optional(t.Intersect([StringMin1Max256Schema, t.Unknown()])),
    NitInterval: t.Optional(t.Intersect([IntegerMin25Max10000Schema, t.Unknown()])),
  },
  {
    description:
      'Use these settings to insert a DVB Network Information Table (NIT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  },
)

export const OutputSdtSchema = t.UnionEnum(
  ['SDT_FOLLOW', 'SDT_FOLLOW_IF_PRESENT', 'SDT_MANUAL', 'SDT_NONE'],
  {
    description:
      'Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT information from input stream to output stream. "Follow input SDT if present" copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will enter the SDT information. "No SDT" means output stream will not contain SDT information.',
    default: undefined,
  },
)

export const IntegerMin25Max2000Schema = t.Integer({ minimum: 25, maximum: 2000 })

export const DvbSdtSettingsSchema = t.Object(
  {
    OutputSdt: t.Optional(t.Intersect([OutputSdtSchema, t.Unknown()])),
    SdtInterval: t.Optional(t.Intersect([IntegerMin25Max2000Schema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([StringMin1Max256Schema, t.Unknown()])),
    ServiceProviderName: t.Optional(t.Intersect([StringMin1Max256Schema, t.Unknown()])),
  },
  {
    description:
      'Use these settings to insert a DVB Service Description Table (SDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  },
)

export const IntegerMin1000Max30000Schema = t.Integer({ minimum: 1000, maximum: 30000 })

export const DvbTdtSettingsSchema = t.Object(
  { TdtInterval: t.Optional(t.Intersect([IntegerMin1000Max30000Schema, t.Unknown()])) },
  {
    description:
      'Use these settings to insert a DVB Time and Date Table (TDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  },
)

export const M2tsEbpAudioIntervalSchema = t.UnionEnum(
  ['VIDEO_AND_FIXED_INTERVALS', 'VIDEO_INTERVAL'],
  {
    description:
      'When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
    default: undefined,
  },
)

export const M2tsEbpPlacementSchema = t.UnionEnum(['VIDEO_AND_AUDIO_PIDS', 'VIDEO_PID'], {
  description:
    'Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
  default: undefined,
})

export const M2tsEsRateInPesSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description: 'Controls whether to include the ES Rate field in the PES header.',
  default: undefined,
})

export const M2tsForceTsVideoEbpOrderSchema = t.UnionEnum(['FORCE', 'DEFAULT'], {
  description:
    'Keep the default value (DEFAULT) unless you know that your audio EBP markers are incorrectly appearing before your video EBP markers. To correct this problem, set this value to Force (FORCE).',
  default: undefined,
})

export const M2tsKlvMetadataSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and passes it through to the output transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  default: undefined,
})

export const IntegerMin0Max500Schema = t.Integer({ minimum: 0, maximum: 500 })

export const IntegerMin0Max10000Schema = t.Integer({ minimum: 0, maximum: 10000 })

export const M2tsNielsenId3Schema = t.UnionEnum(['INSERT', 'NONE'], {
  description:
    'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
  default: undefined,
})

export const IntegerMin0Max1000Schema = t.Integer({ minimum: 0, maximum: 1000 })

export const M2tsPcrControlSchema = t.UnionEnum(['PCR_EVERY_PES_PACKET', 'CONFIGURED_PCR_PERIOD'], {
  description:
    'When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same as the video or audio elementary stream.',
  default: undefined,
})

export const M2tsRateModeSchema = t.UnionEnum(['VBR', 'CBR'], {
  description:
    'When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up to that bitrate.',
  default: undefined,
})

export const M2tsScte35EsamSchema = t.Object(
  { Scte35EsamPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])) },
  {
    description:
      'Settings for SCTE-35 signals from ESAM. Include this in your job settings to put SCTE-35 markers in your HLS and transport stream outputs at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
  },
)

export const M2tsScte35SourceSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE). Also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml). Also enable ESAM SCTE-35 (include the property scte35Esam).",
  default: undefined,
})

export const M2tsSegmentationMarkersSchema = t.UnionEnum(
  ['NONE', 'RAI_SEGSTART', 'RAI_ADAPT', 'PSI_SEGSTART', 'EBP', 'EBP_LEGACY'],
  {
    description:
      'Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
    default: undefined,
  },
)

export const M2tsSegmentationStyleSchema = t.UnionEnum(['MAINTAIN_CADENCE', 'RESET_CADENCE'], {
  description:
    'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted. When a segmentation style of "reset_cadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of of $segmentation_time seconds. When a segmentation style of "maintain_cadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentation_time seconds. Note that EBP lookahead is a slight exception to this rule.',
  default: undefined,
})

export const M2tsSettingsSchema = t.Object(
  {
    AudioBufferModel: t.Optional(t.Intersect([M2tsAudioBufferModelSchema, t.Unknown()])),
    AudioDuration: t.Optional(t.Intersect([M2tsAudioDurationSchema, t.Unknown()])),
    AudioFramesPerPes: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    AudioPids: t.Optional(t.Intersect([ListOfIntegerMin32Max8182Schema, t.Unknown()])),
    Bitrate: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    BufferModel: t.Optional(t.Intersect([M2tsBufferModelSchema, t.Unknown()])),
    DataPTSControl: t.Optional(t.Intersect([M2tsDataPtsControlSchema, t.Unknown()])),
    DvbNitSettings: t.Optional(t.Intersect([DvbNitSettingsSchema, t.Unknown()])),
    DvbSdtSettings: t.Optional(t.Intersect([DvbSdtSettingsSchema, t.Unknown()])),
    DvbSubPids: t.Optional(t.Intersect([ListOfIntegerMin32Max8182Schema, t.Unknown()])),
    DvbTdtSettings: t.Optional(t.Intersect([DvbTdtSettingsSchema, t.Unknown()])),
    DvbTeletextPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    EbpAudioInterval: t.Optional(t.Intersect([M2tsEbpAudioIntervalSchema, t.Unknown()])),
    EbpPlacement: t.Optional(t.Intersect([M2tsEbpPlacementSchema, t.Unknown()])),
    EsRateInPes: t.Optional(t.Intersect([M2tsEsRateInPesSchema, t.Unknown()])),
    ForceTsVideoEbpOrder: t.Optional(t.Intersect([M2tsForceTsVideoEbpOrderSchema, t.Unknown()])),
    FragmentTime: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    KlvMetadata: t.Optional(t.Intersect([M2tsKlvMetadataSchema, t.Unknown()])),
    MaxPcrInterval: t.Optional(t.Intersect([IntegerMin0Max500Schema, t.Unknown()])),
    MinEbpInterval: t.Optional(t.Intersect([IntegerMin0Max10000Schema, t.Unknown()])),
    NielsenId3: t.Optional(t.Intersect([M2tsNielsenId3Schema, t.Unknown()])),
    NullPacketBitrate: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    PatInterval: t.Optional(t.Intersect([IntegerMin0Max1000Schema, t.Unknown()])),
    PcrControl: t.Optional(t.Intersect([M2tsPcrControlSchema, t.Unknown()])),
    PcrPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    PmtInterval: t.Optional(t.Intersect([IntegerMin0Max1000Schema, t.Unknown()])),
    PmtPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    PrivateMetadataPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    ProgramNumber: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    RateMode: t.Optional(t.Intersect([M2tsRateModeSchema, t.Unknown()])),
    Scte35Esam: t.Optional(t.Intersect([M2tsScte35EsamSchema, t.Unknown()])),
    Scte35Pid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    Scte35Source: t.Optional(t.Intersect([M2tsScte35SourceSchema, t.Unknown()])),
    SegmentationMarkers: t.Optional(t.Intersect([M2tsSegmentationMarkersSchema, t.Unknown()])),
    SegmentationStyle: t.Optional(t.Intersect([M2tsSegmentationStyleSchema, t.Unknown()])),
    SegmentationTime: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    TimedMetadataPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    TransportStreamId: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    VideoPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
  },
  {
    description:
      "MPEG-2 TS container settings. These apply to outputs in a File output group when the output's container (ContainerType) is MPEG-2 Transport Stream (M2TS). In these assets, data is organized by the program map table (PMT). Each transport stream program contains subsets of data, including audio, video, and metadata. Each of these subsets of data has a numerical label called a packet identifier (PID). Each transport stream program corresponds to one MediaConvert output. The PMT lists the types of data in a program along with their PID. Downstream systems and players use the program map table to look up the PID for each type of data it accesses and then uses the PIDs to locate specific data within the asset.",
  },
)

export const M3u8AudioDurationSchema = t.UnionEnum(
  ['DEFAULT_CODEC_DURATION', 'MATCH_VIDEO_DURATION'],
  {
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    default: undefined,
  },
)

export const M3u8DataPtsControlSchema = t.UnionEnum(['AUTO', 'ALIGN_TO_VIDEO'], {
  description:
    'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
  default: undefined,
})

export const M3u8NielsenId3Schema = t.UnionEnum(['INSERT', 'NONE'], {
  description:
    'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
  default: undefined,
})

export const M3u8PcrControlSchema = t.UnionEnum(['PCR_EVERY_PES_PACKET', 'CONFIGURED_PCR_PERIOD'], {
  description:
    'When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
  default: undefined,
})

export const M3u8Scte35SourceSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE) if you don't want manifest conditioning. Choose Passthrough (PASSTHROUGH) and choose Ad markers (adMarkers) if you do want manifest conditioning. In both cases, also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml).",
  default: undefined,
})

export const TimedMetadataSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    'Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH) to include ID3 metadata in this output. This includes ID3 metadata from the following features: ID3 timestamp period (timedMetadataId3Period), and Custom ID3 metadata inserter (timedMetadataInsertion). To exclude this ID3 metadata in this output: set ID3 metadata to None (NONE) or leave blank.',
  default: undefined,
})

export const M3u8SettingsSchema = t.Object(
  {
    AudioDuration: t.Optional(t.Intersect([M3u8AudioDurationSchema, t.Unknown()])),
    AudioFramesPerPes: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    AudioPids: t.Optional(t.Intersect([ListOfIntegerMin32Max8182Schema, t.Unknown()])),
    DataPTSControl: t.Optional(t.Intersect([M3u8DataPtsControlSchema, t.Unknown()])),
    MaxPcrInterval: t.Optional(t.Intersect([IntegerMin0Max500Schema, t.Unknown()])),
    NielsenId3: t.Optional(t.Intersect([M3u8NielsenId3Schema, t.Unknown()])),
    PatInterval: t.Optional(t.Intersect([IntegerMin0Max1000Schema, t.Unknown()])),
    PcrControl: t.Optional(t.Intersect([M3u8PcrControlSchema, t.Unknown()])),
    PcrPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    PmtInterval: t.Optional(t.Intersect([IntegerMin0Max1000Schema, t.Unknown()])),
    PmtPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    PrivateMetadataPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    ProgramNumber: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    Scte35Pid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    Scte35Source: t.Optional(t.Intersect([M3u8Scte35SourceSchema, t.Unknown()])),
    TimedMetadata: t.Optional(t.Intersect([TimedMetadataSchema, t.Unknown()])),
    TimedMetadataPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
    TransportStreamId: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    VideoPid: t.Optional(t.Intersect([IntegerMin32Max8182Schema, t.Unknown()])),
  },
  {
    description:
      'These settings relate to the MPEG-2 transport stream (MPEG2-TS) container for the MPEG2-TS segments in your HLS outputs.',
  },
)

export const MovClapAtomSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description: "When enabled, include 'clap' atom if appropriate for the video output settings.",
  default: undefined,
})

export const MovCslgAtomSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
  default: undefined,
})

export const MovMpeg2FourCCControlSchema = t.UnionEnum(['XDCAM', 'MPEG'], {
  description:
    'When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes. This increases compatibility with Apple editors and players, but may decrease compatibility with other players. Only applicable when the video codec is MPEG2.',
  default: undefined,
})

export const MovPaddingControlSchema = t.UnionEnum(['OMNEON', 'NONE'], {
  description:
    "Unless you need Omneon compatibility: Keep the default value, None. To make this output compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the 'elst' edit list atom. Note that this might cause file rejections when a recipient of the output file doesn't expect this extra padding.",
  default: undefined,
})

export const MovReferenceSchema = t.UnionEnum(['SELF_CONTAINED', 'EXTERNAL'], {
  description: 'Always keep the default value (SELF_CONTAINED) for this setting.',
  default: undefined,
})

export const MovSettingsSchema = t.Object(
  {
    ClapAtom: t.Optional(t.Intersect([MovClapAtomSchema, t.Unknown()])),
    CslgAtom: t.Optional(t.Intersect([MovCslgAtomSchema, t.Unknown()])),
    Mpeg2FourCCControl: t.Optional(t.Intersect([MovMpeg2FourCCControlSchema, t.Unknown()])),
    PaddingControl: t.Optional(t.Intersect([MovPaddingControlSchema, t.Unknown()])),
    Reference: t.Optional(t.Intersect([MovReferenceSchema, t.Unknown()])),
  },
  { description: 'These settings relate to your QuickTime MOV output container.' },
)

export const Mp4CslgAtomSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
  default: undefined,
})

export const IntegerMin0Max1Schema = t.Integer({ minimum: 0, maximum: 1 })

export const Mp4FreeSpaceBoxSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description: 'Inserts a free-space box immediately after the moov box.',
  default: undefined,
})

export const Mp4MoovPlacementSchema = t.UnionEnum(['PROGRESSIVE_DOWNLOAD', 'NORMAL'], {
  description:
    'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
  default: undefined,
})

export const Mp4SettingsSchema = t.Object(
  {
    AudioDuration: t.Optional(t.Intersect([CmfcAudioDurationSchema, t.Unknown()])),
    CslgAtom: t.Optional(t.Intersect([Mp4CslgAtomSchema, t.Unknown()])),
    CttsVersion: t.Optional(t.Intersect([IntegerMin0Max1Schema, t.Unknown()])),
    FreeSpaceBox: t.Optional(t.Intersect([Mp4FreeSpaceBoxSchema, t.Unknown()])),
    MoovPlacement: t.Optional(t.Intersect([Mp4MoovPlacementSchema, t.Unknown()])),
    Mp4MajorBrand: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'These settings relate to your MP4 output container. You can create audio only outputs with this container. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/supported-codecs-containers-audio-only.html#output-codecs-and-containers-supported-for-audio-only.',
  },
)

export const MpdAccessibilityCaptionHintsSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    'Optional. Choose Include (INCLUDE) to have MediaConvert mark up your DASH manifest with <Accessibility> elements for embedded 608 captions. This markup isn\'t generally required, but some video players require it to discover and play embedded 608 captions. Keep the default value, Exclude (EXCLUDE), to leave these elements out. When you enable this setting, this is the markup that MediaConvert includes in your manifest: <Accessibility schemeIdUri="urn:scte:dash:cc:cea-608:2015" value="CC1=eng"/>',
  default: undefined,
})

export const MpdAudioDurationSchema = t.UnionEnum(
  ['DEFAULT_CODEC_DURATION', 'MATCH_VIDEO_DURATION'],
  {
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
    default: undefined,
  },
)

export const MpdCaptionContainerTypeSchema = t.UnionEnum(['RAW', 'FRAGMENTED_MP4'], {
  description:
    'Use this setting only in DASH output groups that include sidecar TTML or IMSC captions. You specify sidecar captions in a separate output from your audio and video. Choose Raw (RAW) for captions in a single XML file in a raw container. Choose Fragmented MPEG-4 (FRAGMENTED_MP4) for captions in XML format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from your video and audio fragmented MP4 files.',
  default: undefined,
})

export const MpdKlvMetadataSchema = t.UnionEnum(['NONE', 'PASSTHROUGH'], {
  description:
    'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  default: undefined,
})

export const MpdManifestMetadataSignalingSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
  default: undefined,
})

export const MpdScte35EsamSchema = t.UnionEnum(['INSERT', 'NONE'], {
  description:
    'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
  default: undefined,
})

export const MpdScte35SourceSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
  default: undefined,
})

export const MpdTimedMetadataSchema = t.UnionEnum(['PASSTHROUGH', 'NONE'], {
  description:
    'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
  default: undefined,
})

export const MpdTimedMetadataBoxVersionSchema = t.UnionEnum(['VERSION_0', 'VERSION_1'], {
  description:
    'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
  default: undefined,
})

export const MpdSettingsSchema = t.Object(
  {
    AccessibilityCaptionHints: t.Optional(
      t.Intersect([MpdAccessibilityCaptionHintsSchema, t.Unknown()]),
    ),
    AudioDuration: t.Optional(t.Intersect([MpdAudioDurationSchema, t.Unknown()])),
    CaptionContainerType: t.Optional(t.Intersect([MpdCaptionContainerTypeSchema, t.Unknown()])),
    KlvMetadata: t.Optional(t.Intersect([MpdKlvMetadataSchema, t.Unknown()])),
    ManifestMetadataSignaling: t.Optional(
      t.Intersect([MpdManifestMetadataSignalingSchema, t.Unknown()]),
    ),
    Scte35Esam: t.Optional(t.Intersect([MpdScte35EsamSchema, t.Unknown()])),
    Scte35Source: t.Optional(t.Intersect([MpdScte35SourceSchema, t.Unknown()])),
    TimedMetadata: t.Optional(t.Intersect([MpdTimedMetadataSchema, t.Unknown()])),
    TimedMetadataBoxVersion: t.Optional(
      t.Intersect([MpdTimedMetadataBoxVersionSchema, t.Unknown()]),
    ),
    TimedMetadataSchemeIdUri: t.Optional(t.Intersect([StringMax1000Schema, t.Unknown()])),
    TimedMetadataValue: t.Optional(t.Intersect([StringMax1000Schema, t.Unknown()])),
  },
  {
    description:
      'These settings relate to the fragmented MP4 container for the segments in your DASH outputs.',
  },
)

export const MxfAfdSignalingSchema = t.UnionEnum(['NO_COPY', 'COPY_FROM_VIDEO'], {
  description:
    "Optional. When you have AFD signaling set up in your output video stream, use this setting to choose whether to also include it in the MXF wrapper. Choose Don't copy (NO_COPY) to exclude AFD signaling from the MXF wrapper. Choose Copy from video stream (COPY_FROM_VIDEO) to copy the AFD values from the video stream for this output to the MXF wrapper. Regardless of which option you choose, the AFD values remain in the video stream. Related settings: To set up your output to include or exclude AFD values, see AfdSignaling, under VideoDescription. On the console, find AFD signaling under the output's video encoding settings.",
  default: undefined,
})

export const MxfProfileSchema = t.UnionEnum(['D_10', 'XDCAM', 'OP1A', 'XAVC'], {
  description:
    'Specify the MXF profile, also called shim, for this output. When you choose Auto, MediaConvert chooses a profile based on the video codec and resolution. For a list of codecs supported with each MXF profile, see https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html. For more information about the automatic selection behavior, see https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.',
  default: undefined,
})

export const MxfXavcDurationModeSchema = t.UnionEnum(
  ['ALLOW_ANY_DURATION', 'DROP_FRAMES_FOR_COMPLIANCE'],
  {
    description:
      'To create an output that complies with the XAVC file format guidelines for interoperability, keep the default value, Drop frames for compliance (DROP_FRAMES_FOR_COMPLIANCE). To include all frames from your input in this output, keep the default setting, Allow any duration (ALLOW_ANY_DURATION). The number of frames that MediaConvert excludes when you set this to Drop frames for compliance depends on the output frame rate and duration.',
    default: undefined,
  },
)

export const MxfXavcProfileSettingsSchema = t.Object(
  {
    DurationMode: t.Optional(t.Intersect([MxfXavcDurationModeSchema, t.Unknown()])),
    MaxAncDataSize: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
  },
  {
    description:
      'Specify the XAVC profile settings for MXF outputs when you set your MXF profile to XAVC.',
  },
)

export const MxfSettingsSchema = t.Object(
  {
    AfdSignaling: t.Optional(t.Intersect([MxfAfdSignalingSchema, t.Unknown()])),
    Profile: t.Optional(t.Intersect([MxfProfileSchema, t.Unknown()])),
    XavcProfileSettings: t.Optional(t.Intersect([MxfXavcProfileSettingsSchema, t.Unknown()])),
  },
  { description: 'These settings relate to your MXF output container.' },
)

export const ContainerSettingsSchema = t.Object(
  {
    CmfcSettings: t.Optional(t.Intersect([CmfcSettingsSchema, t.Unknown()])),
    Container: t.Optional(t.Intersect([ContainerTypeSchema, t.Unknown()])),
    F4vSettings: t.Optional(t.Intersect([F4vSettingsSchema, t.Unknown()])),
    M2tsSettings: t.Optional(t.Intersect([M2tsSettingsSchema, t.Unknown()])),
    M3u8Settings: t.Optional(t.Intersect([M3u8SettingsSchema, t.Unknown()])),
    MovSettings: t.Optional(t.Intersect([MovSettingsSchema, t.Unknown()])),
    Mp4Settings: t.Optional(t.Intersect([Mp4SettingsSchema, t.Unknown()])),
    MpdSettings: t.Optional(t.Intersect([MpdSettingsSchema, t.Unknown()])),
    MxfSettings: t.Optional(t.Intersect([MxfSettingsSchema, t.Unknown()])),
  },
  { description: 'Container specific settings.' },
)

export const HlsAudioOnlyContainerSchema = t.UnionEnum(['AUTOMATIC', 'M2TS'], {
  description:
    'Use this setting only in audio-only outputs. Choose MPEG-2 Transport Stream (M2TS) to create a file in an MPEG2-TS container. Keep the default value Automatic (AUTOMATIC) to create a raw audio-only file with no container. Regardless of the value that you specify here, if this output has video, the service will place outputs into an MPEG2-TS container.',
  default: undefined,
})

export const HlsAudioTrackTypeSchema = t.UnionEnum(
  [
    'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT',
    'ALTERNATE_AUDIO_AUTO_SELECT',
    'ALTERNATE_AUDIO_NOT_AUTO_SELECT',
    'AUDIO_ONLY_VARIANT_STREAM',
  ],
  {
    description:
      'Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES Alternate Audio, not Auto Select Alternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
    default: undefined,
  },
)

export const HlsDescriptiveVideoServiceFlagSchema = t.UnionEnum(['DONT_FLAG', 'FLAG'], {
  description:
    'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
  default: undefined,
})

export const HlsIFrameOnlyManifestSchema = t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
  description:
    "Choose Include (INCLUDE) to have MediaConvert generate a child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
  default: undefined,
})

export const HlsSettingsSchema = t.Object(
  {
    AudioGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AudioOnlyContainer: t.Optional(t.Intersect([HlsAudioOnlyContainerSchema, t.Unknown()])),
    AudioRenditionSets: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AudioTrackType: t.Optional(t.Intersect([HlsAudioTrackTypeSchema, t.Unknown()])),
    DescriptiveVideoServiceFlag: t.Optional(
      t.Intersect([HlsDescriptiveVideoServiceFlagSchema, t.Unknown()]),
    ),
    IFrameOnlyManifest: t.Optional(t.Intersect([HlsIFrameOnlyManifestSchema, t.Unknown()])),
    SegmentModifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Settings for HLS output groups' },
)

export const OutputSettingsSchema = t.Object(
  { HlsSettings: t.Optional(t.Intersect([HlsSettingsSchema, t.Unknown()])) },
  { description: 'Specific settings for this type of output.' },
)

export const StringMin0Schema = t.String({ minLength: 0 })

export const AfdSignalingSchema = t.UnionEnum(['NONE', 'AUTO', 'FIXED'], {
  description:
    'This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling (AfdSignaling) to specify whether the service includes AFD values in the output video data and what those values are. * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input AFD values and instead encode the value specified in the job. * Choose Auto to calculate output AFD values based on the input AFD scaler data.',
  default: undefined,
})

export const AntiAliasSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'The anti-alias filter is automatically applied to all outputs. The service no longer accepts the value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the setting.',
  default: undefined,
})

export const Av1AdaptiveQuantizationSchema = t.UnionEnum(
  ['OFF', 'LOW', 'MEDIUM', 'HIGH', 'HIGHER', 'MAX'],
  {
    description:
      'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to Spatial adaptive quantization (spatialAdaptiveQuantization).',
    default: undefined,
  },
)

export const Av1BitDepthSchema = t.UnionEnum(['BIT_8', 'BIT_10'], {
  description:
    'Specify the Bit depth (Av1BitDepth). You can choose 8-bit (BIT_8) or 10-bit (BIT_10).',
  default: undefined,
})

export const Av1FramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const Av1FramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const IntegerMin1000Max1152000000Schema = t.Integer({ minimum: 1000, maximum: 1152000000 })

export const IntegerMin0Max15Schema = t.Integer({ minimum: 0, maximum: 15 })

export const IntegerMin1Max10Schema = t.Integer({ minimum: 1, maximum: 10 })

export const DoubleMin0Max1Schema = t.Number({ format: 'double' })

export const Av1QvbrSettingsSchema = t.Object(
  {
    QvbrQualityLevel: t.Optional(t.Intersect([IntegerMin1Max10Schema, t.Unknown()])),
    QvbrQualityLevelFineTune: t.Optional(t.Intersect([DoubleMin0Max1Schema, t.Unknown()])),
  },
  {
    description:
      'Settings for quality-defined variable bitrate encoding with the AV1 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  },
)

export const Av1RateControlModeSchema = t.Literal('QVBR', {
  description:
    "'With AV1 outputs, for rate control mode, MediaConvert supports only quality-defined variable bitrate (QVBR). You can''t use CBR or VBR.'",
})

export const IntegerMin1Max32Schema = t.Integer({ minimum: 1, maximum: 32 })

export const Av1SpatialAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  default: undefined,
})

export const Av1SettingsSchema = t.Object(
  {
    AdaptiveQuantization: t.Optional(t.Intersect([Av1AdaptiveQuantizationSchema, t.Unknown()])),
    BitDepth: t.Optional(t.Intersect([Av1BitDepthSchema, t.Unknown()])),
    FramerateControl: t.Optional(t.Intersect([Av1FramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([Av1FramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerMin1000Max1152000000Schema, t.Unknown()])),
    NumberBFramesBetweenReferenceFrames: t.Optional(
      t.Intersect([IntegerMin0Max15Schema, t.Unknown()]),
    ),
    QvbrSettings: t.Optional(t.Intersect([Av1QvbrSettingsSchema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([Av1RateControlModeSchema, t.Unknown()])),
    Slices: t.Optional(t.Intersect([IntegerMin1Max32Schema, t.Unknown()])),
    SpatialAdaptiveQuantization: t.Optional(
      t.Intersect([Av1SpatialAdaptiveQuantizationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Required when you set Codec, under VideoDescription>CodecSettings to the value AV1.',
  },
)

export const AvcIntraClassSchema = t.UnionEnum(
  ['CLASS_50', 'CLASS_100', 'CLASS_200', 'CLASS_4K_2K'],
  {
    description:
      'Specify the AVC-Intra class of your output. The AVC-Intra class selection determines the output video bit rate depending on the frame rate of the output. Outputs with higher class values have higher bitrates and improved image quality. Note that for Class 4K/2K, MediaConvert supports only 4:2:2 chroma subsampling.',
    default: undefined,
  },
)

export const AvcIntraUhdQualityTuningLevelSchema = t.UnionEnum(['SINGLE_PASS', 'MULTI_PASS'], {
  description:
    'Optional. Use Quality tuning level (qualityTuningLevel) to choose how many transcoding passes MediaConvert does with your video. When you choose Multi-pass (MULTI_PASS), your video quality is better and your output bitrate is more accurate. That is, the actual bitrate of your output is closer to the target bitrate defined in the specification. When you choose Single-pass (SINGLE_PASS), your encoding time is faster. The default behavior is Single-pass (SINGLE_PASS).',
  default: undefined,
})

export const AvcIntraUhdSettingsSchema = t.Object(
  {
    QualityTuningLevel: t.Optional(t.Intersect([AvcIntraUhdQualityTuningLevelSchema, t.Unknown()])),
  },
  {
    description:
      "Optional when you set AVC-Intra class (avcIntraClass) to Class 4K/2K (CLASS_4K_2K). When you set AVC-Intra class to a different value, this object isn't allowed.",
  },
)

export const AvcIntraFramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const AvcIntraFramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const IntegerMin24Max60000Schema = t.Integer({ minimum: 24, maximum: 60000 })

export const AvcIntraInterlaceModeSchema = t.UnionEnum(
  ['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'],
  {
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    default: undefined,
  },
)

export const AvcIntraScanTypeConversionModeSchema = t.UnionEnum(
  ['INTERLACED', 'INTERLACED_OPTIMIZE'],
  {
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    default: undefined,
  },
)

export const AvcIntraSlowPalSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  default: undefined,
})

export const AvcIntraTelecineSchema = t.UnionEnum(['NONE', 'HARD'], {
  description:
    'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  default: undefined,
})

export const AvcIntraSettingsSchema = t.Object(
  {
    AvcIntraClass: t.Optional(t.Intersect([AvcIntraClassSchema, t.Unknown()])),
    AvcIntraUhdSettings: t.Optional(t.Intersect([AvcIntraUhdSettingsSchema, t.Unknown()])),
    FramerateControl: t.Optional(t.Intersect([AvcIntraFramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([AvcIntraFramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max1001Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin24Max60000Schema, t.Unknown()])),
    InterlaceMode: t.Optional(t.Intersect([AvcIntraInterlaceModeSchema, t.Unknown()])),
    ScanTypeConversionMode: t.Optional(
      t.Intersect([AvcIntraScanTypeConversionModeSchema, t.Unknown()]),
    ),
    SlowPal: t.Optional(t.Intersect([AvcIntraSlowPalSchema, t.Unknown()])),
    Telecine: t.Optional(t.Intersect([AvcIntraTelecineSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you choose AVC-Intra for your output video codec. For more information about the AVC-Intra settings, see the relevant specification. For detailed information about SD and HD in AVC-Intra, see https://ieeexplore.ieee.org/document/7290936. For information about 4K/2K in AVC-Intra, see https://pro-av.panasonic.net/en/avc-ultra/AVC-ULTRAoverview.pdf.',
  },
)

export const VideoCodecSchema = t.UnionEnum(
  [
    'AV1',
    'AVC_INTRA',
    'FRAME_CAPTURE',
    'H_264',
    'H_265',
    'MPEG2',
    'PRORES',
    'VC3',
    'VP8',
    'VP9',
    'XAVC',
  ],
  { description: 'Type of video codec', default: undefined },
)

export const IntegerMin1Max10000000Schema = t.Integer({ minimum: 1, maximum: 10000000 })

export const IntegerMin1Max100Schema = t.Integer({ minimum: 1, maximum: 100 })

export const FrameCaptureSettingsSchema = t.Object(
  {
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    MaxCaptures: t.Optional(t.Intersect([IntegerMin1Max10000000Schema, t.Unknown()])),
    Quality: t.Optional(t.Intersect([IntegerMin1Max100Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value FRAME_CAPTURE.',
  },
)

export const H264AdaptiveQuantizationSchema = t.UnionEnum(
  ['OFF', 'AUTO', 'LOW', 'MEDIUM', 'HIGH', 'HIGHER', 'MAX'],
  {
    description:
      "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set H264AdaptiveQuantization to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization (H264AdaptiveQuantization) to Off (OFF). Related settings: The value that you choose here applies to the following settings: H264FlickerAdaptiveQuantization, H264SpatialAdaptiveQuantization, and H264TemporalAdaptiveQuantization.",
    default: undefined,
  },
)

export const BandwidthReductionFilterSharpeningSchema = t.UnionEnum(
  ['LOW', 'MEDIUM', 'HIGH', 'OFF'],
  {
    description:
      'Optionally specify the level of sharpening to apply when you use the Bandwidth reduction filter.  Sharpening adds contrast to the edges of your video content and can reduce softness. Keep the default value Off to apply no sharpening. Set Sharpening strength to Low to apply a minimal amount of sharpening, or High to apply a maximum amount of sharpening.',
    default: undefined,
  },
)

export const BandwidthReductionFilterStrengthSchema = t.UnionEnum(
  ['LOW', 'MEDIUM', 'HIGH', 'AUTO', 'OFF'],
  {
    description:
      'Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that you choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in video quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth reduction, choose High. We recommend that you choose High for low bitrate outputs. Note that High may incur a slight increase in the softness of your output.',
    default: undefined,
  },
)

export const BandwidthReductionFilterSchema = t.Object(
  {
    Sharpening: t.Optional(t.Intersect([BandwidthReductionFilterSharpeningSchema, t.Unknown()])),
    Strength: t.Optional(t.Intersect([BandwidthReductionFilterStrengthSchema, t.Unknown()])),
  },
  {
    description:
      'The Bandwidth reduction filter increases the video quality of your output relative to its bitrate. Use to lower the bitrate of your constant quality QVBR output, with little or no perceptual decrease in quality. Or, use to increase the video quality of outputs with other rate control modes relative to the bitrate that you specify. Bandwidth reduction increases further when your input is low quality or noisy. Outputs that use this feature incur pro-tier pricing. When you include Bandwidth reduction filter, you cannot include the Noise reducer preprocessor.',
  },
)

export const H264CodecLevelSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      "Specify an H.264 level that is consistent with your output video settings. If you aren't sure what level to specify, choose Auto (AUTO).",
    default: undefined,
  },
)

export const H264CodecProfileSchema = t.UnionEnum(
  ['BASELINE', 'HIGH', 'HIGH_10BIT', 'HIGH_422', 'HIGH_422_10BIT', 'MAIN'],
  {
    description:
      'H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License.',
    default: undefined,
  },
)

export const H264DynamicSubGopSchema = t.UnionEnum(['ADAPTIVE', 'STATIC'], {
  description:
    'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  default: undefined,
})

export const H264EntropyEncodingSchema = t.UnionEnum(['CABAC', 'CAVLC'], {
  description: 'Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC.',
  default: undefined,
})

export const H264FieldEncodingSchema = t.UnionEnum(['PAFF', 'FORCE_FIELD', 'MBAFF'], {
  description:
    'The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have MediaConvert use PAFF encoding for interlaced outputs. Choose Force field (FORCE_FIELD) to disable PAFF encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have MediaConvert use MBAFF encoding for interlaced outputs.',
  default: undefined,
})

export const H264FlickerAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264FlickerAdaptiveQuantization is Disabled (DISABLED). Change this value to Enabled (ENABLED) to reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. To manually enable or disable H264FlickerAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.',
  default: undefined,
})

export const H264FramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const H264FramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const H264GopBReferenceSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'If enable, use reference B frames for GOP structures that have B frames > 1.',
  default: undefined,
})

export const H264GopSizeUnitsSchema = t.UnionEnum(['FRAMES', 'SECONDS', 'AUTO'], {
  description:
    "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
  default: undefined,
})

export const IntegerMin0Max1152000000Schema = t.Integer({ minimum: 0, maximum: 1152000000 })

export const H264InterlaceModeSchema = t.UnionEnum(
  ['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'],
  {
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    default: undefined,
  },
)

export const IntegerMin0Max30Schema = t.Integer({ minimum: 0, maximum: 30 })

export const IntegerMin0Max7Schema = t.Integer({ minimum: 0, maximum: 7 })

export const H264ParControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  default: undefined,
})

export const H264QualityTuningLevelSchema = t.UnionEnum(
  ['SINGLE_PASS', 'SINGLE_PASS_HQ', 'MULTI_PASS_HQ'],
  {
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    default: undefined,
  },
)

export const H264QvbrSettingsSchema = t.Object(
  {
    MaxAverageBitrate: t.Optional(t.Intersect([IntegerMin1000Max1152000000Schema, t.Unknown()])),
    QvbrQualityLevel: t.Optional(t.Intersect([IntegerMin1Max10Schema, t.Unknown()])),
    QvbrQualityLevelFineTune: t.Optional(t.Intersect([DoubleMin0Max1Schema, t.Unknown()])),
  },
  {
    description:
      'Settings for quality-defined variable bitrate encoding with the H.264 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  },
)

export const H264RateControlModeSchema = t.UnionEnum(['VBR', 'CBR', 'QVBR'], {
  description:
    'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
  default: undefined,
})

export const H264RepeatPpsSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Places a PPS header on each encoded picture, even if repeated.',
  default: undefined,
})

export const H264ScanTypeConversionModeSchema = t.UnionEnum(['INTERLACED', 'INTERLACED_OPTIMIZE'], {
  description:
    "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  default: undefined,
})

export const H264SceneChangeDetectSchema = t.UnionEnum(
  ['DISABLED', 'ENABLED', 'TRANSITION_DETECTION'],
  {
    description:
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
    default: undefined,
  },
)

export const H264SlowPalSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  default: undefined,
})

export const IntegerMin0Max128Schema = t.Integer({ minimum: 0, maximum: 128 })

export const H264SpatialAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "Only use this setting when you change the default value, Auto (AUTO), for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264SpatialAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to set H264SpatialAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (H264AdaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher. To manually enable or disable H264SpatialAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
  default: undefined,
})

export const H264SyntaxSchema = t.UnionEnum(['DEFAULT', 'RP2027'], {
  description: 'Produces a bitstream compliant with SMPTE RP-2027.',
  default: undefined,
})

export const H264TelecineSchema = t.UnionEnum(['NONE', 'SOFT', 'HARD'], {
  description:
    'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  default: undefined,
})

export const H264TemporalAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264TemporalAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to set H264TemporalAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization). To manually enable or disable H264TemporalAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
  default: undefined,
})

export const H264UnregisteredSeiTimecodeSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
  default: undefined,
})

export const H264SettingsSchema = t.Object(
  {
    AdaptiveQuantization: t.Optional(t.Intersect([H264AdaptiveQuantizationSchema, t.Unknown()])),
    BandwidthReductionFilter: t.Optional(
      t.Intersect([BandwidthReductionFilterSchema, t.Unknown()]),
    ),
    Bitrate: t.Optional(t.Intersect([IntegerMin1000Max1152000000Schema, t.Unknown()])),
    CodecLevel: t.Optional(t.Intersect([H264CodecLevelSchema, t.Unknown()])),
    CodecProfile: t.Optional(t.Intersect([H264CodecProfileSchema, t.Unknown()])),
    DynamicSubGop: t.Optional(t.Intersect([H264DynamicSubGopSchema, t.Unknown()])),
    EntropyEncoding: t.Optional(t.Intersect([H264EntropyEncodingSchema, t.Unknown()])),
    FieldEncoding: t.Optional(t.Intersect([H264FieldEncodingSchema, t.Unknown()])),
    FlickerAdaptiveQuantization: t.Optional(
      t.Intersect([H264FlickerAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    FramerateControl: t.Optional(t.Intersect([H264FramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([H264FramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    GopBReference: t.Optional(t.Intersect([H264GopBReferenceSchema, t.Unknown()])),
    GopClosedCadence: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    GopSizeUnits: t.Optional(t.Intersect([H264GopSizeUnitsSchema, t.Unknown()])),
    HrdBufferFinalFillPercentage: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    HrdBufferInitialFillPercentage: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    HrdBufferSize: t.Optional(t.Intersect([IntegerMin0Max1152000000Schema, t.Unknown()])),
    InterlaceMode: t.Optional(t.Intersect([H264InterlaceModeSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerMin1000Max1152000000Schema, t.Unknown()])),
    MinIInterval: t.Optional(t.Intersect([IntegerMin0Max30Schema, t.Unknown()])),
    NumberBFramesBetweenReferenceFrames: t.Optional(
      t.Intersect([IntegerMin0Max7Schema, t.Unknown()]),
    ),
    NumberReferenceFrames: t.Optional(t.Intersect([IntegerMin1Max6Schema, t.Unknown()])),
    ParControl: t.Optional(t.Intersect([H264ParControlSchema, t.Unknown()])),
    ParDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ParNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    QualityTuningLevel: t.Optional(t.Intersect([H264QualityTuningLevelSchema, t.Unknown()])),
    QvbrSettings: t.Optional(t.Intersect([H264QvbrSettingsSchema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([H264RateControlModeSchema, t.Unknown()])),
    RepeatPps: t.Optional(t.Intersect([H264RepeatPpsSchema, t.Unknown()])),
    ScanTypeConversionMode: t.Optional(
      t.Intersect([H264ScanTypeConversionModeSchema, t.Unknown()]),
    ),
    SceneChangeDetect: t.Optional(t.Intersect([H264SceneChangeDetectSchema, t.Unknown()])),
    Slices: t.Optional(t.Intersect([IntegerMin1Max32Schema, t.Unknown()])),
    SlowPal: t.Optional(t.Intersect([H264SlowPalSchema, t.Unknown()])),
    Softness: t.Optional(t.Intersect([IntegerMin0Max128Schema, t.Unknown()])),
    SpatialAdaptiveQuantization: t.Optional(
      t.Intersect([H264SpatialAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    Syntax: t.Optional(t.Intersect([H264SyntaxSchema, t.Unknown()])),
    Telecine: t.Optional(t.Intersect([H264TelecineSchema, t.Unknown()])),
    TemporalAdaptiveQuantization: t.Optional(
      t.Intersect([H264TemporalAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    UnregisteredSeiTimecode: t.Optional(
      t.Intersect([H264UnregisteredSeiTimecodeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value H_264.',
  },
)

export const H265AdaptiveQuantizationSchema = t.UnionEnum(
  ['OFF', 'LOW', 'MEDIUM', 'HIGH', 'HIGHER', 'MAX', 'AUTO'],
  {
    description:
      'When you set Adaptive Quantization (H265AdaptiveQuantization) to Auto (AUTO), or leave blank, MediaConvert automatically applies quantization to improve the video quality of your output. Set Adaptive Quantization to Low (LOW), Medium (MEDIUM), High (HIGH), Higher (HIGHER), or Max (MAX) to manually control the strength of the quantization filter. When you do, you can specify a value for Spatial Adaptive Quantization (H265SpatialAdaptiveQuantization), Temporal Adaptive Quantization (H265TemporalAdaptiveQuantization), and Flicker Adaptive Quantization (H265FlickerAdaptiveQuantization), to further control the quantization filter. Set Adaptive Quantization to Off (OFF) to apply no quantization to your output.',
    default: undefined,
  },
)

export const H265AlternateTransferFunctionSeiSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG) Electro-Optical Transfer Function (EOTF).',
  default: undefined,
})

export const IntegerMin1000Max1466400000Schema = t.Integer({ minimum: 1000, maximum: 1466400000 })

export const H265CodecLevelSchema = t.UnionEnum(
  [
    'AUTO',
    'LEVEL_1',
    'LEVEL_2',
    'LEVEL_2_1',
    'LEVEL_3',
    'LEVEL_3_1',
    'LEVEL_4',
    'LEVEL_4_1',
    'LEVEL_5',
    'LEVEL_5_1',
    'LEVEL_5_2',
    'LEVEL_6',
    'LEVEL_6_1',
    'LEVEL_6_2',
  ],
  { description: 'H.265 Level.', default: undefined },
)

export const H265CodecProfileSchema = t.UnionEnum(
  [
    'MAIN_MAIN',
    'MAIN_HIGH',
    'MAIN10_MAIN',
    'MAIN10_HIGH',
    'MAIN_422_8BIT_MAIN',
    'MAIN_422_8BIT_HIGH',
    'MAIN_422_10BIT_MAIN',
    'MAIN_422_10BIT_HIGH',
  ],
  {
    description:
      'Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are only available with the HEVC 4:2:2 License.',
    default: undefined,
  },
)

export const H265DynamicSubGopSchema = t.UnionEnum(['ADAPTIVE', 'STATIC'], {
  description:
    'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  default: undefined,
})

export const H265FlickerAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set adaptiveQuantization to a value other than Off (OFF).',
  default: undefined,
})

export const H265FramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const H265FramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const H265GopBReferenceSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'If enable, use reference B frames for GOP structures that have B frames > 1.',
  default: undefined,
})

export const H265GopSizeUnitsSchema = t.UnionEnum(['FRAMES', 'SECONDS', 'AUTO'], {
  description:
    "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
  default: undefined,
})

export const IntegerMin0Max1466400000Schema = t.Integer({ minimum: 0, maximum: 1466400000 })

export const H265InterlaceModeSchema = t.UnionEnum(
  ['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'],
  {
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    default: undefined,
  },
)

export const H265ParControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  default: undefined,
})

export const H265QualityTuningLevelSchema = t.UnionEnum(
  ['SINGLE_PASS', 'SINGLE_PASS_HQ', 'MULTI_PASS_HQ'],
  {
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    default: undefined,
  },
)

export const H265QvbrSettingsSchema = t.Object(
  {
    MaxAverageBitrate: t.Optional(t.Intersect([IntegerMin1000Max1466400000Schema, t.Unknown()])),
    QvbrQualityLevel: t.Optional(t.Intersect([IntegerMin1Max10Schema, t.Unknown()])),
    QvbrQualityLevelFineTune: t.Optional(t.Intersect([DoubleMin0Max1Schema, t.Unknown()])),
  },
  {
    description:
      'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  },
)

export const H265RateControlModeSchema = t.UnionEnum(['VBR', 'CBR', 'QVBR'], {
  description:
    'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
  default: undefined,
})

export const H265SampleAdaptiveOffsetFilterModeSchema = t.UnionEnum(
  ['DEFAULT', 'ADAPTIVE', 'OFF'],
  {
    description:
      'Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best strength based on content',
    default: undefined,
  },
)

export const H265ScanTypeConversionModeSchema = t.UnionEnum(['INTERLACED', 'INTERLACED_OPTIMIZE'], {
  description:
    "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  default: undefined,
})

export const H265SceneChangeDetectSchema = t.UnionEnum(
  ['DISABLED', 'ENABLED', 'TRANSITION_DETECTION'],
  {
    description:
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
    default: undefined,
  },
)

export const H265SlowPalSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  default: undefined,
})

export const H265SpatialAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  default: undefined,
})

export const H265TelecineSchema = t.UnionEnum(['NONE', 'SOFT', 'HARD'], {
  description:
    'This field applies only if the Streams > Advanced > Framerate (framerate) field is set to 29.970. This field works with the Streams > Advanced > Preprocessors > Deinterlacer field (deinterlace_mode) and the Streams > Advanced > Interlaced Mode field (interlace_mode) to identify the scan type for the output: Progressive, Interlaced, Hard Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. - Soft: produces 23.976; the player converts this output to 29.97i.',
  default: undefined,
})

export const H265TemporalAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  default: undefined,
})

export const H265TemporalIdsSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Enables temporal layer identifiers in the encoded bitstream. Up to 3 layers are supported depending on GOP structure: I- and P-frames form one layer, reference B-frames can form a second layer and non-reference b-frames can form a third layer. Decoders can optionally decode only the lower temporal layers to generate a lower frame rate output. For example, given a bitstream with temporal IDs and with b-frames = 1 (i.e. IbPbPb display order), a decoder could decode all the frames for full frame rate output or only the I and P frames (lowest temporal layer) for a half frame rate output.',
  default: undefined,
})

export const H265TilesSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded pictures.',
  default: undefined,
})

export const H265UnregisteredSeiTimecodeSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description: 'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
  default: undefined,
})

export const H265WriteMp4PackagingTypeSchema = t.UnionEnum(['HVC1', 'HEV1'], {
  description:
    "If the location of parameter set NAL units doesn't matter in your workflow, ignore this setting. Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an MPEG-4 container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample headers but not in the samples directly. For MP4 outputs, when you choose HVC1, your output video might not work properly with some downstream systems and video players. The service defaults to marking your output as HEV1. For these outputs, the service writes parameter set NAL units directly into the samples.",
  default: undefined,
})

export const H265SettingsSchema = t.Object(
  {
    AdaptiveQuantization: t.Optional(t.Intersect([H265AdaptiveQuantizationSchema, t.Unknown()])),
    AlternateTransferFunctionSei: t.Optional(
      t.Intersect([H265AlternateTransferFunctionSeiSchema, t.Unknown()]),
    ),
    Bitrate: t.Optional(t.Intersect([IntegerMin1000Max1466400000Schema, t.Unknown()])),
    CodecLevel: t.Optional(t.Intersect([H265CodecLevelSchema, t.Unknown()])),
    CodecProfile: t.Optional(t.Intersect([H265CodecProfileSchema, t.Unknown()])),
    DynamicSubGop: t.Optional(t.Intersect([H265DynamicSubGopSchema, t.Unknown()])),
    FlickerAdaptiveQuantization: t.Optional(
      t.Intersect([H265FlickerAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    FramerateControl: t.Optional(t.Intersect([H265FramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([H265FramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    GopBReference: t.Optional(t.Intersect([H265GopBReferenceSchema, t.Unknown()])),
    GopClosedCadence: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    GopSizeUnits: t.Optional(t.Intersect([H265GopSizeUnitsSchema, t.Unknown()])),
    HrdBufferFinalFillPercentage: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    HrdBufferInitialFillPercentage: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    HrdBufferSize: t.Optional(t.Intersect([IntegerMin0Max1466400000Schema, t.Unknown()])),
    InterlaceMode: t.Optional(t.Intersect([H265InterlaceModeSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerMin1000Max1466400000Schema, t.Unknown()])),
    MinIInterval: t.Optional(t.Intersect([IntegerMin0Max30Schema, t.Unknown()])),
    NumberBFramesBetweenReferenceFrames: t.Optional(
      t.Intersect([IntegerMin0Max7Schema, t.Unknown()]),
    ),
    NumberReferenceFrames: t.Optional(t.Intersect([IntegerMin1Max6Schema, t.Unknown()])),
    ParControl: t.Optional(t.Intersect([H265ParControlSchema, t.Unknown()])),
    ParDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ParNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    QualityTuningLevel: t.Optional(t.Intersect([H265QualityTuningLevelSchema, t.Unknown()])),
    QvbrSettings: t.Optional(t.Intersect([H265QvbrSettingsSchema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([H265RateControlModeSchema, t.Unknown()])),
    SampleAdaptiveOffsetFilterMode: t.Optional(
      t.Intersect([H265SampleAdaptiveOffsetFilterModeSchema, t.Unknown()]),
    ),
    ScanTypeConversionMode: t.Optional(
      t.Intersect([H265ScanTypeConversionModeSchema, t.Unknown()]),
    ),
    SceneChangeDetect: t.Optional(t.Intersect([H265SceneChangeDetectSchema, t.Unknown()])),
    Slices: t.Optional(t.Intersect([IntegerMin1Max32Schema, t.Unknown()])),
    SlowPal: t.Optional(t.Intersect([H265SlowPalSchema, t.Unknown()])),
    SpatialAdaptiveQuantization: t.Optional(
      t.Intersect([H265SpatialAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    Telecine: t.Optional(t.Intersect([H265TelecineSchema, t.Unknown()])),
    TemporalAdaptiveQuantization: t.Optional(
      t.Intersect([H265TemporalAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    TemporalIds: t.Optional(t.Intersect([H265TemporalIdsSchema, t.Unknown()])),
    Tiles: t.Optional(t.Intersect([H265TilesSchema, t.Unknown()])),
    UnregisteredSeiTimecode: t.Optional(
      t.Intersect([H265UnregisteredSeiTimecodeSchema, t.Unknown()]),
    ),
    WriteMp4PackagingType: t.Optional(t.Intersect([H265WriteMp4PackagingTypeSchema, t.Unknown()])),
  },
  { description: 'Settings for H265 codec' },
)

export const Mpeg2AdaptiveQuantizationSchema = t.UnionEnum(['OFF', 'LOW', 'MEDIUM', 'HIGH'], {
  description:
    'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to the following settings: Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).',
  default: undefined,
})

export const IntegerMin1000Max288000000Schema = t.Integer({ minimum: 1000, maximum: 288000000 })

export const Mpeg2CodecLevelSchema = t.UnionEnum(['AUTO', 'LOW', 'MAIN', 'HIGH1440', 'HIGH'], {
  description: 'Use Level (Mpeg2CodecLevel) to set the MPEG-2 level for the video output.',
  default: undefined,
})

export const Mpeg2CodecProfileSchema = t.UnionEnum(['MAIN', 'PROFILE_422'], {
  description: 'Use Profile (Mpeg2CodecProfile) to set the MPEG-2 profile for the video output.',
  default: undefined,
})

export const Mpeg2DynamicSubGopSchema = t.UnionEnum(['ADAPTIVE', 'STATIC'], {
  description:
    'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  default: undefined,
})

export const Mpeg2FramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const Mpeg2FramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const Mpeg2GopSizeUnitsSchema = t.UnionEnum(['FRAMES', 'SECONDS'], {
  description:
    "Specify the units for GOP size (GopSize). If you don't specify a value here, by default the encoder measures GOP size in frames.",
  default: undefined,
})

export const IntegerMin0Max47185920Schema = t.Integer({ minimum: 0, maximum: 47185920 })

export const Mpeg2InterlaceModeSchema = t.UnionEnum(
  ['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'],
  {
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    default: undefined,
  },
)

export const Mpeg2IntraDcPrecisionSchema = t.UnionEnum(
  [
    'AUTO',
    'INTRA_DC_PRECISION_8',
    'INTRA_DC_PRECISION_9',
    'INTRA_DC_PRECISION_10',
    'INTRA_DC_PRECISION_11',
  ],
  {
    description:
      'Use Intra DC precision (Mpeg2IntraDcPrecision) to set quantization precision for intra-block DC coefficients. If you choose the value auto, the service will automatically select the precision based on the per-frame compression ratio.',
    default: undefined,
  },
)

export const IntegerMin1000Max300000000Schema = t.Integer({ minimum: 1000, maximum: 300000000 })

export const Mpeg2ParControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  default: undefined,
})

export const Mpeg2QualityTuningLevelSchema = t.UnionEnum(['SINGLE_PASS', 'MULTI_PASS'], {
  description:
    'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  default: undefined,
})

export const Mpeg2RateControlModeSchema = t.UnionEnum(['VBR', 'CBR'], {
  description:
    'Use Rate control mode (Mpeg2RateControlMode) to specify whether the bitrate is variable (vbr) or constant (cbr).',
  default: undefined,
})

export const Mpeg2ScanTypeConversionModeSchema = t.UnionEnum(
  ['INTERLACED', 'INTERLACED_OPTIMIZE'],
  {
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    default: undefined,
  },
)

export const Mpeg2SceneChangeDetectSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default.',
  default: undefined,
})

export const Mpeg2SlowPalSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  default: undefined,
})

export const Mpeg2SpatialAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  default: undefined,
})

export const Mpeg2SyntaxSchema = t.UnionEnum(['DEFAULT', 'D_10'], {
  description:
    "Specify whether this output's video uses the D10 syntax. Keep the default value to not use the syntax. Related settings: When you choose D10 (D_10) for your MXF profile (profile), you must also set this value to D10 (D_10).",
  default: undefined,
})

export const Mpeg2TelecineSchema = t.UnionEnum(['NONE', 'SOFT', 'HARD'], {
  description:
    'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  default: undefined,
})

export const Mpeg2TemporalAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  default: undefined,
})

export const Mpeg2SettingsSchema = t.Object(
  {
    AdaptiveQuantization: t.Optional(t.Intersect([Mpeg2AdaptiveQuantizationSchema, t.Unknown()])),
    Bitrate: t.Optional(t.Intersect([IntegerMin1000Max288000000Schema, t.Unknown()])),
    CodecLevel: t.Optional(t.Intersect([Mpeg2CodecLevelSchema, t.Unknown()])),
    CodecProfile: t.Optional(t.Intersect([Mpeg2CodecProfileSchema, t.Unknown()])),
    DynamicSubGop: t.Optional(t.Intersect([Mpeg2DynamicSubGopSchema, t.Unknown()])),
    FramerateControl: t.Optional(t.Intersect([Mpeg2FramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([Mpeg2FramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max1001Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin24Max60000Schema, t.Unknown()])),
    GopClosedCadence: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    GopSizeUnits: t.Optional(t.Intersect([Mpeg2GopSizeUnitsSchema, t.Unknown()])),
    HrdBufferFinalFillPercentage: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    HrdBufferInitialFillPercentage: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    HrdBufferSize: t.Optional(t.Intersect([IntegerMin0Max47185920Schema, t.Unknown()])),
    InterlaceMode: t.Optional(t.Intersect([Mpeg2InterlaceModeSchema, t.Unknown()])),
    IntraDcPrecision: t.Optional(t.Intersect([Mpeg2IntraDcPrecisionSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerMin1000Max300000000Schema, t.Unknown()])),
    MinIInterval: t.Optional(t.Intersect([IntegerMin0Max30Schema, t.Unknown()])),
    NumberBFramesBetweenReferenceFrames: t.Optional(
      t.Intersect([IntegerMin0Max7Schema, t.Unknown()]),
    ),
    ParControl: t.Optional(t.Intersect([Mpeg2ParControlSchema, t.Unknown()])),
    ParDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ParNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    QualityTuningLevel: t.Optional(t.Intersect([Mpeg2QualityTuningLevelSchema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([Mpeg2RateControlModeSchema, t.Unknown()])),
    ScanTypeConversionMode: t.Optional(
      t.Intersect([Mpeg2ScanTypeConversionModeSchema, t.Unknown()]),
    ),
    SceneChangeDetect: t.Optional(t.Intersect([Mpeg2SceneChangeDetectSchema, t.Unknown()])),
    SlowPal: t.Optional(t.Intersect([Mpeg2SlowPalSchema, t.Unknown()])),
    Softness: t.Optional(t.Intersect([IntegerMin0Max128Schema, t.Unknown()])),
    SpatialAdaptiveQuantization: t.Optional(
      t.Intersect([Mpeg2SpatialAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    Syntax: t.Optional(t.Intersect([Mpeg2SyntaxSchema, t.Unknown()])),
    Telecine: t.Optional(t.Intersect([Mpeg2TelecineSchema, t.Unknown()])),
    TemporalAdaptiveQuantization: t.Optional(
      t.Intersect([Mpeg2TemporalAdaptiveQuantizationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value MPEG2.',
  },
)

export const ProresChromaSamplingSchema = t.UnionEnum(
  ['PRESERVE_444_SAMPLING', 'SUBSAMPLE_TO_422'],
  {
    description:
      'This setting applies only to ProRes 4444 and ProRes 4444 XQ outputs that you create from inputs that use 4:4:4 chroma sampling. Set Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING) to allow outputs to also use 4:4:4 chroma sampling. You must specify a value for this setting when your output codec profile supports 4:4:4 chroma sampling. Related Settings: When you set Chroma sampling to Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING), you must choose an output codec profile that supports 4:4:4 chroma sampling. These values for Profile (CodecProfile) support 4:4:4 chroma sampling: Apple ProRes 4444 (APPLE_PRORES_4444) or Apple ProRes 4444 XQ (APPLE_PRORES_4444_XQ). When you set Chroma sampling to Preserve 4:4:4 sampling, you must disable all video preprocessors except for Nexguard file marker (PartnerWatermarking). When you set Chroma sampling to Preserve 4:4:4 sampling and use framerate conversion, you must set Frame rate conversion algorithm (FramerateConversionAlgorithm) to Drop duplicate (DUPLICATE_DROP).',
    default: undefined,
  },
)

export const ProresCodecProfileSchema = t.UnionEnum(
  [
    'APPLE_PRORES_422',
    'APPLE_PRORES_422_HQ',
    'APPLE_PRORES_422_LT',
    'APPLE_PRORES_422_PROXY',
    'APPLE_PRORES_4444',
    'APPLE_PRORES_4444_XQ',
  ],
  {
    description:
      'Use Profile (ProResCodecProfile) to specify the type of Apple ProRes codec to use for this output.',
    default: undefined,
  },
)

export const ProresFramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const ProresFramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const ProresInterlaceModeSchema = t.UnionEnum(
  ['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'],
  {
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    default: undefined,
  },
)

export const ProresParControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  default: undefined,
})

export const ProresScanTypeConversionModeSchema = t.UnionEnum(
  ['INTERLACED', 'INTERLACED_OPTIMIZE'],
  {
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
    default: undefined,
  },
)

export const ProresSlowPalSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  default: undefined,
})

export const ProresTelecineSchema = t.UnionEnum(['NONE', 'HARD'], {
  description:
    'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  default: undefined,
})

export const ProresSettingsSchema = t.Object(
  {
    ChromaSampling: t.Optional(t.Intersect([ProresChromaSamplingSchema, t.Unknown()])),
    CodecProfile: t.Optional(t.Intersect([ProresCodecProfileSchema, t.Unknown()])),
    FramerateControl: t.Optional(t.Intersect([ProresFramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([ProresFramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    InterlaceMode: t.Optional(t.Intersect([ProresInterlaceModeSchema, t.Unknown()])),
    ParControl: t.Optional(t.Intersect([ProresParControlSchema, t.Unknown()])),
    ParDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ParNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ScanTypeConversionMode: t.Optional(
      t.Intersect([ProresScanTypeConversionModeSchema, t.Unknown()]),
    ),
    SlowPal: t.Optional(t.Intersect([ProresSlowPalSchema, t.Unknown()])),
    Telecine: t.Optional(t.Intersect([ProresTelecineSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value PRORES.',
  },
)

export const Vc3FramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const Vc3FramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const Vc3InterlaceModeSchema = t.UnionEnum(['INTERLACED', 'PROGRESSIVE'], {
  description:
    "Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert will create a progressive output.",
  default: undefined,
})

export const Vc3ScanTypeConversionModeSchema = t.UnionEnum(['INTERLACED', 'INTERLACED_OPTIMIZE'], {
  description:
    "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  default: undefined,
})

export const Vc3SlowPalSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  default: undefined,
})

export const Vc3TelecineSchema = t.UnionEnum(['NONE', 'HARD'], {
  description:
    'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  default: undefined,
})

export const Vc3ClassSchema = t.UnionEnum(['CLASS_145_8BIT', 'CLASS_220_8BIT', 'CLASS_220_10BIT'], {
  description:
    'Specify the VC3 class to choose the quality characteristics for this output. VC3 class, together with the settings Framerate (framerateNumerator and framerateDenominator) and Resolution (height and width), determine your output bitrate. For example, say that your video resolution is 1920x1080 and your framerate is 29.97. Then Class 145 (CLASS_145) gives you an output with a bitrate of approximately 145 Mbps and Class 220 (CLASS_220) gives you and output with a bitrate of approximately 220 Mbps. VC3 class also specifies the color bit depth of your output.',
  default: undefined,
})

export const Vc3SettingsSchema = t.Object(
  {
    FramerateControl: t.Optional(t.Intersect([Vc3FramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([Vc3FramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max1001Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin24Max60000Schema, t.Unknown()])),
    InterlaceMode: t.Optional(t.Intersect([Vc3InterlaceModeSchema, t.Unknown()])),
    ScanTypeConversionMode: t.Optional(t.Intersect([Vc3ScanTypeConversionModeSchema, t.Unknown()])),
    SlowPal: t.Optional(t.Intersect([Vc3SlowPalSchema, t.Unknown()])),
    Telecine: t.Optional(t.Intersect([Vc3TelecineSchema, t.Unknown()])),
    Vc3Class: t.Optional(t.Intersect([Vc3ClassSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VC3',
  },
)

export const Vp8FramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const Vp8FramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const Vp8ParControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  default: undefined,
})

export const Vp8QualityTuningLevelSchema = t.UnionEnum(['MULTI_PASS', 'MULTI_PASS_HQ'], {
  description:
    'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
  default: undefined,
})

export const Vp8RateControlModeSchema = t.Literal('VBR', {
  description: 'With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode.',
})

export const Vp8SettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([IntegerMin1000Max1152000000Schema, t.Unknown()])),
    FramerateControl: t.Optional(t.Intersect([Vp8FramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([Vp8FramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    HrdBufferSize: t.Optional(t.Intersect([IntegerMin0Max47185920Schema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerMin1000Max1152000000Schema, t.Unknown()])),
    ParControl: t.Optional(t.Intersect([Vp8ParControlSchema, t.Unknown()])),
    ParDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ParNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    QualityTuningLevel: t.Optional(t.Intersect([Vp8QualityTuningLevelSchema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([Vp8RateControlModeSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP8.',
  },
)

export const IntegerMin1000Max480000000Schema = t.Integer({ minimum: 1000, maximum: 480000000 })

export const Vp9FramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const Vp9FramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const Vp9ParControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  default: undefined,
})

export const Vp9QualityTuningLevelSchema = t.UnionEnum(['MULTI_PASS', 'MULTI_PASS_HQ'], {
  description:
    'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
  default: undefined,
})

export const Vp9RateControlModeSchema = t.Literal('VBR', {
  description: 'With the VP9 codec, you can use only the variable bitrate (VBR) rate control mode.',
})

export const Vp9SettingsSchema = t.Object(
  {
    Bitrate: t.Optional(t.Intersect([IntegerMin1000Max480000000Schema, t.Unknown()])),
    FramerateControl: t.Optional(t.Intersect([Vp9FramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([Vp9FramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    GopSize: t.Optional(t.Intersect([DoubleMin0Schema, t.Unknown()])),
    HrdBufferSize: t.Optional(t.Intersect([IntegerMin0Max47185920Schema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerMin1000Max480000000Schema, t.Unknown()])),
    ParControl: t.Optional(t.Intersect([Vp9ParControlSchema, t.Unknown()])),
    ParDenominator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    ParNumerator: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    QualityTuningLevel: t.Optional(t.Intersect([Vp9QualityTuningLevelSchema, t.Unknown()])),
    RateControlMode: t.Optional(t.Intersect([Vp9RateControlModeSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP9.',
  },
)

export const XavcAdaptiveQuantizationSchema = t.UnionEnum(
  ['OFF', 'AUTO', 'LOW', 'MEDIUM', 'HIGH', 'HIGHER', 'MAX'],
  {
    description:
      "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set Adaptive quantization (adaptiveQuantization) to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off (OFF). Related settings: The value that you choose here applies to the following settings: Flicker adaptive quantization (flickerAdaptiveQuantization), Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).",
    default: undefined,
  },
)

export const XavcEntropyEncodingSchema = t.UnionEnum(['AUTO', 'CABAC', 'CAVLC'], {
  description:
    "Optional. Choose a specific entropy encoding mode only when you want to override XAVC recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file format specifies given this output's operating point.",
  default: undefined,
})

export const XavcFramerateControlSchema = t.UnionEnum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'], {
  description:
    'If you are using the console, use the Frame rate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list. The framerates shown in the dropdown list are decimal approximations of fractions. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate that you specify in the settings FramerateNumerator and FramerateDenominator.',
  default: undefined,
})

export const XavcFramerateConversionAlgorithmSchema = t.UnionEnum(
  ['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'],
  {
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
    default: undefined,
  },
)

export const XavcProfileSchema = t.UnionEnum(
  ['XAVC_HD_INTRA_CBG', 'XAVC_4K_INTRA_CBG', 'XAVC_4K_INTRA_VBR', 'XAVC_HD', 'XAVC_4K'],
  {
    description:
      "Specify the XAVC profile for this output. For more information, see the Sony documentation at https://www.xavc-info.org/. Note that MediaConvert doesn't support the interlaced video XAVC operating points for XAVC_HD_INTRA_CBG. To create an interlaced XAVC output, choose the profile XAVC_HD.",
    default: undefined,
  },
)

export const XavcSlowPalSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Frame rate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  default: undefined,
})

export const XavcSpatialAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  default: undefined,
})

export const XavcTemporalAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal adaptive quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  default: undefined,
})

export const Xavc4kIntraCbgProfileClassSchema = t.UnionEnum(
  ['CLASS_100', 'CLASS_300', 'CLASS_480'],
  {
    description:
      'Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    default: undefined,
  },
)

export const Xavc4kIntraCbgProfileSettingsSchema = t.Object(
  { XavcClass: t.Optional(t.Intersect([Xavc4kIntraCbgProfileClassSchema, t.Unknown()])) },
  {
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_CBG.',
  },
)

export const Xavc4kIntraVbrProfileClassSchema = t.UnionEnum(
  ['CLASS_100', 'CLASS_300', 'CLASS_480'],
  {
    description:
      'Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    default: undefined,
  },
)

export const Xavc4kIntraVbrProfileSettingsSchema = t.Object(
  { XavcClass: t.Optional(t.Intersect([Xavc4kIntraVbrProfileClassSchema, t.Unknown()])) },
  {
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_VBR.',
  },
)

export const Xavc4kProfileBitrateClassSchema = t.UnionEnum(
  ['BITRATE_CLASS_100', 'BITRATE_CLASS_140', 'BITRATE_CLASS_200'],
  {
    description:
      'Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    default: undefined,
  },
)

export const Xavc4kProfileCodecProfileSchema = t.UnionEnum(['HIGH', 'HIGH_422'], {
  description:
    'Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit, 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.',
  default: undefined,
})

export const XavcFlickerAdaptiveQuantizationSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
  default: undefined,
})

export const XavcGopBReferenceSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
  default: undefined,
})

export const Xavc4kProfileQualityTuningLevelSchema = t.UnionEnum(
  ['SINGLE_PASS', 'SINGLE_PASS_HQ', 'MULTI_PASS_HQ'],
  {
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    default: undefined,
  },
)

export const IntegerMin8Max12Schema = t.Integer({ minimum: 8, maximum: 12 })

export const Xavc4kProfileSettingsSchema = t.Object(
  {
    BitrateClass: t.Optional(t.Intersect([Xavc4kProfileBitrateClassSchema, t.Unknown()])),
    CodecProfile: t.Optional(t.Intersect([Xavc4kProfileCodecProfileSchema, t.Unknown()])),
    FlickerAdaptiveQuantization: t.Optional(
      t.Intersect([XavcFlickerAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    GopBReference: t.Optional(t.Intersect([XavcGopBReferenceSchema, t.Unknown()])),
    GopClosedCadence: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    HrdBufferSize: t.Optional(t.Intersect([IntegerMin0Max1152000000Schema, t.Unknown()])),
    QualityTuningLevel: t.Optional(
      t.Intersect([Xavc4kProfileQualityTuningLevelSchema, t.Unknown()]),
    ),
    Slices: t.Optional(t.Intersect([IntegerMin8Max12Schema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K.',
  },
)

export const XavcHdIntraCbgProfileClassSchema = t.UnionEnum(
  ['CLASS_50', 'CLASS_100', 'CLASS_200'],
  {
    description:
      'Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    default: undefined,
  },
)

export const XavcHdIntraCbgProfileSettingsSchema = t.Object(
  { XavcClass: t.Optional(t.Intersect([XavcHdIntraCbgProfileClassSchema, t.Unknown()])) },
  {
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD_INTRA_CBG.',
  },
)

export const XavcHdProfileBitrateClassSchema = t.UnionEnum(
  ['BITRATE_CLASS_25', 'BITRATE_CLASS_35', 'BITRATE_CLASS_50'],
  {
    description:
      'Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
    default: undefined,
  },
)

export const XavcInterlaceModeSchema = t.UnionEnum(
  ['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'],
  {
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
    default: undefined,
  },
)

export const XavcHdProfileQualityTuningLevelSchema = t.UnionEnum(
  ['SINGLE_PASS', 'SINGLE_PASS_HQ', 'MULTI_PASS_HQ'],
  {
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
    default: undefined,
  },
)

export const IntegerMin4Max12Schema = t.Integer({ minimum: 4, maximum: 12 })

export const XavcHdProfileTelecineSchema = t.UnionEnum(['NONE', 'HARD'], {
  description:
    'Ignore this setting unless you set Frame rate (framerateNumerator divided by framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard (HARD). Otherwise, keep the default value None (NONE). For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.',
  default: undefined,
})

export const XavcHdProfileSettingsSchema = t.Object(
  {
    BitrateClass: t.Optional(t.Intersect([XavcHdProfileBitrateClassSchema, t.Unknown()])),
    FlickerAdaptiveQuantization: t.Optional(
      t.Intersect([XavcFlickerAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    GopBReference: t.Optional(t.Intersect([XavcGopBReferenceSchema, t.Unknown()])),
    GopClosedCadence: t.Optional(t.Intersect([IntegerMin0Max2147483647Schema, t.Unknown()])),
    HrdBufferSize: t.Optional(t.Intersect([IntegerMin0Max1152000000Schema, t.Unknown()])),
    InterlaceMode: t.Optional(t.Intersect([XavcInterlaceModeSchema, t.Unknown()])),
    QualityTuningLevel: t.Optional(
      t.Intersect([XavcHdProfileQualityTuningLevelSchema, t.Unknown()]),
    ),
    Slices: t.Optional(t.Intersect([IntegerMin4Max12Schema, t.Unknown()])),
    Telecine: t.Optional(t.Intersect([XavcHdProfileTelecineSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD.',
  },
)

export const XavcSettingsSchema = t.Object(
  {
    AdaptiveQuantization: t.Optional(t.Intersect([XavcAdaptiveQuantizationSchema, t.Unknown()])),
    EntropyEncoding: t.Optional(t.Intersect([XavcEntropyEncodingSchema, t.Unknown()])),
    FramerateControl: t.Optional(t.Intersect([XavcFramerateControlSchema, t.Unknown()])),
    FramerateConversionAlgorithm: t.Optional(
      t.Intersect([XavcFramerateConversionAlgorithmSchema, t.Unknown()]),
    ),
    FramerateDenominator: t.Optional(t.Intersect([IntegerMin1Max1001Schema, t.Unknown()])),
    FramerateNumerator: t.Optional(t.Intersect([IntegerMin24Max60000Schema, t.Unknown()])),
    Profile: t.Optional(t.Intersect([XavcProfileSchema, t.Unknown()])),
    SlowPal: t.Optional(t.Intersect([XavcSlowPalSchema, t.Unknown()])),
    Softness: t.Optional(t.Intersect([IntegerMin0Max128Schema, t.Unknown()])),
    SpatialAdaptiveQuantization: t.Optional(
      t.Intersect([XavcSpatialAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    TemporalAdaptiveQuantization: t.Optional(
      t.Intersect([XavcTemporalAdaptiveQuantizationSchema, t.Unknown()]),
    ),
    Xavc4kIntraCbgProfileSettings: t.Optional(
      t.Intersect([Xavc4kIntraCbgProfileSettingsSchema, t.Unknown()]),
    ),
    Xavc4kIntraVbrProfileSettings: t.Optional(
      t.Intersect([Xavc4kIntraVbrProfileSettingsSchema, t.Unknown()]),
    ),
    Xavc4kProfileSettings: t.Optional(t.Intersect([Xavc4kProfileSettingsSchema, t.Unknown()])),
    XavcHdIntraCbgProfileSettings: t.Optional(
      t.Intersect([XavcHdIntraCbgProfileSettingsSchema, t.Unknown()]),
    ),
    XavcHdProfileSettings: t.Optional(t.Intersect([XavcHdProfileSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value XAVC.',
  },
)

export const VideoCodecSettingsSchema = t.Object(
  {
    Av1Settings: t.Optional(t.Intersect([Av1SettingsSchema, t.Unknown()])),
    AvcIntraSettings: t.Optional(t.Intersect([AvcIntraSettingsSchema, t.Unknown()])),
    Codec: t.Optional(t.Intersect([VideoCodecSchema, t.Unknown()])),
    FrameCaptureSettings: t.Optional(t.Intersect([FrameCaptureSettingsSchema, t.Unknown()])),
    H264Settings: t.Optional(t.Intersect([H264SettingsSchema, t.Unknown()])),
    H265Settings: t.Optional(t.Intersect([H265SettingsSchema, t.Unknown()])),
    Mpeg2Settings: t.Optional(t.Intersect([Mpeg2SettingsSchema, t.Unknown()])),
    ProresSettings: t.Optional(t.Intersect([ProresSettingsSchema, t.Unknown()])),
    Vc3Settings: t.Optional(t.Intersect([Vc3SettingsSchema, t.Unknown()])),
    Vp8Settings: t.Optional(t.Intersect([Vp8SettingsSchema, t.Unknown()])),
    Vp9Settings: t.Optional(t.Intersect([Vp9SettingsSchema, t.Unknown()])),
    XavcSettings: t.Optional(t.Intersect([XavcSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Video codec settings, (CodecSettings) under (VideoDescription), contains the group of settings related to video encoding. The settings in this group vary depending on the value that you choose for Video codec (Codec). For each codec enum that you choose, define the corresponding settings object. The following lists the codec enum, settings object pairs. * AV1, Av1Settings * AVC_INTRA, AvcIntraSettings * FRAME_CAPTURE, FrameCaptureSettings * H_264, H264Settings * H_265, H265Settings * MPEG2, Mpeg2Settings * PRORES, ProresSettings * VC3, Vc3Settings * VP8, Vp8Settings * VP9, Vp9Settings * XAVC, XavcSettings',
  },
)

export const ColorMetadataSchema = t.UnionEnum(['IGNORE', 'INSERT'], {
  description:
    "Choose Insert (INSERT) for this setting to include color metadata in this output. Choose Ignore (IGNORE) to exclude color metadata from this output. If you don't specify a value, the service sets this to Insert by default.",
  default: undefined,
})

export const DropFrameTimecodeSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Applies only to 29.97 fps outputs. When this feature is enabled, the service will use drop-frame timecode on outputs. If it is not possible to use drop-frame timecode, the system will fall back to non-drop-frame. This setting is enabled by default when Timecode insertion (TimecodeInsertion) is enabled.',
  default: undefined,
})

export const RespondToAfdSchema = t.UnionEnum(['NONE', 'RESPOND', 'PASSTHROUGH'], {
  description:
    'Use Respond to AFD (RespondToAfd) to specify how the service changes the video itself in response to AFD values in the input. * Choose Respond to clip the input video frame according to the AFD value, input display aspect ratio, and output display aspect ratio. * Choose Passthrough to include the input AFD values. Do not choose this when AfdSignaling is set to (NONE). A preferred implementation of this workflow is to set RespondToAfd to (NONE) and set AfdSignaling to (AUTO). * Choose None to remove all input AFD values from this output.',
  default: undefined,
})

export const ScalingBehaviorSchema = t.UnionEnum(['DEFAULT', 'STRETCH_TO_OUTPUT'], {
  description:
    'Specify how the service handles outputs that have a different aspect ratio from the input aspect ratio. Choose Stretch to output (STRETCH_TO_OUTPUT) to have the service stretch your video image to fit. Keep the setting Default (DEFAULT) to have the service letterbox your video instead. This setting overrides any value that you specify for the setting Selection placement (position) in this output.',
  default: undefined,
})

export const VideoTimecodeInsertionSchema = t.UnionEnum(['DISABLED', 'PIC_TIMING_SEI'], {
  description:
    'Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when the input frame rate is identical to the output frame rate. To include timecodes in this output, set Timecode insertion (VideoTimecodeInsertion) to PIC_TIMING_SEI. To leave them out, set it to DISABLED. Default is DISABLED. When the service inserts timecodes in an output, by default, it uses any embedded timecodes from the input. If none are present, the service will set the timecode for the first output frame to zero. To change this default behavior, adjust the settings under Timecode configuration (TimecodeConfig). In the console, these settings are located under Job > Job settings > Timecode configuration. Note - Timecode source under input settings (InputTimecodeSource) does not affect the timecodes that are inserted in the output. Source under Job settings > Timecode configuration (TimecodeSource) does.',
  default: undefined,
})

export const IntegerMin90Max105Schema = t.Integer({ minimum: 90, maximum: 105 })

export const IntegerMin920Max1023Schema = t.Integer({ minimum: 920, maximum: 1023 })

export const IntegerMinNegative5Max10Schema = t.Integer({ minimum: -5, maximum: 10 })

export const ClipLimitsSchema = t.Object(
  {
    MaximumRGBTolerance: t.Optional(t.Intersect([IntegerMin90Max105Schema, t.Unknown()])),
    MaximumYUV: t.Optional(t.Intersect([IntegerMin920Max1023Schema, t.Unknown()])),
    MinimumRGBTolerance: t.Optional(t.Intersect([IntegerMinNegative5Max10Schema, t.Unknown()])),
    MinimumYUV: t.Optional(t.Intersect([IntegerMin0Max128Schema, t.Unknown()])),
  },
  {
    description:
      'Specify YUV limits and RGB tolerances when you set Sample range conversion to Limited range clip.',
  },
)

export const ColorSpaceConversionSchema = t.UnionEnum(
  [
    'NONE',
    'FORCE_601',
    'FORCE_709',
    'FORCE_HDR10',
    'FORCE_HLG_2020',
    'FORCE_P3DCI',
    'FORCE_P3D65_SDR',
    'FORCE_P3D65_HDR',
  ],
  {
    description:
      "Specify the color space you want for this output. The service supports conversion between HDR formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion doesn't upgrade the dynamic range. The converted video has an HDR format, but visually appears the same as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the outcome of manually regrading from HDR to SDR. When you specify an output color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n  * HDR 10: BT.2020, PQ, BT.2020 non-constant\n  * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n  * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n  * P3D65 (SDR): Display P3, sRGB, BT.709\n  * P3D65 (HDR): Display P3, PQ, BT.709",
    default: undefined,
  },
)

export const HDRToSDRToneMapperSchema = t.UnionEnum(['PRESERVE_DETAILS', 'VIBRANT'], {
  description:
    'Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The mode that you select represents a creative choice, with different tradeoffs in the details and tones of your output. To maintain details in bright or saturated areas of your output: Choose Preserve details. For some sources, your SDR output may look less bright and less saturated when compared to your HDR source. MediaConvert automatically applies this mode for HLG sources, regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that you choose this mode when any of your source content is HDR10, and for the best results when it is mastered for 1000 nits. You may notice loss of details in bright or saturated areas of your output. HDR to SDR tone mapping has no effect when your input is SDR.',
  default: undefined,
})

export const IntegerMinNegative180Max180Schema = t.Integer({ minimum: -180, maximum: 180 })

export const SampleRangeConversionSchema = t.UnionEnum(
  ['LIMITED_RANGE_SQUEEZE', 'NONE', 'LIMITED_RANGE_CLIP'],
  {
    description:
      'Specify how MediaConvert limits the color sample range for this output. To create a limited range output from a full range input: Choose Limited range squeeze. For full range inputs, MediaConvert performs a linear offset to color samples equally across all pixels and frames. Color samples in 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to 16 through 235. Note: For limited range inputs, values for color samples are passed through to your output unchanged. MediaConvert does not limit the sample range. To correct pixels in your input that are out of range or out of gamut: Choose Limited range clip. Use for broadcast applications. MediaConvert conforms any pixels outside of the values that you specify under Minimum YUV and Maximum YUV to limited range bounds. MediaConvert also corrects any YUV values that, when converted to RGB, would be outside the bounds you specify under Minimum RGB tolerance and Maximum RGB tolerance. With either limited range conversion, MediaConvert writes the sample range metadata in the output.',
    default: undefined,
  },
)

export const ColorCorrectorSchema = t.Object(
  {
    Brightness: t.Optional(t.Intersect([IntegerMin1Max100Schema, t.Unknown()])),
    ClipLimits: t.Optional(t.Intersect([ClipLimitsSchema, t.Unknown()])),
    ColorSpaceConversion: t.Optional(t.Intersect([ColorSpaceConversionSchema, t.Unknown()])),
    Contrast: t.Optional(t.Intersect([IntegerMin1Max100Schema, t.Unknown()])),
    Hdr10Metadata: t.Optional(t.Intersect([Hdr10MetadataSchema, t.Unknown()])),
    HdrToSdrToneMapper: t.Optional(t.Intersect([HDRToSDRToneMapperSchema, t.Unknown()])),
    Hue: t.Optional(t.Intersect([IntegerMinNegative180Max180Schema, t.Unknown()])),
    SampleRangeConversion: t.Optional(t.Intersect([SampleRangeConversionSchema, t.Unknown()])),
    Saturation: t.Optional(t.Intersect([IntegerMin1Max100Schema, t.Unknown()])),
    SdrReferenceWhiteLevel: t.Optional(t.Intersect([IntegerMin100Max1000Schema, t.Unknown()])),
  },
  { description: 'Settings for color correction.' },
)

export const DeinterlaceAlgorithmSchema = t.UnionEnum(
  ['INTERPOLATE', 'INTERPOLATE_TICKER', 'BLEND', 'BLEND_TICKER'],
  {
    description:
      'Only applies when you set Deinterlacer (DeinterlaceMode) to Deinterlace (DEINTERLACE) or Adaptive (ADAPTIVE). Motion adaptive interpolate (INTERPOLATE) produces sharper pictures, while blend (BLEND) produces smoother motion. Use (INTERPOLATE_TICKER) OR (BLEND_TICKER) if your source file includes a ticker, such as a scrolling headline at the bottom of the frame.',
    default: undefined,
  },
)

export const DeinterlacerControlSchema = t.UnionEnum(['FORCE_ALL_FRAMES', 'NORMAL'], {
  description:
    '- When set to NORMAL (default), the deinterlacer does not convert frames that are tagged in metadata as progressive. It will only convert those that are tagged as some other type. - When set to FORCE_ALL_FRAMES, the deinterlacer converts every frame to progressive - even those that are already tagged as progressive. Turn Force mode on only if there is a good chance that the metadata has tagged frames as progressive when they are not progressive. Do not turn on otherwise; processing frames that are already progressive into progressive will probably result in lower quality video.',
  default: undefined,
})

export const DeinterlacerModeSchema = t.UnionEnum(['DEINTERLACE', 'INVERSE_TELECINE', 'ADAPTIVE'], {
  description:
    'Use Deinterlacer (DeinterlaceMode) to choose how the service will do deinterlacing. Default is Deinterlace. - Deinterlace converts interlaced to progressive. - Inverse telecine converts Hard Telecine 29.97i to progressive 23.976p. - Adaptive auto-detects and converts to progressive.',
  default: undefined,
})

export const DeinterlacerSchema = t.Object(
  {
    Algorithm: t.Optional(t.Intersect([DeinterlaceAlgorithmSchema, t.Unknown()])),
    Control: t.Optional(t.Intersect([DeinterlacerControlSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([DeinterlacerModeSchema, t.Unknown()])),
  },
  { description: 'Settings for deinterlacer' },
)

export const DolbyVisionLevel6MetadataSchema = t.Object(
  {
    MaxCll: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
    MaxFall: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
  },
  {
    description:
      'Use these settings when you set DolbyVisionLevel6Mode to SPECIFY to override the MaxCLL and MaxFALL values in your input with new values.',
  },
)

export const DolbyVisionLevel6ModeSchema = t.UnionEnum(['PASSTHROUGH', 'RECALCULATE', 'SPECIFY'], {
  description:
    'Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL properies.',
  default: undefined,
})

export const DolbyVisionMappingSchema = t.UnionEnum(['HDR10_NOMAP', 'HDR10_1000'], {
  description:
    'Required when you set Dolby Vision Profile to Profile 8.1. When you set Content mapping to None, content mapping is not applied to the HDR10-compatible signal. Depending on the source peak nit level, clipping might occur on HDR devices without Dolby Vision. When you set Content mapping to HDR10 1000, the transcoder creates a 1,000 nits peak HDR10-compatible signal by applying static content mapping to the source. This mode is speed-optimized for PQ10 sources with metadata that is created from analysis. For graded Dolby Vision content, be aware that creative intent might not be guaranteed with extreme 1,000 nits trims.',
  default: undefined,
})

export const DolbyVisionProfileSchema = t.UnionEnum(['PROFILE_5', 'PROFILE_8_1'], {
  description:
    'Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in your output. Your input must include Dolby Vision metadata.',
  default: undefined,
})

export const DolbyVisionSchema = t.Object(
  {
    L6Metadata: t.Optional(t.Intersect([DolbyVisionLevel6MetadataSchema, t.Unknown()])),
    L6Mode: t.Optional(t.Intersect([DolbyVisionLevel6ModeSchema, t.Unknown()])),
    Mapping: t.Optional(t.Intersect([DolbyVisionMappingSchema, t.Unknown()])),
    Profile: t.Optional(t.Intersect([DolbyVisionProfileSchema, t.Unknown()])),
  },
  { description: 'Create Dolby Vision Profile 5 or Profile 8.1 compatible video output.' },
)

export const IntegerMin0Max4000Schema = t.Integer({ minimum: 0, maximum: 4000 })

export const Hdr10PlusSchema = t.Object(
  {
    MasteringMonitorNits: t.Optional(t.Intersect([IntegerMin0Max4000Schema, t.Unknown()])),
    TargetMonitorNits: t.Optional(t.Intersect([IntegerMin0Max4000Schema, t.Unknown()])),
  },
  { description: 'Setting for HDR10+ metadata insertion' },
)

export const NoiseReducerFilterSchema = t.UnionEnum(
  ['BILATERAL', 'MEAN', 'GAUSSIAN', 'LANCZOS', 'SHARPEN', 'CONSERVE', 'SPATIAL', 'TEMPORAL'],
  {
    description:
      'Use Noise reducer filter (NoiseReducerFilter) to select one of the following spatial image filtering functions. To use this setting, you must also enable Noise reducer (NoiseReducer). * Bilateral preserves edges while reducing noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution filtering. * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering based on JND principles. * Temporal optimizes video quality for complex motion.',
    default: undefined,
  },
)

export const IntegerMin0Max3Schema = t.Integer({ minimum: 0, maximum: 3 })

export const NoiseReducerFilterSettingsSchema = t.Object(
  { Strength: t.Optional(t.Intersect([IntegerMin0Max3Schema, t.Unknown()])) },
  { description: 'Settings for a noise reducer filter' },
)

export const IntegerMinNegative2Max3Schema = t.Integer({ minimum: -2, maximum: 3 })

export const IntegerMin0Max16Schema = t.Integer({ minimum: 0, maximum: 16 })

export const NoiseReducerSpatialFilterSettingsSchema = t.Object(
  {
    PostFilterSharpenStrength: t.Optional(t.Intersect([IntegerMin0Max3Schema, t.Unknown()])),
    Speed: t.Optional(t.Intersect([IntegerMinNegative2Max3Schema, t.Unknown()])),
    Strength: t.Optional(t.Intersect([IntegerMin0Max16Schema, t.Unknown()])),
  },
  { description: 'Noise reducer filter settings for spatial filter.' },
)

export const IntegerMin0Max4Schema = t.Integer({ minimum: 0, maximum: 4 })

export const NoiseFilterPostTemporalSharpeningSchema = t.UnionEnum(
  ['DISABLED', 'ENABLED', 'AUTO'],
  {
    description:
      'When you set Noise reducer (noiseReducer) to Temporal (TEMPORAL), the bandwidth and sharpness of your output is reduced. You can optionally use Post temporal sharpening (postTemporalSharpening) to apply sharpening to the edges of your output. Note that Post temporal sharpening will also make the bandwidth reduction from the Noise reducer smaller. The default behavior, Auto (AUTO), allows the transcoder to determine whether to apply sharpening, depending on your input type and quality. When you set Post temporal sharpening to Enabled (ENABLED), specify how much sharpening is applied using Post temporal sharpening strength (postTemporalSharpeningStrength). Set Post temporal sharpening to Disabled (DISABLED) to not apply sharpening.',
    default: undefined,
  },
)

export const NoiseFilterPostTemporalSharpeningStrengthSchema = t.UnionEnum(
  ['LOW', 'MEDIUM', 'HIGH'],
  {
    description:
      'Use Post temporal sharpening strength (postTemporalSharpeningStrength) to define the amount of sharpening the transcoder applies to your output. Set Post temporal sharpening strength to Low (LOW), Medium (MEDIUM), or High (HIGH) to indicate the amount of sharpening.',
    default: undefined,
  },
)

export const IntegerMinNegative1Max3Schema = t.Integer({ minimum: -1, maximum: 3 })

export const NoiseReducerTemporalFilterSettingsSchema = t.Object(
  {
    AggressiveMode: t.Optional(t.Intersect([IntegerMin0Max4Schema, t.Unknown()])),
    PostTemporalSharpening: t.Optional(
      t.Intersect([NoiseFilterPostTemporalSharpeningSchema, t.Unknown()]),
    ),
    PostTemporalSharpeningStrength: t.Optional(
      t.Intersect([NoiseFilterPostTemporalSharpeningStrengthSchema, t.Unknown()]),
    ),
    Speed: t.Optional(t.Intersect([IntegerMinNegative1Max3Schema, t.Unknown()])),
    Strength: t.Optional(t.Intersect([IntegerMin0Max16Schema, t.Unknown()])),
  },
  { description: 'Noise reducer filter settings for temporal filter.' },
)

export const NoiseReducerSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([NoiseReducerFilterSchema, t.Unknown()])),
    FilterSettings: t.Optional(t.Intersect([NoiseReducerFilterSettingsSchema, t.Unknown()])),
    SpatialFilterSettings: t.Optional(
      t.Intersect([NoiseReducerSpatialFilterSettingsSchema, t.Unknown()]),
    ),
    TemporalFilterSettings: t.Optional(
      t.Intersect([NoiseReducerTemporalFilterSettingsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Enable the Noise reducer feature to remove noise from your video output if necessary. Enable or disable this feature for each output individually. This setting is disabled by default. When you enable Noise reducer, you must also select a value for Noise reducer filter. For AVC outputs, when you include Noise reducer, you cannot include the Bandwidth reduction filter.',
  },
)

export const StringMin1Max100000Schema = t.String({ minLength: 1, maxLength: 100000 })

export const IntegerMin0Max4194303Schema = t.Integer({ minimum: 0, maximum: 4194303 })

export const WatermarkingStrengthSchema = t.UnionEnum(
  ['LIGHTEST', 'LIGHTER', 'DEFAULT', 'STRONGER', 'STRONGEST'],
  {
    description:
      "Optional. Ignore this setting unless Nagra support directs you to specify a value. When you don't specify a value here, the Nagra NexGuard library uses its default value.",
    default: undefined,
  },
)

export const NexGuardFileMarkerSettingsSchema = t.Object(
  {
    License: t.Optional(t.Intersect([StringMin1Max100000Schema, t.Unknown()])),
    Payload: t.Optional(t.Intersect([IntegerMin0Max4194303Schema, t.Unknown()])),
    Preset: t.Optional(t.Intersect([StringMin1Max256Schema, t.Unknown()])),
    Strength: t.Optional(t.Intersect([WatermarkingStrengthSchema, t.Unknown()])),
  },
  {
    description:
      'For forensic video watermarking, MediaConvert supports Nagra NexGuard File Marker watermarking. MediaConvert supports both PreRelease Content (NGPR/G2) and OTT Streaming workflows.',
  },
)

export const PartnerWatermarkingSchema = t.Object(
  {
    NexguardFileMarkerSettings: t.Optional(
      t.Intersect([NexGuardFileMarkerSettingsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'If you work with a third party video watermarking partner, use the group of settings that correspond with your watermarking partner to include watermarks in your output.',
  },
)

export const IntegerMin10Max48Schema = t.Integer({ minimum: 10, maximum: 48 })

export const TimecodeBurninPositionSchema = t.UnionEnum(
  [
    'TOP_CENTER',
    'TOP_LEFT',
    'TOP_RIGHT',
    'MIDDLE_LEFT',
    'MIDDLE_CENTER',
    'MIDDLE_RIGHT',
    'BOTTOM_LEFT',
    'BOTTOM_CENTER',
    'BOTTOM_RIGHT',
  ],
  {
    description:
      'Use Position (Position) under under Timecode burn-in (TimecodeBurnIn) to specify the location the burned-in timecode on output video.',
    default: undefined,
  },
)

export const StringPatternSchema = t.String({ pattern: '^[ -~]+$' })

export const TimecodeBurninSchema = t.Object(
  {
    FontSize: t.Optional(t.Intersect([IntegerMin10Max48Schema, t.Unknown()])),
    Position: t.Optional(t.Intersect([TimecodeBurninPositionSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([StringPatternSchema, t.Unknown()])),
  },
  { description: 'Settings for burning the output timecode and specified prefix into the output.' },
)

export const VideoPreprocessorSchema = t.Object(
  {
    ColorCorrector: t.Optional(t.Intersect([ColorCorrectorSchema, t.Unknown()])),
    Deinterlacer: t.Optional(t.Intersect([DeinterlacerSchema, t.Unknown()])),
    DolbyVision: t.Optional(t.Intersect([DolbyVisionSchema, t.Unknown()])),
    Hdr10Plus: t.Optional(t.Intersect([Hdr10PlusSchema, t.Unknown()])),
    ImageInserter: t.Optional(t.Intersect([ImageInserterSchema, t.Unknown()])),
    NoiseReducer: t.Optional(t.Intersect([NoiseReducerSchema, t.Unknown()])),
    PartnerWatermarking: t.Optional(t.Intersect([PartnerWatermarkingSchema, t.Unknown()])),
    TimecodeBurnin: t.Optional(t.Intersect([TimecodeBurninSchema, t.Unknown()])),
  },
  {
    description:
      'Find additional transcoding features under Preprocessors (VideoPreprocessors). Enable the features at each output individually. These features are disabled by default.',
  },
)

export const VideoDescriptionSchema = t.Object(
  {
    AfdSignaling: t.Optional(t.Intersect([AfdSignalingSchema, t.Unknown()])),
    AntiAlias: t.Optional(t.Intersect([AntiAliasSchema, t.Unknown()])),
    CodecSettings: t.Optional(t.Intersect([VideoCodecSettingsSchema, t.Unknown()])),
    ColorMetadata: t.Optional(t.Intersect([ColorMetadataSchema, t.Unknown()])),
    Crop: t.Optional(t.Intersect([RectangleSchema, t.Unknown()])),
    DropFrameTimecode: t.Optional(t.Intersect([DropFrameTimecodeSchema, t.Unknown()])),
    FixedAfd: t.Optional(t.Intersect([IntegerMin0Max15Schema, t.Unknown()])),
    Height: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
    Position: t.Optional(t.Intersect([RectangleSchema, t.Unknown()])),
    RespondToAfd: t.Optional(t.Intersect([RespondToAfdSchema, t.Unknown()])),
    ScalingBehavior: t.Optional(t.Intersect([ScalingBehaviorSchema, t.Unknown()])),
    Sharpness: t.Optional(t.Intersect([IntegerMin0Max100Schema, t.Unknown()])),
    TimecodeInsertion: t.Optional(t.Intersect([VideoTimecodeInsertionSchema, t.Unknown()])),
    VideoPreprocessors: t.Optional(t.Intersect([VideoPreprocessorSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([IntegerMin32Max8192Schema, t.Unknown()])),
  },
  {
    description:
      'Settings related to video encoding of your output. The specific video settings depend on the video codec that you choose. When you work directly in your JSON job specification, include one instance of Video description (VideoDescription) per output.',
  },
)

export const OutputSchema = t.Object(
  {
    AudioDescriptions: t.Optional(t.Intersect([ListOfAudioDescriptionSchema, t.Unknown()])),
    CaptionDescriptions: t.Optional(t.Intersect([ListOfCaptionDescriptionSchema, t.Unknown()])),
    ContainerSettings: t.Optional(t.Intersect([ContainerSettingsSchema, t.Unknown()])),
    Extension: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NameModifier: t.Optional(t.Intersect([StringMin1Schema, t.Unknown()])),
    OutputSettings: t.Optional(t.Intersect([OutputSettingsSchema, t.Unknown()])),
    Preset: t.Optional(t.Intersect([StringMin0Schema, t.Unknown()])),
    VideoDescription: t.Optional(t.Intersect([VideoDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Each output in your job is a collection of settings that describes how you want MediaConvert to encode a single output file or stream. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/create-outputs.html.',
  },
)

export const ListOfOutputSchema = t.Array(OutputSchema)

export const OutputGroupSchema = t.Object(
  {
    AutomatedEncodingSettings: t.Optional(
      t.Intersect([AutomatedEncodingSettingsSchema, t.Unknown()]),
    ),
    CustomName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutputGroupSettings: t.Optional(t.Intersect([OutputGroupSettingsSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([ListOfOutputSchema, t.Unknown()])),
  },
  { description: 'Group of outputs' },
)

export const ListOfOutputGroupSchema = t.Array(OutputGroupSchema)

export const TimecodeSourceSchema = t.UnionEnum(['EMBEDDED', 'ZEROBASED', 'SPECIFIEDSTART'], {
  description:
    'Use Source (TimecodeSource) to set how timecodes are handled within this job. To make sure that your video, audio, captions, and markers are synchronized and that time-based features, such as image inserter, work correctly, choose the Timecode source option that matches your assets. All timecodes are in a 24-hour format with frame number (HH:MM:SS:FF). * Embedded (EMBEDDED) - Use the timecode that is in the input video. If no embedded timecode is in the source, the service will use Start at 0 (ZEROBASED) instead. * Start at 0 (ZEROBASED) - Set the timecode of the initial frame to 00:00:00:00. * Specified Start (SPECIFIEDSTART) - Set the timecode of the initial frame to a value other than zero. You use Start timecode (Start) to provide this value.',
  default: undefined,
})

export const StringPattern0940191020191209301Schema = t.String({
  pattern: '^([0-9]{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$',
})

export const TimecodeConfigSchema = t.Object(
  {
    Anchor: t.Optional(t.Intersect([StringPattern010920405090509092Schema, t.Unknown()])),
    Source: t.Optional(t.Intersect([TimecodeSourceSchema, t.Unknown()])),
    Start: t.Optional(t.Intersect([StringPattern010920405090509092Schema, t.Unknown()])),
    TimestampOffset: t.Optional(t.Intersect([StringPattern0940191020191209301Schema, t.Unknown()])),
  },
  {
    description:
      "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
  },
)

export const Id3InsertionSchema = t.Object(
  {
    Id3: t.Optional(t.Intersect([StringPatternAZaZ0902Schema, t.Unknown()])),
    Timecode: t.Optional(t.Intersect([StringPattern010920405090509092Schema, t.Unknown()])),
  },
  {
    description:
      'To insert ID3 tags in your output, specify two values. Use ID3 tag (Id3) to specify the base 64 encoded string and use Timecode (TimeCode) to specify the time when the tag should be inserted. To insert multiple ID3 tags in your output, create multiple instances of ID3 insertion (Id3Insertion).',
  },
)

export const ListOfId3InsertionSchema = t.Array(Id3InsertionSchema)

export const TimedMetadataInsertionSchema = t.Object(
  { Id3Insertions: t.Optional(t.Intersect([ListOfId3InsertionSchema, t.Unknown()])) },
  {
    description:
      'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
  },
)

export const JobSettingsSchema = t.Object(
  {
    AdAvailOffset: t.Optional(t.Intersect([IntegerMinNegative1000Max1000Schema, t.Unknown()])),
    AvailBlanking: t.Optional(t.Intersect([AvailBlankingSchema, t.Unknown()])),
    Esam: t.Optional(t.Intersect([EsamSettingsSchema, t.Unknown()])),
    ExtendedDataServices: t.Optional(t.Intersect([ExtendedDataServicesSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([ListOfInputSchema, t.Unknown()])),
    KantarWatermark: t.Optional(t.Intersect([KantarWatermarkSettingsSchema, t.Unknown()])),
    MotionImageInserter: t.Optional(t.Intersect([MotionImageInserterSchema, t.Unknown()])),
    NielsenConfiguration: t.Optional(t.Intersect([NielsenConfigurationSchema, t.Unknown()])),
    NielsenNonLinearWatermark: t.Optional(
      t.Intersect([NielsenNonLinearWatermarkSettingsSchema, t.Unknown()]),
    ),
    OutputGroups: t.Optional(t.Intersect([ListOfOutputGroupSchema, t.Unknown()])),
    TimecodeConfig: t.Optional(t.Intersect([TimecodeConfigSchema, t.Unknown()])),
    TimedMetadataInsertion: t.Optional(t.Intersect([TimedMetadataInsertionSchema, t.Unknown()])),
  },
  { description: 'JobSettings contains all the transcode settings for a job.' },
)

export const SimulateReservedQueueSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  description:
    'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
  default: undefined,
})

export const JobStatusSchema = t.UnionEnum(
  ['SUBMITTED', 'PROGRESSING', 'COMPLETE', 'CANCELED', 'ERROR'],
  {
    description: "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
    default: undefined,
  },
)

export const StatusUpdateIntervalSchema = t.UnionEnum(
  [
    'SECONDS_10',
    'SECONDS_12',
    'SECONDS_15',
    'SECONDS_20',
    'SECONDS_30',
    'SECONDS_60',
    'SECONDS_120',
    'SECONDS_180',
    'SECONDS_240',
    'SECONDS_300',
    'SECONDS_360',
    'SECONDS_420',
    'SECONDS_480',
    'SECONDS_540',
    'SECONDS_600',
  ],
  {
    description:
      'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
    default: undefined,
  },
)

export const TimingSchema = t.Object(
  {
    FinishTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  },
  {
    description:
      'Information about when jobs are submitted, started, and finished is specified in Unix epoch format in seconds.',
  },
)

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const WarningGroupSchema = t.Object(
  {
    Code: t.Intersect([IntegerSchema, t.Unknown()]),
    Count: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'Contains any warning codes and their count for the job.' },
)

export const ListOfWarningGroupSchema = t.Array(WarningGroupSchema)

export const JobSchema = t.Object(
  {
    AccelerationSettings: t.Optional(t.Intersect([AccelerationSettingsSchema, t.Unknown()])),
    AccelerationStatus: t.Optional(t.Intersect([AccelerationStatusSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BillingTagsSource: t.Optional(t.Intersect([BillingTagsSourceSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    CurrentPhase: t.Optional(t.Intersect([JobPhaseSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HopDestinations: t.Optional(t.Intersect([ListOfHopDestinationSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JobPercentComplete: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    JobTemplate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Messages: t.Optional(t.Intersect([JobMessagesSchema, t.Unknown()])),
    OutputGroupDetails: t.Optional(t.Intersect([ListOfOutputGroupDetailSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerMinNegative50Max50Schema, t.Unknown()])),
    Queue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QueueTransitions: t.Optional(t.Intersect([ListOfQueueTransitionSchema, t.Unknown()])),
    RetryCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Role: t.Intersect([StringSchema, t.Unknown()]),
    Settings: t.Intersect([JobSettingsSchema, t.Unknown()]),
    SimulateReservedQueue: t.Optional(t.Intersect([SimulateReservedQueueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    StatusUpdateInterval: t.Optional(t.Intersect([StatusUpdateIntervalSchema, t.Unknown()])),
    Timing: t.Optional(t.Intersect([TimingSchema, t.Unknown()])),
    UserMetadata: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Warnings: t.Optional(t.Intersect([ListOfWarningGroupSchema, t.Unknown()])),
  },
  {
    description:
      'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
  },
)

export const CreateJobResponseSchema = t.Object({
  Job: t.Optional(t.Intersect([JobSchema, t.Unknown()])),
})

export const InputTemplateSchema = t.Object(
  {
    AudioSelectorGroups: t.Optional(t.Intersect([MapOfAudioSelectorGroupSchema, t.Unknown()])),
    AudioSelectors: t.Optional(t.Intersect([MapOfAudioSelectorSchema, t.Unknown()])),
    CaptionSelectors: t.Optional(t.Intersect([MapOfCaptionSelectorSchema, t.Unknown()])),
    Crop: t.Optional(t.Intersect([RectangleSchema, t.Unknown()])),
    DeblockFilter: t.Optional(t.Intersect([InputDeblockFilterSchema, t.Unknown()])),
    DenoiseFilter: t.Optional(t.Intersect([InputDenoiseFilterSchema, t.Unknown()])),
    DolbyVisionMetadataXml: t.Optional(
      t.Intersect([StringMin14PatternS3XmlXMLHttpsXmlXMLSchema, t.Unknown()]),
    ),
    FilterEnable: t.Optional(t.Intersect([InputFilterEnableSchema, t.Unknown()])),
    FilterStrength: t.Optional(t.Intersect([IntegerMin0Max5Schema, t.Unknown()])),
    ImageInserter: t.Optional(t.Intersect([ImageInserterSchema, t.Unknown()])),
    InputClippings: t.Optional(t.Intersect([ListOfInputClippingSchema, t.Unknown()])),
    InputScanType: t.Optional(t.Intersect([InputScanTypeSchema, t.Unknown()])),
    Position: t.Optional(t.Intersect([RectangleSchema, t.Unknown()])),
    ProgramNumber: t.Optional(t.Intersect([IntegerMin1Max2147483647Schema, t.Unknown()])),
    PsiControl: t.Optional(t.Intersect([InputPsiControlSchema, t.Unknown()])),
    TimecodeSource: t.Optional(t.Intersect([InputTimecodeSourceSchema, t.Unknown()])),
    TimecodeStart: t.Optional(
      t.Intersect([StringMin11Max11Pattern01D20305D205DSchema, t.Unknown()]),
    ),
    VideoSelector: t.Optional(t.Intersect([VideoSelectorSchema, t.Unknown()])),
  },
  { description: 'Specified video input in a template.' },
)

export const ListOfInputTemplateSchema = t.Array(InputTemplateSchema)

export const JobTemplateSettingsSchema = t.Object(
  {
    AdAvailOffset: t.Optional(t.Intersect([IntegerMinNegative1000Max1000Schema, t.Unknown()])),
    AvailBlanking: t.Optional(t.Intersect([AvailBlankingSchema, t.Unknown()])),
    Esam: t.Optional(t.Intersect([EsamSettingsSchema, t.Unknown()])),
    ExtendedDataServices: t.Optional(t.Intersect([ExtendedDataServicesSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([ListOfInputTemplateSchema, t.Unknown()])),
    KantarWatermark: t.Optional(t.Intersect([KantarWatermarkSettingsSchema, t.Unknown()])),
    MotionImageInserter: t.Optional(t.Intersect([MotionImageInserterSchema, t.Unknown()])),
    NielsenConfiguration: t.Optional(t.Intersect([NielsenConfigurationSchema, t.Unknown()])),
    NielsenNonLinearWatermark: t.Optional(
      t.Intersect([NielsenNonLinearWatermarkSettingsSchema, t.Unknown()]),
    ),
    OutputGroups: t.Optional(t.Intersect([ListOfOutputGroupSchema, t.Unknown()])),
    TimecodeConfig: t.Optional(t.Intersect([TimecodeConfigSchema, t.Unknown()])),
    TimedMetadataInsertion: t.Optional(t.Intersect([TimedMetadataInsertionSchema, t.Unknown()])),
  },
  {
    description:
      'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
  },
)

export const TypeSchema = t.UnionEnum(['SYSTEM', 'CUSTOM'], { default: undefined })

export const JobTemplateSchema = t.Object(
  {
    AccelerationSettings: t.Optional(t.Intersect([AccelerationSettingsSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HopDestinations: t.Optional(t.Intersect([ListOfHopDestinationSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Priority: t.Optional(t.Intersect([IntegerMinNegative50Max50Schema, t.Unknown()])),
    Queue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Settings: t.Intersect([JobTemplateSettingsSchema, t.Unknown()]),
    StatusUpdateInterval: t.Optional(t.Intersect([StatusUpdateIntervalSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  },
  {
    description:
      'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
  },
)

export const CreateJobTemplateResponseSchema = t.Object({
  JobTemplate: t.Optional(t.Intersect([JobTemplateSchema, t.Unknown()])),
})

export const CaptionDescriptionPresetSchema = t.Object(
  {
    CustomLanguageCode: t.Optional(t.Intersect([StringPatternAZaZ23AZaZSchema, t.Unknown()])),
    DestinationSettings: t.Optional(t.Intersect([CaptionDestinationSettingsSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LanguageDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Caption Description for preset' },
)

export const ListOfCaptionDescriptionPresetSchema = t.Array(CaptionDescriptionPresetSchema)

export const PresetSettingsSchema = t.Object(
  {
    AudioDescriptions: t.Optional(t.Intersect([ListOfAudioDescriptionSchema, t.Unknown()])),
    CaptionDescriptions: t.Optional(
      t.Intersect([ListOfCaptionDescriptionPresetSchema, t.Unknown()]),
    ),
    ContainerSettings: t.Optional(t.Intersect([ContainerSettingsSchema, t.Unknown()])),
    VideoDescription: t.Optional(t.Intersect([VideoDescriptionSchema, t.Unknown()])),
  },
  { description: 'Settings for preset' },
)

export const PresetSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Settings: t.Intersect([PresetSettingsSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  },
  {
    description:
      'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
  },
)

export const CreatePresetResponseSchema = t.Object({
  Preset: t.Optional(t.Intersect([PresetSchema, t.Unknown()])),
})

export const PricingPlanSchema = t.UnionEnum(['ON_DEMAND', 'RESERVED'], {
  description:
    'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
  default: undefined,
})

export const CommitmentSchema = t.Literal('ONE_YEAR', {
  description: 'The length of the term of your reserved queue pricing plan commitment.',
})

export const RenewalTypeSchema = t.UnionEnum(['AUTO_RENEW', 'EXPIRE'], {
  description:
    'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term.',
  default: undefined,
})

export const ReservationPlanStatusSchema = t.UnionEnum(['ACTIVE', 'EXPIRED'], {
  description: 'Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED.',
  default: undefined,
})

export const ReservationPlanSchema = t.Object(
  {
    Commitment: t.Optional(t.Intersect([CommitmentSchema, t.Unknown()])),
    ExpiresAt: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    PurchasedAt: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    RenewalType: t.Optional(t.Intersect([RenewalTypeSchema, t.Unknown()])),
    ReservedSlots: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ReservationPlanStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
  },
)

export const QueueStatusSchema = t.UnionEnum(['ACTIVE', 'PAUSED'], {
  description:
    "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
  default: undefined,
})

export const QueueSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    ProgressingJobsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ReservationPlan: t.Optional(t.Intersect([ReservationPlanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([QueueStatusSchema, t.Unknown()])),
    SubmittedJobsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  },
  {
    description:
      "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
  },
)

export const CreateQueueResponseSchema = t.Object({
  Queue: t.Optional(t.Intersect([QueueSchema, t.Unknown()])),
})

export const DeleteJobTemplateResponseSchema = t.Object({})

export const DeletePolicyResponseSchema = t.Object({})

export const DeletePresetResponseSchema = t.Object({})

export const DeleteQueueResponseSchema = t.Object({})

export const EndpointSchema = t.Object(
  { Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Describes an account-specific API endpoint.' },
)

export const ListOfEndpointSchema = t.Array(EndpointSchema)

export const DescribeEndpointsResponseSchema = t.Object({
  Endpoints: t.Optional(t.Intersect([ListOfEndpointSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DisassociateCertificateResponseSchema = t.Object({})

export const GetJobResponseSchema = t.Object({
  Job: t.Optional(t.Intersect([JobSchema, t.Unknown()])),
})

export const GetJobTemplateResponseSchema = t.Object({
  JobTemplate: t.Optional(t.Intersect([JobTemplateSchema, t.Unknown()])),
})

export const InputPolicySchema = t.UnionEnum(['ALLOWED', 'DISALLOWED'], {
  description:
    'An input policy allows or disallows a job you submit to run based on the conditions that you specify.',
  default: undefined,
})

export const PolicySchema = t.Object(
  {
    HttpInputs: t.Optional(t.Intersect([InputPolicySchema, t.Unknown()])),
    HttpsInputs: t.Optional(t.Intersect([InputPolicySchema, t.Unknown()])),
    S3Inputs: t.Optional(t.Intersect([InputPolicySchema, t.Unknown()])),
  },
  {
    description:
      'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
  },
)

export const GetPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
})

export const GetPresetResponseSchema = t.Object({
  Preset: t.Optional(t.Intersect([PresetSchema, t.Unknown()])),
})

export const GetQueueResponseSchema = t.Object({
  Queue: t.Optional(t.Intersect([QueueSchema, t.Unknown()])),
})

export const ListOfJobTemplateSchema = t.Array(JobTemplateSchema)

export const ListJobTemplatesResponseSchema = t.Object({
  JobTemplates: t.Optional(t.Intersect([ListOfJobTemplateSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfJobSchema = t.Array(JobSchema)

export const ListJobsResponseSchema = t.Object({
  Jobs: t.Optional(t.Intersect([ListOfJobSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfPresetSchema = t.Array(PresetSchema)

export const ListPresetsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Presets: t.Optional(t.Intersect([ListOfPresetSchema, t.Unknown()])),
})

export const ListOfQueueSchema = t.Array(QueueSchema)

export const ListQueuesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Queues: t.Optional(t.Intersect([ListOfQueueSchema, t.Unknown()])),
})

export const ResourceTagsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon Resource Name (ARN) and tags for an AWS Elemental MediaConvert resource.',
  },
)

export const ListTagsForResourceResponseSchema = t.Object({
  ResourceTags: t.Optional(t.Intersect([ResourceTagsSchema, t.Unknown()])),
})

export const PutPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateJobTemplateResponseSchema = t.Object({
  JobTemplate: t.Optional(t.Intersect([JobTemplateSchema, t.Unknown()])),
})

export const UpdatePresetResponseSchema = t.Object({
  Preset: t.Optional(t.Intersect([PresetSchema, t.Unknown()])),
})

export const UpdateQueueResponseSchema = t.Object({
  Queue: t.Optional(t.Intersect([QueueSchema, t.Unknown()])),
})

export const AssociateCertificateRequestSchema = t.Object(
  { Arn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'AssociateCertificateRequest' },
)

export const CancelJobRequestSchema = t.Object({}, { title: 'CancelJobRequest' })

export const CreateJobRequestSchema = t.Object(
  {
    AccelerationSettings: t.Optional(t.Intersect([AccelerationSettingsSchema, t.Unknown()])),
    BillingTagsSource: t.Optional(t.Intersect([BillingTagsSourceSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HopDestinations: t.Optional(t.Intersect([ListOfHopDestinationSchema, t.Unknown()])),
    JobTemplate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerMinNegative50Max50Schema, t.Unknown()])),
    Queue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Role: t.Intersect([StringSchema, t.Unknown()]),
    Settings: t.Intersect([JobSettingsSchema, t.Unknown()]),
    SimulateReservedQueue: t.Optional(t.Intersect([SimulateReservedQueueSchema, t.Unknown()])),
    StatusUpdateInterval: t.Optional(t.Intersect([StatusUpdateIntervalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    UserMetadata: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateJobRequest' },
)

export const CreateJobTemplateRequestSchema = t.Object(
  {
    AccelerationSettings: t.Optional(t.Intersect([AccelerationSettingsSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HopDestinations: t.Optional(t.Intersect([ListOfHopDestinationSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Priority: t.Optional(t.Intersect([IntegerMinNegative50Max50Schema, t.Unknown()])),
    Queue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Settings: t.Intersect([JobTemplateSettingsSchema, t.Unknown()]),
    StatusUpdateInterval: t.Optional(t.Intersect([StatusUpdateIntervalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateJobTemplateRequest' },
)

export const CreatePresetRequestSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Settings: t.Intersect([PresetSettingsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreatePresetRequest' },
)

export const ReservationPlanSettingsSchema = t.Object(
  {
    Commitment: t.Intersect([CommitmentSchema, t.Unknown()]),
    RenewalType: t.Intersect([RenewalTypeSchema, t.Unknown()]),
    ReservedSlots: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
  },
)

export const CreateQueueRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    PricingPlan: t.Optional(t.Intersect([PricingPlanSchema, t.Unknown()])),
    ReservationPlanSettings: t.Optional(t.Intersect([ReservationPlanSettingsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([QueueStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateQueueRequest' },
)

export const DeleteJobTemplateRequestSchema = t.Object({}, { title: 'DeleteJobTemplateRequest' })

export const DeletePolicyRequestSchema = t.Object({}, { title: 'DeletePolicyRequest' })

export const DeletePresetRequestSchema = t.Object({}, { title: 'DeletePresetRequest' })

export const DeleteQueueRequestSchema = t.Object({}, { title: 'DeleteQueueRequest' })

export const DescribeEndpointsModeSchema = t.UnionEnum(['DEFAULT', 'GET_ONLY'], {
  description:
    "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
  default: undefined,
})

export const DescribeEndpointsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([DescribeEndpointsModeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEndpointsRequest', description: 'DescribeEndpointsRequest' },
)

export const DisassociateCertificateRequestSchema = t.Object(
  {},
  { title: 'DisassociateCertificateRequest' },
)

export const GetJobRequestSchema = t.Object({}, { title: 'GetJobRequest' })

export const GetJobTemplateRequestSchema = t.Object({}, { title: 'GetJobTemplateRequest' })

export const GetPolicyRequestSchema = t.Object({}, { title: 'GetPolicyRequest' })

export const GetPresetRequestSchema = t.Object({}, { title: 'GetPresetRequest' })

export const GetQueueRequestSchema = t.Object({}, { title: 'GetQueueRequest' })

export const JobTemplateListBySchema = t.UnionEnum(['NAME', 'CREATION_DATE', 'SYSTEM'], {
  description:
    "Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
  default: undefined,
})

export const IntegerMin1Max20Schema = t.Integer({ minimum: 1, maximum: 20 })

export const OrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], {
  description:
    'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
  default: undefined,
})

export const ListJobTemplatesRequestSchema = t.Object({}, { title: 'ListJobTemplatesRequest' })

export const ListJobsRequestSchema = t.Object({}, { title: 'ListJobsRequest' })

export const PresetListBySchema = t.UnionEnum(['NAME', 'CREATION_DATE', 'SYSTEM'], {
  description:
    "Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
  default: undefined,
})

export const ListPresetsRequestSchema = t.Object({}, { title: 'ListPresetsRequest' })

export const QueueListBySchema = t.UnionEnum(['NAME', 'CREATION_DATE'], {
  description:
    "Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date.",
  default: undefined,
})

export const ListQueuesRequestSchema = t.Object({}, { title: 'ListQueuesRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutPolicyRequestSchema = t.Object(
  { Policy: t.Intersect([PolicySchema, t.Unknown()]) },
  { title: 'PutPolicyRequest' },
)

export const TagResourceRequestSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([MapOfStringSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object(
  { TagKeys: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
  { title: 'UntagResourceRequest' },
)

export const UpdateJobTemplateRequestSchema = t.Object(
  {
    AccelerationSettings: t.Optional(t.Intersect([AccelerationSettingsSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HopDestinations: t.Optional(t.Intersect([ListOfHopDestinationSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerMinNegative50Max50Schema, t.Unknown()])),
    Queue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([JobTemplateSettingsSchema, t.Unknown()])),
    StatusUpdateInterval: t.Optional(t.Intersect([StatusUpdateIntervalSchema, t.Unknown()])),
  },
  { title: 'UpdateJobTemplateRequest' },
)

export const UpdatePresetRequestSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([PresetSettingsSchema, t.Unknown()])),
  },
  { title: 'UpdatePresetRequest' },
)

export const UpdateQueueRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservationPlanSettings: t.Optional(t.Intersect([ReservationPlanSettingsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([QueueStatusSchema, t.Unknown()])),
  },
  { title: 'UpdateQueueRequest' },
)
