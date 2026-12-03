import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const sourceLocationHandler = new Hono()
  .get(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    describeRoute({
      operationId: 'DescribeLiveSource',
      description: 'The live source to describe.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeLiveSourceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ LiveSourceName: Type.String(), SourceLocationName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateLiveSourceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ LiveSourceName: Type.String(), SourceLocationName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          HttpPackageConfigurations: Type.Array(HttpPackageConfigurationSchema, {
            description: "The VOD source's HTTP package configuration settings.",
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateLiveSourceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ LiveSourceName: Type.String(), SourceLocationName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          HttpPackageConfigurations: Type.Array(HttpPackageConfigurationSchema, {
            description: "The VOD source's HTTP package configuration settings.",
          }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteLiveSourceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ LiveSourceName: Type.String(), SourceLocationName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeSourceLocationResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SourceLocationName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateSourceLocationResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SourceLocationName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AccessConfiguration: Type.Optional(
            Type.Object(
              {
                AccessType: Type.Optional(
                  Type.Intersect([
                    AccessTypeSchema,
                    Type.Any({
                      description:
                        '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
                    }),
                  ]),
                ),
                SecretsManagerAccessTokenConfiguration: Type.Optional(
                  Type.Intersect([
                    SecretsManagerAccessTokenConfigurationSchema,
                    Type.Any({
                      description: 'AWS Secrets Manager access token configuration parameters.',
                    }),
                  ]),
                ),
              },
              { description: 'Access configuration parameters.' },
            ),
          ),
          DefaultSegmentDeliveryConfiguration: Type.Optional(
            Type.Object(
              {
                BaseUrl: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
              },
            ),
          ),
          HttpConfiguration: Type.Object(
            {
              BaseUrl: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
                  }),
                ]),
              ),
            },
            { description: 'The HTTP configuration for the source location.' },
          ),
          SegmentDeliveryConfigurations: Type.Optional(
            Type.Array(SegmentDeliveryConfigurationSchema, {
              description:
                'A list of the segment delivery configurations associated with this resource.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSourceLocationResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SourceLocationName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AccessConfiguration: Type.Optional(
            Type.Object(
              {
                AccessType: Type.Optional(
                  Type.Intersect([
                    AccessTypeSchema,
                    Type.Any({
                      description:
                        '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
                    }),
                  ]),
                ),
                SecretsManagerAccessTokenConfiguration: Type.Optional(
                  Type.Intersect([
                    SecretsManagerAccessTokenConfigurationSchema,
                    Type.Any({
                      description: 'AWS Secrets Manager access token configuration parameters.',
                    }),
                  ]),
                ),
              },
              { description: 'Access configuration parameters.' },
            ),
          ),
          DefaultSegmentDeliveryConfiguration: Type.Optional(
            Type.Object(
              {
                BaseUrl: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
              },
            ),
          ),
          HttpConfiguration: Type.Object(
            {
              BaseUrl: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
                  }),
                ]),
              ),
            },
            { description: 'The HTTP configuration for the source location.' },
          ),
          SegmentDeliveryConfigurations: Type.Optional(
            Type.Array(SegmentDeliveryConfigurationSchema, {
              description:
                'A list of the segment delivery configurations associated with this resource.',
            }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteSourceLocationResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SourceLocationName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeVodSourceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ SourceLocationName: Type.String(), VodSourceName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateVodSourceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ SourceLocationName: Type.String(), VodSourceName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          HttpPackageConfigurations: Type.Array(HttpPackageConfigurationSchema, {
            description: "The VOD source's HTTP package configuration settings.",
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateVodSourceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ SourceLocationName: Type.String(), VodSourceName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          HttpPackageConfigurations: Type.Array(HttpPackageConfigurationSchema, {
            description: "The VOD source's HTTP package configuration settings.",
          }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteVodSourceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ SourceLocationName: Type.String(), VodSourceName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLiveSourcesResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SourceLocationName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListVodSourcesResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SourceLocationName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
