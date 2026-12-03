import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTypeSchema,
  CreateLiveSourceResponseSchema,
  CreateSourceLocationResponseSchema,
  CreateVodSourceResponseSchema,
  DeleteLiveSourceResponseSchema,
  DeleteSourceLocationResponseSchema,
  DeleteVodSourceResponseSchema,
  DescribeLiveSourceResponseSchema,
  DescribeSourceLocationResponseSchema,
  DescribeVodSourceResponseSchema,
  HttpPackageConfigurationSchema,
  ListLiveSourcesResponseSchema,
  ListVodSourcesResponseSchema,
  SecretsManagerAccessTokenConfigurationSchema,
  SegmentDeliveryConfigurationSchema,
  StringSchema,
  UpdateLiveSourceResponseSchema,
  UpdateSourceLocationResponseSchema,
  UpdateVodSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sourceLocationRouter = t.router({
  getSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(type({ LiveSourceName: 'string', SourceLocationName: 'string' }))
    .output(DescribeLiveSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(
      type({
        LiveSourceName: 'string',
        SourceLocationName: 'string',
        HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
          .array()
          .describe("The VOD source's HTTP package configuration settings."),
      }),
    )
    .output(UpdateLiveSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(
      type({
        LiveSourceName: 'string',
        SourceLocationName: 'string',
        HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
          .array()
          .describe("The VOD source's HTTP package configuration settings."),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      }),
    )
    .output(CreateLiveSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(type({ LiveSourceName: 'string', SourceLocationName: 'string' }))
    .output(DeleteLiveSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationName: t.procedure
    .input(type({ SourceLocationName: 'string' }))
    .output(DescribeSourceLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationName: t.procedure
    .input(
      type({
        SourceLocationName: 'string',
        'AccessConfiguration?': type({
          'AccessType?': type(AccessTypeSchema).and(
            type('unknown').describe(
              '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
            ),
          ),
          'SecretsManagerAccessTokenConfiguration?': type(
            SecretsManagerAccessTokenConfigurationSchema,
          ).and(
            type('unknown').describe('AWS Secrets Manager access token configuration parameters.'),
          ),
        }).describe('Access configuration parameters.'),
        'DefaultSegmentDeliveryConfiguration?': type({
          'BaseUrl?': type(StringSchema).and(
            type('unknown').describe(
              'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
            ),
          ),
        }).describe(
          "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
        ),
        HttpConfiguration: type({
          'BaseUrl?': type(StringSchema).and(
            type('unknown').describe(
              'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
            ),
          ),
        }).describe('The HTTP configuration for the source location.'),
        'SegmentDeliveryConfigurations?': type(SegmentDeliveryConfigurationSchema)
          .array()
          .describe('A list of the segment delivery configurations associated with this resource.'),
      }),
    )
    .output(UpdateSourceLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationName: t.procedure
    .input(
      type({
        SourceLocationName: 'string',
        'AccessConfiguration?': type({
          'AccessType?': type(AccessTypeSchema).and(
            type('unknown').describe(
              '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
            ),
          ),
          'SecretsManagerAccessTokenConfiguration?': type(
            SecretsManagerAccessTokenConfigurationSchema,
          ).and(
            type('unknown').describe('AWS Secrets Manager access token configuration parameters.'),
          ),
        }).describe('Access configuration parameters.'),
        'DefaultSegmentDeliveryConfiguration?': type({
          'BaseUrl?': type(StringSchema).and(
            type('unknown').describe(
              'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
            ),
          ),
        }).describe(
          "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
        ),
        HttpConfiguration: type({
          'BaseUrl?': type(StringSchema).and(
            type('unknown').describe(
              'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
            ),
          ),
        }).describe('The HTTP configuration for the source location.'),
        'SegmentDeliveryConfigurations?': type(SegmentDeliveryConfigurationSchema)
          .array()
          .describe('A list of the segment delivery configurations associated with this resource.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      }),
    )
    .output(CreateSourceLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationName: t.procedure
    .input(type({ SourceLocationName: 'string' }))
    .output(DeleteSourceLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(type({ SourceLocationName: 'string', VodSourceName: 'string' }))
    .output(DescribeVodSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(
      type({
        SourceLocationName: 'string',
        VodSourceName: 'string',
        HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
          .array()
          .describe("The VOD source's HTTP package configuration settings."),
      }),
    )
    .output(UpdateVodSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(
      type({
        SourceLocationName: 'string',
        VodSourceName: 'string',
        HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
          .array()
          .describe("The VOD source's HTTP package configuration settings."),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      }),
    )
    .output(CreateVodSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(type({ SourceLocationName: 'string', VodSourceName: 'string' }))
    .output(DeleteVodSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameLiveSources: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        SourceLocationName: 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListLiveSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameVodSources: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        SourceLocationName: 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListVodSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
