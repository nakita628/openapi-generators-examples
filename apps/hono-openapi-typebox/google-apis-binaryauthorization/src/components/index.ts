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

export const AdmissionRuleSchema = Type.Object(
  {
    enforcementMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENFORCEMENT_MODE_UNSPECIFIED'),
          Type.Literal('ENFORCED_BLOCK_AND_AUDIT_LOG'),
          Type.Literal('DRYRUN_AUDIT_LOG_ONLY'),
        ],
        {
          description: 'Required. The action when a pod creation is denied by the admission rule.',
        },
      ),
    ),
    evaluationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVALUATION_MODE_UNSPECIFIED'),
          Type.Literal('ALWAYS_ALLOW'),
          Type.Literal('REQUIRE_ATTESTATION'),
          Type.Literal('ALWAYS_DENY'),
        ],
        { description: 'Required. How this admission rule will be evaluated.' },
      ),
    ),
    requireAttestationsBy: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The resource names of the attestors that must attest to a container image, in the format `projects/*/attestors/*`. Each attestor must exist before a policy can reference it. To add an attestor to a policy the principal issuing the policy change request must be able to read the attestor resource. Note: this field must be non-empty when the evaluation_mode field specifies REQUIRE_ATTESTATION, otherwise it must be empty.',
      }),
    ),
  },
  {
    ref: 'AdmissionRule',
    description:
      'An admission rule specifies either that all container images used in a pod creation request must be attested to by one or more attestors, that all pod creations will be allowed, or that all pod creations will be denied. Images matching an admission allowlist pattern are exempted from admission rules and will never block a pod creation.',
  },
)

export type AdmissionRule = Static<typeof AdmissionRuleSchema>

export const AdmissionWhitelistPatternSchema = Type.Object(
  {
    namePattern: Type.Optional(
      Type.String({
        description:
          'An image name pattern to allowlist, in the form `registry/path/to/image`. This supports a trailing `*` as a wildcard, but this is allowed only in text after the `registry/` part. `*` wildcard does not match `/`, i.e., `gcr.io/nginx*` matches `gcr.io/nginx@latest`, but it does not match `gcr.io/nginx/image`. This also supports a trailing `**` wildcard which matches subdirectories, i.e., `gcr.io/nginx**` matches `gcr.io/nginx/image`.',
      }),
    ),
  },
  {
    ref: 'AdmissionWhitelistPattern',
    description: 'An admission allowlist pattern exempts images from checks by admission rules.',
  },
)

export type AdmissionWhitelistPattern = Static<typeof AdmissionWhitelistPatternSchema>

export const JwtSchema = Type.Object(
  {
    compactJwt: Type.Optional(
      Type.String({
        description:
          'The compact encoding of a JWS, which is always three base64 encoded strings joined by periods. For details, see: https://tools.ietf.org/html/rfc7515.html#section-3.1',
      }),
    ),
  },
  { ref: 'Jwt' },
)

export type Jwt = Static<typeof JwtSchema>

export const SignatureSchema = Type.Object(
  {
    publicKeyId: Type.Optional(
      Type.String({
        description:
          'The identifier for the public key that verifies this signature. * The `public_key_id` is required. * The `public_key_id` SHOULD be an RFC3986 conformant URI. * When possible, the `public_key_id` SHOULD be an immutable reference, such as a cryptographic digest. Examples of valid `public_key_id`s: OpenPGP V4 public key fingerprint: * "openpgp4fpr:74FAF3B861BDA0870C7B6DEF607E48D2A663AEEA" See https://www.iana.org/assignments/uri-schemes/prov/openpgp4fpr for more details on this scheme. RFC6920 digest-named SubjectPublicKeyInfo (digest of the DER serialization): * "ni:///sha-256;cD9o9Cq6LG3jD0iKXqEi_vdjJGecm_iXkbqVoScViaU" * "nih:///sha-256;703f68f42aba2c6de30f488a5ea122fef76324679c9bf89791ba95a1271589a5"',
      }),
    ),
    signature: Type.Optional(
      Type.String({
        description:
          'The content of the signature, an opaque bytestring. The payload that this signature verifies MUST be unambiguously provided with the Signature during verification. A wrapper message might provide the payload explicitly. Alternatively, a message might have a canonical serialization that can always be unambiguously computed to derive the payload.',
      }),
    ),
  },
  {
    ref: 'Signature',
    description:
      'Verifiers (e.g. Kritis implementations) MUST verify signatures with respect to the trust anchors defined in policy (e.g. a Kritis policy). Typically this means that the verifier has been configured with a map from `public_key_id` to public key material (and any required parameters, e.g. signing algorithm). In particular, verification implementations MUST NOT treat the signature `public_key_id` as anything more than a key lookup hint. The `public_key_id` DOES NOT validate or authenticate a public key; it only provides a mechanism for quickly selecting a public key ALREADY CONFIGURED on the verifier through a trusted channel. Verification implementations MUST reject signatures in any of the following circumstances: * The `public_key_id` is not recognized by the verifier. * The public key that `public_key_id` refers to does not verify the signature with respect to the payload. The `signature` contents SHOULD NOT be "attached" (where the payload is included with the serialized `signature` bytes). Verifiers MUST ignore any "attached" payload and only verify signatures with respect to explicitly provided payload (e.g. a `payload` field on the proto message that holds this Signature, or the canonical serialization of the proto message that holds this signature).',
  },
)

export type Signature = Static<typeof SignatureSchema>

export const AttestationOccurrenceSchema = Type.Object(
  {
    jwts: Type.Optional(
      Type.Array(JwtSchema, {
        description:
          'One or more JWTs encoding a self-contained attestation. Each JWT encodes the payload that it verifies within the JWT itself. Verifier implementation SHOULD ignore the `serialized_payload` field when verifying these JWTs. If only JWTs are present on this AttestationOccurrence, then the `serialized_payload` SHOULD be left empty. Each JWT SHOULD encode a claim specific to the `resource_uri` of this Occurrence, but this is not validated by Grafeas metadata API implementations. The JWT itself is opaque to Grafeas.',
      }),
    ),
    serializedPayload: Type.Optional(
      Type.String({
        description:
          'Required. The serialized payload that is verified by one or more `signatures`.',
      }),
    ),
    signatures: Type.Optional(
      Type.Array(SignatureSchema, {
        description:
          'One or more signatures over `serialized_payload`. Verifier implementations should consider this attestation message verified if at least one `signature` verifies `serialized_payload`. See `Signature` in common.proto for more details on signature structure and verification.',
      }),
    ),
  },
  {
    ref: 'AttestationOccurrence',
    description:
      'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for lookup (how to find this attestation if you already know the authority and artifact to be verified) and intent (for which authority this attestation was intended to sign.',
  },
)

export type AttestationOccurrence = Static<typeof AttestationOccurrenceSchema>

export const PkixPublicKeySchema = Type.Object(
  {
    publicKeyPem: Type.Optional(
      Type.String({
        description:
          'A PEM-encoded public key, as described in https://tools.ietf.org/html/rfc7468#section-13',
      }),
    ),
    signatureAlgorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('SIGNATURE_ALGORITHM_UNSPECIFIED'),
          Type.Literal('RSA_PSS_2048_SHA256'),
          Type.Literal('RSA_SIGN_PSS_2048_SHA256'),
          Type.Literal('RSA_PSS_3072_SHA256'),
          Type.Literal('RSA_SIGN_PSS_3072_SHA256'),
          Type.Literal('RSA_PSS_4096_SHA256'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA256'),
          Type.Literal('RSA_PSS_4096_SHA512'),
          Type.Literal('RSA_SIGN_PSS_4096_SHA512'),
          Type.Literal('RSA_SIGN_PKCS1_2048_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_3072_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA256'),
          Type.Literal('RSA_SIGN_PKCS1_4096_SHA512'),
          Type.Literal('ECDSA_P256_SHA256'),
          Type.Literal('EC_SIGN_P256_SHA256'),
          Type.Literal('ECDSA_P384_SHA384'),
          Type.Literal('EC_SIGN_P384_SHA384'),
          Type.Literal('ECDSA_P521_SHA512'),
          Type.Literal('EC_SIGN_P521_SHA512'),
        ],
        {
          description:
            'The signature algorithm used to verify a message against a signature using this key. These signature algorithm must match the structure and any object identifiers encoded in `public_key_pem` (i.e. this algorithm must match that of the public key).',
        },
      ),
    ),
  },
  {
    ref: 'PkixPublicKey',
    description:
      'A public key in the PkixPublicKey format (see https://tools.ietf.org/html/rfc5280#section-4.1.2.7 for details). Public keys of this type are typically textually encoded using the PEM format.',
  },
)

export type PkixPublicKey = Static<typeof PkixPublicKeySchema>

export const AttestorPublicKeySchema = Type.Object(
  {
    asciiArmoredPgpPublicKey: Type.Optional(
      Type.String({
        description:
          'ASCII-armored representation of a PGP public key, as the entire output by the command `gpg --export --armor foo@example.com` (either LF or CRLF line endings). When using this field, `id` should be left blank. The BinAuthz API handlers will calculate the ID and fill it in automatically. BinAuthz computes this ID as the OpenPGP RFC4880 V4 fingerprint, represented as upper-case hex. If `id` is provided by the caller, it will be overwritten by the API-calculated ID.',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'Optional. A descriptive comment. This field may be updated.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of this public key. Signatures verified by BinAuthz must include the ID of the public key that can be used to verify them, and that ID must match the contents of this field exactly. Additional restrictions on this field can be imposed based on which public key type is encapsulated. See the documentation on `public_key` cases below for details.',
      }),
    ),
    pkixPublicKey: Type.Optional(PkixPublicKeySchema),
  },
  {
    ref: 'AttestorPublicKey',
    description:
      'An attestor public key that will be used to verify attestations signed by this attestor.',
  },
)

export type AttestorPublicKey = Static<typeof AttestorPublicKeySchema>

export const UserOwnedDrydockNoteSchema = Type.Object(
  {
    delegationServiceAccountEmail: Type.Optional(
      Type.String({
        description:
          'Output only. This field will contain the service account email address that this Attestor will use as the principal when querying Container Analysis. Attestor administrators must grant this service account the IAM role needed to read attestations from the note_reference in Container Analysis (`containeranalysis.notes.occurrences.viewer`). This email address is fixed for the lifetime of the Attestor, but callers should not make any other assumptions about the service account email; future versions may use an email based on a different naming pattern.',
        readOnly: true,
      }),
    ),
    noteReference: Type.Optional(
      Type.String({
        description:
          'Required. The Drydock resource name of a ATTESTATION_AUTHORITY Note, created by the user, in the format: `projects/*/notes/*` (or the legacy `providers/*/notes/*`). This field may not be updated. An attestation by this attestor is stored as a Drydock ATTESTATION_AUTHORITY Occurrence that names a container image and that links to this Note. Drydock is an external dependency.',
      }),
    ),
    publicKeys: Type.Optional(
      Type.Array(AttestorPublicKeySchema, {
        description:
          'Optional. Public keys that verify attestations signed by this attestor. This field may be updated. If this field is non-empty, one of the specified public keys must verify that an attestation was signed by this attestor for the image specified in the admission request. If this field is empty, this attestor always returns that no valid attestations exist.',
      }),
    ),
  },
  {
    ref: 'UserOwnedDrydockNote',
    description:
      'An user owned drydock note references a Drydock ATTESTATION_AUTHORITY Note created by the user.',
  },
)

export type UserOwnedDrydockNote = Static<typeof UserOwnedDrydockNoteSchema>

export const AttestorSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. A descriptive comment. This field may be updated. The field may be displayed in chooser dialogs.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. A checksum, returned by the server, that can be sent on update requests to ensure the attestor has an up-to-date value before attempting to update it. See https://google.aip.dev/154.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name, in the format: `projects/*/attestors/*`. This field may not be updated.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the attestor was last updated.',
        readOnly: true,
      }),
    ),
    userOwnedDrydockNote: Type.Optional(UserOwnedDrydockNoteSchema),
  },
  {
    ref: 'Attestor',
    description:
      'An attestor that attests to container image artifacts. An existing attestor cannot be modified except where indicated.',
  },
)

export type Attestor = Static<typeof AttestorSchema>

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

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const IamPolicySchema = Type.Object(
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
    ref: 'IamPolicy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type IamPolicy = Static<typeof IamPolicySchema>

export const ListAttestorsResponseSchema = Type.Object(
  {
    attestors: Type.Optional(Type.Array(AttestorSchema, { description: 'The list of attestors.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListAttestorsRequest.page_token field in the subsequent call to the `ListAttestors` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListAttestorsResponse',
    description: 'Response message for BinauthzManagementService.ListAttestors.',
  },
)

export type ListAttestorsResponse = Static<typeof ListAttestorsResponseSchema>

export const PolicySchema = Type.Object(
  {
    admissionWhitelistPatterns: Type.Optional(
      Type.Array(AdmissionWhitelistPatternSchema, {
        description:
          'Optional. Admission policy allowlisting. A matching admission request will always be permitted. This feature is typically used to exclude Google or third-party infrastructure images from Binary Authorization policies.',
      }),
    ),
    clusterAdmissionRules: Type.Optional(
      Type.Record(Type.String(), AdmissionRuleSchema, {
        description:
          'Optional. Per-cluster admission rules. Cluster spec format: `location.clusterId`. There can be at most one admission rule per cluster spec. A `location` is either a compute zone (e.g. us-central1-a) or a region (e.g. us-central1). For `clusterId` syntax restrictions see https://cloud.google.com/container-engine/reference/rest/v1/projects.zones.clusters.',
      }),
    ),
    defaultAdmissionRule: Type.Optional(AdmissionRuleSchema),
    description: Type.Optional(Type.String({ description: 'Optional. A descriptive comment.' })),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. A checksum, returned by the server, that can be sent on update requests to ensure the policy has an up-to-date value before attempting to update it. See https://google.aip.dev/154.',
      }),
    ),
    globalPolicyEvaluationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('GLOBAL_POLICY_EVALUATION_MODE_UNSPECIFIED'),
          Type.Literal('ENABLE'),
          Type.Literal('DISABLE'),
        ],
        {
          description:
            'Optional. Controls the evaluation of a Google-maintained global admission policy for common system-level images. Images not covered by the global policy will be subject to the project admission policy. This setting has no effect when specified inside a global admission policy.',
        },
      ),
    ),
    istioServiceIdentityAdmissionRules: Type.Optional(
      Type.Record(Type.String(), AdmissionRuleSchema, {
        description:
          'Optional. Per-istio-service-identity admission rules. Istio service identity spec format: `spiffe:///ns//sa/` or `/ns//sa/` e.g. `spiffe://example.com/ns/test-ns/sa/default`',
      }),
    ),
    kubernetesNamespaceAdmissionRules: Type.Optional(
      Type.Record(Type.String(), AdmissionRuleSchema, {
        description:
          'Optional. Per-kubernetes-namespace admission rules. K8s namespace spec format: `[a-z.-]+`, e.g. `some-namespace`',
      }),
    ),
    kubernetesServiceAccountAdmissionRules: Type.Optional(
      Type.Record(Type.String(), AdmissionRuleSchema, {
        description:
          'Optional. Per-kubernetes-service-account admission rules. Service account spec format: `namespace:serviceaccount`. e.g. `test-ns:default`',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name, in the format `projects/*/policy`. There is at most one policy per project.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the policy was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Policy', description: 'A policy for Binary Authorization.' },
)

export type Policy = Static<typeof PolicySchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(IamPolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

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

export const ValidateAttestationOccurrenceRequestSchema = Type.Object(
  {
    attestation: Type.Optional(AttestationOccurrenceSchema),
    occurrenceNote: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the Note to which the containing Occurrence is associated.',
      }),
    ),
    occurrenceResourceUri: Type.Optional(
      Type.String({
        description:
          'Required. The URI of the artifact (e.g. container image) that is the subject of the containing Occurrence.',
      }),
    ),
  },
  {
    ref: 'ValidateAttestationOccurrenceRequest',
    description: 'Request message for ValidationHelperV1.ValidateAttestationOccurrence.',
  },
)

export type ValidateAttestationOccurrenceRequest = Static<
  typeof ValidateAttestationOccurrenceRequestSchema
>

export const ValidateAttestationOccurrenceResponseSchema = Type.Object(
  {
    denialReason: Type.Optional(
      Type.String({
        description: "The reason for denial if the Attestation couldn't be validated.",
      }),
    ),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESULT_UNSPECIFIED'),
          Type.Literal('VERIFIED'),
          Type.Literal('ATTESTATION_NOT_VERIFIABLE'),
        ],
        { description: 'The result of the Attestation validation.' },
      ),
    ),
  },
  {
    ref: 'ValidateAttestationOccurrenceResponse',
    description: 'Response message for ValidationHelperV1.ValidateAttestationOccurrence.',
  },
)

export type ValidateAttestationOccurrenceResponse = Static<
  typeof ValidateAttestationOccurrenceResponseSchema
>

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
