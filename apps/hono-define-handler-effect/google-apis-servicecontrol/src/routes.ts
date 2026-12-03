import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApiSchema = Schema.Struct({
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The API operation name. For gRPC requests, it is the fully qualified API method name, such as "google.pubsub.v1.Publisher.Publish". For OpenAPI requests, it is the `operationId`, such as "getPet".',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The API protocol used for sending the request, such as "http", "https", "grpc", or "internal".',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The API service name. It is a logical identifier for a networked API, such as "pubsub.googleapis.com". The naming syntax depends on the API management system being used for handling the request.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The API version associated with the API operation above, such as "v1" or "v1alpha1".',
    }),
  ),
}).annotate({
  description:
    'This message defines attributes associated with API operations, such as a network API request. The terminology is based on the conventions used by Google APIs, Istio, and OpenAPI.',
})

export type Api = Schema.Schema.Type<typeof ApiSchema>

export const PeerSchema = Schema.Struct({
  ip: Schema.optionalKey(Schema.String.annotate({ description: 'The IP address of the peer.' })),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The labels associated with the peer.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.String.annotate({ description: 'The network port of the peer.' }),
  ),
  principal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identity of this peer. Similar to `Request.auth.principal`, but relative to the peer instead of the request. For example, the identity associated with a load balancer that forwarded the request.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CLDR country/region code associated with the above IP address. If the IP address is private, the `region_code` should reflect the physical location where this peer is running.',
    }),
  ),
}).annotate({
  description:
    'This message defines attributes for a node that handles a network request. The node can be either a service or an application that sends, forwards, or receives the request. Service peers should fill in `principal` and `labels` as appropriate.',
})

export type Peer = Schema.Schema.Type<typeof PeerSchema>

export const AuthSchema = Schema.Struct({
  accessLevels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of access level resource names that allow resources to be accessed by authenticated requester. It is part of Secure GCP processing for the incoming request. An access level string has the format: "//{api_service_name}/accessPolicies/{policy_id}/accessLevels/{short_name}" Example: "//accesscontextmanager.googleapis.com/accessPolicies/MY_POLICY_ID/accessLevels/MY_LEVEL"',
    }),
  ),
  audiences: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The intended audience(s) for this authentication information. Reflects the audience (`aud`) claim within a JWT. The audience value(s) depends on the `issuer`, but typically include one or more of the following pieces of information: * The services intended to receive the credential. For example, ["https://pubsub.googleapis.com/", "https://storage.googleapis.com/"]. * A set of service-based scopes. For example, ["https://www.googleapis.com/auth/cloud-platform"]. * The client id of an app, such as the Firebase project id for JWTs from Firebase Auth. Consult the documentation for the credential issuer to determine the information provided.',
    }),
  ),
  claims: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "Structured claims presented with the credential. JWTs include `{key: value}` pairs for standard and private claims. The following is a subset of the standard required and optional claims that would typically be presented for a Google-based JWT: {'iss': 'accounts.google.com', 'sub': '113289723416554971153', 'aud': ['123456789012', 'pubsub.googleapis.com'], 'azp': '123456789012.apps.googleusercontent.com', 'email': 'jsmith@example.com', 'iat': 1353601026, 'exp': 1353604926} SAML assertions are similarly specified, but with an identity provider dependent structure.",
    }),
  ),
  presenter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The authorized presenter of the credential. Reflects the optional Authorized Presenter (`azp`) claim within a JWT or the OAuth client id. For example, a Google Cloud Platform client id looks as follows: "123456789012.apps.googleusercontent.com".',
    }),
  ),
  principal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The authenticated principal. Reflects the issuer (`iss`) and subject (`sub`) claims within a JWT. The issuer and subject should be `/` delimited, with `/` percent-encoded within the subject fragment. For Google accounts, the principal format is: "https://accounts.google.com/{id}"',
    }),
  ),
}).annotate({
  description:
    'This message defines request authentication attributes. Terminology is based on the JSON Web Token (JWT) standard, but the terms also correlate to concepts in other standards.',
})

export type Auth = Schema.Schema.Type<typeof AuthSchema>

export const RequestSchema = Schema.Struct({
  auth: Schema.optionalKey(
    AuthSchema.annotate({
      description:
        'The request authentication. May be absent for unauthenticated requests. Derived from the HTTP request `Authorization` header or equivalent.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The HTTP request headers. If multiple headers share the same key, they must be merged according to the HTTP spec. All header keys must be lowercased, because HTTP header keys are case-insensitive.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request `Host` header value.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID for a request, which can be propagated to downstream systems. The ID should have low probability of collision within a single day for a specific service.',
    }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request method, such as `GET`, `POST`.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP URL path, excluding the query parameters.' }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The network protocol used with the request, such as "http/1.1", "spdy/3", "h2", "h2c", "webrtc", "tcp", "udp", "quic". See https://www.iana.org/assignments/tls-extensiontype-values/tls-extensiontype-values.xhtml#alpn-protocol-ids for details.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTTP URL query in the format of `name1=value1&name2=value2`, as it appears in the first line of the HTTP request. No decoding is performed.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A special parameter for request reason. It is used by security systems to associate auditing information with a request.',
    }),
  ),
  scheme: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP URL scheme, such as `http` and `https`.' }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP request size in bytes. If unknown, it must be -1.',
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the `destination` service receives the last byte of the request.',
    }),
  ),
}).annotate({
  description:
    'This message defines attributes for an HTTP request. If the actual request is not an HTTP request, the runtime system should try to map the actual request to an equivalent HTTP request.',
})

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const ResourceSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations is an unstructured key-value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the resource was created. This may be either the time creation was initiated or when it was completed.',
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the resource was deleted. If the resource is not deleted, this must be empty.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mutable. The display name set by clients. Must be <= 63 characters.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. An opaque value that uniquely identifies a version or generation of a resource. It can be used to confirm that the client and server agree on the ordering of a resource being written.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The labels or tags on the resource, such as AWS resource tags and Kubernetes resource labels.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The location of the resource. The location encoding is specific to the service provider, and new encoding may be introduced as the service evolves. For Google Cloud products, the encoding is what is used by Google Cloud APIs, such as `us-east1`, `aws-us-east-1`, and `azure-eastus2`. The semantics of `location` is identical to the `cloud.googleapis.com/location` label used by some Google Cloud APIs.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The stable identifier (name) of a resource on the `service`. A resource can be logically identified as "//{resource.service}/{resource.name}". The differences between a resource name and a URI are: * Resource name is a logical identifier, independent of network protocol and API version. For example, `//pubsub.googleapis.com/projects/123/topics/news-feed`. * URI often includes protocol and version information, so it can be used directly by applications. For example, `https://pubsub.googleapis.com/v1/projects/123/topics/news-feed`. See https://cloud.google.com/apis/design/resource_names for details.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the service that this resource belongs to, such as `pubsub.googleapis.com`. The service may be different from the DNS hostname that actually serves the request.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the resource. The syntax is platform-specific because different platforms define their resources differently. For Google APIs, the type format must be "{service}/{kind}", such as "pubsub.googleapis.com/Topic".',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the resource. UID is unique in the time and space for this resource within the scope of the service. It is typically generated by the server on successful creation of a resource and must not be changed. UID is used to uniquely identify resources with resource name reuses. This should be a UUID4.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the resource was last updated. Any change to the resource made by users must refresh this value. Changes to a resource made by the service should refresh this value.',
    }),
  ),
}).annotate({
  description:
    'This message defines core attributes for a resource. A resource is an addressable (named) entity provided by the destination service. For example, a file stored on a network storage service.',
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ResponseSchema = Schema.Struct({
  backendLatency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of time it takes the backend service to fully respond to a request. Measured from when the destination service starts to send the request to the backend until when the destination service receives the complete response from the backend.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP response status code, such as `200` and `404`.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The HTTP response headers. If multiple headers share the same key, they must be merged according to HTTP spec. All header keys must be lowercased, because HTTP header keys are case-insensitive.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP response size in bytes. If unknown, it must be -1.',
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the `destination` service sends the last byte of the response.',
    }),
  ),
}).annotate({
  description:
    'This message defines attributes for a typical network response. It generally models semantics of an HTTP response.',
})

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const AttributeContextSchema = Schema.Struct({
  api: Schema.optionalKey(
    ApiSchema.annotate({
      description: 'Represents an API operation that is involved to a network activity.',
    }),
  ),
  destination: Schema.optionalKey(
    PeerSchema.annotate({
      description:
        'The destination of a network activity, such as accepting a TCP connection. In a multi hop network activity, the destination represents the receiver of the last hop.',
    }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description: 'Supports extensions for advanced use cases, such as logs and metrics.',
    }),
  ),
  origin: Schema.optionalKey(
    PeerSchema.annotate({
      description:
        'The origin of a network activity. In a multi hop network activity, the origin represents the sender of the first hop. For the first hop, the `source` and the `origin` must have the same content.',
    }),
  ),
  request: Schema.optionalKey(
    RequestSchema.annotate({
      description: 'Represents a network request, such as an HTTP request.',
    }),
  ),
  resource: Schema.optionalKey(
    ResourceSchema.annotate({
      description:
        'Represents a target resource that is involved with a network activity. If multiple resources are involved with an activity, this must be the primary one.',
    }),
  ),
  response: Schema.optionalKey(
    ResponseSchema.annotate({
      description: 'Represents a network response, such as an HTTP response.',
    }),
  ),
  source: Schema.optionalKey(
    PeerSchema.annotate({
      description:
        'The source of a network activity, such as starting a TCP connection. In a multi hop network activity, the source represents the sender of the last hop.',
    }),
  ),
}).annotate({
  description:
    'This message defines the standard attribute vocabulary for Google APIs. An attribute is a piece of metadata that describes an activity on a network service. For example, the size of an HTTP request, or the status code of an HTTP response. Each attribute has a type and a name, which is logically defined as a proto message field in `AttributeContext`. The field type becomes the attribute type, and the field path becomes the attribute name. For example, the attribute `source.ip` maps to field `AttributeContext.source.ip`. This message definition is guaranteed not to have any wire breaking change. So you can use it directly for passing attributes across different systems. NOTE: Different system may generate different subset of attributes. Please verify the system specification before relying on an attribute generated a system.',
})

export type AttributeContext = Schema.Schema.Type<typeof AttributeContextSchema>

export const FirstPartyPrincipalSchema = Schema.Struct({
  principalEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of a Google account. .' }),
  ),
  serviceMetadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Metadata about the service that uses the service account. .' }),
  ),
}).annotate({ description: 'First party identity principal.' })

export type FirstPartyPrincipal = Schema.Schema.Type<typeof FirstPartyPrincipalSchema>

export const ThirdPartyPrincipalSchema = Schema.Struct({
  thirdPartyClaims: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Metadata about third party identity.' }),
  ),
}).annotate({ description: 'Third party identity principal.' })

export type ThirdPartyPrincipal = Schema.Schema.Type<typeof ThirdPartyPrincipalSchema>

export const ServiceAccountDelegationInfoSchema = Schema.Struct({
  firstPartyPrincipal: Schema.optionalKey(
    FirstPartyPrincipalSchema.annotate({
      description: 'First party (Google) identity as the real authority.',
    }),
  ),
  principalSubject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the principal_subject associated with the identity. For most identities, the format will be `principal://iam.googleapis.com/{identity pool name}/subject/{subject)` except for some GKE identities (GKE_WORKLOAD, FREEFORM, GKE_HUB_WORKLOAD) that are still in the legacy format `serviceAccount:{identity pool name}[{subject}]`',
    }),
  ),
  thirdPartyPrincipal: Schema.optionalKey(
    ThirdPartyPrincipalSchema.annotate({
      description: 'Third party identity as the real authority.',
    }),
  ),
}).annotate({ description: 'Identity delegation history of an authenticated service account.' })

export type ServiceAccountDelegationInfo = Schema.Schema.Type<
  typeof ServiceAccountDelegationInfoSchema
>

export const AuthenticationInfoSchema = Schema.Struct({
  authoritySelector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The authority selector specified by the requestor, if any. It is not guaranteed that the principal was allowed to use this authority.',
    }),
  ),
  principalEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of the authenticated user (or service account on behalf of third party principal) making the request. For third party identity callers, the `principal_subject` field is populated instead of this field. For privacy reasons, the principal email address is sometimes redacted. For more information, see [Caller identities in audit logs](https://cloud.google.com/logging/docs/audit#user-id).',
    }),
  ),
  principalSubject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String representation of identity of requesting party. Populated for both first and third party identities.',
    }),
  ),
  serviceAccountDelegationInfo: Schema.optionalKey(
    Schema.Array(ServiceAccountDelegationInfoSchema).annotate({
      description:
        'Identity delegation history of an authenticated service account that makes the request. It contains information on the real authorities that try to access GCP resources by delegating on a service account. When multiple authorities present, they are guaranteed to be sorted based on the original ordering of the identity delegation events.',
    }),
  ),
  serviceAccountKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the service account key used to create or exchange credentials for authenticating the service account making the request. This is a scheme-less URI full resource name. For example: "//iam.googleapis.com/projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}/keys/{key}"',
    }),
  ),
  thirdPartyPrincipal: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The third party identification (if any) of the authenticated user making the request. When the JSON object represented here has a proto equivalent, the proto name will be indicated in the `@type` property.',
    }),
  ),
}).annotate({ description: 'Authentication information for the operation.' })

export type AuthenticationInfo = Schema.Schema.Type<typeof AuthenticationInfoSchema>

export const AuthorizationInfoSchema = Schema.Struct({
  granted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not authorization for `resource` and `permission` was granted.',
    }),
  ),
  permission: Schema.optionalKey(
    Schema.String.annotate({ description: 'The required IAM permission.' }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource being accessed, as a REST-style or cloud resource string. For example: bigquery.googleapis.com/projects/PROJECTID/datasets/DATASETID or projects/PROJECTID/datasets/DATASETID',
    }),
  ),
  resourceAttributes: Schema.optionalKey(
    ResourceSchema.annotate({
      description:
        'Resource attributes used in IAM condition evaluation. This field contains resource attributes like resource type and resource name. To get the whole view of the attributes used in IAM condition evaluation, the user must also look into `AuditLog.request_metadata.request_attributes`.',
    }),
  ),
}).annotate({ description: 'Authorization information for the operation.' })

export type AuthorizationInfo = Schema.Schema.Type<typeof AuthorizationInfoSchema>

export const ViolationInfoSchema = Schema.Struct({
  checkedValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Value that is being checked for the policy. This could be in encrypted form (if pii sensitive). This field will only be emitted in LIST_POLICY types',
    }),
  ),
  constraint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Constraint name' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Error message that policy is indicating.' }),
  ),
  policyType: Schema.optionalKey(
    Schema.Literals([
      'POLICY_TYPE_UNSPECIFIED',
      'BOOLEAN_CONSTRAINT',
      'LIST_CONSTRAINT',
      'CUSTOM_CONSTRAINT',
    ]).annotate({ description: 'Optional. Indicates the type of the policy.' }),
  ),
}).annotate({
  description: 'Provides information about the Policy violation info for this request.',
})

export type ViolationInfo = Schema.Schema.Type<typeof ViolationInfoSchema>

export const OrgPolicyViolationInfoSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Optional. Resource payload that is currently in scope and is subjected to orgpolicy conditions. This payload may be the subset of the actual Resource that may come in the request. This payload should not contain any core content.',
    }),
  ),
  resourceTags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Tags referenced on the resource at the time of evaluation. These also include the federated tags, if they are supplied in the CheckOrgPolicy or CheckCustomConstraints Requests. Optional field as of now. These tags are the Cloud tags that are available on the resource during the policy evaluation and will be available as part of the OrgPolicy check response for logging purposes.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Resource type that the orgpolicy is checked against. Example: compute.googleapis.com/Instance, store.googleapis.com/bucket',
    }),
  ),
  violationInfo: Schema.optionalKey(
    Schema.Array(ViolationInfoSchema).annotate({ description: 'Optional. Policy violations' }),
  ),
}).annotate({ description: 'Represents OrgPolicy Violation information.' })

export type OrgPolicyViolationInfo = Schema.Schema.Type<typeof OrgPolicyViolationInfoSchema>

export const PolicyViolationInfoSchema = Schema.Struct({
  orgPolicyViolationInfo: Schema.optionalKey(
    OrgPolicyViolationInfoSchema.annotate({
      description: 'Indicates the orgpolicy violations for this resource.',
    }),
  ),
}).annotate({ description: 'Information related to policy violations for this request.' })

export type PolicyViolationInfo = Schema.Schema.Type<typeof PolicyViolationInfoSchema>

export const RequestMetadataSchema = Schema.Struct({
  callerIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address of the caller. For a caller from the internet, this will be the public IPv4 or IPv6 address. For calls made from inside Google\'s internal production network from one GCP service to another, `caller_ip` will be redacted to "private". For a caller from a Compute Engine VM with a external IP address, `caller_ip` will be the VM\'s external IP address. For a caller from a Compute Engine VM without a external IP address, if the VM is in the same organization (or project) as the accessed resource, `caller_ip` will be the VM\'s internal IPv4 address, otherwise `caller_ip` will be redacted to "gce-internal-ip". See https://cloud.google.com/compute/docs/vpc/ for more information.',
    }),
  ),
  callerNetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The network of the caller. Set only if the network host project is part of the same GCP organization (or project) as the accessed resource. See https://cloud.google.com/compute/docs/vpc/ for more information. This is a scheme-less URI full resource name. For example: "//compute.googleapis.com/projects/PROJECT_ID/global/networks/NETWORK_ID"',
    }),
  ),
  callerSuppliedUserAgent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user agent of the caller. This information is not authenticated and should be treated accordingly. For example: + `google-api-python-client/1.4.0`: The request was made by the Google API client for Python. + `Cloud SDK Command Line Tool apitools-client/1.0 gcloud/0.9.62`: The request was made by the Google Cloud SDK CLI (gcloud). + `AppEngine-Google; (+http://code.google.com/appengine; appid: s~my-project`: The request was made from the `my-project` App Engine app.',
    }),
  ),
  destinationAttributes: Schema.optionalKey(
    PeerSchema.annotate({
      description:
        'The destination of a network activity, such as accepting a TCP connection. In a multi hop network activity, the destination represents the receiver of the last hop. Only two fields are used in this message, Peer.port and Peer.ip. These fields are optionally populated by those services utilizing the IAM condition feature.',
    }),
  ),
  requestAttributes: Schema.optionalKey(
    RequestSchema.annotate({
      description:
        'Request attributes used in IAM condition evaluation. This field contains request attributes like request time and access levels associated with the request. To get the whole view of the attributes used in IAM condition evaluation, the user must also look into `AuditLog.authentication_info.resource_attributes`.',
    }),
  ),
}).annotate({ description: 'Metadata about the request.' })

export type RequestMetadata = Schema.Schema.Type<typeof RequestMetadataSchema>

export const ResourceLocationSchema = Schema.Struct({
  currentLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The locations of a resource after the execution of the operation. Requests to create or delete a location based resource must populate the \'current_locations\' field and not the \'original_locations\' field. For example: "europe-west1-a" "us-east1" "nam3"',
    }),
  ),
  originalLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The locations of a resource prior to the execution of the operation. Requests that mutate the resource\'s location must populate both the \'original_locations\' as well as the \'current_locations\' fields. For example: "europe-west1-a" "us-east1" "nam3"',
    }),
  ),
}).annotate({ description: 'Location information about a resource.' })

export type ResourceLocation = Schema.Schema.Type<typeof ResourceLocationSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const AuditLogSchema = Schema.Struct({
  authenticationInfo: Schema.optionalKey(
    AuthenticationInfoSchema.annotate({ description: 'Authentication information.' }),
  ),
  authorizationInfo: Schema.optionalKey(
    Schema.Array(AuthorizationInfoSchema).annotate({
      description:
        'Authorization information. If there are multiple resources or permissions involved, then there is one AuthorizationInfo element for each {resource, permission} tuple.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Other service-specific data about the request, response, and other information associated with the current audited event.',
    }),
  ),
  methodName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the service method or operation. For API calls, this should be the name of the API method. For example, "google.cloud.bigquery.v2.TableService.InsertTable" "google.logging.v2.ConfigServiceV2.CreateSink"',
    }),
  ),
  numResponseItems: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of items returned from a List or Query API method, if applicable.',
    }),
  ),
  policyViolationInfo: Schema.optionalKey(
    PolicyViolationInfoSchema.annotate({
      description:
        'Indicates the policy violations for this request. If the request is denied by the policy, violation information will be logged here.',
    }),
  ),
  request: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The operation request. This may not include all request parameters, such as those that are too large, privacy-sensitive, or duplicated elsewhere in the log record. It should never include user-generated data, such as file contents. When the JSON object represented here has a proto equivalent, the proto name will be indicated in the `@type` property.',
    }),
  ),
  requestMetadata: Schema.optionalKey(
    RequestMetadataSchema.annotate({ description: 'Metadata about the operation.' }),
  ),
  resourceLocation: Schema.optionalKey(
    ResourceLocationSchema.annotate({ description: 'The resource location information.' }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource or collection that is the target of the operation. The name is a scheme-less URI, not including the API service name. For example: "projects/PROJECT_ID/zones/us-central1-a/instances" "projects/PROJECT_ID/datasets/DATASET_ID"',
    }),
  ),
  resourceOriginalState: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "The resource's original state before mutation. Present only for operations which have successfully modified the targeted resource(s). In general, this field should contain all changed fields, except those that are already been included in `request`, `response`, `metadata` or `service_data` fields. When the JSON object represented here has a proto equivalent, the proto name will be indicated in the `@type` property.",
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The operation response. This may not include all response elements, such as those that are too large, privacy-sensitive, or duplicated elsewhere in the log record. It should never include user-generated data, such as file contents. When the JSON object represented here has a proto equivalent, the proto name will be indicated in the `@type` property.',
    }),
  ),
  serviceData: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Deprecated. Use the `metadata` field instead. Other service-specific data about the request, response, and other activities.',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the API service performing the operation. For example, `"compute.googleapis.com"`.',
    }),
  ),
  status: Schema.optionalKey(
    StatusSchema.annotate({ description: 'The status of the overall operation.' }),
  ),
}).annotate({ description: 'Common audit log format for Google Cloud Platform API operations. ' })

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const ResourceInfoSchema = Schema.Struct({
  container: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The identifier of the container of this resource. For Google Cloud APIs, the resource container must be one of the following formats: - `projects/` - `folders/` - `organizations/` For the policy enforcement on the container level (VPCSC and Location Policy check), this field takes precedence on the container extracted from name when presents.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The location of the resource. The value must be a valid zone, region or multiregion. For example: "europe-west4" or "northamerica-northeast1-a"',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the resource referenced in the request.' }),
  ),
  permission: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource permission needed for this request. The format must be "{service}/{plural}.{verb}".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource type in the format of "{service}/{kind}".',
    }),
  ),
}).annotate({ description: 'Describes a resource referenced in the request.' })

export type ResourceInfo = Schema.Schema.Type<typeof ResourceInfoSchema>

export const CheckRequestSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    AttributeContextSchema.annotate({
      description: 'Describes attributes about the operation being executed by the service.',
    }),
  ),
  flags: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Contains a comma-separated list of flags.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(ResourceInfoSchema).annotate({
      description: 'Describes the resources and the policies applied to each resource.',
    }),
  ),
  serviceConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
    }),
  ),
}).annotate({ description: 'Request message for the Check method.' })

export type CheckRequest = Schema.Schema.Type<typeof CheckRequestSchema>

export const CheckResponseSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Returns a set of request contexts generated from the `CheckRequest`.',
    }),
  ),
  status: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        "Operation is allowed when this field is not set. Any non-'OK' status indicates a denial; google.rpc.Status.details would contain additional details about the denial.",
    }),
  ),
}).annotate({ description: 'Response message for the Check method.' })

export type CheckResponse = Schema.Schema.Type<typeof CheckResponseSchema>

export const ReportRequestSchema = Schema.Struct({
  operations: Schema.optionalKey(
    Schema.Array(AttributeContextSchema).annotate({
      description:
        'Describes the list of operations to be reported. Each operation is represented as an AttributeContext, and contains all attributes around an API access.',
    }),
  ),
  serviceConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
    }),
  ),
}).annotate({ description: 'Request message for the Report method.' })

export type ReportRequest = Schema.Schema.Type<typeof ReportRequestSchema>

export const ReportResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response message for the Report method. If the request contains any invalid data, the server returns an RPC error.',
})

export type ReportResponse = Schema.Schema.Type<typeof ReportResponseSchema>

export const SpanContextSchema = Schema.Struct({
  spanName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the span. The format is: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] `[TRACE_ID]` is a unique identifier for a trace within a project; it is a 32-character hexadecimal encoding of a 16-byte array. `[SPAN_ID]` is a unique identifier for a span within a trace; it is a 16-character hexadecimal encoding of an 8-byte array.',
    }),
  ),
}).annotate({
  description:
    'The context of a span. This is attached to an Exemplar in Distribution values during aggregation. It contains the name of a span with format: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID]',
})

export type SpanContext = Schema.Schema.Type<typeof SpanContextSchema>

export const V2HttpRequestSchema = Schema.Struct({
  cacheFillBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of HTTP response bytes inserted into cache. Set only when a cache fill was attempted.',
    }),
  ),
  cacheHit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not an entity was served from cache (with or without validation).',
    }),
  ),
  cacheLookup: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not a cache lookup was attempted.' }),
  ),
  cacheValidatedWithOriginServer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the response was validated with the origin server before being served from cache. This field is only meaningful if `cache_hit` is True.',
    }),
  ),
  latency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The request processing latency on the server, from the time the request was received until the response was sent.',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Protocol used for the request. Examples: "HTTP/1.1", "HTTP/2", "websocket"',
    }),
  ),
  referer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The referer URL of the request, as defined in [HTTP/1.1 Header Field Definitions](http://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html).',
    }),
  ),
  remoteIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address (IPv4 or IPv6) of the client that issued the HTTP request. Examples: `"192.168.1.1"`, `"FE80::0202:B3FF:FE1E:8329"`.',
    }),
  ),
  requestMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The request method. Examples: `"GET"`, `"HEAD"`, `"PUT"`, `"POST"`.',
    }),
  ),
  requestSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size of the HTTP request message in bytes, including the request headers and the request body.',
    }),
  ),
  requestUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scheme (http, https), the host name, the path, and the query portion of the URL that was requested. Example: `"http://example.com/some/info?color=red"`.',
    }),
  ),
  responseSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size of the HTTP response message sent back to the client, in bytes, including the response headers and the response body.',
    }),
  ),
  serverIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address (IPv4 or IPv6) of the origin server that the request was sent to.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The response code indicating the status of the response. Examples: 200, 404.',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user agent sent by the client. Example: `"Mozilla/4.0 (compatible; MSIE 6.0; Windows 98; Q312461; .NET CLR 1.0.3705)"`.',
    }),
  ),
}).annotate({
  description:
    'A common proto for logging HTTP requests. Only contains semantics defined by the HTTP specification. Product-specific logging information MUST be defined in a separate message.',
})

export type V2HttpRequest = Schema.Schema.Type<typeof V2HttpRequestSchema>

export const V2LogEntryOperationSchema = Schema.Struct({
  first: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Set this to True if this is the first log entry in the operation.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An arbitrary operation identifier. Log entries with the same identifier are assumed to be part of the same operation.',
    }),
  ),
  last: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Set this to True if this is the last log entry in the operation.',
    }),
  ),
  producer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An arbitrary producer identifier. The combination of `id` and `producer` must be globally unique. Examples for `producer`: `"MyDivision.MyBigCompany.com"`, `"github.com/MyProject/MyApplication"`.',
    }),
  ),
}).annotate({
  description:
    'Additional information about a potentially long-running operation with which a log entry is associated.',
})

export type V2LogEntryOperation = Schema.Schema.Type<typeof V2LogEntryOperationSchema>

export const V2LogEntrySourceLocationSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Source file name. Depending on the runtime environment, this might be a simple name or a fully-qualified name.',
    }),
  ),
  function: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Human-readable name of the function or method being invoked, with optional context such as the class or package name. This information may be used in contexts such as the logs viewer, where a file and line number are less meaningful. The format can vary by language. For example: `qual.if.ied.Class.method` (Java), `dir/package.func` (Go), `function` (Python).',
    }),
  ),
  line: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Line within the source file. 1-based; 0 indicates no line number available.',
    }),
  ),
}).annotate({
  description: 'Additional information about the source code location that produced the log entry.',
})

export type V2LogEntrySourceLocation = Schema.Schema.Type<typeof V2LogEntrySourceLocationSchema>

export const V2LogEntrySchema = Schema.Struct({
  httpRequest: Schema.optionalKey(
    V2HttpRequestSchema.annotate({
      description:
        'Optional. Information about the HTTP request associated with this log entry, if applicable.',
    }),
  ),
  insertId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID for the log entry used for deduplication. If omitted, the implementation will generate one based on operation_id.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A set of user-defined (key, value) data that provides additional information about the log entry.',
    }),
  ),
  monitoredResourceLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A set of user-defined (key, value) data that provides additional information about the moniotored resource that the log entry belongs to.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The log to which this log entry belongs. Examples: `"syslog"`, `"book_log"`.',
    }),
  ),
  operation: Schema.optionalKey(
    V2LogEntryOperationSchema.annotate({
      description:
        'Optional. Information about an operation associated with the log entry, if applicable.',
    }),
  ),
  protoPayload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The log entry payload, represented as a protocol buffer that is expressed as a JSON object. The only accepted type currently is AuditLog.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals([
      'DEFAULT',
      'DEBUG',
      'INFO',
      'NOTICE',
      'WARNING',
      'ERROR',
      'CRITICAL',
      'ALERT',
      'EMERGENCY',
    ]).annotate({
      description: 'The severity of the log entry. The default value is `LogSeverity.DEFAULT`.',
    }),
  ),
  sourceLocation: Schema.optionalKey(
    V2LogEntrySourceLocationSchema.annotate({
      description:
        'Optional. Source code location information associated with the log entry, if any.',
    }),
  ),
  structPayload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The log entry payload, represented as a structure that is expressed as a JSON object.',
    }),
  ),
  textPayload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The log entry payload, represented as a Unicode string (UTF-8).',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the event described by the log entry occurred. If omitted, defaults to operation start time.',
    }),
  ),
  trace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Resource name of the trace associated with the log entry, if any. If this field contains a relative resource name, you can assume the name is relative to `//tracing.googleapis.com`. Example: `projects/my-projectid/traces/06796866738c859f2f19b7cfb3214824`',
    }),
  ),
}).annotate({ description: 'An individual log entry.' })

export type V2LogEntry = Schema.Schema.Type<typeof V2LogEntrySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/servicecontrol': 'Manage your Google Service Control data',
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
        'https://www.googleapis.com/auth/servicecontrol': 'Manage your Google Service Control data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV2ServicesServiceNameCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CheckRequestSchema),
  response: Schema.toStandardSchemaV1(CheckResponseSchema),
})

export const postV2ServicesServiceNameReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportRequestSchema),
  response: Schema.toStandardSchemaV1(ReportResponseSchema),
})
