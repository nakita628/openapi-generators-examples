import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Resource name.')),
      displayName: v.pipe(v.string(), v.description('Human-meaningful name.')),
      description: v.pipe(v.string(), v.description('A detailed description.')),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. Creation timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. Last update timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      availability: v.pipe(
        v.string(),
        v.description(
          'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
        ),
      ),
      recommendedVersion: v.pipe(
        v.string(),
        v.description('The recommended version of the API. Format: apis/{api}/versions/{version}'),
      ),
      recommendedDeployment: v.pipe(
        v.string(),
        v.description(
          'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
      ),
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      ),
    }),
  ),
  v.description(
    'An Api is a top-level description of an API. Apis are produced by producers and are commitments to provide services.',
  ),
)

export type Api = v.InferOutput<typeof ApiSchema>

export const ApiDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Resource name.')),
      displayName: v.pipe(v.string(), v.description('Human-meaningful name.')),
      description: v.pipe(v.string(), v.description('A detailed description.')),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. Creation timestamp; when the deployment resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      revisionCreateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Output only. Revision creation timestamp; when the represented revision was created.',
        ),
        v.metadata({ readOnly: true }),
      ),
      revisionUpdateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Output only. Last update timestamp: when the represented revision was last modified.',
        ),
        v.metadata({ readOnly: true }),
      ),
      apiSpecRevision: v.pipe(
        v.string(),
        v.description(
          'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
        ),
      ),
      endpointUri: v.pipe(
        v.string(),
        v.description(
          'The address where the deployment is serving. Changes to this value will update the revision.',
        ),
      ),
      externalChannelUri: v.pipe(
        v.string(),
        v.description(
          'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
        ),
      ),
      intendedAudience: v.pipe(
        v.string(),
        v.description(
          'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
        ),
      ),
      accessGuidance: v.pipe(
        v.string(),
        v.description(
          'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
        ),
      ),
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      ),
    }),
  ),
  v.description(
    'An ApiDeployment describes a service running at particular address that provides a particular version of an API. ApiDeployments have revisions which correspond to different configurations of a single deployment in time. Revision identifiers should be updated whenever the served API spec or endpoint address changes.',
  ),
)

export type ApiDeployment = v.InferOutput<typeof ApiDeploymentSchema>

export const ApiSpecSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Resource name.')),
      filename: v.pipe(
        v.string(),
        v.description('A possibly-hierarchical name used to refer to the spec from other specs.'),
      ),
      description: v.pipe(v.string(), v.description('A detailed description.')),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. Creation timestamp; when the spec resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      revisionCreateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Output only. Revision creation timestamp; when the represented revision was created.',
        ),
        v.metadata({ readOnly: true }),
      ),
      revisionUpdateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Output only. Last update timestamp: when the represented revision was last modified.',
        ),
        v.metadata({ readOnly: true }),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        ),
      ),
      sizeBytes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
        ),
        v.metadata({ readOnly: true }),
      ),
      hash: v.pipe(
        v.string(),
        v.description(
          "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceUri: v.pipe(
        v.string(),
        v.description(
          'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
        ),
      ),
      contents: v.pipe(
        v.string(),
        v.description(
          'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
      ),
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      ),
    }),
  ),
  v.description(
    'An ApiSpec describes a version of an API in a structured way. ApiSpecs provide formal descriptions that consumers can use to use a version. ApiSpec resources are intended to be fully-resolved descriptions of an ApiVersion. When specs consist of multiple files, these should be bundled together (e.g. in a zip archive) and stored as a unit. Multiple specs can exist to provide representations in different API description formats. Synchronization of these representations would be provided by tooling and background services.',
  ),
)

export type ApiSpec = v.InferOutput<typeof ApiSpecSchema>

export const ApiVersionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Resource name.')),
      displayName: v.pipe(v.string(), v.description('Human-meaningful name.')),
      description: v.pipe(v.string(), v.description('A detailed description.')),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. Creation timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. Last update timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
      ),
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      ),
    }),
  ),
  v.description(
    'An ApiVersion describes a particular version of an API. ApiVersions are what consumers actually use.',
  ),
)

export type ApiVersion = v.InferOutput<typeof ApiVersionSchema>

export const ArtifactSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Resource name.')),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. Creation timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. Last update timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        ),
      ),
      sizeBytes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
        ),
        v.metadata({ readOnly: true }),
      ),
      hash: v.pipe(
        v.string(),
        v.description(
          "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
        ),
        v.metadata({ readOnly: true }),
      ),
      contents: v.pipe(
        v.string(),
        v.description(
          'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description(
    'Artifacts of resources. Artifacts are unique (single-value) per resource and are used to store metadata that is too large or numerous to be stored directly on the resource. Since artifacts are stored separately from parent resources, they should generally be used for metadata that is needed infrequently, i.e. not for display in primary views of the resource but perhaps displayed or downloaded upon request. The ListArtifacts method allows artifacts to be quickly enumerated and checked for presence without downloading their (potentially-large) contents.',
  ),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const GoogleProtobufAnySchema = v.pipe(
  v.partial(
    v.looseObject({
      '@type': v.pipe(v.string(), v.description('The type of the serialized message.')),
    }),
  ),
  v.description(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  ),
)

export type GoogleProtobufAny = v.InferOutput<typeof GoogleProtobufAnySchema>

export const ListApiDeploymentRevisionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiDeployments: v.pipe(
        v.array(ApiDeploymentSchema),
        v.description('The revisions of the deployment.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListApiDeploymentRevisionsResponse.'),
)

export type ListApiDeploymentRevisionsResponse = v.InferOutput<
  typeof ListApiDeploymentRevisionsResponseSchema
>

export const ListApiDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiDeployments: v.pipe(
        v.array(ApiDeploymentSchema),
        v.description('The deployments from the specified publisher.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListApiDeployments.'),
)

export type ListApiDeploymentsResponse = v.InferOutput<typeof ListApiDeploymentsResponseSchema>

export const ListApiSpecRevisionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiSpecs: v.pipe(v.array(ApiSpecSchema), v.description('The revisions of the spec.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListApiSpecRevisionsResponse.'),
)

export type ListApiSpecRevisionsResponse = v.InferOutput<typeof ListApiSpecRevisionsResponseSchema>

export const ListApiSpecsResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiSpecs: v.pipe(
        v.array(ApiSpecSchema),
        v.description('The specs from the specified publisher.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListApiSpecs.'),
)

export type ListApiSpecsResponse = v.InferOutput<typeof ListApiSpecsResponseSchema>

export const ListApiVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiVersions: v.pipe(
        v.array(ApiVersionSchema),
        v.description('The versions from the specified publisher.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListApiVersions.'),
)

export type ListApiVersionsResponse = v.InferOutput<typeof ListApiVersionsResponseSchema>

export const ListApisResponseSchema = v.pipe(
  v.partial(
    v.object({
      apis: v.pipe(v.array(ApiSchema), v.description('The APIs from the specified publisher.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListApis.'),
)

export type ListApisResponse = v.InferOutput<typeof ListApisResponseSchema>

export const ListArtifactsResponseSchema = v.pipe(
  v.partial(
    v.object({
      artifacts: v.pipe(
        v.array(ArtifactSchema),
        v.description('The artifacts from the specified publisher.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListArtifacts.'),
)

export type ListArtifactsResponse = v.InferOutput<typeof ListArtifactsResponseSchema>

export const RollbackApiDeploymentRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Required. The deployment being rolled back.')),
    revisionId: v.pipe(
      v.string(),
      v.description(
        'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
      ),
    ),
  }),
  v.description('Request message for RollbackApiDeployment.'),
)

export type RollbackApiDeploymentRequest = v.InferOutput<typeof RollbackApiDeploymentRequestSchema>

export const RollbackApiSpecRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Required. The spec being rolled back.')),
    revisionId: v.pipe(
      v.string(),
      v.description(
        'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
      ),
    ),
  }),
  v.description('Request message for RollbackApiSpec.'),
)

export type RollbackApiSpecRequest = v.InferOutput<typeof RollbackApiSpecRequestSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
        ),
      ),
      details: v.pipe(
        v.array(GoogleProtobufAnySchema),
        v.description(
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const TagApiDeploymentRevisionRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Required. The name of the deployment to be tagged, including the revision ID.',
      ),
    ),
    tag: v.pipe(
      v.string(),
      v.description(
        'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
      ),
    ),
  }),
  v.description('Request message for TagApiDeploymentRevision.'),
)

export type TagApiDeploymentRevisionRequest = v.InferOutput<
  typeof TagApiDeploymentRevisionRequestSchema
>

export const TagApiSpecRevisionRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Required. The name of the spec to be tagged, including the revision ID.'),
    ),
    tag: v.pipe(
      v.string(),
      v.description(
        'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
      ),
    ),
  }),
  v.description('Request message for TagApiSpecRevision.'),
)

export type TagApiSpecRevisionRequest = v.InferOutput<typeof TagApiSpecRevisionRequestSchema>

export const getV1ProjectsProjectLocationsLocationApisHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
    }),
  ),
  response: ListApisResponseSchema,
})

export const postV1ProjectsProjectLocationsLocationApisHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
  query: v.partial(v.object({ apiId: v.string() })),
  json: ApiSchema,
  response: ApiSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), api: v.string() }),
  response: ApiSchema,
})

export const deleteV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), api: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
})

export const patchV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), api: v.string() }),
  query: v.partial(
    v.object({
      updateMask: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  json: ApiSchema,
  response: ApiSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), api: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
    }),
  ),
  response: ListApiDeploymentsResponseSchema,
})

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), api: v.string() }),
  query: v.partial(v.object({ apiDeploymentId: v.string() })),
  json: ApiDeploymentSchema,
  response: ApiDeploymentSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      deployment: v.string(),
    }),
    response: ApiDeploymentSchema,
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      deployment: v.string(),
    }),
    query: v.partial(
      v.object({
        force: v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  })

export const patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      deployment: v.string(),
    }),
    query: v.partial(
      v.object({
        updateMask: v.string(),
        allowMissing: v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    json: ApiDeploymentSchema,
    response: ApiDeploymentSchema,
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevisionHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      deployment: v.string(),
    }),
    response: ApiDeploymentSchema,
  })

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisionsHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      deployment: v.string(),
    }),
    query: v.partial(
      v.object({
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListApiDeploymentRevisionsResponseSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollbackHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      deployment: v.string(),
    }),
    json: RollbackApiDeploymentRequestSchema,
    response: ApiDeploymentSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevisionHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      deployment: v.string(),
    }),
    json: TagApiDeploymentRevisionRequestSchema,
    response: ApiDeploymentSchema,
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), api: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
    }),
  ),
  response: ListApiVersionsResponseSchema,
})

export const postV1ProjectsProjectLocationsLocationApisApiVersionsHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), api: v.string() }),
  query: v.partial(v.object({ apiVersionId: v.string() })),
  json: ApiVersionSchema,
  response: ApiVersionSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: v.object({
    project: v.string(),
    location: v.string(),
    api: v.string(),
    version: v.string(),
  }),
  response: ApiVersionSchema,
})

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: v.object({
    project: v.string(),
    location: v.string(),
    api: v.string(),
    version: v.string(),
  }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
})

export const patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: v.object({
    project: v.string(),
    location: v.string(),
    api: v.string(),
    version: v.string(),
  }),
  query: v.partial(
    v.object({
      updateMask: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  json: ApiVersionSchema,
  response: ApiVersionSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
    }),
    query: v.partial(
      v.object({
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageToken: v.string(),
        filter: v.string(),
      }),
    ),
    response: ListApiSpecsResponseSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
    }),
    query: v.partial(v.object({ apiSpecId: v.string() })),
    json: ApiSpecSchema,
    response: ApiSpecSchema,
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
      spec: v.string(),
    }),
    response: ApiSpecSchema,
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
      spec: v.string(),
    }),
    query: v.partial(
      v.object({
        force: v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  })

export const patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
      spec: v.string(),
    }),
    query: v.partial(
      v.object({
        updateMask: v.string(),
        allowMissing: v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    json: ApiSpecSchema,
    response: ApiSpecSchema,
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevisionHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
      spec: v.string(),
    }),
    response: ApiSpecSchema,
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContentsHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
      spec: v.string(),
    }),
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisionsHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
      spec: v.string(),
    }),
    query: v.partial(
      v.object({
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListApiSpecRevisionsResponseSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollbackHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
      spec: v.string(),
    }),
    json: RollbackApiSpecRequestSchema,
    response: ApiSpecSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevisionHandler =
  defineHandler({
    param: v.object({
      project: v.string(),
      location: v.string(),
      api: v.string(),
      version: v.string(),
      spec: v.string(),
    }),
    json: TagApiSpecRevisionRequestSchema,
    response: ApiSpecSchema,
  })

export const getV1ProjectsProjectLocationsLocationArtifactsHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
    }),
  ),
  response: ListArtifactsResponseSchema,
})

export const postV1ProjectsProjectLocationsLocationArtifactsHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string() }),
  query: v.partial(v.object({ artifactId: v.string() })),
  json: ArtifactSchema,
  response: ArtifactSchema,
})

export const getV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), artifact: v.string() }),
  response: ArtifactSchema,
})

export const putV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), artifact: v.string() }),
  json: ArtifactSchema,
  response: ArtifactSchema,
})

export const deleteV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: v.object({ project: v.string(), location: v.string(), artifact: v.string() }),
})

export const getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContentsHandler =
  defineHandler({
    param: v.object({ project: v.string(), location: v.string(), artifact: v.string() }),
  })
