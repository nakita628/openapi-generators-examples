import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiSchema = z
  .object({
    operation: z
      .string()
      .meta({
        description:
          'The API operation name. For gRPC requests, it is the fully qualified API method name, such as "google.pubsub.v1.Publisher.Publish". For OpenAPI requests, it is the `operationId`, such as "getPet".',
      })
      .exactOptional(),
    protocol: z
      .string()
      .meta({
        description:
          'The API protocol used for sending the request, such as "http", "https", "grpc", or "internal".',
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'The API service name. It is a logical identifier for a networked API, such as "pubsub.googleapis.com". The naming syntax depends on the API management system being used for handling the request.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The API version associated with the API operation above, such as "v1" or "v1alpha1".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This message defines attributes associated with API operations, such as a network API request. The terminology is based on the conventions used by Google APIs, Istio, and OpenAPI.',
  })

export type Api = z.infer<typeof ApiSchema>

export const PeerSchema = z
  .object({
    ip: z.string().meta({ description: 'The IP address of the peer.' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'The labels associated with the peer.' })
      .exactOptional(),
    port: z.string().meta({ description: 'The network port of the peer.' }).exactOptional(),
    principal: z
      .string()
      .meta({
        description:
          'The identity of this peer. Similar to `Request.auth.principal`, but relative to the peer instead of the request. For example, the identity associated with a load balancer that forwarded the request.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'The CLDR country/region code associated with the above IP address. If the IP address is private, the `region_code` should reflect the physical location where this peer is running.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This message defines attributes for a node that handles a network request. The node can be either a service or an application that sends, forwards, or receives the request. Service peers should fill in `principal` and `labels` as appropriate.',
  })

export type Peer = z.infer<typeof PeerSchema>

export const AuthSchema = z
  .object({
    accessLevels: z
      .array(z.string())
      .meta({
        description:
          'A list of access level resource names that allow resources to be accessed by authenticated requester. It is part of Secure GCP processing for the incoming request. An access level string has the format: "//{api_service_name}/accessPolicies/{policy_id}/accessLevels/{short_name}" Example: "//accesscontextmanager.googleapis.com/accessPolicies/MY_POLICY_ID/accessLevels/MY_LEVEL"',
      })
      .exactOptional(),
    audiences: z
      .array(z.string())
      .meta({
        description:
          'The intended audience(s) for this authentication information. Reflects the audience (`aud`) claim within a JWT. The audience value(s) depends on the `issuer`, but typically include one or more of the following pieces of information: * The services intended to receive the credential. For example, ["https://pubsub.googleapis.com/", "https://storage.googleapis.com/"]. * A set of service-based scopes. For example, ["https://www.googleapis.com/auth/cloud-platform"]. * The client id of an app, such as the Firebase project id for JWTs from Firebase Auth. Consult the documentation for the credential issuer to determine the information provided.',
      })
      .exactOptional(),
    claims: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "Structured claims presented with the credential. JWTs include `{key: value}` pairs for standard and private claims. The following is a subset of the standard required and optional claims that would typically be presented for a Google-based JWT: {'iss': 'accounts.google.com', 'sub': '113289723416554971153', 'aud': ['123456789012', 'pubsub.googleapis.com'], 'azp': '123456789012.apps.googleusercontent.com', 'email': 'jsmith@example.com', 'iat': 1353601026, 'exp': 1353604926} SAML assertions are similarly specified, but with an identity provider dependent structure.",
      })
      .exactOptional(),
    presenter: z
      .string()
      .meta({
        description:
          'The authorized presenter of the credential. Reflects the optional Authorized Presenter (`azp`) claim within a JWT or the OAuth client id. For example, a Google Cloud Platform client id looks as follows: "123456789012.apps.googleusercontent.com".',
      })
      .exactOptional(),
    principal: z
      .string()
      .meta({
        description:
          'The authenticated principal. Reflects the issuer (`iss`) and subject (`sub`) claims within a JWT. The issuer and subject should be `/` delimited, with `/` percent-encoded within the subject fragment. For Google accounts, the principal format is: "https://accounts.google.com/{id}"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This message defines request authentication attributes. Terminology is based on the JSON Web Token (JWT) standard, but the terms also correlate to concepts in other standards.',
  })

export type Auth = z.infer<typeof AuthSchema>

export const RequestSchema = z
  .object({
    auth: AuthSchema.meta({
      description:
        'The request authentication. May be absent for unauthenticated requests. Derived from the HTTP request `Authorization` header or equivalent.',
    }).exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The HTTP request headers. If multiple headers share the same key, they must be merged according to the HTTP spec. All header keys must be lowercased, because HTTP header keys are case-insensitive.',
      })
      .exactOptional(),
    host: z.string().meta({ description: 'The HTTP request `Host` header value.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique ID for a request, which can be propagated to downstream systems. The ID should have low probability of collision within a single day for a specific service.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'The HTTP request method, such as `GET`, `POST`.' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The HTTP URL path, excluding the query parameters.' })
      .exactOptional(),
    protocol: z
      .string()
      .meta({
        description:
          'The network protocol used with the request, such as "http/1.1", "spdy/3", "h2", "h2c", "webrtc", "tcp", "udp", "quic". See https://www.iana.org/assignments/tls-extensiontype-values/tls-extensiontype-values.xhtml#alpn-protocol-ids for details.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'The HTTP URL query in the format of `name1=value1&name2=value2`, as it appears in the first line of the HTTP request. No decoding is performed.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'A special parameter for request reason. It is used by security systems to associate auditing information with a request.',
      })
      .exactOptional(),
    scheme: z
      .string()
      .meta({ description: 'The HTTP URL scheme, such as `http` and `https`.' })
      .exactOptional(),
    size: z
      .string()
      .meta({ description: 'The HTTP request size in bytes. If unknown, it must be -1.' })
      .exactOptional(),
    time: z
      .string()
      .meta({
        description:
          'The timestamp when the `destination` service receives the last byte of the request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This message defines attributes for an HTTP request. If the actual request is not an HTTP request, the runtime system should try to map the actual request to an equivalent HTTP request.',
  })

export type Request = z.infer<typeof RequestSchema>

export const ResourceSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Annotations is an unstructured key-value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the resource was created. This may be either the time creation was initiated or when it was completed.',
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the resource was deleted. If the resource is not deleted, this must be empty.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Mutable. The display name set by clients. Must be <= 63 characters.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. An opaque value that uniquely identifies a version or generation of a resource. It can be used to confirm that the client and server agree on the ordering of a resource being written.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The labels or tags on the resource, such as AWS resource tags and Kubernetes resource labels.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Immutable. The location of the resource. The location encoding is specific to the service provider, and new encoding may be introduced as the service evolves. For Google Cloud products, the encoding is what is used by Google Cloud APIs, such as `us-east1`, `aws-us-east-1`, and `azure-eastus2`. The semantics of `location` is identical to the `cloud.googleapis.com/location` label used by some Google Cloud APIs.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The stable identifier (name) of a resource on the `service`. A resource can be logically identified as "//{resource.service}/{resource.name}". The differences between a resource name and a URI are: * Resource name is a logical identifier, independent of network protocol and API version. For example, `//pubsub.googleapis.com/projects/123/topics/news-feed`. * URI often includes protocol and version information, so it can be used directly by applications. For example, `https://pubsub.googleapis.com/v1/projects/123/topics/news-feed`. See https://cloud.google.com/apis/design/resource_names for details.',
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'The name of the service that this resource belongs to, such as `pubsub.googleapis.com`. The service may be different from the DNS hostname that actually serves the request.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the resource. The syntax is platform-specific because different platforms define their resources differently. For Google APIs, the type format must be "{service}/{kind}", such as "pubsub.googleapis.com/Topic".',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'The unique identifier of the resource. UID is unique in the time and space for this resource within the scope of the service. It is typically generated by the server on successful creation of a resource and must not be changed. UID is used to uniquely identify resources with resource name reuses. This should be a UUID4.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the resource was last updated. Any change to the resource made by users must refresh this value. Changes to a resource made by the service should refresh this value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This message defines core attributes for a resource. A resource is an addressable (named) entity provided by the destination service. For example, a file stored on a network storage service.',
  })

export type Resource = z.infer<typeof ResourceSchema>

export const ResponseSchema = z
  .object({
    backendLatency: z
      .string()
      .meta({
        description:
          'The amount of time it takes the backend service to fully respond to a request. Measured from when the destination service starts to send the request to the backend until when the destination service receives the complete response from the backend.',
      })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'The HTTP response status code, such as `200` and `404`.' })
      .exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The HTTP response headers. If multiple headers share the same key, they must be merged according to HTTP spec. All header keys must be lowercased, because HTTP header keys are case-insensitive.',
      })
      .exactOptional(),
    size: z
      .string()
      .meta({ description: 'The HTTP response size in bytes. If unknown, it must be -1.' })
      .exactOptional(),
    time: z
      .string()
      .meta({
        description:
          'The timestamp when the `destination` service sends the last byte of the response.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This message defines attributes for a typical network response. It generally models semantics of an HTTP response.',
  })

export type Response = z.infer<typeof ResponseSchema>

export const AttributeContextSchema = z
  .object({
    api: ApiSchema.meta({
      description: 'Represents an API operation that is involved to a network activity.',
    }).exactOptional(),
    destination: PeerSchema.meta({
      description:
        'The destination of a network activity, such as accepting a TCP connection. In a multi hop network activity, the destination represents the receiver of the last hop.',
    }).exactOptional(),
    extensions: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description: 'Supports extensions for advanced use cases, such as logs and metrics.',
      })
      .exactOptional(),
    origin: PeerSchema.meta({
      description:
        'The origin of a network activity. In a multi hop network activity, the origin represents the sender of the first hop. For the first hop, the `source` and the `origin` must have the same content.',
    }).exactOptional(),
    request: RequestSchema.meta({
      description: 'Represents a network request, such as an HTTP request.',
    }).exactOptional(),
    resource: ResourceSchema.meta({
      description:
        'Represents a target resource that is involved with a network activity. If multiple resources are involved with an activity, this must be the primary one.',
    }).exactOptional(),
    response: ResponseSchema.meta({
      description: 'Represents a network response, such as an HTTP response.',
    }).exactOptional(),
    source: PeerSchema.meta({
      description:
        'The source of a network activity, such as starting a TCP connection. In a multi hop network activity, the source represents the sender of the last hop.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This message defines the standard attribute vocabulary for Google APIs. An attribute is a piece of metadata that describes an activity on a network service. For example, the size of an HTTP request, or the status code of an HTTP response. Each attribute has a type and a name, which is logically defined as a proto message field in `AttributeContext`. The field type becomes the attribute type, and the field path becomes the attribute name. For example, the attribute `source.ip` maps to field `AttributeContext.source.ip`. This message definition is guaranteed not to have any wire breaking change. So you can use it directly for passing attributes across different systems. NOTE: Different system may generate different subset of attributes. Please verify the system specification before relying on an attribute generated a system.',
  })

export type AttributeContext = z.infer<typeof AttributeContextSchema>

export const FirstPartyPrincipalSchema = z
  .object({
    principalEmail: z
      .string()
      .meta({ description: 'The email address of a Google account. .' })
      .exactOptional(),
    serviceMetadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Metadata about the service that uses the service account. .' })
      .exactOptional(),
  })
  .meta({ description: 'First party identity principal.' })

export type FirstPartyPrincipal = z.infer<typeof FirstPartyPrincipalSchema>

export const ThirdPartyPrincipalSchema = z
  .object({
    thirdPartyClaims: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Metadata about third party identity.' })
      .exactOptional(),
  })
  .meta({ description: 'Third party identity principal.' })

export type ThirdPartyPrincipal = z.infer<typeof ThirdPartyPrincipalSchema>

export const ServiceAccountDelegationInfoSchema = z
  .object({
    firstPartyPrincipal: FirstPartyPrincipalSchema.meta({
      description: 'First party (Google) identity as the real authority.',
    }).exactOptional(),
    principalSubject: z
      .string()
      .meta({
        description:
          'A string representing the principal_subject associated with the identity. For most identities, the format will be `principal://iam.googleapis.com/{identity pool name}/subject/{subject)` except for some GKE identities (GKE_WORKLOAD, FREEFORM, GKE_HUB_WORKLOAD) that are still in the legacy format `serviceAccount:{identity pool name}[{subject}]`',
      })
      .exactOptional(),
    thirdPartyPrincipal: ThirdPartyPrincipalSchema.meta({
      description: 'Third party identity as the real authority.',
    }).exactOptional(),
  })
  .meta({ description: 'Identity delegation history of an authenticated service account.' })

export type ServiceAccountDelegationInfo = z.infer<typeof ServiceAccountDelegationInfoSchema>

export const AuthenticationInfoSchema = z
  .object({
    authoritySelector: z
      .string()
      .meta({
        description:
          'The authority selector specified by the requestor, if any. It is not guaranteed that the principal was allowed to use this authority.',
      })
      .exactOptional(),
    principalEmail: z
      .string()
      .meta({
        description:
          'The email address of the authenticated user (or service account on behalf of third party principal) making the request. For third party identity callers, the `principal_subject` field is populated instead of this field. For privacy reasons, the principal email address is sometimes redacted. For more information, see [Caller identities in audit logs](https://cloud.google.com/logging/docs/audit#user-id).',
      })
      .exactOptional(),
    principalSubject: z
      .string()
      .meta({
        description:
          'String representation of identity of requesting party. Populated for both first and third party identities.',
      })
      .exactOptional(),
    serviceAccountDelegationInfo: z
      .array(ServiceAccountDelegationInfoSchema)
      .meta({
        description:
          'Identity delegation history of an authenticated service account that makes the request. It contains information on the real authorities that try to access GCP resources by delegating on a service account. When multiple authorities present, they are guaranteed to be sorted based on the original ordering of the identity delegation events.',
      })
      .exactOptional(),
    serviceAccountKeyName: z
      .string()
      .meta({
        description:
          'The name of the service account key used to create or exchange credentials for authenticating the service account making the request. This is a scheme-less URI full resource name. For example: "//iam.googleapis.com/projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}/keys/{key}"',
      })
      .exactOptional(),
    thirdPartyPrincipal: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The third party identification (if any) of the authenticated user making the request. When the JSON object represented here has a proto equivalent, the proto name will be indicated in the `@type` property.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Authentication information for the operation.' })

export type AuthenticationInfo = z.infer<typeof AuthenticationInfoSchema>

export const AuthorizationInfoSchema = z
  .object({
    granted: z
      .boolean()
      .meta({
        description: 'Whether or not authorization for `resource` and `permission` was granted.',
      })
      .exactOptional(),
    permission: z.string().meta({ description: 'The required IAM permission.' }).exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'The resource being accessed, as a REST-style or cloud resource string. For example: bigquery.googleapis.com/projects/PROJECTID/datasets/DATASETID or projects/PROJECTID/datasets/DATASETID',
      })
      .exactOptional(),
    resourceAttributes: ResourceSchema.meta({
      description:
        'Resource attributes used in IAM condition evaluation. This field contains resource attributes like resource type and resource name. To get the whole view of the attributes used in IAM condition evaluation, the user must also look into `AuditLog.request_metadata.request_attributes`.',
    }).exactOptional(),
  })
  .meta({ description: 'Authorization information for the operation.' })

export type AuthorizationInfo = z.infer<typeof AuthorizationInfoSchema>

export const ViolationInfoSchema = z
  .object({
    checkedValue: z
      .string()
      .meta({
        description:
          'Optional. Value that is being checked for the policy. This could be in encrypted form (if pii sensitive). This field will only be emitted in LIST_POLICY types',
      })
      .exactOptional(),
    constraint: z.string().meta({ description: 'Optional. Constraint name' }).exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'Optional. Error message that policy is indicating.' })
      .exactOptional(),
    policyType: z
      .enum([
        'POLICY_TYPE_UNSPECIFIED',
        'BOOLEAN_CONSTRAINT',
        'LIST_CONSTRAINT',
        'CUSTOM_CONSTRAINT',
      ])
      .meta({ description: 'Optional. Indicates the type of the policy.' })
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the Policy violation info for this request.' })

export type ViolationInfo = z.infer<typeof ViolationInfoSchema>

export const OrgPolicyViolationInfoSchema = z
  .object({
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Optional. Resource payload that is currently in scope and is subjected to orgpolicy conditions. This payload may be the subset of the actual Resource that may come in the request. This payload should not contain any core content.',
      })
      .exactOptional(),
    resourceTags: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Tags referenced on the resource at the time of evaluation. These also include the federated tags, if they are supplied in the CheckOrgPolicy or CheckCustomConstraints Requests. Optional field as of now. These tags are the Cloud tags that are available on the resource during the policy evaluation and will be available as part of the OrgPolicy check response for logging purposes.',
      })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({
        description:
          'Optional. Resource type that the orgpolicy is checked against. Example: compute.googleapis.com/Instance, store.googleapis.com/bucket',
      })
      .exactOptional(),
    violationInfo: z
      .array(ViolationInfoSchema)
      .meta({ description: 'Optional. Policy violations' })
      .exactOptional(),
  })
  .meta({ description: 'Represents OrgPolicy Violation information.' })

export type OrgPolicyViolationInfo = z.infer<typeof OrgPolicyViolationInfoSchema>

export const PolicyViolationInfoSchema = z
  .object({
    orgPolicyViolationInfo: OrgPolicyViolationInfoSchema.meta({
      description: 'Indicates the orgpolicy violations for this resource.',
    }).exactOptional(),
  })
  .meta({ description: 'Information related to policy violations for this request.' })

export type PolicyViolationInfo = z.infer<typeof PolicyViolationInfoSchema>

export const RequestMetadataSchema = z
  .object({
    callerIp: z
      .string()
      .meta({
        description:
          'The IP address of the caller. For a caller from the internet, this will be the public IPv4 or IPv6 address. For calls made from inside Google\'s internal production network from one GCP service to another, `caller_ip` will be redacted to "private". For a caller from a Compute Engine VM with a external IP address, `caller_ip` will be the VM\'s external IP address. For a caller from a Compute Engine VM without a external IP address, if the VM is in the same organization (or project) as the accessed resource, `caller_ip` will be the VM\'s internal IPv4 address, otherwise `caller_ip` will be redacted to "gce-internal-ip". See https://cloud.google.com/compute/docs/vpc/ for more information.',
      })
      .exactOptional(),
    callerNetwork: z
      .string()
      .meta({
        description:
          'The network of the caller. Set only if the network host project is part of the same GCP organization (or project) as the accessed resource. See https://cloud.google.com/compute/docs/vpc/ for more information. This is a scheme-less URI full resource name. For example: "//compute.googleapis.com/projects/PROJECT_ID/global/networks/NETWORK_ID"',
      })
      .exactOptional(),
    callerSuppliedUserAgent: z
      .string()
      .meta({
        description:
          'The user agent of the caller. This information is not authenticated and should be treated accordingly. For example: + `google-api-python-client/1.4.0`: The request was made by the Google API client for Python. + `Cloud SDK Command Line Tool apitools-client/1.0 gcloud/0.9.62`: The request was made by the Google Cloud SDK CLI (gcloud). + `AppEngine-Google; (+http://code.google.com/appengine; appid: s~my-project`: The request was made from the `my-project` App Engine app.',
      })
      .exactOptional(),
    destinationAttributes: PeerSchema.meta({
      description:
        'The destination of a network activity, such as accepting a TCP connection. In a multi hop network activity, the destination represents the receiver of the last hop. Only two fields are used in this message, Peer.port and Peer.ip. These fields are optionally populated by those services utilizing the IAM condition feature.',
    }).exactOptional(),
    requestAttributes: RequestSchema.meta({
      description:
        'Request attributes used in IAM condition evaluation. This field contains request attributes like request time and access levels associated with the request. To get the whole view of the attributes used in IAM condition evaluation, the user must also look into `AuditLog.authentication_info.resource_attributes`.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata about the request.' })

export type RequestMetadata = z.infer<typeof RequestMetadataSchema>

export const ResourceLocationSchema = z
  .object({
    currentLocations: z
      .array(z.string())
      .meta({
        description:
          'The locations of a resource after the execution of the operation. Requests to create or delete a location based resource must populate the \'current_locations\' field and not the \'original_locations\' field. For example: "europe-west1-a" "us-east1" "nam3"',
      })
      .exactOptional(),
    originalLocations: z
      .array(z.string())
      .meta({
        description:
          'The locations of a resource prior to the execution of the operation. Requests that mutate the resource\'s location must populate both the \'original_locations\' as well as the \'current_locations\' fields. For example: "europe-west1-a" "us-east1" "nam3"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location information about a resource.' })

export type ResourceLocation = z.infer<typeof ResourceLocationSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const AuditLogSchema = z
  .object({
    authenticationInfo: AuthenticationInfoSchema.meta({
      description: 'Authentication information.',
    }).exactOptional(),
    authorizationInfo: z
      .array(AuthorizationInfoSchema)
      .meta({
        description:
          'Authorization information. If there are multiple resources or permissions involved, then there is one AuthorizationInfo element for each {resource, permission} tuple.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Other service-specific data about the request, response, and other information associated with the current audited event.',
      })
      .exactOptional(),
    methodName: z
      .string()
      .meta({
        description:
          'The name of the service method or operation. For API calls, this should be the name of the API method. For example, "google.cloud.bigquery.v2.TableService.InsertTable" "google.logging.v2.ConfigServiceV2.CreateSink"',
      })
      .exactOptional(),
    numResponseItems: z
      .string()
      .meta({
        description: 'The number of items returned from a List or Query API method, if applicable.',
      })
      .exactOptional(),
    policyViolationInfo: PolicyViolationInfoSchema.meta({
      description:
        'Indicates the policy violations for this request. If the request is denied by the policy, violation information will be logged here.',
    }).exactOptional(),
    request: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The operation request. This may not include all request parameters, such as those that are too large, privacy-sensitive, or duplicated elsewhere in the log record. It should never include user-generated data, such as file contents. When the JSON object represented here has a proto equivalent, the proto name will be indicated in the `@type` property.',
      })
      .exactOptional(),
    requestMetadata: RequestMetadataSchema.meta({
      description: 'Metadata about the operation.',
    }).exactOptional(),
    resourceLocation: ResourceLocationSchema.meta({
      description: 'The resource location information.',
    }).exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'The resource or collection that is the target of the operation. The name is a scheme-less URI, not including the API service name. For example: "projects/PROJECT_ID/zones/us-central1-a/instances" "projects/PROJECT_ID/datasets/DATASET_ID"',
      })
      .exactOptional(),
    resourceOriginalState: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "The resource's original state before mutation. Present only for operations which have successfully modified the targeted resource(s). In general, this field should contain all changed fields, except those that are already been included in `request`, `response`, `metadata` or `service_data` fields. When the JSON object represented here has a proto equivalent, the proto name will be indicated in the `@type` property.",
      })
      .exactOptional(),
    response: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The operation response. This may not include all response elements, such as those that are too large, privacy-sensitive, or duplicated elsewhere in the log record. It should never include user-generated data, such as file contents. When the JSON object represented here has a proto equivalent, the proto name will be indicated in the `@type` property.',
      })
      .exactOptional(),
    serviceData: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Deprecated. Use the `metadata` field instead. Other service-specific data about the request, response, and other activities.',
      })
      .exactOptional(),
    serviceName: z
      .string()
      .meta({
        description:
          'The name of the API service performing the operation. For example, `"compute.googleapis.com"`.',
      })
      .exactOptional(),
    status: StatusSchema.meta({
      description: 'The status of the overall operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Common audit log format for Google Cloud Platform API operations. ' })

export type AuditLog = z.infer<typeof AuditLogSchema>

export const ResourceInfoSchema = z
  .object({
    container: z
      .string()
      .meta({
        description:
          'Optional. The identifier of the container of this resource. For Google Cloud APIs, the resource container must be one of the following formats: - `projects/` - `folders/` - `organizations/` For the policy enforcement on the container level (VPCSC and Location Policy check), this field takes precedence on the container extracted from name when presents.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. The location of the resource. The value must be a valid zone, region or multiregion. For example: "europe-west4" or "northamerica-northeast1-a"',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the resource referenced in the request.' })
      .exactOptional(),
    permission: z
      .string()
      .meta({
        description:
          'The resource permission needed for this request. The format must be "{service}/{plural}.{verb}".',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The resource type in the format of "{service}/{kind}".' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource referenced in the request.' })

export type ResourceInfo = z.infer<typeof ResourceInfoSchema>

export const CheckRequestSchema = z
  .object({
    attributes: AttributeContextSchema.meta({
      description: 'Describes attributes about the operation being executed by the service.',
    }).exactOptional(),
    flags: z
      .string()
      .meta({ description: 'Optional. Contains a comma-separated list of flags.' })
      .exactOptional(),
    resources: z
      .array(ResourceInfoSchema)
      .meta({ description: 'Describes the resources and the policies applied to each resource.' })
      .exactOptional(),
    serviceConfigId: z
      .string()
      .meta({
        description:
          "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the Check method.' })

export type CheckRequest = z.infer<typeof CheckRequestSchema>

export const CheckResponseSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Returns a set of request contexts generated from the `CheckRequest`.' })
      .exactOptional(),
    status: StatusSchema.meta({
      description:
        "Operation is allowed when this field is not set. Any non-'OK' status indicates a denial; google.rpc.Status.details would contain additional details about the denial.",
    }).exactOptional(),
  })
  .meta({ description: 'Response message for the Check method.' })

export type CheckResponse = z.infer<typeof CheckResponseSchema>

export const ReportRequestSchema = z
  .object({
    operations: z
      .array(AttributeContextSchema)
      .meta({
        description:
          'Describes the list of operations to be reported. Each operation is represented as an AttributeContext, and contains all attributes around an API access.',
      })
      .exactOptional(),
    serviceConfigId: z
      .string()
      .meta({
        description:
          "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the Report method.' })

export type ReportRequest = z.infer<typeof ReportRequestSchema>

export const ReportResponseSchema = z
  .object({})
  .meta({
    description:
      'Response message for the Report method. If the request contains any invalid data, the server returns an RPC error.',
  })

export type ReportResponse = z.infer<typeof ReportResponseSchema>

export const SpanContextSchema = z
  .object({
    spanName: z
      .string()
      .meta({
        description:
          'The resource name of the span. The format is: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] `[TRACE_ID]` is a unique identifier for a trace within a project; it is a 32-character hexadecimal encoding of a 16-byte array. `[SPAN_ID]` is a unique identifier for a span within a trace; it is a 16-character hexadecimal encoding of an 8-byte array.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The context of a span. This is attached to an Exemplar in Distribution values during aggregation. It contains the name of a span with format: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID]',
  })

export type SpanContext = z.infer<typeof SpanContextSchema>

export const V2HttpRequestSchema = z
  .object({
    cacheFillBytes: z
      .string()
      .meta({
        description:
          'The number of HTTP response bytes inserted into cache. Set only when a cache fill was attempted.',
      })
      .exactOptional(),
    cacheHit: z
      .boolean()
      .meta({
        description: 'Whether or not an entity was served from cache (with or without validation).',
      })
      .exactOptional(),
    cacheLookup: z
      .boolean()
      .meta({ description: 'Whether or not a cache lookup was attempted.' })
      .exactOptional(),
    cacheValidatedWithOriginServer: z
      .boolean()
      .meta({
        description:
          'Whether or not the response was validated with the origin server before being served from cache. This field is only meaningful if `cache_hit` is True.',
      })
      .exactOptional(),
    latency: z
      .string()
      .meta({
        description:
          'The request processing latency on the server, from the time the request was received until the response was sent.',
      })
      .exactOptional(),
    protocol: z
      .string()
      .meta({
        description: 'Protocol used for the request. Examples: "HTTP/1.1", "HTTP/2", "websocket"',
      })
      .exactOptional(),
    referer: z
      .string()
      .meta({
        description:
          'The referer URL of the request, as defined in [HTTP/1.1 Header Field Definitions](http://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html).',
      })
      .exactOptional(),
    remoteIp: z
      .string()
      .meta({
        description:
          'The IP address (IPv4 or IPv6) of the client that issued the HTTP request. Examples: `"192.168.1.1"`, `"FE80::0202:B3FF:FE1E:8329"`.',
      })
      .exactOptional(),
    requestMethod: z
      .string()
      .meta({ description: 'The request method. Examples: `"GET"`, `"HEAD"`, `"PUT"`, `"POST"`.' })
      .exactOptional(),
    requestSize: z
      .string()
      .meta({
        description:
          'The size of the HTTP request message in bytes, including the request headers and the request body.',
      })
      .exactOptional(),
    requestUrl: z
      .string()
      .meta({
        description:
          'The scheme (http, https), the host name, the path, and the query portion of the URL that was requested. Example: `"http://example.com/some/info?color=red"`.',
      })
      .exactOptional(),
    responseSize: z
      .string()
      .meta({
        description:
          'The size of the HTTP response message sent back to the client, in bytes, including the response headers and the response body.',
      })
      .exactOptional(),
    serverIp: z
      .string()
      .meta({
        description:
          'The IP address (IPv4 or IPv6) of the origin server that the request was sent to.',
      })
      .exactOptional(),
    status: z
      .int32()
      .meta({
        description: 'The response code indicating the status of the response. Examples: 200, 404.',
      })
      .exactOptional(),
    userAgent: z
      .string()
      .meta({
        description:
          'The user agent sent by the client. Example: `"Mozilla/4.0 (compatible; MSIE 6.0; Windows 98; Q312461; .NET CLR 1.0.3705)"`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A common proto for logging HTTP requests. Only contains semantics defined by the HTTP specification. Product-specific logging information MUST be defined in a separate message.',
  })

export type V2HttpRequest = z.infer<typeof V2HttpRequestSchema>

export const V2LogEntryOperationSchema = z
  .object({
    first: z
      .boolean()
      .meta({
        description: 'Optional. Set this to True if this is the first log entry in the operation.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Optional. An arbitrary operation identifier. Log entries with the same identifier are assumed to be part of the same operation.',
      })
      .exactOptional(),
    last: z
      .boolean()
      .meta({
        description: 'Optional. Set this to True if this is the last log entry in the operation.',
      })
      .exactOptional(),
    producer: z
      .string()
      .meta({
        description:
          'Optional. An arbitrary producer identifier. The combination of `id` and `producer` must be globally unique. Examples for `producer`: `"MyDivision.MyBigCompany.com"`, `"github.com/MyProject/MyApplication"`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional information about a potentially long-running operation with which a log entry is associated.',
  })

export type V2LogEntryOperation = z.infer<typeof V2LogEntryOperationSchema>

export const V2LogEntrySourceLocationSchema = z
  .object({
    file: z
      .string()
      .meta({
        description:
          'Optional. Source file name. Depending on the runtime environment, this might be a simple name or a fully-qualified name.',
      })
      .exactOptional(),
    function: z
      .string()
      .meta({
        description:
          'Optional. Human-readable name of the function or method being invoked, with optional context such as the class or package name. This information may be used in contexts such as the logs viewer, where a file and line number are less meaningful. The format can vary by language. For example: `qual.if.ied.Class.method` (Java), `dir/package.func` (Go), `function` (Python).',
      })
      .exactOptional(),
    line: z
      .string()
      .meta({
        description:
          'Optional. Line within the source file. 1-based; 0 indicates no line number available.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional information about the source code location that produced the log entry.',
  })

export type V2LogEntrySourceLocation = z.infer<typeof V2LogEntrySourceLocationSchema>

export const V2LogEntrySchema = z
  .object({
    httpRequest: V2HttpRequestSchema.meta({
      description:
        'Optional. Information about the HTTP request associated with this log entry, if applicable.',
    }).exactOptional(),
    insertId: z
      .string()
      .meta({
        description:
          'A unique ID for the log entry used for deduplication. If omitted, the implementation will generate one based on operation_id.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A set of user-defined (key, value) data that provides additional information about the log entry.',
      })
      .exactOptional(),
    monitoredResourceLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A set of user-defined (key, value) data that provides additional information about the moniotored resource that the log entry belongs to.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The log to which this log entry belongs. Examples: `"syslog"`, `"book_log"`.',
      })
      .exactOptional(),
    operation: V2LogEntryOperationSchema.meta({
      description:
        'Optional. Information about an operation associated with the log entry, if applicable.',
    }).exactOptional(),
    protoPayload: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The log entry payload, represented as a protocol buffer that is expressed as a JSON object. The only accepted type currently is AuditLog.',
      })
      .exactOptional(),
    severity: z
      .enum([
        'DEFAULT',
        'DEBUG',
        'INFO',
        'NOTICE',
        'WARNING',
        'ERROR',
        'CRITICAL',
        'ALERT',
        'EMERGENCY',
      ])
      .meta({
        description: 'The severity of the log entry. The default value is `LogSeverity.DEFAULT`.',
      })
      .exactOptional(),
    sourceLocation: V2LogEntrySourceLocationSchema.meta({
      description:
        'Optional. Source code location information associated with the log entry, if any.',
    }).exactOptional(),
    structPayload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The log entry payload, represented as a structure that is expressed as a JSON object.',
      })
      .exactOptional(),
    textPayload: z
      .string()
      .meta({ description: 'The log entry payload, represented as a Unicode string (UTF-8).' })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({
        description:
          'The time the event described by the log entry occurred. If omitted, defaults to operation start time.',
      })
      .exactOptional(),
    trace: z
      .string()
      .meta({
        description:
          'Optional. Resource name of the trace associated with the log entry, if any. If this field contains a relative resource name, you can assume the name is relative to `//tracing.googleapis.com`. Example: `projects/my-projectid/traces/06796866738c859f2f19b7cfb3214824`',
      })
      .exactOptional(),
  })
  .meta({ description: 'An individual log entry.' })

export type V2LogEntry = z.infer<typeof V2LogEntrySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ serviceName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CheckRequestSchema,
  response: CheckResponseSchema,
})

export const postV2ServicesServiceNameReportHandler = defineHandler({
  param: z.object({ serviceName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportRequestSchema,
  response: ReportResponseSchema,
})
