import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  CreateLiveSourceResponseSchema,
  HttpPackageConfigurationSchema,
  CreateSourceLocationResponseSchema,
  AccessTypeSchema,
  SecretsManagerAccessTokenConfigurationSchema,
  SegmentDeliveryConfigurationSchema,
  CreateVodSourceResponseSchema,
  DeleteLiveSourceResponseSchema,
  DeleteSourceLocationResponseSchema,
  DeleteVodSourceResponseSchema,
  DescribeLiveSourceResponseSchema,
  DescribeSourceLocationResponseSchema,
  DescribeVodSourceResponseSchema,
  ListLiveSourcesResponseSchema,
  ListVodSourcesResponseSchema,
  UpdateLiveSourceResponseSchema,
  UpdateSourceLocationResponseSchema,
  UpdateVodSourceResponseSchema,
} from '../components'

export const sourceLocationHandler = new Hono()
  .get(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    describeRoute({
      operationId: 'DescribeLiveSource',
      description: 'The live source to describe.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeLiveSourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ LiveSourceName: 'string', SourceLocationName: 'string' })),
    validator(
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
  .put(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    describeRoute({
      operationId: 'UpdateLiveSource',
      description: "Updates a live source's configuration.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateLiveSourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ LiveSourceName: 'string', SourceLocationName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
          .array()
          .describe("The VOD source's HTTP package configuration settings."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    describeRoute({
      operationId: 'CreateLiveSource',
      description: 'The live source configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateLiveSourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ LiveSourceName: 'string', SourceLocationName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
          .array()
          .describe("The VOD source's HTTP package configuration settings."),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    describeRoute({
      operationId: 'DeleteLiveSource',
      description: 'The live source to delete.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteLiveSourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ LiveSourceName: 'string', SourceLocationName: 'string' })),
    validator(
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
  .get(
    '/sourceLocation/:SourceLocationName',
    describeRoute({
      operationId: 'DescribeSourceLocation',
      description:
        'Describes a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeSourceLocationResponseSchema) },
          },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string' })),
    validator(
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
  .put(
    '/sourceLocation/:SourceLocationName',
    describeRoute({
      operationId: 'UpdateSourceLocation',
      description:
        'Updates a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateSourceLocationResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sourceLocation/:SourceLocationName',
    describeRoute({
      operationId: 'CreateSourceLocation',
      description:
        'Creates a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateSourceLocationResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sourceLocation/:SourceLocationName',
    describeRoute({
      operationId: 'DeleteSourceLocation',
      description:
        'Deletes a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteSourceLocationResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string' })),
    validator(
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
  .get(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    describeRoute({
      operationId: 'DescribeVodSource',
      description:
        'Provides details about a specific video on demand (VOD) source in a specific source location.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeVodSourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string', VodSourceName: 'string' })),
    validator(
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
  .put(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    describeRoute({
      operationId: 'UpdateVodSource',
      description: "Updates a VOD source's configuration.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateVodSourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string', VodSourceName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
          .array()
          .describe("The VOD source's HTTP package configuration settings."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    describeRoute({
      operationId: 'CreateVodSource',
      description: 'The VOD source configuration parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateVodSourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string', VodSourceName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
          .array()
          .describe("The VOD source's HTTP package configuration settings."),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    describeRoute({
      operationId: 'DeleteVodSource',
      description: 'The video on demand (VOD) source to delete.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteVodSourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string', VodSourceName: 'string' })),
    validator(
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
  .get(
    '/sourceLocation/:SourceLocationName/liveSources',
    describeRoute({
      operationId: 'ListLiveSources',
      description:
        'Lists the live sources contained in a source location. A source represents a piece of content.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListLiveSourcesResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string' })),
    validator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
  .get(
    '/sourceLocation/:SourceLocationName/vodSources',
    describeRoute({
      operationId: 'ListVodSources',
      description:
        'Lists the VOD sources contained in a source location. A source represents a piece of content.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListVodSourcesResponseSchema) } },
        },
      },
    }),
    validator('param', type({ SourceLocationName: 'string' })),
    validator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
