import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringSchema,
  CmafEncryptionSchema,
  ListOfHlsManifestSchema,
  BooleanSchema,
  IntegerSchema,
  ListOfDashManifestSchema,
  DashEncryptionSchema,
  ListOfPeriodTriggersElementSchema,
  SegmentTemplateFormatSchema,
  HlsEncryptionSchema,
  MssEncryptionSchema,
  ListOfMssManifestSchema,
} from '../components'

export const packagingConfigurationsHandler = new Hono()
  .get(
    '/packaging_configurations',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'packagingGroupId?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packaging_configurations',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'cmafPackage?': type({
          'Encryption?': type(CmafEncryptionSchema).and('unknown'),
          'HlsManifests?': type(ListOfHlsManifestSchema).and(
            type('unknown').describe('A list of HLS manifest configurations.'),
          ),
          'IncludeEncoderConfigurationInSegments?': type(BooleanSchema).and(
            type('unknown').describe(
              "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
            ),
          ),
          'SegmentDurationSeconds?': type(IntegerSchema).and(
            type('unknown').describe(
              'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
            ),
          ),
        }).describe('A CMAF packaging configuration.'),
        'dashPackage?': type({
          'DashManifests?': type(ListOfDashManifestSchema).and(
            type('unknown').describe('A list of DASH manifest configurations.'),
          ),
          'Encryption?': type(DashEncryptionSchema).and('unknown'),
          'IncludeEncoderConfigurationInSegments?': type(BooleanSchema).and(
            type('unknown').describe(
              "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
            ),
          ),
          'IncludeIframeOnlyStream?': type(BooleanSchema).and(
            type('unknown').describe(
              'When enabled, an I-Frame only stream will be included in the output.',
            ),
          ),
          'PeriodTriggers?': type(ListOfPeriodTriggersElementSchema).and(
            type('unknown').describe(
              'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
            ),
          ),
          'SegmentDurationSeconds?': type(IntegerSchema).and(
            type('unknown').describe(
              'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
            ),
          ),
          'SegmentTemplateFormat?': type(SegmentTemplateFormatSchema).and(
            type('unknown').describe(
              'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
            ),
          ),
        }).describe('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
        'hlsPackage?': type({
          'Encryption?': type(HlsEncryptionSchema).and('unknown'),
          'HlsManifests?': type(ListOfHlsManifestSchema).and(
            type('unknown').describe('A list of HLS manifest configurations.'),
          ),
          'IncludeDvbSubtitles?': type(BooleanSchema).and(
            type('unknown').describe(
              'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
            ),
          ),
          'SegmentDurationSeconds?': type(IntegerSchema).and(
            type('unknown').describe(
              'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
            ),
          ),
          'UseAudioRenditionGroup?': type(BooleanSchema).and(
            type('unknown').describe(
              'When enabled, audio streams will be placed in rendition groups in the output.',
            ),
          ),
        }).describe('An HTTP Live Streaming (HLS) packaging configuration.'),
        id: type('string').describe('The ID of the PackagingConfiguration.'),
        'mssPackage?': type({
          'Encryption?': type(MssEncryptionSchema).and('unknown'),
          'MssManifests?': type(ListOfMssManifestSchema).and(
            type('unknown').describe('A list of MSS manifest configurations.'),
          ),
          'SegmentDurationSeconds?': type(IntegerSchema).and(
            type('unknown').describe('The duration (in seconds) of each segment.'),
          ),
        }).describe('A Microsoft Smooth Streaming (MSS) PackagingConfiguration.'),
        packagingGroupId: type('string').describe('The ID of a PackagingGroup.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packaging_configurations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packaging_configurations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
