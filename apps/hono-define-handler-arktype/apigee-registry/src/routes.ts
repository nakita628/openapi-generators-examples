import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiSchema = type({
  'name?': type('string').describe('Resource name.'),
  'displayName?': type('string').describe('Human-meaningful name.'),
  'description?': type('string').describe('A detailed description.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Last update timestamp.'),
  'availability?': type('string').describe(
    'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
  ),
  'recommendedVersion?': type('string').describe(
    'The recommended version of the API. Format: apis/{api}/versions/{version}',
  ),
  'recommendedDeployment?': type('string').describe(
    'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
  ),
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
  ),
}).describe(
  'An Api is a top-level description of an API. Apis are produced by producers and are commitments to provide services.',
)

export type Api = typeof ApiSchema.infer

export const ApiDeploymentSchema = type({
  'name?': type('string').describe('Resource name.'),
  'displayName?': type('string').describe('Human-meaningful name.'),
  'description?': type('string').describe('A detailed description.'),
  'revisionId?': type('string').describe(
    'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp; when the deployment resource was created.'),
  'revisionCreateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Output only. Revision creation timestamp; when the represented revision was created.',
  ),
  'revisionUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Output only. Last update timestamp: when the represented revision was last modified.',
  ),
  'apiSpecRevision?': type('string').describe(
    'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
  ),
  'endpointUri?': type('string').describe(
    'The address where the deployment is serving. Changes to this value will update the revision.',
  ),
  'externalChannelUri?': type('string').describe(
    'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
  ),
  'intendedAudience?': type('string').describe(
    'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
  ),
  'accessGuidance?': type('string').describe(
    'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
  ),
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
  ),
}).describe(
  'An ApiDeployment describes a service running at particular address that provides a particular version of an API. ApiDeployments have revisions which correspond to different configurations of a single deployment in time. Revision identifiers should be updated whenever the served API spec or endpoint address changes.',
)

export type ApiDeployment = typeof ApiDeploymentSchema.infer

export const ApiSpecSchema = type({
  'name?': type('string').describe('Resource name.'),
  'filename?': type('string').describe(
    'A possibly-hierarchical name used to refer to the spec from other specs.',
  ),
  'description?': type('string').describe('A detailed description.'),
  'revisionId?': type('string').describe(
    'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp; when the spec resource was created.'),
  'revisionCreateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Output only. Revision creation timestamp; when the represented revision was created.',
  ),
  'revisionUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Output only. Last update timestamp: when the represented revision was last modified.',
  ),
  'mimeType?': type('string').describe(
    'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
  ),
  'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
  ),
  'hash?': type('string').describe(
    "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
  ),
  'sourceUri?': type('string').describe(
    'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
  ),
  'contents?': type('string').describe(
    'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
  ),
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
  ),
}).describe(
  'An ApiSpec describes a version of an API in a structured way. ApiSpecs provide formal descriptions that consumers can use to use a version. ApiSpec resources are intended to be fully-resolved descriptions of an ApiVersion. When specs consist of multiple files, these should be bundled together (e.g. in a zip archive) and stored as a unit. Multiple specs can exist to provide representations in different API description formats. Synchronization of these representations would be provided by tooling and background services.',
)

export type ApiSpec = typeof ApiSpecSchema.infer

export const ApiVersionSchema = type({
  'name?': type('string').describe('Resource name.'),
  'displayName?': type('string').describe('Human-meaningful name.'),
  'description?': type('string').describe('A detailed description.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Last update timestamp.'),
  'state?': type('string').describe(
    'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
  ),
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
  ),
}).describe(
  'An ApiVersion describes a particular version of an API. ApiVersions are what consumers actually use.',
)

export type ApiVersion = typeof ApiVersionSchema.infer

export const ArtifactSchema = type({
  'name?': type('string').describe('Resource name.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Creation timestamp.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. Last update timestamp.'),
  'mimeType?': type('string').describe(
    'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
  ),
  'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
  ),
  'hash?': type('string').describe(
    "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
  ),
  'contents?': type('string').describe(
    'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
  ),
}).describe(
  'Artifacts of resources. Artifacts are unique (single-value) per resource and are used to store metadata that is too large or numerous to be stored directly on the resource. Since artifacts are stored separately from parent resources, they should generally be used for metadata that is needed infrequently, i.e. not for display in primary views of the resource but perhaps displayed or downloaded upon request. The ListArtifacts method allows artifacts to be quickly enumerated and checked for presence without downloading their (potentially-large) contents.',
)

export type Artifact = typeof ArtifactSchema.infer

export const GoogleProtobufAnySchema = type({
  '@type?': type('string').describe('The type of the serialized message.'),
  '+': 'delete',
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
)

export type GoogleProtobufAny = typeof GoogleProtobufAnySchema.infer

export const ListApiDeploymentRevisionsResponseSchema = type({
  'apiDeployments?': type(ApiDeploymentSchema).array().describe('The revisions of the deployment.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListApiDeploymentRevisionsResponse.')

export type ListApiDeploymentRevisionsResponse =
  typeof ListApiDeploymentRevisionsResponseSchema.infer

export const ListApiDeploymentsResponseSchema = type({
  'apiDeployments?': type(ApiDeploymentSchema)
    .array()
    .describe('The deployments from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListApiDeployments.')

export type ListApiDeploymentsResponse = typeof ListApiDeploymentsResponseSchema.infer

export const ListApiSpecRevisionsResponseSchema = type({
  'apiSpecs?': type(ApiSpecSchema).array().describe('The revisions of the spec.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListApiSpecRevisionsResponse.')

export type ListApiSpecRevisionsResponse = typeof ListApiSpecRevisionsResponseSchema.infer

export const ListApiSpecsResponseSchema = type({
  'apiSpecs?': type(ApiSpecSchema).array().describe('The specs from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListApiSpecs.')

export type ListApiSpecsResponse = typeof ListApiSpecsResponseSchema.infer

export const ListApiVersionsResponseSchema = type({
  'apiVersions?': type(ApiVersionSchema)
    .array()
    .describe('The versions from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListApiVersions.')

export type ListApiVersionsResponse = typeof ListApiVersionsResponseSchema.infer

export const ListApisResponseSchema = type({
  'apis?': type(ApiSchema).array().describe('The APIs from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListApis.')

export type ListApisResponse = typeof ListApisResponseSchema.infer

export const ListArtifactsResponseSchema = type({
  'artifacts?': type(ArtifactSchema)
    .array()
    .describe('The artifacts from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListArtifacts.')

export type ListArtifactsResponse = typeof ListArtifactsResponseSchema.infer

export const RollbackApiDeploymentRequestSchema = type({
  name: type('string').describe('Required. The deployment being rolled back.'),
  revisionId: type('string').describe(
    'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
  ),
}).describe('Request message for RollbackApiDeployment.')

export type RollbackApiDeploymentRequest = typeof RollbackApiDeploymentRequestSchema.infer

export const RollbackApiSpecRequestSchema = type({
  name: type('string').describe('Required. The spec being rolled back.'),
  revisionId: type('string').describe(
    'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
  ),
}).describe('Request message for RollbackApiSpec.')

export type RollbackApiSpecRequest = typeof RollbackApiSpecRequestSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
  'details?': type(GoogleProtobufAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
    ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const TagApiDeploymentRevisionRequestSchema = type({
  name: type('string').describe(
    'Required. The name of the deployment to be tagged, including the revision ID.',
  ),
  tag: type('string').describe(
    'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
  ),
}).describe('Request message for TagApiDeploymentRevision.')

export type TagApiDeploymentRevisionRequest = typeof TagApiDeploymentRevisionRequestSchema.infer

export const TagApiSpecRevisionRequestSchema = type({
  name: type('string').describe(
    'Required. The name of the spec to be tagged, including the revision ID.',
  ),
  tag: type('string').describe(
    'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
  ),
}).describe('Request message for TagApiSpecRevision.')

export type TagApiSpecRevisionRequest = typeof TagApiSpecRevisionRequestSchema.infer

export const getV1ProjectsProjectLocationsLocationApisHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListApisResponseSchema['~standard'] },
})

export const postV1ProjectsProjectLocationsLocationApisHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
  query: { '~standard': type({ 'apiId?': 'string' })['~standard'] },
  json: { '~standard': ApiSchema['~standard'] },
  response: { '~standard': ApiSchema['~standard'] },
})

export const getV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string' })['~standard'],
  },
  response: { '~standard': ApiSchema['~standard'] },
})

export const deleteV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'updateMask?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiSchema['~standard'] },
  response: { '~standard': ApiSchema['~standard'] },
})

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListApiDeploymentsResponseSchema['~standard'] },
})

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'apiDeploymentId?': 'string' })['~standard'] },
  json: { '~standard': ApiDeploymentSchema['~standard'] },
  response: { '~standard': ApiDeploymentSchema['~standard'] },
})

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
      })['~standard'],
    },
    response: { '~standard': ApiDeploymentSchema['~standard'] },
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
  })

export const patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'updateMask?': 'string',
        'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': ApiDeploymentSchema['~standard'] },
    response: { '~standard': ApiDeploymentSchema['~standard'] },
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevisionHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
      })['~standard'],
    },
    response: { '~standard': ApiDeploymentSchema['~standard'] },
  })

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListApiDeploymentRevisionsResponseSchema['~standard'] },
  })

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollbackHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
      })['~standard'],
    },
    json: { '~standard': RollbackApiDeploymentRequestSchema['~standard'] },
    response: { '~standard': ApiDeploymentSchema['~standard'] },
  })

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevisionHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
      })['~standard'],
    },
    json: { '~standard': TagApiDeploymentRevisionRequestSchema['~standard'] },
    response: { '~standard': ApiDeploymentSchema['~standard'] },
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListApiVersionsResponseSchema['~standard'] },
})

export const postV1ProjectsProjectLocationsLocationApisApiVersionsHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'apiVersionId?': 'string' })['~standard'] },
  json: { '~standard': ApiVersionSchema['~standard'] },
  response: { '~standard': ApiVersionSchema['~standard'] },
})

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string', version: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ApiVersionSchema['~standard'] },
})

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string', version: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', api: 'string', version: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'updateMask?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ApiVersionSchema['~standard'] },
  response: { '~standard': ApiVersionSchema['~standard'] },
})

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'filter?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListApiSpecsResponseSchema['~standard'] },
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'apiSpecId?': 'string' })['~standard'] },
    json: { '~standard': ApiSpecSchema['~standard'] },
    response: { '~standard': ApiSpecSchema['~standard'] },
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      })['~standard'],
    },
    response: { '~standard': ApiSpecSchema['~standard'] },
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
  })

export const patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'updateMask?': 'string',
        'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': ApiSpecSchema['~standard'] },
    response: { '~standard': ApiSpecSchema['~standard'] },
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevisionHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      })['~standard'],
    },
    response: { '~standard': ApiSpecSchema['~standard'] },
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      })['~standard'],
    },
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListApiSpecRevisionsResponseSchema['~standard'] },
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollbackHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      })['~standard'],
    },
    json: { '~standard': RollbackApiSpecRequestSchema['~standard'] },
    response: { '~standard': ApiSpecSchema['~standard'] },
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevisionHandler =
  defineHandler({
    param: {
      '~standard': type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      })['~standard'],
    },
    json: { '~standard': TagApiSpecRevisionRequestSchema['~standard'] },
    response: { '~standard': ApiSpecSchema['~standard'] },
  })

export const getV1ProjectsProjectLocationsLocationArtifactsHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListArtifactsResponseSchema['~standard'] },
})

export const postV1ProjectsProjectLocationsLocationArtifactsHandler = defineHandler({
  param: { '~standard': type({ project: 'string', location: 'string' })['~standard'] },
  query: { '~standard': type({ 'artifactId?': 'string' })['~standard'] },
  json: { '~standard': ArtifactSchema['~standard'] },
  response: { '~standard': ArtifactSchema['~standard'] },
})

export const getV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', artifact: 'string' })['~standard'],
  },
  response: { '~standard': ArtifactSchema['~standard'] },
})

export const putV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', artifact: 'string' })['~standard'],
  },
  json: { '~standard': ArtifactSchema['~standard'] },
  response: { '~standard': ArtifactSchema['~standard'] },
})

export const deleteV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', location: 'string', artifact: 'string' })['~standard'],
  },
})

export const getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContentsHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', location: 'string', artifact: 'string' })['~standard'],
    },
  })
