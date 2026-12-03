import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ApiSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
  ),
  'availability?': type('string').describe(
    'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp.'),
  'description?': type('string').describe('A detailed description.'),
  'displayName?': type('string').describe('Human-meaningful name.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
  ),
  'name?': type('string').describe('Resource name.'),
  'recommendedDeployment?': type('string').describe(
    'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
  ),
  'recommendedVersion?': type('string').describe(
    'The recommended version of the API. Format: apis/{api}/versions/{version}',
  ),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Last update timestamp.'),
})
  .describe(
    'An Api is a top-level description of an API. Apis are produced by producers and are commitments to provide services.',
  )
  .configure({ ref: 'Api' })

export type Api = typeof ApiSchema.infer

export const ApiDeploymentSchema = type({
  'accessGuidance?': type('string').describe(
    'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
  ),
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
  ),
  'apiSpecRevision?': type('string').describe(
    'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp; when the deployment resource was created.'),
  'description?': type('string').describe('A detailed description.'),
  'displayName?': type('string').describe('Human-meaningful name.'),
  'endpointUri?': type('string').describe(
    'The address where the deployment is serving. Changes to this value will update the revision.',
  ),
  'externalChannelUri?': type('string').describe(
    'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
  ),
  'intendedAudience?': type('string').describe(
    'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
  ),
  'name?': type('string').describe('Resource name.'),
  'revisionCreateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Output only. Revision creation timestamp; when the represented revision was created.',
  ),
  'revisionId?': type('string').describe(
    'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
  ),
  'revisionUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Output only. Last update timestamp: when the represented revision was last modified.',
  ),
})
  .describe(
    'An ApiDeployment describes a service running at particular address that provides a particular version of an API. ApiDeployments have revisions which correspond to different configurations of a single deployment in time. Revision identifiers should be updated whenever the served API spec or endpoint address changes.',
  )
  .configure({ ref: 'ApiDeployment' })

export type ApiDeployment = typeof ApiDeploymentSchema.infer

export const ApiSpecSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
  ),
  'contents?': type('string').describe(
    'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp; when the spec resource was created.'),
  'description?': type('string').describe('A detailed description.'),
  'filename?': type('string').describe(
    'A possibly-hierarchical name used to refer to the spec from other specs.',
  ),
  'hash?': type('string').describe(
    "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
  ),
  'mimeType?': type('string').describe(
    'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
  ),
  'name?': type('string').describe('Resource name.'),
  'revisionCreateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Output only. Revision creation timestamp; when the represented revision was created.',
  ),
  'revisionId?': type('string').describe(
    'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
  ),
  'revisionUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Output only. Last update timestamp: when the represented revision was last modified.',
  ),
  'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
  ),
  'sourceUri?': type('string').describe(
    'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
  ),
})
  .describe(
    'An ApiSpec describes a version of an API in a structured way. ApiSpecs provide formal descriptions that consumers can use to use a version. ApiSpec resources are intended to be fully-resolved descriptions of an ApiVersion. When specs consist of multiple files, these should be bundled together (e.g. in a zip archive) and stored as a unit. Multiple specs can exist to provide representations in different API description formats. Synchronization of these representations would be provided by tooling and background services.',
  )
  .configure({ ref: 'ApiSpec' })

export type ApiSpec = typeof ApiSpecSchema.infer

export const ApiVersionSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp.'),
  'description?': type('string').describe('A detailed description.'),
  'displayName?': type('string').describe('Human-meaningful name.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
  ),
  'name?': type('string').describe('Resource name.'),
  'state?': type('string').describe(
    'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
  ),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Last update timestamp.'),
})
  .describe(
    'An ApiVersion describes a particular version of an API. ApiVersions are what consumers actually use.',
  )
  .configure({ ref: 'ApiVersion' })

export type ApiVersion = typeof ApiVersionSchema.infer

export const ArtifactSchema = type({
  'contents?': type('string').describe(
    'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp.'),
  'hash?': type('string').describe(
    "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
  ),
  'mimeType?': type('string').describe(
    'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
  ),
  'name?': type('string').describe('Resource name.'),
  'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
  ),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Last update timestamp.'),
})
  .describe(
    'Artifacts of resources. Artifacts are unique (single-value) per resource and are used to store metadata that is too large or numerous to be stored directly on the resource. Since artifacts are stored separately from parent resources, they should generally be used for metadata that is needed infrequently, i.e. not for display in primary views of the resource but perhaps displayed or downloaded upon request. The ListArtifacts method allows artifacts to be quickly enumerated and checked for presence without downloading their (potentially-large) contents.',
  )
  .configure({ ref: 'Artifact' })

export type Artifact = typeof ArtifactSchema.infer

export const GoogleProtobufAnySchema = type({
  '@type?': type('string').describe('The type of the serialized message.'),
  '+': 'delete',
})
  .describe(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  )
  .configure({ ref: 'GoogleProtobufAny' })

export type GoogleProtobufAny = typeof GoogleProtobufAnySchema.infer

export const ListApiDeploymentRevisionsResponseSchema = type({
  'apiDeployments?': type(ApiDeploymentSchema).array().describe('The revisions of the deployment.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response message for ListApiDeploymentRevisionsResponse.')
  .configure({ ref: 'ListApiDeploymentRevisionsResponse' })

export type ListApiDeploymentRevisionsResponse =
  typeof ListApiDeploymentRevisionsResponseSchema.infer

export const ListApiDeploymentsResponseSchema = type({
  'apiDeployments?': type(ApiDeploymentSchema)
    .array()
    .describe('The deployments from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response message for ListApiDeployments.')
  .configure({ ref: 'ListApiDeploymentsResponse' })

export type ListApiDeploymentsResponse = typeof ListApiDeploymentsResponseSchema.infer

export const ListApiSpecRevisionsResponseSchema = type({
  'apiSpecs?': type(ApiSpecSchema).array().describe('The revisions of the spec.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response message for ListApiSpecRevisionsResponse.')
  .configure({ ref: 'ListApiSpecRevisionsResponse' })

export type ListApiSpecRevisionsResponse = typeof ListApiSpecRevisionsResponseSchema.infer

export const ListApiSpecsResponseSchema = type({
  'apiSpecs?': type(ApiSpecSchema).array().describe('The specs from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response message for ListApiSpecs.')
  .configure({ ref: 'ListApiSpecsResponse' })

export type ListApiSpecsResponse = typeof ListApiSpecsResponseSchema.infer

export const ListApiVersionsResponseSchema = type({
  'apiVersions?': type(ApiVersionSchema)
    .array()
    .describe('The versions from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response message for ListApiVersions.')
  .configure({ ref: 'ListApiVersionsResponse' })

export type ListApiVersionsResponse = typeof ListApiVersionsResponseSchema.infer

export const ListApisResponseSchema = type({
  'apis?': type(ApiSchema).array().describe('The APIs from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response message for ListApis.')
  .configure({ ref: 'ListApisResponse' })

export type ListApisResponse = typeof ListApisResponseSchema.infer

export const ListArtifactsResponseSchema = type({
  'artifacts?': type(ArtifactSchema)
    .array()
    .describe('The artifacts from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response message for ListArtifacts.')
  .configure({ ref: 'ListArtifactsResponse' })

export type ListArtifactsResponse = typeof ListArtifactsResponseSchema.infer

export const RollbackApiDeploymentRequestSchema = type({
  name: type('string').describe('Required. The deployment being rolled back.'),
  revisionId: type('string').describe(
    'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
  ),
})
  .describe('Request message for RollbackApiDeployment.')
  .configure({ ref: 'RollbackApiDeploymentRequest' })

export type RollbackApiDeploymentRequest = typeof RollbackApiDeploymentRequestSchema.infer

export const RollbackApiSpecRequestSchema = type({
  name: type('string').describe('Required. The spec being rolled back.'),
  revisionId: type('string').describe(
    'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
  ),
})
  .describe('Request message for RollbackApiSpec.')
  .configure({ ref: 'RollbackApiSpecRequest' })

export type RollbackApiSpecRequest = typeof RollbackApiSpecRequestSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'details?': type(GoogleProtobufAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
})
  .describe(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  )
  .configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const TagApiDeploymentRevisionRequestSchema = type({
  name: type('string').describe(
    'Required. The name of the deployment to be tagged, including the revision ID.',
  ),
  tag: type('string').describe(
    'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
  ),
})
  .describe('Request message for TagApiDeploymentRevision.')
  .configure({ ref: 'TagApiDeploymentRevisionRequest' })

export type TagApiDeploymentRevisionRequest = typeof TagApiDeploymentRevisionRequestSchema.infer

export const TagApiSpecRevisionRequestSchema = type({
  name: type('string').describe(
    'Required. The name of the spec to be tagged, including the revision ID.',
  ),
  tag: type('string').describe(
    'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
  ),
})
  .describe('Request message for TagApiSpecRevision.')
  .configure({ ref: 'TagApiSpecRevisionRequest' })

export type TagApiSpecRevisionRequest = typeof TagApiSpecRevisionRequestSchema.infer
