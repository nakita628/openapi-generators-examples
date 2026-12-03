import * as v from 'valibot'

export const ApiSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
          ),
        ),
        availability: v.pipe(
          v.string(),
          v.description(
            'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
          ),
        ),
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
        description: v.pipe(v.string(), v.description('A detailed description.')),
        displayName: v.pipe(v.string(), v.description('Human-meaningful name.')),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Resource name.')),
        recommendedDeployment: v.pipe(
          v.string(),
          v.description(
            'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
          ),
        ),
        recommendedVersion: v.pipe(
          v.string(),
          v.description(
            'The recommended version of the API. Format: apis/{api}/versions/{version}',
          ),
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
      }),
    ),
    v.description(
      'An Api is a top-level description of an API. Apis are produced by producers and are commitments to provide services.',
    ),
  ),
  v.metadata({ ref: 'Api' }),
)

export type Api = v.InferOutput<typeof ApiSchema>

export const ApiDeploymentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessGuidance: v.pipe(
          v.string(),
          v.description(
            'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
          ),
        ),
        annotations: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
          ),
        ),
        apiSpecRevision: v.pipe(
          v.string(),
          v.description(
            'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
          ),
        ),
        createTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Output only. Creation timestamp; when the deployment resource was created.',
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(v.string(), v.description('A detailed description.')),
        displayName: v.pipe(v.string(), v.description('Human-meaningful name.')),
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
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Resource name.')),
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
        revisionId: v.pipe(
          v.string(),
          v.description(
            'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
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
      }),
    ),
    v.description(
      'An ApiDeployment describes a service running at particular address that provides a particular version of an API. ApiDeployments have revisions which correspond to different configurations of a single deployment in time. Revision identifiers should be updated whenever the served API spec or endpoint address changes.',
    ),
  ),
  v.metadata({ ref: 'ApiDeployment' }),
)

export type ApiDeployment = v.InferOutput<typeof ApiDeploymentSchema>

export const ApiSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
          ),
        ),
        contents: v.pipe(
          v.string(),
          v.description(
            'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
          ),
          v.metadata({ writeOnly: true }),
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
        description: v.pipe(v.string(), v.description('A detailed description.')),
        filename: v.pipe(
          v.string(),
          v.description('A possibly-hierarchical name used to refer to the spec from other specs.'),
        ),
        hash: v.pipe(
          v.string(),
          v.description(
            "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
          ),
          v.metadata({ readOnly: true }),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
          ),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
          ),
        ),
        name: v.pipe(v.string(), v.description('Resource name.')),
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
        revisionId: v.pipe(
          v.string(),
          v.description(
            'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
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
        sizeBytes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
          ),
          v.metadata({ readOnly: true }),
        ),
        sourceUri: v.pipe(
          v.string(),
          v.description(
            'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
          ),
        ),
      }),
    ),
    v.description(
      'An ApiSpec describes a version of an API in a structured way. ApiSpecs provide formal descriptions that consumers can use to use a version. ApiSpec resources are intended to be fully-resolved descriptions of an ApiVersion. When specs consist of multiple files, these should be bundled together (e.g. in a zip archive) and stored as a unit. Multiple specs can exist to provide representations in different API description formats. Synchronization of these representations would be provided by tooling and background services.',
    ),
  ),
  v.metadata({ ref: 'ApiSpec' }),
)

export type ApiSpec = v.InferOutput<typeof ApiSpecSchema>

export const ApiVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
          ),
        ),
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
        description: v.pipe(v.string(), v.description('A detailed description.')),
        displayName: v.pipe(v.string(), v.description('Human-meaningful name.')),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Resource name.')),
        state: v.pipe(
          v.string(),
          v.description(
            'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
          ),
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
      }),
    ),
    v.description(
      'An ApiVersion describes a particular version of an API. ApiVersions are what consumers actually use.',
    ),
  ),
  v.metadata({ ref: 'ApiVersion' }),
)

export type ApiVersion = v.InferOutput<typeof ApiVersionSchema>

export const ArtifactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contents: v.pipe(
          v.string(),
          v.description(
            'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
          ),
          v.metadata({ writeOnly: true }),
        ),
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
        hash: v.pipe(
          v.string(),
          v.description(
            "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
          ),
          v.metadata({ readOnly: true }),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
          ),
        ),
        name: v.pipe(v.string(), v.description('Resource name.')),
        sizeBytes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
          ),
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
      }),
    ),
    v.description(
      'Artifacts of resources. Artifacts are unique (single-value) per resource and are used to store metadata that is too large or numerous to be stored directly on the resource. Since artifacts are stored separately from parent resources, they should generally be used for metadata that is needed infrequently, i.e. not for display in primary views of the resource but perhaps displayed or downloaded upon request. The ListArtifacts method allows artifacts to be quickly enumerated and checked for presence without downloading their (potentially-large) contents.',
    ),
  ),
  v.metadata({ ref: 'Artifact' }),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const GoogleProtobufAnySchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        '@type': v.pipe(v.string(), v.description('The type of the serialized message.')),
      }),
    ),
    v.description(
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
    ),
  ),
  v.metadata({ ref: 'GoogleProtobufAny' }),
)

export type GoogleProtobufAny = v.InferOutput<typeof GoogleProtobufAnySchema>

export const ListApiDeploymentRevisionsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListApiDeploymentRevisionsResponse' }),
)

export type ListApiDeploymentRevisionsResponse = v.InferOutput<
  typeof ListApiDeploymentRevisionsResponseSchema
>

export const ListApiDeploymentsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListApiDeploymentsResponse' }),
)

export type ListApiDeploymentsResponse = v.InferOutput<typeof ListApiDeploymentsResponseSchema>

export const ListApiSpecRevisionsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListApiSpecRevisionsResponse' }),
)

export type ListApiSpecRevisionsResponse = v.InferOutput<typeof ListApiSpecRevisionsResponseSchema>

export const ListApiSpecsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListApiSpecsResponse' }),
)

export type ListApiSpecsResponse = v.InferOutput<typeof ListApiSpecsResponseSchema>

export const ListApiVersionsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListApiVersionsResponse' }),
)

export type ListApiVersionsResponse = v.InferOutput<typeof ListApiVersionsResponseSchema>

export const ListApisResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListApisResponse' }),
)

export type ListApisResponse = v.InferOutput<typeof ListApisResponseSchema>

export const ListArtifactsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListArtifactsResponse' }),
)

export type ListArtifactsResponse = v.InferOutput<typeof ListArtifactsResponseSchema>

export const RollbackApiDeploymentRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RollbackApiDeploymentRequest' }),
)

export type RollbackApiDeploymentRequest = v.InferOutput<typeof RollbackApiDeploymentRequestSchema>

export const RollbackApiSpecRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RollbackApiSpecRequest' }),
)

export type RollbackApiSpecRequest = v.InferOutput<typeof RollbackApiSpecRequestSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          ),
        ),
        details: v.pipe(
          v.array(GoogleProtobufAnySchema),
          v.description(
            'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const TagApiDeploymentRevisionRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TagApiDeploymentRevisionRequest' }),
)

export type TagApiDeploymentRevisionRequest = v.InferOutput<
  typeof TagApiDeploymentRevisionRequestSchema
>

export const TagApiSpecRevisionRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TagApiSpecRevisionRequest' }),
)

export type TagApiSpecRevisionRequest = v.InferOutput<typeof TagApiSpecRevisionRequestSchema>
