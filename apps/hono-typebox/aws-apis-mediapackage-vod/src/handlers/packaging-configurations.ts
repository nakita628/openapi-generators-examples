import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        packagingGroupId: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packaging_configurations',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cmafPackage: Type.Optional(
          Type.Object(
            {
              Encryption: Type.Optional(Type.Intersect([CmafEncryptionSchema, Type.Any()])),
              HlsManifests: Type.Optional(
                Type.Intersect([
                  ListOfHlsManifestSchema,
                  Type.Any({ description: 'A list of HLS manifest configurations.' }),
                ]),
              ),
              IncludeEncoderConfigurationInSegments: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
                  }),
                ]),
              ),
              SegmentDurationSeconds: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
                  }),
                ]),
              ),
            },
            { description: 'A CMAF packaging configuration.' },
          ),
        ),
        dashPackage: Type.Optional(
          Type.Object(
            {
              DashManifests: Type.Optional(
                Type.Intersect([
                  ListOfDashManifestSchema,
                  Type.Any({ description: 'A list of DASH manifest configurations.' }),
                ]),
              ),
              Encryption: Type.Optional(Type.Intersect([DashEncryptionSchema, Type.Any()])),
              IncludeEncoderConfigurationInSegments: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
                  }),
                ]),
              ),
              IncludeIframeOnlyStream: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'When enabled, an I-Frame only stream will be included in the output.',
                  }),
                ]),
              ),
              PeriodTriggers: Type.Optional(
                Type.Intersect([
                  ListOfPeriodTriggersElementSchema,
                  Type.Any({
                    description:
                      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
                  }),
                ]),
              ),
              SegmentDurationSeconds: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                  }),
                ]),
              ),
              SegmentTemplateFormat: Type.Optional(
                Type.Intersect([
                  SegmentTemplateFormatSchema,
                  Type.Any({
                    description:
                      'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
                  }),
                ]),
              ),
            },
            {
              description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
            },
          ),
        ),
        hlsPackage: Type.Optional(
          Type.Object(
            {
              Encryption: Type.Optional(Type.Intersect([HlsEncryptionSchema, Type.Any()])),
              HlsManifests: Type.Optional(
                Type.Intersect([
                  ListOfHlsManifestSchema,
                  Type.Any({ description: 'A list of HLS manifest configurations.' }),
                ]),
              ),
              IncludeDvbSubtitles: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
                  }),
                ]),
              ),
              SegmentDurationSeconds: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
                  }),
                ]),
              ),
              UseAudioRenditionGroup: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'When enabled, audio streams will be placed in rendition groups in the output.',
                  }),
                ]),
              ),
            },
            { description: 'An HTTP Live Streaming (HLS) packaging configuration.' },
          ),
        ),
        id: Type.String({ description: 'The ID of the PackagingConfiguration.' }),
        mssPackage: Type.Optional(
          Type.Object(
            {
              Encryption: Type.Optional(Type.Intersect([MssEncryptionSchema, Type.Any()])),
              MssManifests: Type.Optional(
                Type.Intersect([
                  ListOfMssManifestSchema,
                  Type.Any({ description: 'A list of MSS manifest configurations.' }),
                ]),
              ),
              SegmentDurationSeconds: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The duration (in seconds) of each segment.' }),
                ]),
              ),
            },
            { description: 'A Microsoft Smooth Streaming (MSS) PackagingConfiguration.' },
          ),
        ),
        packagingGroupId: Type.String({ description: 'The ID of a PackagingGroup.' }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'A collection of tags associated with a resource',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packaging_configurations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packaging_configurations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
