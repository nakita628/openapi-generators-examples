import { t, type UnwrapSchema } from 'elysia'
import {
  CmafEncryptionSchema,
  DashEncryptionSchema,
  HlsEncryptionSchema,
  MssEncryptionSchema,
  SegmentTemplateFormatSchema,
  BooleanSchema,
  IntegerSchema,
  ListOfDashManifestSchema,
  ListOfHlsManifestSchema,
  ListOfMssManifestSchema,
  ListOfPeriodTriggersElementSchema,
  StringSchema,
} from '../../components/schemas'

export const PackagingConfigurationsModel = {
  ListPackagingConfigurationsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    packagingGroupId: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPackagingConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePackagingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePackagingConfigurationBody: t.Object({
    cmafPackage: t.Optional(
      t.Object(
        {
          Encryption: t.Optional(t.Intersect([CmafEncryptionSchema, t.Unknown()])),
          HlsManifests: t.Optional(t.Intersect([ListOfHlsManifestSchema, t.Unknown()])),
          IncludeEncoderConfigurationInSegments: t.Optional(
            t.Intersect([BooleanSchema, t.Unknown()]),
          ),
          SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'A CMAF packaging configuration.' },
      ),
    ),
    dashPackage: t.Optional(
      t.Object(
        {
          DashManifests: t.Optional(t.Intersect([ListOfDashManifestSchema, t.Unknown()])),
          Encryption: t.Optional(t.Intersect([DashEncryptionSchema, t.Unknown()])),
          IncludeEncoderConfigurationInSegments: t.Optional(
            t.Intersect([BooleanSchema, t.Unknown()]),
          ),
          IncludeIframeOnlyStream: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          PeriodTriggers: t.Optional(t.Intersect([ListOfPeriodTriggersElementSchema, t.Unknown()])),
          SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SegmentTemplateFormat: t.Optional(
            t.Intersect([SegmentTemplateFormatSchema, t.Unknown()]),
          ),
        },
        { description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.' },
      ),
    ),
    hlsPackage: t.Optional(
      t.Object(
        {
          Encryption: t.Optional(t.Intersect([HlsEncryptionSchema, t.Unknown()])),
          HlsManifests: t.Optional(t.Intersect([ListOfHlsManifestSchema, t.Unknown()])),
          IncludeDvbSubtitles: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          UseAudioRenditionGroup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'An HTTP Live Streaming (HLS) packaging configuration.' },
      ),
    ),
    id: t.String({ description: 'The ID of the PackagingConfiguration.' }),
    mssPackage: t.Optional(
      t.Object(
        {
          Encryption: t.Optional(t.Intersect([MssEncryptionSchema, t.Unknown()])),
          MssManifests: t.Optional(t.Intersect([ListOfMssManifestSchema, t.Unknown()])),
          SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'A Microsoft Smooth Streaming (MSS) PackagingConfiguration.' },
      ),
    ),
    packagingGroupId: t.String({ description: 'The ID of a PackagingGroup.' }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'A collection of tags associated with a resource',
      }),
    ),
  }),
  DescribePackagingConfigurationParams: t.Object({ id: t.String() }),
  DescribePackagingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeletePackagingConfigurationParams: t.Object({ id: t.String() }),
  DeletePackagingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PackagingConfigurationsModel = {
  [k in keyof typeof PackagingConfigurationsModel]: UnwrapSchema<
    (typeof PackagingConfigurationsModel)[k]
  >
}
