import { t } from 'elysia'

export const ApiSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Resource name.' })),
    displayName: t.Optional(t.String({ description: 'Human-meaningful name.' })),
    description: t.Optional(t.String({ description: 'A detailed description.' })),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
    availability: t.Optional(
      t.String({
        description:
          'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
      }),
    ),
    recommendedVersion: t.Optional(
      t.String({
        description: 'The recommended version of the API. Format: apis/{api}/versions/{version}',
      }),
    ),
    recommendedDeployment: t.Optional(
      t.String({
        description:
          'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      }),
    ),
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
  },
  {
    description:
      'An Api is a top-level description of an API. Apis are produced by producers and are commitments to provide services.',
  },
)

export const ApiDeploymentSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Resource name.' })),
    displayName: t.Optional(t.String({ description: 'Human-meaningful name.' })),
    description: t.Optional(t.String({ description: 'A detailed description.' })),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.Date({
        description: 'Output only. Creation timestamp; when the deployment resource was created.',
        readOnly: true,
      }),
    ),
    revisionCreateTime: t.ReadonlyOptional(
      t.Date({
        description:
          'Output only. Revision creation timestamp; when the represented revision was created.',
        readOnly: true,
      }),
    ),
    revisionUpdateTime: t.ReadonlyOptional(
      t.Date({
        description:
          'Output only. Last update timestamp: when the represented revision was last modified.',
        readOnly: true,
      }),
    ),
    apiSpecRevision: t.Optional(
      t.String({
        description:
          'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
      }),
    ),
    endpointUri: t.Optional(
      t.String({
        description:
          'The address where the deployment is serving. Changes to this value will update the revision.',
      }),
    ),
    externalChannelUri: t.Optional(
      t.String({
        description:
          'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
      }),
    ),
    intendedAudience: t.Optional(
      t.String({
        description:
          'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
      }),
    ),
    accessGuidance: t.Optional(
      t.String({
        description:
          'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
      }),
    ),
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
  },
  {
    description:
      'An ApiDeployment describes a service running at particular address that provides a particular version of an API. ApiDeployments have revisions which correspond to different configurations of a single deployment in time. Revision identifiers should be updated whenever the served API spec or endpoint address changes.',
  },
)

export const ApiSpecSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Resource name.' })),
    filename: t.Optional(
      t.String({
        description: 'A possibly-hierarchical name used to refer to the spec from other specs.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A detailed description.' })),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.Date({
        description: 'Output only. Creation timestamp; when the spec resource was created.',
        readOnly: true,
      }),
    ),
    revisionCreateTime: t.ReadonlyOptional(
      t.Date({
        description:
          'Output only. Revision creation timestamp; when the represented revision was created.',
        readOnly: true,
      }),
    ),
    revisionUpdateTime: t.ReadonlyOptional(
      t.Date({
        description:
          'Output only. Last update timestamp: when the represented revision was last modified.',
        readOnly: true,
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      }),
    ),
    sizeBytes: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
        readOnly: true,
      }),
    ),
    hash: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
        readOnly: true,
      }),
    ),
    sourceUri: t.Optional(
      t.String({
        description:
          'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
      }),
    ),
    contents: t.Optional(
      t.String({
        description:
          'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
        writeOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      }),
    ),
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
  },
  {
    description:
      'An ApiSpec describes a version of an API in a structured way. ApiSpecs provide formal descriptions that consumers can use to use a version. ApiSpec resources are intended to be fully-resolved descriptions of an ApiVersion. When specs consist of multiple files, these should be bundled together (e.g. in a zip archive) and stored as a unit. Multiple specs can exist to provide representations in different API description formats. Synchronization of these representations would be provided by tooling and background services.',
  },
)

export const ApiVersionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Resource name.' })),
    displayName: t.Optional(t.String({ description: 'Human-meaningful name.' })),
    description: t.Optional(t.String({ description: 'A detailed description.' })),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
    state: t.Optional(
      t.String({
        description:
          'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      }),
    ),
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
  },
  {
    description:
      'An ApiVersion describes a particular version of an API. ApiVersions are what consumers actually use.',
  },
)

export const ArtifactSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Resource name.' })),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      }),
    ),
    sizeBytes: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
        readOnly: true,
      }),
    ),
    hash: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
        readOnly: true,
      }),
    ),
    contents: t.Optional(
      t.String({
        description:
          'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
        writeOnly: true,
      }),
    ),
  },
  {
    description:
      'Artifacts of resources. Artifacts are unique (single-value) per resource and are used to store metadata that is too large or numerous to be stored directly on the resource. Since artifacts are stored separately from parent resources, they should generally be used for metadata that is needed infrequently, i.e. not for display in primary views of the resource but perhaps displayed or downloaded upon request. The ListArtifacts method allows artifacts to be quickly enumerated and checked for presence without downloading their (potentially-large) contents.',
  },
)

export const GoogleProtobufAnySchema = t.Object(
  { '@type': t.Optional(t.String({ description: 'The type of the serialized message.' })) },
  {
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  },
)

export const ListApiDeploymentRevisionsResponseSchema = t.Object(
  {
    apiDeployments: t.Optional(
      t.Array(ApiDeploymentSchema, { description: 'The revisions of the deployment.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListApiDeploymentRevisionsResponse.' },
)

export const ListApiDeploymentsResponseSchema = t.Object(
  {
    apiDeployments: t.Optional(
      t.Array(ApiDeploymentSchema, {
        description: 'The deployments from the specified publisher.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListApiDeployments.' },
)

export const ListApiSpecRevisionsResponseSchema = t.Object(
  {
    apiSpecs: t.Optional(t.Array(ApiSpecSchema, { description: 'The revisions of the spec.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListApiSpecRevisionsResponse.' },
)

export const ListApiSpecsResponseSchema = t.Object(
  {
    apiSpecs: t.Optional(
      t.Array(ApiSpecSchema, { description: 'The specs from the specified publisher.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListApiSpecs.' },
)

export const ListApiVersionsResponseSchema = t.Object(
  {
    apiVersions: t.Optional(
      t.Array(ApiVersionSchema, { description: 'The versions from the specified publisher.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListApiVersions.' },
)

export const ListApisResponseSchema = t.Object(
  {
    apis: t.Optional(t.Array(ApiSchema, { description: 'The APIs from the specified publisher.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListApis.' },
)

export const ListArtifactsResponseSchema = t.Object(
  {
    artifacts: t.Optional(
      t.Array(ArtifactSchema, { description: 'The artifacts from the specified publisher.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListArtifacts.' },
)

export const RollbackApiDeploymentRequestSchema = t.Object(
  {
    name: t.String({ description: 'Required. The deployment being rolled back.' }),
    revisionId: t.String({
      description:
        'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
    }),
  },
  { description: 'Request message for RollbackApiDeployment.' },
)

export const RollbackApiSpecRequestSchema = t.Object(
  {
    name: t.String({ description: 'Required. The spec being rolled back.' }),
    revisionId: t.String({
      description:
        'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
    }),
  },
  { description: 'Request message for RollbackApiSpec.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: t.Optional(
      t.Array(GoogleProtobufAnySchema, {
        description:
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const TagApiDeploymentRevisionRequestSchema = t.Object(
  {
    name: t.String({
      description: 'Required. The name of the deployment to be tagged, including the revision ID.',
    }),
    tag: t.String({
      description:
        'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
    }),
  },
  { description: 'Request message for TagApiDeploymentRevision.' },
)

export const TagApiSpecRevisionRequestSchema = t.Object(
  {
    name: t.String({
      description: 'Required. The name of the spec to be tagged, including the revision ID.',
    }),
    tag: t.String({
      description:
        'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
    }),
  },
  { description: 'Request message for TagApiSpecRevision.' },
)
