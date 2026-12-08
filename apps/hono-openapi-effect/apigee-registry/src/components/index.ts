import { Schema } from 'effect'

export const ApiSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-meaningful name.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
  ),
  availability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
    }),
  ),
  recommendedVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recommended version of the API. Format: apis/{api}/versions/{version}',
    }),
  ),
  recommendedDeployment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
    }),
  ),
})
  .annotate({
    description:
      'An Api is a top-level description of an API. Apis are produced by producers and are commitments to provide services.',
  })
  .annotate({ identifier: 'Api' })

export type Api = Schema.Schema.Type<typeof ApiSchema>

export const ApiDeploymentSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-meaningful name.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description.' }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Output only. Creation timestamp; when the deployment resource was created.',
      readOnly: true,
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Output only. Revision creation timestamp; when the represented revision was created.',
      readOnly: true,
    }),
  ),
  revisionUpdateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Output only. Last update timestamp: when the represented revision was last modified.',
      readOnly: true,
    }),
  ),
  apiSpecRevision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
    }),
  ),
  endpointUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The address where the deployment is serving. Changes to this value will update the revision.',
    }),
  ),
  externalChannelUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
    }),
  ),
  intendedAudience: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
    }),
  ),
  accessGuidance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
    }),
  ),
})
  .annotate({
    description:
      'An ApiDeployment describes a service running at particular address that provides a particular version of an API. ApiDeployments have revisions which correspond to different configurations of a single deployment in time. Revision identifiers should be updated whenever the served API spec or endpoint address changes.',
  })
  .annotate({ identifier: 'ApiDeployment' })

export type ApiDeployment = Schema.Schema.Type<typeof ApiDeploymentSchema>

export const ApiSpecSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A possibly-hierarchical name used to refer to the spec from other specs.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description.' }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Output only. Creation timestamp; when the spec resource was created.',
      readOnly: true,
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Output only. Revision creation timestamp; when the represented revision was created.',
      readOnly: true,
    }),
  ),
  revisionUpdateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Output only. Last update timestamp: when the represented revision was last modified.',
      readOnly: true,
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
      readOnly: true,
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
      readOnly: true,
    }),
  ),
  sourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
    }),
  ),
  contents: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
      writeOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
    }),
  ),
})
  .annotate({
    description:
      'An ApiSpec describes a version of an API in a structured way. ApiSpecs provide formal descriptions that consumers can use to use a version. ApiSpec resources are intended to be fully-resolved descriptions of an ApiVersion. When specs consist of multiple files, these should be bundled together (e.g. in a zip archive) and stored as a unit. Multiple specs can exist to provide representations in different API description formats. Synchronization of these representations would be provided by tooling and background services.',
  })
  .annotate({ identifier: 'ApiSpec' })

export type ApiSpec = Schema.Schema.Type<typeof ApiSpecSchema>

export const ApiVersionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-meaningful name.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
    }),
  ),
})
  .annotate({
    description:
      'An ApiVersion describes a particular version of an API. ApiVersions are what consumers actually use.',
  })
  .annotate({ identifier: 'ApiVersion' })

export type ApiVersion = Schema.Schema.Type<typeof ApiVersionSchema>

export const ArtifactSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
      readOnly: true,
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
      readOnly: true,
    }),
  ),
  contents: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
      writeOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Artifacts of resources. Artifacts are unique (single-value) per resource and are used to store metadata that is too large or numerous to be stored directly on the resource. Since artifacts are stored separately from parent resources, they should generally be used for metadata that is needed infrequently, i.e. not for display in primary views of the resource but perhaps displayed or downloaded upon request. The ListArtifacts method allows artifacts to be quickly enumerated and checked for presence without downloading their (potentially-large) contents.',
  })
  .annotate({ identifier: 'Artifact' })

export type Artifact = Schema.Schema.Type<typeof ArtifactSchema>

export const GoogleProtobufAnySchema = Schema.Struct({
  '@type': Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the serialized message.' }),
  ),
})
  .annotate({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  })
  .annotate({ identifier: 'GoogleProtobufAny' })

export type GoogleProtobufAny = Schema.Schema.Type<typeof GoogleProtobufAnySchema>

export const ListApiDeploymentRevisionsResponseSchema = Schema.Struct({
  apiDeployments: Schema.optionalKey(
    Schema.Array(ApiDeploymentSchema).annotate({ description: 'The revisions of the deployment.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListApiDeploymentRevisionsResponse.' })
  .annotate({ identifier: 'ListApiDeploymentRevisionsResponse' })

export type ListApiDeploymentRevisionsResponse = Schema.Schema.Type<
  typeof ListApiDeploymentRevisionsResponseSchema
>

export const ListApiDeploymentsResponseSchema = Schema.Struct({
  apiDeployments: Schema.optionalKey(
    Schema.Array(ApiDeploymentSchema).annotate({
      description: 'The deployments from the specified publisher.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListApiDeployments.' })
  .annotate({ identifier: 'ListApiDeploymentsResponse' })

export type ListApiDeploymentsResponse = Schema.Schema.Type<typeof ListApiDeploymentsResponseSchema>

export const ListApiSpecRevisionsResponseSchema = Schema.Struct({
  apiSpecs: Schema.optionalKey(
    Schema.Array(ApiSpecSchema).annotate({ description: 'The revisions of the spec.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListApiSpecRevisionsResponse.' })
  .annotate({ identifier: 'ListApiSpecRevisionsResponse' })

export type ListApiSpecRevisionsResponse = Schema.Schema.Type<
  typeof ListApiSpecRevisionsResponseSchema
>

export const ListApiSpecsResponseSchema = Schema.Struct({
  apiSpecs: Schema.optionalKey(
    Schema.Array(ApiSpecSchema).annotate({
      description: 'The specs from the specified publisher.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListApiSpecs.' })
  .annotate({ identifier: 'ListApiSpecsResponse' })

export type ListApiSpecsResponse = Schema.Schema.Type<typeof ListApiSpecsResponseSchema>

export const ListApiVersionsResponseSchema = Schema.Struct({
  apiVersions: Schema.optionalKey(
    Schema.Array(ApiVersionSchema).annotate({
      description: 'The versions from the specified publisher.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListApiVersions.' })
  .annotate({ identifier: 'ListApiVersionsResponse' })

export type ListApiVersionsResponse = Schema.Schema.Type<typeof ListApiVersionsResponseSchema>

export const ListApisResponseSchema = Schema.Struct({
  apis: Schema.optionalKey(
    Schema.Array(ApiSchema).annotate({ description: 'The APIs from the specified publisher.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListApis.' })
  .annotate({ identifier: 'ListApisResponse' })

export type ListApisResponse = Schema.Schema.Type<typeof ListApisResponseSchema>

export const ListArtifactsResponseSchema = Schema.Struct({
  artifacts: Schema.optionalKey(
    Schema.Array(ArtifactSchema).annotate({
      description: 'The artifacts from the specified publisher.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListArtifacts.' })
  .annotate({ identifier: 'ListArtifactsResponse' })

export type ListArtifactsResponse = Schema.Schema.Type<typeof ListArtifactsResponseSchema>

export const RollbackApiDeploymentRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Required. The deployment being rolled back.' }),
  revisionId: Schema.String.annotate({
    description:
      'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
  }),
})
  .annotate({ description: 'Request message for RollbackApiDeployment.' })
  .annotate({ identifier: 'RollbackApiDeploymentRequest' })

export type RollbackApiDeploymentRequest = Schema.Schema.Type<
  typeof RollbackApiDeploymentRequestSchema
>

export const RollbackApiSpecRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Required. The spec being rolled back.' }),
  revisionId: Schema.String.annotate({
    description:
      'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
  }),
})
  .annotate({ description: 'Request message for RollbackApiSpec.' })
  .annotate({ identifier: 'RollbackApiSpecRequest' })

export type RollbackApiSpecRequest = Schema.Schema.Type<typeof RollbackApiSpecRequestSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(GoogleProtobufAnySchema).annotate({
      description:
        'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
    }),
  ),
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const TagApiDeploymentRevisionRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Required. The name of the deployment to be tagged, including the revision ID.',
  }),
  tag: Schema.String.annotate({
    description:
      'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
  }),
})
  .annotate({ description: 'Request message for TagApiDeploymentRevision.' })
  .annotate({ identifier: 'TagApiDeploymentRevisionRequest' })

export type TagApiDeploymentRevisionRequest = Schema.Schema.Type<
  typeof TagApiDeploymentRevisionRequestSchema
>

export const TagApiSpecRevisionRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Required. The name of the spec to be tagged, including the revision ID.',
  }),
  tag: Schema.String.annotate({
    description:
      'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
  }),
})
  .annotate({ description: 'Request message for TagApiSpecRevision.' })
  .annotate({ identifier: 'TagApiSpecRevisionRequest' })

export type TagApiSpecRevisionRequest = Schema.Schema.Type<typeof TagApiSpecRevisionRequestSchema>
