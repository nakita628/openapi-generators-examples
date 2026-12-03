import { t, type UnwrapSchema } from 'elysia'
import {
  AccessTypeSchema,
  HttpPackageConfigurationSchema,
  SecretsManagerAccessTokenConfigurationSchema,
  SegmentDeliveryConfigurationSchema,
  StringSchema,
} from '../../components/schemas'

export const SourcelocationModel = {
  DescribeLiveSourceParams: t.Object({
    LiveSourceName: t.String(),
    SourceLocationName: t.String(),
  }),
  DescribeLiveSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLiveSourceParams: t.Object({ LiveSourceName: t.String(), SourceLocationName: t.String() }),
  UpdateLiveSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLiveSourceBody: t.Object({
    HttpPackageConfigurations: t.Array(HttpPackageConfigurationSchema, {
      description: "The VOD source's HTTP package configuration settings.",
    }),
  }),
  CreateLiveSourceParams: t.Object({ LiveSourceName: t.String(), SourceLocationName: t.String() }),
  CreateLiveSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLiveSourceBody: t.Object({
    HttpPackageConfigurations: t.Array(HttpPackageConfigurationSchema, {
      description: "The VOD source's HTTP package configuration settings.",
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      }),
    ),
  }),
  DeleteLiveSourceParams: t.Object({ LiveSourceName: t.String(), SourceLocationName: t.String() }),
  DeleteLiveSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSourceLocationParams: t.Object({ SourceLocationName: t.String() }),
  DescribeSourceLocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSourceLocationParams: t.Object({ SourceLocationName: t.String() }),
  UpdateSourceLocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSourceLocationBody: t.Object({
    AccessConfiguration: t.Optional(
      t.Object(
        {
          AccessType: t.Optional(t.Intersect([AccessTypeSchema, t.Unknown()])),
          SecretsManagerAccessTokenConfiguration: t.Optional(
            t.Intersect([SecretsManagerAccessTokenConfigurationSchema, t.Unknown()]),
          ),
        },
        { description: 'Access configuration parameters.' },
      ),
    ),
    DefaultSegmentDeliveryConfiguration: t.Optional(
      t.Object(
        { BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        {
          description:
            "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
        },
      ),
    ),
    HttpConfiguration: t.Object(
      { BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
      { description: 'The HTTP configuration for the source location.' },
    ),
    SegmentDeliveryConfigurations: t.Optional(
      t.Array(SegmentDeliveryConfigurationSchema, {
        description: 'A list of the segment delivery configurations associated with this resource.',
      }),
    ),
  }),
  CreateSourceLocationParams: t.Object({ SourceLocationName: t.String() }),
  CreateSourceLocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSourceLocationBody: t.Object({
    AccessConfiguration: t.Optional(
      t.Object(
        {
          AccessType: t.Optional(t.Intersect([AccessTypeSchema, t.Unknown()])),
          SecretsManagerAccessTokenConfiguration: t.Optional(
            t.Intersect([SecretsManagerAccessTokenConfigurationSchema, t.Unknown()]),
          ),
        },
        { description: 'Access configuration parameters.' },
      ),
    ),
    DefaultSegmentDeliveryConfiguration: t.Optional(
      t.Object(
        { BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        {
          description:
            "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
        },
      ),
    ),
    HttpConfiguration: t.Object(
      { BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
      { description: 'The HTTP configuration for the source location.' },
    ),
    SegmentDeliveryConfigurations: t.Optional(
      t.Array(SegmentDeliveryConfigurationSchema, {
        description: 'A list of the segment delivery configurations associated with this resource.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      }),
    ),
  }),
  DeleteSourceLocationParams: t.Object({ SourceLocationName: t.String() }),
  DeleteSourceLocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVodSourceParams: t.Object({ SourceLocationName: t.String(), VodSourceName: t.String() }),
  DescribeVodSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVodSourceParams: t.Object({ SourceLocationName: t.String(), VodSourceName: t.String() }),
  UpdateVodSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVodSourceBody: t.Object({
    HttpPackageConfigurations: t.Array(HttpPackageConfigurationSchema, {
      description: "The VOD source's HTTP package configuration settings.",
    }),
  }),
  CreateVodSourceParams: t.Object({ SourceLocationName: t.String(), VodSourceName: t.String() }),
  CreateVodSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVodSourceBody: t.Object({
    HttpPackageConfigurations: t.Array(HttpPackageConfigurationSchema, {
      description: "The VOD source's HTTP package configuration settings.",
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      }),
    ),
  }),
  DeleteVodSourceParams: t.Object({ SourceLocationName: t.String(), VodSourceName: t.String() }),
  DeleteVodSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListLiveSourcesParams: t.Object({ SourceLocationName: t.String() }),
  ListLiveSourcesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListLiveSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListVodSourcesParams: t.Object({ SourceLocationName: t.String() }),
  ListVodSourcesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListVodSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SourcelocationModel = {
  [k in keyof typeof SourcelocationModel]: UnwrapSchema<(typeof SourcelocationModel)[k]>
}
