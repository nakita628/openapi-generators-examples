import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiSchema = z
  .object({
    name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
    displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
    description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
      .exactOptional(),
    availability: z
      .string()
      .meta({
        description:
          'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
      })
      .exactOptional(),
    recommendedVersion: z
      .string()
      .meta({
        description: 'The recommended version of the API. Format: apis/{api}/versions/{version}',
      })
      .exactOptional(),
    recommendedDeployment: z
      .string()
      .meta({
        description:
          'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      })
      .exactOptional(),
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Api is a top-level description of an API. Apis are produced by producers and are commitments to provide services.',
  })

export type Api = z.infer<typeof ApiSchema>

export const ApiDeploymentSchema = z
  .object({
    name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
    displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
    description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Output only. Creation timestamp; when the deployment resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    revisionCreateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Output only. Revision creation timestamp; when the represented revision was created.',
        readOnly: true,
      })
      .exactOptional(),
    revisionUpdateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Output only. Last update timestamp: when the represented revision was last modified.',
        readOnly: true,
      })
      .exactOptional(),
    apiSpecRevision: z
      .string()
      .meta({
        description:
          'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
      })
      .exactOptional(),
    endpointUri: z
      .string()
      .meta({
        description:
          'The address where the deployment is serving. Changes to this value will update the revision.',
      })
      .exactOptional(),
    externalChannelUri: z
      .string()
      .meta({
        description:
          'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
      })
      .exactOptional(),
    intendedAudience: z
      .string()
      .meta({
        description:
          'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
      })
      .exactOptional(),
    accessGuidance: z
      .string()
      .meta({
        description:
          'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
      })
      .exactOptional(),
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An ApiDeployment describes a service running at particular address that provides a particular version of an API. ApiDeployments have revisions which correspond to different configurations of a single deployment in time. Revision identifiers should be updated whenever the served API spec or endpoint address changes.',
  })

export type ApiDeployment = z.infer<typeof ApiDeploymentSchema>

export const ApiSpecSchema = z
  .object({
    name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
    filename: z
      .string()
      .meta({
        description: 'A possibly-hierarchical name used to refer to the spec from other specs.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Output only. Creation timestamp; when the spec resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    revisionCreateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Output only. Revision creation timestamp; when the represented revision was created.',
        readOnly: true,
      })
      .exactOptional(),
    revisionUpdateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Output only. Last update timestamp: when the represented revision was last modified.',
        readOnly: true,
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      })
      .exactOptional(),
    sizeBytes: z
      .int32()
      .meta({
        description:
          'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
        readOnly: true,
      })
      .exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
        readOnly: true,
      })
      .exactOptional(),
    sourceUri: z
      .string()
      .meta({
        description:
          'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
      })
      .exactOptional(),
    contents: z
      .string()
      .meta({
        description:
          'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
        writeOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      })
      .exactOptional(),
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An ApiSpec describes a version of an API in a structured way. ApiSpecs provide formal descriptions that consumers can use to use a version. ApiSpec resources are intended to be fully-resolved descriptions of an ApiVersion. When specs consist of multiple files, these should be bundled together (e.g. in a zip archive) and stored as a unit. Multiple specs can exist to provide representations in different API description formats. Synchronization of these representations would be provided by tooling and background services.',
  })

export type ApiSpec = z.infer<typeof ApiSpecSchema>

export const ApiVersionSchema = z
  .object({
    name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
    displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
    description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      })
      .exactOptional(),
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An ApiVersion describes a particular version of an API. ApiVersions are what consumers actually use.',
  })

export type ApiVersion = z.infer<typeof ApiVersionSchema>

export const ArtifactSchema = z
  .object({
    name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      })
      .exactOptional(),
    sizeBytes: z
      .int32()
      .meta({
        description:
          'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
        readOnly: true,
      })
      .exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
        readOnly: true,
      })
      .exactOptional(),
    contents: z
      .string()
      .meta({
        description:
          'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Artifacts of resources. Artifacts are unique (single-value) per resource and are used to store metadata that is too large or numerous to be stored directly on the resource. Since artifacts are stored separately from parent resources, they should generally be used for metadata that is needed infrequently, i.e. not for display in primary views of the resource but perhaps displayed or downloaded upon request. The ListArtifacts method allows artifacts to be quickly enumerated and checked for presence without downloading their (potentially-large) contents.',
  })

export type Artifact = z.infer<typeof ArtifactSchema>

export const GoogleProtobufAnySchema = z
  .looseObject({
    '@type': z
      .string()
      .meta({ description: 'The type of the serialized message.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  })

export type GoogleProtobufAny = z.infer<typeof GoogleProtobufAnySchema>

export const ListApiDeploymentRevisionsResponseSchema = z
  .object({
    apiDeployments: z
      .array(ApiDeploymentSchema)
      .meta({ description: 'The revisions of the deployment.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListApiDeploymentRevisionsResponse.' })

export type ListApiDeploymentRevisionsResponse = z.infer<
  typeof ListApiDeploymentRevisionsResponseSchema
>

export const ListApiDeploymentsResponseSchema = z
  .object({
    apiDeployments: z
      .array(ApiDeploymentSchema)
      .meta({ description: 'The deployments from the specified publisher.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListApiDeployments.' })

export type ListApiDeploymentsResponse = z.infer<typeof ListApiDeploymentsResponseSchema>

export const ListApiSpecRevisionsResponseSchema = z
  .object({
    apiSpecs: z
      .array(ApiSpecSchema)
      .meta({ description: 'The revisions of the spec.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListApiSpecRevisionsResponse.' })

export type ListApiSpecRevisionsResponse = z.infer<typeof ListApiSpecRevisionsResponseSchema>

export const ListApiSpecsResponseSchema = z
  .object({
    apiSpecs: z
      .array(ApiSpecSchema)
      .meta({ description: 'The specs from the specified publisher.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListApiSpecs.' })

export type ListApiSpecsResponse = z.infer<typeof ListApiSpecsResponseSchema>

export const ListApiVersionsResponseSchema = z
  .object({
    apiVersions: z
      .array(ApiVersionSchema)
      .meta({ description: 'The versions from the specified publisher.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListApiVersions.' })

export type ListApiVersionsResponse = z.infer<typeof ListApiVersionsResponseSchema>

export const ListApisResponseSchema = z
  .object({
    apis: z
      .array(ApiSchema)
      .meta({ description: 'The APIs from the specified publisher.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListApis.' })

export type ListApisResponse = z.infer<typeof ListApisResponseSchema>

export const ListArtifactsResponseSchema = z
  .object({
    artifacts: z
      .array(ArtifactSchema)
      .meta({ description: 'The artifacts from the specified publisher.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListArtifacts.' })

export type ListArtifactsResponse = z.infer<typeof ListArtifactsResponseSchema>

export const RollbackApiDeploymentRequestSchema = z
  .object({
    name: z.string().meta({ description: 'Required. The deployment being rolled back.' }),
    revisionId: z
      .string()
      .meta({
        description:
          'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
      }),
  })
  .meta({ description: 'Request message for RollbackApiDeployment.' })

export type RollbackApiDeploymentRequest = z.infer<typeof RollbackApiDeploymentRequestSchema>

export const RollbackApiSpecRequestSchema = z
  .object({
    name: z.string().meta({ description: 'Required. The spec being rolled back.' }),
    revisionId: z
      .string()
      .meta({
        description:
          'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
      }),
  })
  .meta({ description: 'Request message for RollbackApiSpec.' })

export type RollbackApiSpecRequest = z.infer<typeof RollbackApiSpecRequestSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(GoogleProtobufAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const TagApiDeploymentRevisionRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The name of the deployment to be tagged, including the revision ID.',
      }),
    tag: z
      .string()
      .meta({
        description:
          'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
      }),
  })
  .meta({ description: 'Request message for TagApiDeploymentRevision.' })

export type TagApiDeploymentRevisionRequest = z.infer<typeof TagApiDeploymentRevisionRequestSchema>

export const TagApiSpecRevisionRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Required. The name of the spec to be tagged, including the revision ID.',
      }),
    tag: z
      .string()
      .meta({
        description:
          'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
      }),
  })
  .meta({ description: 'Request message for TagApiSpecRevision.' })

export type TagApiSpecRevisionRequest = z.infer<typeof TagApiSpecRevisionRequestSchema>

export const getV1ProjectsProjectLocationsLocationApisHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: ListApisResponseSchema,
})

export const postV1ProjectsProjectLocationsLocationApisHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
  query: z.object({ apiId: z.string().exactOptional() }),
  json: ApiSchema,
  response: ApiSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), api: z.string() }),
  response: ApiSchema,
})

export const deleteV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), api: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
})

export const patchV1ProjectsProjectLocationsLocationApisApiHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), api: z.string() }),
  query: z.object({
    updateMask: z.string().exactOptional(),
    allowMissing: z.stringbool().exactOptional(),
  }),
  json: ApiSchema,
  response: ApiSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), api: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: ListApiDeploymentsResponseSchema,
})

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), api: z.string() }),
  query: z.object({ apiDeploymentId: z.string().exactOptional() }),
  json: ApiDeploymentSchema,
  response: ApiDeploymentSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
    }),
    response: ApiDeploymentSchema,
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
    }),
    query: z.object({ force: z.stringbool().exactOptional() }),
  })

export const patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
    }),
    query: z.object({
      updateMask: z.string().exactOptional(),
      allowMissing: z.stringbool().exactOptional(),
    }),
    json: ApiDeploymentSchema,
    response: ApiDeploymentSchema,
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevisionHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
    }),
    response: ApiDeploymentSchema,
  })

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisionsHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
    }),
    query: z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListApiDeploymentRevisionsResponseSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollbackHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
    }),
    json: RollbackApiDeploymentRequestSchema,
    response: ApiDeploymentSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevisionHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
    }),
    json: TagApiDeploymentRevisionRequestSchema,
    response: ApiDeploymentSchema,
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), api: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: ListApiVersionsResponseSchema,
})

export const postV1ProjectsProjectLocationsLocationApisApiVersionsHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), api: z.string() }),
  query: z.object({ apiVersionId: z.string().exactOptional() }),
  json: ApiVersionSchema,
  response: ApiVersionSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: z.object({
    project: z.string(),
    location: z.string(),
    api: z.string(),
    version: z.string(),
  }),
  response: ApiVersionSchema,
})

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: z.object({
    project: z.string(),
    location: z.string(),
    api: z.string(),
    version: z.string(),
  }),
  query: z.object({ force: z.stringbool().exactOptional() }),
})

export const patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionHandler = defineHandler({
  param: z.object({
    project: z.string(),
    location: z.string(),
    api: z.string(),
    version: z.string(),
  }),
  query: z.object({
    updateMask: z.string().exactOptional(),
    allowMissing: z.stringbool().exactOptional(),
  }),
  json: ApiVersionSchema,
  response: ApiVersionSchema,
})

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
    }),
    query: z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      filter: z.string().exactOptional(),
    }),
    response: ListApiSpecsResponseSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
    }),
    query: z.object({ apiSpecId: z.string().exactOptional() }),
    json: ApiSpecSchema,
    response: ApiSpecSchema,
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
    }),
    response: ApiSpecSchema,
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
    }),
    query: z.object({ force: z.stringbool().exactOptional() }),
  })

export const patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
    }),
    query: z.object({
      updateMask: z.string().exactOptional(),
      allowMissing: z.stringbool().exactOptional(),
    }),
    json: ApiSpecSchema,
    response: ApiSpecSchema,
  })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevisionHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
    }),
    response: ApiSpecSchema,
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContentsHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
    }),
  })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisionsHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
    }),
    query: z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListApiSpecRevisionsResponseSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollbackHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
    }),
    json: RollbackApiSpecRequestSchema,
    response: ApiSpecSchema,
  })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevisionHandler =
  defineHandler({
    param: z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
    }),
    json: TagApiSpecRevisionRequestSchema,
    response: ApiSpecSchema,
  })

export const getV1ProjectsProjectLocationsLocationArtifactsHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: ListArtifactsResponseSchema,
})

export const postV1ProjectsProjectLocationsLocationArtifactsHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string() }),
  query: z.object({ artifactId: z.string().exactOptional() }),
  json: ArtifactSchema,
  response: ArtifactSchema,
})

export const getV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), artifact: z.string() }),
  response: ArtifactSchema,
})

export const putV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), artifact: z.string() }),
  json: ArtifactSchema,
  response: ArtifactSchema,
})

export const deleteV1ProjectsProjectLocationsLocationArtifactsArtifactHandler = defineHandler({
  param: z.object({ project: z.string(), location: z.string(), artifact: z.string() }),
})

export const getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContentsHandler =
  defineHandler({
    param: z.object({ project: z.string(), location: z.string(), artifact: z.string() }),
  })
