import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const ApiSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
    availability: Type.Optional(
      Type.String({
        description:
          'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g., "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    description: Type.Optional(Type.String({ description: 'A detailed description.' })),
    displayName: Type.Optional(Type.String({ description: 'Human-meaningful name.' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores, and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with `apigeeregistry.googleapis.com/` and cannot be changed.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name.' })),
    recommendedDeployment: Type.Optional(
      Type.String({
        description:
          'The recommended deployment of the API. Format: `projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}`',
      }),
    ),
    recommendedVersion: Type.Optional(
      Type.String({
        description:
          'The recommended version of the API. Format: `projects/{project}/locations/{location}/apis/{api}/versions/{version}`',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
  },
  {
    ref: 'Api',
    description:
      'A top-level description of an API. Produced by producers and are commitments to provide services.',
  },
)

export type Api = Static<typeof ApiSchema>

export const ApiDeploymentSchema = Type.Object(
  {
    accessGuidance: Type.Optional(
      Type.String({
        description:
          'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
      }),
    ),
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
    apiSpecRevision: Type.Optional(
      Type.String({
        description:
          'The full resource name (including revision ID) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: `projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec@revision}`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Creation timestamp; when the deployment resource was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A detailed description.' })),
    displayName: Type.Optional(Type.String({ description: 'Human-meaningful name.' })),
    endpointUri: Type.Optional(
      Type.String({
        description:
          'The address where the deployment is serving. Changes to this value will update the revision.',
      }),
    ),
    externalChannelUri: Type.Optional(
      Type.String({
        description:
          'The address of the external channel of the API (e.g., the Developer Portal). Changes to this value will not affect the revision.',
      }),
    ),
    intendedAudience: Type.Optional(
      Type.String({
        description:
          'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with `apigeeregistry.googleapis.com/` and cannot be changed.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name.' })),
    revisionCreateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Revision creation timestamp; when the represented revision was created.',
        readOnly: true,
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
        readOnly: true,
      }),
    ),
    revisionUpdateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Last update timestamp: when the represented revision was last modified.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ApiDeployment',
    description:
      'Describes a service running at particular address that provides a particular version of an API. ApiDeployments have revisions which correspond to different configurations of a single deployment in time. Revision identifiers should be updated whenever the served API spec or endpoint address changes.',
  },
)

export type ApiDeployment = Static<typeof ApiDeploymentSchema>

export const ApiSpecSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
    contents: Type.Optional(
      Type.String({
        description:
          'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Creation timestamp; when the spec resource was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A detailed description.' })),
    filename: Type.Optional(
      Type.String({
        description: 'A possibly-hierarchical name used to refer to the spec from other specs.',
      }),
    ),
    hash: Type.Optional(
      Type.String({
        description:
          "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with `apigeeregistry.googleapis.com/` and cannot be changed.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include `application/vnd.apigee.proto`, `application/vnd.apigee.openapi`, and `application/vnd.apigee.graphql`, with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name.' })),
    revisionCreateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Revision creation timestamp; when the represented revision was created.',
        readOnly: true,
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
        readOnly: true,
      }),
    ),
    revisionUpdateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Last update timestamp: when the represented revision was last modified.',
        readOnly: true,
      }),
    ),
    sizeBytes: Type.Optional(
      Type.Integer({
        description:
          'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
        readOnly: true,
      }),
    ),
    sourceUri: Type.Optional(
      Type.String({
        description:
          'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
      }),
    ),
  },
  {
    ref: 'ApiSpec',
    description:
      'Describes a version of an API in a structured way. ApiSpecs provide formal descriptions that consumers can use to use a version. ApiSpec resources are intended to be fully-resolved descriptions of an ApiVersion. When specs consist of multiple files, these should be bundled together (e.g., in a zip archive) and stored as a unit. Multiple specs can exist to provide representations in different API description formats. Synchronization of these representations would be provided by tooling and background services.',
  },
)

export type ApiSpec = Static<typeof ApiSpecSchema>

export const ApiVersionSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    description: Type.Optional(Type.String({ description: 'A detailed description.' })),
    displayName: Type.Optional(Type.String({ description: 'Human-meaningful name.' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with `apigeeregistry.googleapis.com/` and cannot be changed.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name.' })),
    primarySpec: Type.Optional(
      Type.String({
        description:
          'The primary spec for this version. Format: projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g., "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
  },
  {
    ref: 'ApiVersion',
    description:
      'Describes a particular version of an API. ApiVersions are what consumers actually use.',
  },
)

export type ApiVersion = Static<typeof ApiVersionSchema>

export const ArtifactSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      }),
    ),
    contents: Type.Optional(
      Type.String({
        description:
          'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    hash: Type.Optional(
      Type.String({
        description:
          "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name.' })),
    sizeBytes: Type.Optional(
      Type.Integer({
        description:
          'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
  },
  {
    ref: 'Artifact',
    description:
      'Artifacts of resources. Artifacts are unique (single-value) per resource and are used to store metadata that is too large or numerous to be stored directly on the resource. Since artifacts are stored separately from parent resources, they should generally be used for metadata that is needed infrequently, i.e., not for display in primary views of the resource but perhaps displayed or downloaded upon request. The `ListArtifacts` method allows artifacts to be quickly enumerated and checked for presence without downloading their (potentially-large) contents.',
  },
)

export type Artifact = Static<typeof ArtifactSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const BuildSchema = Type.Object(
  {
    commitId: Type.Optional(
      Type.String({
        description: 'Output only. Commit ID of the latest commit in the build.',
        readOnly: true,
      }),
    ),
    commitTime: Type.Optional(
      Type.String({
        description: 'Output only. Commit time of the latest commit in the build.',
        readOnly: true,
      }),
    ),
    repo: Type.Optional(
      Type.String({
        description: 'Output only. Path of the open source repository: github.com/apigee/registry.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Build', description: "Build information of the Instance if it's in `ACTIVE` state." },
)

export type Build = Static<typeof BuildSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const ConfigSchema = Type.Object(
  {
    cmekKeyName: Type.Optional(
      Type.String({
        description:
          'Required. The Customer Managed Encryption Key (CMEK) used for data encryption. The CMEK name should follow the format of `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`, where the `location` must match InstanceConfig.location.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'Output only. The GCP location where the Instance resides.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Config', description: 'Available configurations to provision an Instance.' },
)

export type Config = Static<typeof ConfigSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const HttpBodySchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: Type.Optional(
      Type.String({ description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Application specific response metadata. Must be set in the first response for streaming APIs.',
        },
      ),
    ),
  },
  {
    ref: 'HttpBody',
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export type HttpBody = Static<typeof HttpBodySchema>

export const InstanceSchema = Type.Object(
  {
    build: Type.Optional(BuildSchema),
    config: Type.Optional(ConfigSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Format: `projects/*/locations/*/instance`. Currently only `locations/global` is supported.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('INACTIVE'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('UPDATING'),
          Type.Literal('DELETING'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The current state of the Instance.', readOnly: true },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'Output only. Extra information of Instance.State if the state is `FAILED`.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
  },
  {
    ref: 'Instance',
    description:
      'An Instance represents the instance resources of the Registry. Currently, only one instance is allowed for each project.',
  },
)

export type Instance = Static<typeof InstanceSchema>

export const ListApiDeploymentRevisionsResponseSchema = Type.Object(
  {
    apiDeployments: Type.Optional(
      Type.Array(ApiDeploymentSchema, { description: 'The revisions of the deployment.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListApiDeploymentRevisionsResponse',
    description: 'Response message for ListApiDeploymentRevisionsResponse.',
  },
)

export type ListApiDeploymentRevisionsResponse = Static<
  typeof ListApiDeploymentRevisionsResponseSchema
>

export const ListApiDeploymentsResponseSchema = Type.Object(
  {
    apiDeployments: Type.Optional(
      Type.Array(ApiDeploymentSchema, {
        description: 'The deployments from the specified publisher.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListApiDeploymentsResponse', description: 'Response message for ListApiDeployments.' },
)

export type ListApiDeploymentsResponse = Static<typeof ListApiDeploymentsResponseSchema>

export const ListApiSpecRevisionsResponseSchema = Type.Object(
  {
    apiSpecs: Type.Optional(
      Type.Array(ApiSpecSchema, { description: 'The revisions of the spec.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListApiSpecRevisionsResponse',
    description: 'Response message for ListApiSpecRevisionsResponse.',
  },
)

export type ListApiSpecRevisionsResponse = Static<typeof ListApiSpecRevisionsResponseSchema>

export const ListApiSpecsResponseSchema = Type.Object(
  {
    apiSpecs: Type.Optional(
      Type.Array(ApiSpecSchema, { description: 'The specs from the specified publisher.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListApiSpecsResponse', description: 'Response message for ListApiSpecs.' },
)

export type ListApiSpecsResponse = Static<typeof ListApiSpecsResponseSchema>

export const ListApiVersionsResponseSchema = Type.Object(
  {
    apiVersions: Type.Optional(
      Type.Array(ApiVersionSchema, { description: 'The versions from the specified publisher.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListApiVersionsResponse', description: 'Response message for ListApiVersions.' },
)

export type ListApiVersionsResponse = Static<typeof ListApiVersionsResponseSchema>

export const ListApisResponseSchema = Type.Object(
  {
    apis: Type.Optional(
      Type.Array(ApiSchema, { description: 'The APIs from the specified publisher.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListApisResponse', description: 'Response message for ListApis.' },
)

export type ListApisResponse = Static<typeof ListApisResponseSchema>

export const ListArtifactsResponseSchema = Type.Object(
  {
    artifacts: Type.Optional(
      Type.Array(ArtifactSchema, { description: 'The artifacts from the specified publisher.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListArtifactsResponse', description: 'Response message for ListArtifacts.' },
)

export type ListArtifactsResponse = Static<typeof ListArtifactsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version used to start the operation.' }),
    ),
    cancellationRequested: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    statusMessage: Type.Optional(
      Type.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: Type.Optional(
      Type.String({ description: 'Server-defined resource path for the target of the operation.' }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const RollbackApiDeploymentRequestSchema = Type.Object(
  {
    revisionId: Type.Optional(
      Type.String({
        description:
          'Required. The revision ID to roll back to. It must be a revision of the same deployment. Example: `c7cfa2a8`',
      }),
    ),
  },
  {
    ref: 'RollbackApiDeploymentRequest',
    description: 'Request message for RollbackApiDeployment.',
  },
)

export type RollbackApiDeploymentRequest = Static<typeof RollbackApiDeploymentRequestSchema>

export const RollbackApiSpecRequestSchema = Type.Object(
  {
    revisionId: Type.Optional(
      Type.String({
        description:
          'Required. The revision ID to roll back to. It must be a revision of the same spec. Example: `c7cfa2a8`',
      }),
    ),
  },
  { ref: 'RollbackApiSpecRequest', description: 'Request message for RollbackApiSpec.' },
)

export type RollbackApiSpecRequest = Static<typeof RollbackApiSpecRequestSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TagApiDeploymentRevisionRequestSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.String({
        description:
          'Required. The tag to apply. The tag should be at most 40 characters, and match `a-z{3,39}`.',
      }),
    ),
  },
  {
    ref: 'TagApiDeploymentRevisionRequest',
    description: 'Request message for TagApiDeploymentRevision.',
  },
)

export type TagApiDeploymentRevisionRequest = Static<typeof TagApiDeploymentRevisionRequestSchema>

export const TagApiSpecRevisionRequestSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.String({
        description:
          'Required. The tag to apply. The tag should be at most 40 characters, and match `a-z{3,39}`.',
      }),
    ),
  },
  { ref: 'TagApiSpecRevisionRequest', description: 'Request message for TagApiSpecRevision.' },
)

export type TagApiSpecRevisionRequest = Static<typeof TagApiSpecRevisionRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
