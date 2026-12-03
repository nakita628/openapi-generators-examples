import { t } from 'elysia'

export const AliasContextSchema = t.Object(
  {
    kind: t.Optional(
      t.UnionEnum(['KIND_UNSPECIFIED', 'FIXED', 'MOVABLE', 'OTHER'], {
        description: 'The alias kind.',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ description: 'The alias name.' })),
  },
  { description: 'An alias to a repo revision.' },
)

export const AnalysisCompletedSchema = t.Object(
  { analysisType: t.Optional(t.Array(t.String())) },
  {
    description:
      'Indicates which analysis completed successfully. Multiple types of analysis can be performed on a single resource.',
  },
)

export const ArtifactSchema = t.Object(
  {
    checksum: t.Optional(
      t.String({
        description:
          'Hash or checksum value of a binary, or Docker Registry 2.0 digest of a container.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Artifact ID, if any; for container images, this will be a URL by digest like `gcr.io/projectID/imagename@sha256:123456`.',
      }),
    ),
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'Related artifact names. This may be the path to a binary or jar file, or in the case of a container build, the name used to push the container image to Google Container Registry, as presented to `docker push`. Note that a single Artifact ID can have multiple names, for example if two tags are applied to one image.',
      }),
    ),
  },
  { description: 'Artifact describes a build product.' },
)

export const ArtifactHashesSchema = t.Object(
  { sha256: t.Optional(t.String()) },
  { description: 'Defines a hash object for use in Materials and Products.' },
)

export const ArtifactRuleSchema = t.Object(
  { artifactRule: t.Optional(t.Array(t.String())) },
  { description: 'Defines an object to declare an in-toto artifact rule' },
)

export const JustificationSchema = t.Object(
  {
    details: t.Optional(
      t.String({ description: 'Additional details on why this justification was chosen.' }),
    ),
    justificationType: t.Optional(
      t.UnionEnum(
        [
          'JUSTIFICATION_TYPE_UNSPECIFIED',
          'COMPONENT_NOT_PRESENT',
          'VULNERABLE_CODE_NOT_PRESENT',
          'VULNERABLE_CODE_NOT_IN_EXECUTE_PATH',
          'VULNERABLE_CODE_CANNOT_BE_CONTROLLED_BY_ADVERSARY',
          'INLINE_MITIGATIONS_ALREADY_EXIST',
        ],
        { description: 'The justification type for this vulnerability.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
  },
)

export const RelatedUrlSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Label to describe usage of the URL.' })),
    url: t.Optional(t.String({ description: 'Specific URL associated with the resource.' })),
  },
  { description: 'Metadata for any related URL information.' },
)

export const RemediationSchema = t.Object(
  {
    details: t.Optional(
      t.String({
        description: 'Contains a comprehensive human-readable discussion of the remediation.',
      }),
    ),
    remediationType: t.Optional(
      t.UnionEnum(
        [
          'REMEDIATION_TYPE_UNSPECIFIED',
          'MITIGATION',
          'NO_FIX_PLANNED',
          'NONE_AVAILABLE',
          'VENDOR_FIX',
          'WORKAROUND',
        ],
        { description: 'The type of remediation that can be applied.', default: undefined },
      ),
    ),
    remediationUri: t.Optional(RelatedUrlSchema),
  },
  { description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.' },
)

export const AssessmentSchema = t.Object(
  {
    cve: t.Optional(
      t.String({
        description:
          'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
      }),
    ),
    impacts: t.Optional(
      t.Array(t.String(), {
        description:
          'Contains information about the impact of this vulnerability, this will change with time.',
      }),
    ),
    justification: t.Optional(JustificationSchema),
    longDescription: t.Optional(t.String({ description: 'A detailed description of this Vex.' })),
    relatedUris: t.Optional(
      t.Array(RelatedUrlSchema, {
        description:
          'Holds a list of references associated with this vulnerability item and assessment. These uris have additional information about the vulnerability and the assessment itself. E.g. Link to a document which details how this assessment concluded the state of this vulnerability.',
      }),
    ),
    remediations: t.Optional(
      t.Array(RemediationSchema, {
        description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
      }),
    ),
    shortDescription: t.Optional(
      t.String({ description: 'A one sentence description of this Vex.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'AFFECTED', 'NOT_AFFECTED', 'FIXED', 'UNDER_INVESTIGATION'],
        { description: 'Provides the state of this Vulnerability assessment.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Assessment provides all information that is related to a single vulnerability for this product.',
  },
)

export const SignatureSchema = t.Object(
  {
    publicKeyId: t.Optional(
      t.String({
        description:
          'The identifier for the public key that verifies this signature. * The `public_key_id` is required. * The `public_key_id` SHOULD be an RFC3986 conformant URI. * When possible, the `public_key_id` SHOULD be an immutable reference, such as a cryptographic digest. Examples of valid `public_key_id`s: OpenPGP V4 public key fingerprint: * "openpgp4fpr:74FAF3B861BDA0870C7B6DEF607E48D2A663AEEA" See https://www.iana.org/assignments/uri-schemes/prov/openpgp4fpr for more details on this scheme. RFC6920 digest-named SubjectPublicKeyInfo (digest of the DER serialization): * "ni:///sha-256;cD9o9Cq6LG3jD0iKXqEi_vdjJGecm_iXkbqVoScViaU" * "nih:///sha-256;703f68f42aba2c6de30f488a5ea122fef76324679c9bf89791ba95a1271589a5"',
      }),
    ),
    signature: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The content of the signature, an opaque bytestring. The payload that this signature verifies MUST be unambiguously provided with the Signature during verification. A wrapper message might provide the payload explicitly. Alternatively, a message might have a canonical serialization that can always be unambiguously computed to derive the payload.',
      }),
    ),
  },
  {
    description:
      'Verifiers (e.g. Kritis implementations) MUST verify signatures with respect to the trust anchors defined in policy (e.g. a Kritis policy). Typically this means that the verifier has been configured with a map from `public_key_id` to public key material (and any required parameters, e.g. signing algorithm). In particular, verification implementations MUST NOT treat the signature `public_key_id` as anything more than a key lookup hint. The `public_key_id` DOES NOT validate or authenticate a public key; it only provides a mechanism for quickly selecting a public key ALREADY CONFIGURED on the verifier through a trusted channel. Verification implementations MUST reject signatures in any of the following circumstances: * The `public_key_id` is not recognized by the verifier. * The public key that `public_key_id` refers to does not verify the signature with respect to the payload. The `signature` contents SHOULD NOT be "attached" (where the payload is included with the serialized `signature` bytes). Verifiers MUST ignore any "attached" payload and only verify signatures with respect to explicitly provided payload (e.g. a `payload` field on the proto message that holds this Signature, or the canonical serialization of the proto message that holds this signature).',
  },
)

export const GenericSignedAttestationSchema = t.Object(
  {
    contentType: t.Optional(
      t.UnionEnum(['CONTENT_TYPE_UNSPECIFIED', 'SIMPLE_SIGNING_JSON'], {
        description:
          'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
        default: undefined,
      }),
    ),
    serializedPayload: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The serialized payload that is verified by one or more `signatures`. The encoding and semantic meaning of this payload must match what is set in `content_type`.',
      }),
    ),
    signatures: t.Optional(
      t.Array(SignatureSchema, {
        description:
          'One or more signatures over `serialized_payload`. Verifier implementations should consider this attestation message verified if at least one `signature` verifies `serialized_payload`. See `Signature` in common.proto for more details on signature structure and verification.',
      }),
    ),
  },
  {
    description:
      'An attestation wrapper that uses the Grafeas `Signature` message. This attestation must define the `serialized_payload` that the `signatures` verify and any metadata necessary to interpret that plaintext. The signatures should always be over the `serialized_payload` bytestring.',
  },
)

export const PgpSignedAttestationSchema = t.Object(
  {
    contentType: t.Optional(
      t.UnionEnum(['CONTENT_TYPE_UNSPECIFIED', 'SIMPLE_SIGNING_JSON'], {
        description:
          'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
        default: undefined,
      }),
    ),
    pgpKeyId: t.Optional(
      t.String({
        description:
          'The cryptographic fingerprint of the key used to generate the signature, as output by, e.g. `gpg --list-keys`. This should be the version 4, full 160-bit fingerprint, expressed as a 40 character hexadecimal string. See https://tools.ietf.org/html/rfc4880#section-12.2 for details. Implementations may choose to acknowledge "LONG", "SHORT", or other abbreviated key IDs, but only the full fingerprint is guaranteed to work. In gpg, the full fingerprint can be retrieved from the `fpr` field returned when calling --list-keys with --with-colons. For example: ``` gpg --with-colons --with-fingerprint --force-v4-certs \\ --list-keys attester@example.com tru::1:1513631572:0:3:1:5 pub:...... fpr:::::::::24FF6481B76AC91E66A00AC657A93A81EF3AE6FB: ``` Above, the fingerprint is `24FF6481B76AC91E66A00AC657A93A81EF3AE6FB`.',
      }),
    ),
    signature: t.Optional(
      t.String({
        description:
          'Required. The raw content of the signature, as output by GNU Privacy Guard (GPG) or equivalent. Since this message only supports attached signatures, the payload that was signed must be attached. While the signature format supported is dependent on the verification implementation, currently only ASCII-armored (`--armor` to gpg), non-clearsigned (`--sign` rather than `--clearsign` to gpg) are supported. Concretely, `gpg --sign --armor --output=signature.gpg payload.json` will create the signature content expected in this field in `signature.gpg` for the `payload.json` attestation payload.',
      }),
    ),
  },
  {
    description:
      'An attestation wrapper with a PGP-compatible signature. This message only supports `ATTACHED` signatures, where the payload that is signed is included alongside the signature itself in the same file.',
  },
)

export const AttestationSchema = t.Object(
  {
    genericSignedAttestation: t.Optional(GenericSignedAttestationSchema),
    pgpSignedAttestation: t.Optional(PgpSignedAttestationSchema),
  },
  {
    description:
      'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for look-up (how to find this attestation if you already know the authority and artifact to be verified) and intent (which authority was this attestation intended to sign for).',
  },
)

export const HintSchema = t.Object(
  {
    humanReadableName: t.Optional(
      t.String({
        description:
          'Required. The human readable name of this attestation authority, for example "qa".',
      }),
    ),
  },
  {
    description:
      'This submessage provides human-readable hints about the purpose of the authority. Because the name of a note acts as its resource reference, it is important to disambiguate the canonical name of the Note (which might be a UUID for security purposes) from "readable" names more suitable for debug output. Note that these hints should not be used to look up authorities in security sensitive contexts, such as when looking up attestations to verify.',
  },
)

export const AuthoritySchema = t.Object(
  { hint: t.Optional(HintSchema) },
  {
    description:
      'Note kind that represents a logical attestation "role" or "authority". For example, an organization might have one `Authority` for "QA" and one for "build". This note is intended to act strictly as a grouping mechanism for the attached occurrences (Attestations). This grouping mechanism also provides a security boundary, since IAM ACLs gate the ability for a principle to attach an occurrence to a given note. It also provides a single point of lookup to find all attached attestation occurrences, even if they don\'t all live in the same project.',
  },
)

export const FingerprintSchema = t.Object(
  {
    v1Name: t.Optional(
      t.String({
        description:
          "Required. The layer ID of the final layer in the Docker image's v1 representation.",
      }),
    ),
    v2Blob: t.Optional(
      t.Array(t.String(), {
        description: 'Required. The ordered list of v2 blobs that represent a given image.',
      }),
    ),
    v2Name: t.Optional(
      t.String({
        description:
          'Output only. The name of the image\'s v2 blobs computed via: [bottom] := v2_blobbottom := sha256(v2_blob[N] + " " + v2_name[N+1]) Only the name of the final blob is kept.',
      }),
    ),
  },
  { description: 'A set of properties that uniquely identify a given Docker image.' },
)

export const BasisSchema = t.Object(
  {
    fingerprint: t.Optional(FingerprintSchema),
    resourceUrl: t.Optional(
      t.String({
        description:
          'Required. Immutable. The resource_url for the resource representing the basis of associated occurrence images.',
      }),
    ),
  },
  {
    description:
      'Basis describes the base image portion (Note) of the DockerImage relationship. Linked occurrences are derived from this or an equivalent image via: FROM Or an equivalent reference, e.g. a tag of the resource_url.',
  },
)

export const BuildSignatureSchema = t.Object(
  {
    keyId: t.Optional(
      t.String({
        description:
          'An ID for the key used to sign. This could be either an ID for the key stored in `public_key` (such as the ID or fingerprint for a PGP key, or the CN for a cert), or a reference to an external key (such as a reference to a key in Cloud Key Management Service).',
      }),
    ),
    keyType: t.Optional(
      t.UnionEnum(['KEY_TYPE_UNSPECIFIED', 'PGP_ASCII_ARMORED', 'PKIX_PEM'], {
        description:
          'The type of the key, either stored in `public_key` or referenced in `key_id`.',
        default: undefined,
      }),
    ),
    publicKey: t.Optional(
      t.String({
        description:
          'Public key of the builder which can be used to verify that the related findings are valid and unchanged. If `key_type` is empty, this defaults to PEM encoded public keys. This field may be empty if `key_id` references an external key. For Cloud Build based signatures, this is a PEM encoded public key. To verify the Cloud Build signature, place the contents of this field into a file (public.pem). The signature field is base64-decoded into its binary representation in signature.bin, and the provenance bytes from `BuildDetails` are base64-decoded into a binary representation in signed.bin. OpenSSL can then verify the signature: `openssl sha256 -verify public.pem -signature signature.bin signed.bin`',
      }),
    ),
    signature: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. Signature of the related `BuildProvenance`. In JSON, this is base-64 encoded.',
      }),
    ),
  },
  { description: 'Message encapsulating the signature of the verified build.' },
)

export const BuildSchema = t.Object(
  {
    builderVersion: t.Optional(
      t.String({
        description: 'Required. Immutable. Version of the builder which produced this build.',
      }),
    ),
    signature: t.Optional(BuildSignatureSchema),
  },
  {
    description:
      "Note holding the version of the provider's builder and the signature of the provenance message in the build details occurrence.",
  },
)

export const DeployableSchema = t.Object(
  {
    resourceUri: t.Optional(
      t.Array(t.String(), {
        description: 'Required. Resource URI for the artifact being deployed.',
      }),
    ),
  },
  { description: 'An artifact that can be deployed in some runtime.' },
)

export const DiscoverySchema = t.Object(
  {
    analysisKind: t.Optional(
      t.UnionEnum(
        [
          'NOTE_KIND_UNSPECIFIED',
          'VULNERABILITY',
          'BUILD',
          'IMAGE',
          'PACKAGE',
          'DEPLOYMENT',
          'DISCOVERY',
          'ATTESTATION',
          'INTOTO',
          'SBOM',
          'SPDX_PACKAGE',
          'SPDX_FILE',
          'SPDX_RELATIONSHIP',
          'VULNERABILITY_ASSESSMENT',
          'SBOM_REFERENCE',
        ],
        {
          description:
            'Required. Immutable. The kind of analysis that is handled by this discovery.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "A note that indicates a type of analysis a provider would perform. This note exists in a provider's project. A `Discovery` occurrence is created in a consumer's project at the start of analysis.",
  },
)

export const SigningKeySchema = t.Object(
  {
    keyId: t.Optional(t.String({ description: 'key_id is an identifier for the signing key.' })),
    keyScheme: t.Optional(
      t.String({
        description:
          'This field contains the corresponding signature scheme. Eg: "rsassa-pss-sha256".',
      }),
    ),
    keyType: t.Optional(
      t.String({
        description:
          'This field identifies the specific signing method. Eg: "rsa", "ed25519", and "ecdsa".',
      }),
    ),
    publicKeyValue: t.Optional(
      t.String({ description: 'This field contains the actual public key.' }),
    ),
  },
  {
    description:
      'This defines the format used to record keys used in the software supply chain. An in-toto link is attested using one or more keys defined in the in-toto layout. An example of this is: { "key_id": "776a00e29f3559e0141b3b096f696abc6cfb0c657ab40f441132b345b0...", "key_type": "rsa", "public_key_value": "-----BEGIN PUBLIC KEY-----\\nMIIBojANBgkqhkiG9w0B...", "key_scheme": "rsassa-pss-sha256" } The format for in-toto\'s key definition can be found in section 4.2 of the in-toto specification.',
  },
)

export const InTotoSchema = t.Object(
  {
    expectedCommand: t.Optional(
      t.Array(t.String(), {
        description: 'This field contains the expected command used to perform the step.',
      }),
    ),
    expectedMaterials: t.Optional(
      t.Array(ArtifactRuleSchema, {
        description:
          'The following fields contain in-toto artifact rules identifying the artifacts that enter this supply chain step, and exit the supply chain step, i.e. materials and products of the step.',
      }),
    ),
    expectedProducts: t.Optional(t.Array(ArtifactRuleSchema)),
    signingKeys: t.Optional(
      t.Array(SigningKeySchema, {
        description:
          'This field contains the public keys that can be used to verify the signatures on the step metadata.',
      }),
    ),
    stepName: t.Optional(
      t.String({ description: 'This field identifies the name of the step in the supply chain.' }),
    ),
    threshold: t.Optional(
      t.String({
        description:
          "This field contains a value that indicates the minimum number of keys that need to be used to sign the step's in-toto link.",
      }),
    ),
  },
  {
    description:
      'This contains the fields corresponding to the definition of a software supply chain step in an in-toto layout. This information goes into a Grafeas note.',
  },
)

export const DigestSchema = t.Object(
  {
    algo: t.Optional(t.String({ description: '`SHA1`, `SHA512` etc.' })),
    digestBytes: t.Optional(t.String({ format: 'byte', description: 'Value of the digest.' })),
  },
  { description: 'Digest information.' },
)

export const VersionSchema = t.Object(
  {
    epoch: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Used to correct mistakes in the version numbering scheme.',
      }),
    ),
    inclusive: t.Optional(
      t.Boolean({
        description:
          'Whether this version is specifying part of an inclusive range. Grafeas does not have the capability to specify version ranges; instead we have fields that specify start version and end versions. At times this is insufficient - we also need to specify whether the version is included in the range or is excluded from the range. This boolean is expected to be set to true when the version is included in a range.',
      }),
    ),
    kind: t.Optional(
      t.UnionEnum(['VERSION_KIND_UNSPECIFIED', 'NORMAL', 'MINIMUM', 'MAXIMUM'], {
        description:
          'Required. Distinguishes between sentinel MIN/MAX versions and normal versions.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required only when version kind is NORMAL. The main part of the version name.',
      }),
    ),
    revision: t.Optional(
      t.String({ description: 'The iteration of the package build from the above version.' }),
    ),
  },
  { description: 'Version contains structured information about the version of a package.' },
)

export const DistributionSchema = t.Object(
  {
    architecture: t.Optional(
      t.UnionEnum(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64'], {
        description:
          'The CPU architecture for which packages in this distribution channel were built.',
        default: undefined,
      }),
    ),
    cpeUri: t.Optional(
      t.String({
        description:
          'Required. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'The distribution channel-specific description of this package.' }),
    ),
    latestVersion: t.Optional(VersionSchema),
    maintainer: t.Optional(
      t.String({ description: 'A freeform string denoting the maintainer of this package.' }),
    ),
    url: t.Optional(
      t.String({ description: 'The distribution channel-specific homepage for this package.' }),
    ),
  },
  {
    description:
      "This represents a particular channel of distribution for a given package. E.g., Debian's jessie-backports dpkg mirror.",
  },
)

export const LicenseSchema = t.Object(
  {
    comments: t.Optional(t.String({ description: 'Comments' })),
    expression: t.Optional(
      t.String({
        description:
          'Often a single license can be used to represent the licensing terms. Sometimes it is necessary to include a choice of one or more licenses or some combination of license identifiers. Examples: "LGPL-2.1-only OR MIT", "LGPL-2.1-only AND MIT", "GPL-2.0-or-later WITH Bison-exception-2.2".',
      }),
    ),
  },
  { description: 'License information.' },
)

export const PackageSchema = t.Object(
  {
    architecture: t.Optional(
      t.UnionEnum(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64'], {
        description:
          'The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
        default: undefined,
      }),
    ),
    cpeUri: t.Optional(
      t.String({
        description:
          'The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of this package.' })),
    digest: t.Optional(
      t.Array(DigestSchema, {
        description:
          'Hash value, typically a file digest, that allows unique identification a specific package.',
      }),
    ),
    distribution: t.Optional(
      t.Array(DistributionSchema, {
        description: 'The various channels by which a package is distributed.',
      }),
    ),
    license: t.Optional(LicenseSchema),
    maintainer: t.Optional(
      t.String({ description: 'A freeform text denoting the maintainer of this package.' }),
    ),
    name: t.Optional(t.String({ description: 'Required. Immutable. The name of the package.' })),
    packageType: t.Optional(
      t.String({
        description:
          'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
      }),
    ),
    url: t.Optional(t.String({ description: 'The homepage for this package.' })),
    version: t.Optional(VersionSchema),
  },
  { description: 'Package represents a particular package version.' },
)

export const DocumentNoteSchema = t.Object(
  {
    dataLicence: t.Optional(
      t.String({
        description:
          'Compliance with the SPDX specification includes populating the SPDX fields therein with data related to such fields ("SPDX-Metadata")',
      }),
    ),
    spdxVersion: t.Optional(
      t.String({
        description:
          'Provide a reference number that can be used to understand how to parse and interpret the rest of the file',
      }),
    ),
  },
  {
    description:
      'DocumentNote represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
  },
)

export const SBOMReferenceNoteSchema = t.Object(
  {
    format: t.Optional(
      t.String({ description: 'The format that SBOM takes. E.g. may be spdx, cyclonedx, etc...' }),
    ),
    version: t.Optional(
      t.String({
        description:
          'The version of the format that the SBOM takes. E.g. if the format is spdx, the version may be 2.3.',
      }),
    ),
  },
  { description: 'The note representing an SBOM reference.' },
)

export const FileNoteSchema = t.Object(
  {
    checksum: t.Optional(
      t.Array(t.String(), {
        description:
          'Provide a unique identifier to match analysis information on each specific file in a package',
      }),
    ),
    fileType: t.Optional(
      t.UnionEnum(
        [
          'FILE_TYPE_UNSPECIFIED',
          'SOURCE',
          'BINARY',
          'ARCHIVE',
          'APPLICATION',
          'AUDIO',
          'IMAGE',
          'TEXT',
          'VIDEO',
          'DOCUMENTATION',
          'SPDX',
          'OTHER',
        ],
        {
          description: 'This field provides information about the type of file identified',
          default: undefined,
        },
      ),
    ),
    title: t.Optional(
      t.String({
        description:
          'Identify the full path and filename that corresponds to the file information in this section',
      }),
    ),
  },
  {
    description:
      'FileNote represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
  },
)

export const ExternalRefSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(
        ['CATEGORY_UNSPECIFIED', 'SECURITY', 'PACKAGE_MANAGER', 'PERSISTENT_ID', 'OTHER'],
        {
          description:
            'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
          default: undefined,
        },
      ),
    ),
    comment: t.Optional(
      t.String({
        description: 'Human-readable information about the purpose and target of the reference',
      }),
    ),
    locator: t.Optional(
      t.String({
        description:
          'The unique string with no spaces necessary to access the package-specific information, metadata, or content within the target location',
      }),
    ),
    type: t.Optional(
      t.String({ description: "Type of category (e.g. 'npm' for the PACKAGE_MANAGER category)" }),
    ),
  },
  {
    description:
      'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
  },
)

export const PackageInfoNoteSchema = t.Object(
  {
    analyzed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the file content of this package has been available for or subjected to analysis when creating the SPDX document',
      }),
    ),
    attribution: t.Optional(
      t.String({
        description:
          'A place for the SPDX data creator to record, at the package level, acknowledgements that may be needed to be communicated in some contexts',
      }),
    ),
    checksum: t.Optional(
      t.String({
        description:
          'Provide an independently reproducible mechanism that permits unique identification of a specific package that correlates to the data in this SPDX file',
      }),
    ),
    copyright: t.Optional(
      t.String({
        description: 'Identify the copyright holders of the package, as well as any dates present',
      }),
    ),
    detailedDescription: t.Optional(
      t.String({ description: 'A more detailed description of the package' }),
    ),
    downloadLocation: t.Optional(
      t.String({
        description:
          'This section identifies the download Universal Resource Locator (URL), or a specific location within a version control system (VCS) for the package at the time that the SPDX file was created',
      }),
    ),
    externalRefs: t.Optional(t.Array(ExternalRefSchema, { description: 'ExternalRef' })),
    filesLicenseInfo: t.Optional(
      t.Array(t.String(), {
        description:
          'Contain the license the SPDX file creator has concluded as governing the This field is to contain a list of all licenses found in the package. The relationship between licenses (i.e., conjunctive, disjunctive) is not specified in this field – it is simply a listing of all licenses found',
      }),
    ),
    homePage: t.Optional(
      t.String({
        description:
          "Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
      }),
    ),
    licenseDeclared: t.Optional(LicenseSchema),
    originator: t.Optional(
      t.String({
        description:
          'If the package identified in the SPDX file originated from a different person or organization than identified as Package Supplier, this field identifies from where or whom the package originally came',
      }),
    ),
    packageType: t.Optional(
      t.String({ description: 'The type of package: OS, MAVEN, GO, GO_STDLIB, etc.' }),
    ),
    summaryDescription: t.Optional(t.String({ description: 'A short description of the package' })),
    supplier: t.Optional(
      t.String({
        description:
          'Identify the actual distribution source for the package/directory identified in the SPDX file',
      }),
    ),
    title: t.Optional(
      t.String({
        description: 'Identify the full name of the package as given by the Package Originator',
      }),
    ),
    verificationCode: t.Optional(
      t.String({
        description:
          'This field provides an independently reproducible mechanism identifying specific contents of a package based on the actual files (except the SPDX file itself, if it is included in the package) that make up each package and that correlates to the data in this SPDX file',
      }),
    ),
    version: t.Optional(t.String({ description: 'Identify the version of the package' })),
  },
  {
    description:
      'PackageInfoNote represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
  },
)

export const RelationshipNoteSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'RELATIONSHIP_TYPE_UNSPECIFIED',
          'DESCRIBES',
          'DESCRIBED_BY',
          'CONTAINS',
          'CONTAINED_BY',
          'DEPENDS_ON',
          'DEPENDENCY_OF',
          'DEPENDENCY_MANIFEST_OF',
          'BUILD_DEPENDENCY_OF',
          'DEV_DEPENDENCY_OF',
          'OPTIONAL_DEPENDENCY_OF',
          'PROVIDED_DEPENDENCY_OF',
          'TEST_DEPENDENCY_OF',
          'RUNTIME_DEPENDENCY_OF',
          'EXAMPLE_OF',
          'GENERATES',
          'GENERATED_FROM',
          'ANCESTOR_OF',
          'DESCENDANT_OF',
          'VARIANT_OF',
          'DISTRIBUTION_ARTIFACT',
          'PATCH_FOR',
          'PATCH_APPLIED',
          'COPY_OF',
          'FILE_ADDED',
          'FILE_DELETED',
          'FILE_MODIFIED',
          'EXPANDED_FROM_ARCHIVE',
          'DYNAMIC_LINK',
          'STATIC_LINK',
          'DATA_FILE_OF',
          'TEST_CASE_OF',
          'BUILD_TOOL_OF',
          'DEV_TOOL_OF',
          'TEST_OF',
          'TEST_TOOL_OF',
          'DOCUMENTATION_OF',
          'OPTIONAL_COMPONENT_OF',
          'METAFILE_OF',
          'PACKAGE_OF',
          'AMENDS',
          'PREREQUISITE_FOR',
          'HAS_PREREQUISITE',
          'OTHER',
        ],
        {
          description: 'The type of relationship between the source and target SPDX elements',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'RelationshipNote represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
  },
)

export const CVSSSchema = t.Object(
  {
    attackComplexity: t.Optional(
      t.UnionEnum(
        [
          'ATTACK_COMPLEXITY_UNSPECIFIED',
          'ATTACK_COMPLEXITY_LOW',
          'ATTACK_COMPLEXITY_HIGH',
          'ATTACK_COMPLEXITY_MEDIUM',
        ],
        { description: 'Defined in CVSS v3, CVSS v2', default: undefined },
      ),
    ),
    attackVector: t.Optional(
      t.UnionEnum(
        [
          'ATTACK_VECTOR_UNSPECIFIED',
          'ATTACK_VECTOR_NETWORK',
          'ATTACK_VECTOR_ADJACENT',
          'ATTACK_VECTOR_LOCAL',
          'ATTACK_VECTOR_PHYSICAL',
        ],
        {
          description:
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. Defined in CVSS v3, CVSS v2',
          default: undefined,
        },
      ),
    ),
    authentication: t.Optional(
      t.UnionEnum(
        [
          'AUTHENTICATION_UNSPECIFIED',
          'AUTHENTICATION_MULTIPLE',
          'AUTHENTICATION_SINGLE',
          'AUTHENTICATION_NONE',
        ],
        { description: 'Defined in CVSS v2', default: undefined },
      ),
    ),
    availabilityImpact: t.Optional(
      t.UnionEnum(
        [
          'IMPACT_UNSPECIFIED',
          'IMPACT_HIGH',
          'IMPACT_LOW',
          'IMPACT_NONE',
          'IMPACT_PARTIAL',
          'IMPACT_COMPLETE',
        ],
        { description: 'Defined in CVSS v3, CVSS v2', default: undefined },
      ),
    ),
    baseScore: t.Optional(
      t.Number({
        format: 'float',
        description: 'The base score is a function of the base metric scores.',
      }),
    ),
    confidentialityImpact: t.Optional(
      t.UnionEnum(
        [
          'IMPACT_UNSPECIFIED',
          'IMPACT_HIGH',
          'IMPACT_LOW',
          'IMPACT_NONE',
          'IMPACT_PARTIAL',
          'IMPACT_COMPLETE',
        ],
        { description: 'Defined in CVSS v3, CVSS v2', default: undefined },
      ),
    ),
    exploitabilityScore: t.Optional(t.Number({ format: 'float' })),
    impactScore: t.Optional(t.Number({ format: 'float' })),
    integrityImpact: t.Optional(
      t.UnionEnum(
        [
          'IMPACT_UNSPECIFIED',
          'IMPACT_HIGH',
          'IMPACT_LOW',
          'IMPACT_NONE',
          'IMPACT_PARTIAL',
          'IMPACT_COMPLETE',
        ],
        { description: 'Defined in CVSS v3, CVSS v2', default: undefined },
      ),
    ),
    privilegesRequired: t.Optional(
      t.UnionEnum(
        [
          'PRIVILEGES_REQUIRED_UNSPECIFIED',
          'PRIVILEGES_REQUIRED_NONE',
          'PRIVILEGES_REQUIRED_LOW',
          'PRIVILEGES_REQUIRED_HIGH',
        ],
        { description: 'Defined in CVSS v3', default: undefined },
      ),
    ),
    scope: t.Optional(
      t.UnionEnum(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED'], {
        description: 'Defined in CVSS v3',
        default: undefined,
      }),
    ),
    userInteraction: t.Optional(
      t.UnionEnum(
        ['USER_INTERACTION_UNSPECIFIED', 'USER_INTERACTION_NONE', 'USER_INTERACTION_REQUIRED'],
        { description: 'Defined in CVSS v3', default: undefined },
      ),
    ),
  },
  {
    description:
      'Common Vulnerability Scoring System. This message is compatible with CVSS v2 and v3. For CVSS v2 details, see https://www.first.org/cvss/v2/guide CVSS v2 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v2-calculator For CVSS v3 details, see https://www.first.org/cvss/specification-document CVSS v3 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v3-calculator',
  },
)

export const CVSSv3Schema = t.Object(
  {
    attackComplexity: t.Optional(
      t.UnionEnum(
        ['ATTACK_COMPLEXITY_UNSPECIFIED', 'ATTACK_COMPLEXITY_LOW', 'ATTACK_COMPLEXITY_HIGH'],
        { default: undefined },
      ),
    ),
    attackVector: t.Optional(
      t.UnionEnum(
        [
          'ATTACK_VECTOR_UNSPECIFIED',
          'ATTACK_VECTOR_NETWORK',
          'ATTACK_VECTOR_ADJACENT',
          'ATTACK_VECTOR_LOCAL',
          'ATTACK_VECTOR_PHYSICAL',
        ],
        {
          description:
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments.',
          default: undefined,
        },
      ),
    ),
    availabilityImpact: t.Optional(
      t.UnionEnum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'], {
        default: undefined,
      }),
    ),
    baseScore: t.Optional(
      t.Number({
        format: 'float',
        description: 'The base score is a function of the base metric scores.',
      }),
    ),
    confidentialityImpact: t.Optional(
      t.UnionEnum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'], {
        default: undefined,
      }),
    ),
    exploitabilityScore: t.Optional(t.Number({ format: 'float' })),
    impactScore: t.Optional(t.Number({ format: 'float' })),
    integrityImpact: t.Optional(
      t.UnionEnum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'], {
        default: undefined,
      }),
    ),
    privilegesRequired: t.Optional(
      t.UnionEnum(
        [
          'PRIVILEGES_REQUIRED_UNSPECIFIED',
          'PRIVILEGES_REQUIRED_NONE',
          'PRIVILEGES_REQUIRED_LOW',
          'PRIVILEGES_REQUIRED_HIGH',
        ],
        { default: undefined },
      ),
    ),
    scope: t.Optional(
      t.UnionEnum(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED'], {
        default: undefined,
      }),
    ),
    userInteraction: t.Optional(
      t.UnionEnum(
        ['USER_INTERACTION_UNSPECIFIED', 'USER_INTERACTION_NONE', 'USER_INTERACTION_REQUIRED'],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      'Deprecated. Common Vulnerability Scoring System version 3. For details, see https://www.first.org/cvss/specification-document',
  },
)

export const VulnerabilityLocationSchema = t.Object(
  {
    cpeUri: t.Optional(
      t.String({
        description:
          'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) format. Examples include distro or storage location for vulnerable jar.',
      }),
    ),
    package: t.Optional(t.String({ description: 'Required. The package being described.' })),
    version: t.Optional(VersionSchema),
  },
  { description: 'The location of the vulnerability.' },
)

export const DetailSchema = t.Object(
  {
    cpeUri: t.Optional(
      t.String({
        description:
          'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'A vendor-specific description of this note.' }),
    ),
    fixedLocation: t.Optional(VulnerabilityLocationSchema),
    isObsolete: t.Optional(
      t.Boolean({
        description:
          'Whether this detail is obsolete. Occurrences are expected not to point to obsolete details.',
      }),
    ),
    maxAffectedVersion: t.Optional(VersionSchema),
    minAffectedVersion: t.Optional(VersionSchema),
    package: t.Optional(
      t.String({
        description: 'Required. The name of the package where the vulnerability was found.',
      }),
    ),
    packageType: t.Optional(
      t.String({
        description:
          'The type of package; whether native or non native(ruby gems, node.js packages etc).',
      }),
    ),
    severityName: t.Optional(
      t.String({
        description: 'The severity (eg: distro assigned severity) for this vulnerability.',
      }),
    ),
    source: t.Optional(
      t.String({
        description: 'The source from which the information in this Detail was obtained.',
      }),
    ),
    sourceUpdateTime: t.Optional(
      t.String({
        description:
          'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
      }),
    ),
    vendor: t.Optional(t.String({ description: 'The name of the vendor of the product.' })),
  },
  {
    description:
      'Identifies all appearances of this vulnerability in the package for a specific distro/location. For example: glibc in cpe:/o:debian:debian_linux:8 for versions 2.1 - 2.2',
  },
)

export const KnowledgeBaseSchema = t.Object({
  name: t.Optional(
    t.String({ description: 'The KB name (generally of the form KB[0-9]+ i.e. KB123456).' }),
  ),
  url: t.Optional(
    t.String({
      description:
        'A link to the KB in the Windows update catalog - https://www.catalog.update.microsoft.com/',
    }),
  ),
})

export const WindowsDetailSchema = t.Object({
  cpeUri: t.Optional(
    t.String({
      description:
        'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
    }),
  ),
  description: t.Optional(t.String({ description: 'The description of the vulnerability.' })),
  fixingKbs: t.Optional(
    t.Array(KnowledgeBaseSchema, {
      description:
        "Required. The names of the KBs which have hotfixes to mitigate this vulnerability. Note that there may be multiple hotfixes (and thus multiple KBs) that mitigate a given vulnerability. Currently any listed kb's presence is considered a fix.",
    }),
  ),
  name: t.Optional(t.String({ description: 'Required. The name of the vulnerability.' })),
})

export const VulnerabilitySchema = t.Object(
  {
    cvssScore: t.Optional(
      t.Number({ format: 'float', description: 'The CVSS score for this vulnerability.' }),
    ),
    cvssV2: t.Optional(CVSSSchema),
    cvssV3: t.Optional(CVSSv3Schema),
    cvssVersion: t.Optional(
      t.UnionEnum(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3'], {
        description: 'CVSS version used to populate cvss_score and severity.',
        default: undefined,
      }),
    ),
    cwe: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of CWE for this vulnerability. For details, see: https://cwe.mitre.org/index.html',
      }),
    ),
    details: t.Optional(
      t.Array(DetailSchema, {
        description:
          'All information about the package to specifically identify this vulnerability. One entry per (version range and cpe_uri) the package vulnerability has manifested in.',
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
        description: 'Note provider assigned impact of the vulnerability.',
        default: undefined,
      }),
    ),
    sourceUpdateTime: t.Optional(
      t.String({
        description:
          'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
      }),
    ),
    windowsDetails: t.Optional(
      t.Array(WindowsDetailSchema, {
        description:
          "Windows details get their own format because the information format and model don't match a normal detail. Specifically Windows updates are done as patches, thus Windows vulnerabilities really are a missing package, rather than a package being at an incorrect version.",
      }),
    ),
  },
  { description: 'Vulnerability provides metadata about a security vulnerability in a Note.' },
)

export const ProductSchema = t.Object(
  {
    genericUri: t.Optional(
      t.String({
        description:
          'Contains a URI which is vendor-specific. Example: The artifact repository URL of an image.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Token that identifies a product so that it can be referred to from other parts in the document. There is no predefined format as long as it uniquely identifies a group in the context of the current document.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the product.' })),
  },
  { description: 'Product contains information about a product and how to uniquely identify it.' },
)

export const PublisherSchema = t.Object(
  {
    issuingAuthority: t.Optional(
      t.String({
        description:
          "Provides information about the authority of the issuing party to release the document, in particular, the party's constituency and responsibilities or other obligations.",
      }),
    ),
    name: t.Optional(
      t.String({
        description: "Name of the publisher. Examples: 'Google', 'Google Cloud Platform'.",
      }),
    ),
    publisherNamespace: t.Optional(
      t.String({
        description:
          'The context or namespace. Contains a URL which is under control of the issuing party and can be used as a globally unique identifier for that issuing party. Example: https://csaf.io',
      }),
    ),
  },
  { description: 'Publisher contains information about the publisher of this Note.' },
)

export const VulnerabilityAssessmentNoteSchema = t.Object(
  {
    assessment: t.Optional(AssessmentSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'Identifies the language used by this document, corresponding to IETF BCP 47 / RFC 5646.',
      }),
    ),
    longDescription: t.Optional(t.String({ description: 'A detailed description of this Vex.' })),
    product: t.Optional(ProductSchema),
    publisher: t.Optional(PublisherSchema),
    shortDescription: t.Optional(
      t.String({ description: 'A one sentence description of this Vex.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the note. E.g. `Vex-Debian-11.4`' })),
  },
  {
    description:
      "A single VulnerabilityAssessmentNote represents one particular product's vulnerability assessment for one CVE.",
  },
)

export const NoteSchema = t.Object(
  {
    attestationAuthority: t.Optional(AuthoritySchema),
    baseImage: t.Optional(BasisSchema),
    build: t.Optional(BuildSchema),
    createTime: t.Optional(
      t.String({
        description:
          'Output only. The time this note was created. This field can be used as a filter in list requests.',
      }),
    ),
    deployable: t.Optional(DeployableSchema),
    discovery: t.Optional(DiscoverySchema),
    expirationTime: t.Optional(
      t.String({ description: 'Time of expiration for this note. Empty if note does not expire.' }),
    ),
    intoto: t.Optional(InTotoSchema),
    kind: t.Optional(
      t.UnionEnum(
        [
          'NOTE_KIND_UNSPECIFIED',
          'VULNERABILITY',
          'BUILD',
          'IMAGE',
          'PACKAGE',
          'DEPLOYMENT',
          'DISCOVERY',
          'ATTESTATION',
          'INTOTO',
          'SBOM',
          'SPDX_PACKAGE',
          'SPDX_FILE',
          'SPDX_RELATIONSHIP',
          'VULNERABILITY_ASSESSMENT',
          'SBOM_REFERENCE',
        ],
        {
          description:
            'Output only. The type of analysis. This field can be used as a filter in list requests.',
          default: undefined,
        },
      ),
    ),
    longDescription: t.Optional(t.String({ description: 'A detailed description of this note.' })),
    name: t.Optional(
      t.String({
        description:
          'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
      }),
    ),
    package: t.Optional(PackageSchema),
    relatedNoteNames: t.Optional(
      t.Array(t.String(), { description: 'Other notes related to this note.' }),
    ),
    relatedUrl: t.Optional(
      t.Array(RelatedUrlSchema, { description: 'URLs associated with this note.' }),
    ),
    sbom: t.Optional(DocumentNoteSchema),
    sbomReference: t.Optional(SBOMReferenceNoteSchema),
    shortDescription: t.Optional(
      t.String({ description: 'A one sentence description of this note.' }),
    ),
    spdxFile: t.Optional(FileNoteSchema),
    spdxPackage: t.Optional(PackageInfoNoteSchema),
    spdxRelationship: t.Optional(RelationshipNoteSchema),
    updateTime: t.Optional(
      t.String({
        description:
          'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
      }),
    ),
    vulnerability: t.Optional(VulnerabilitySchema),
    vulnerabilityAssessment: t.Optional(VulnerabilityAssessmentNoteSchema),
  },
  { description: 'A type of analysis that can be done for a resource.' },
)

export const BatchCreateNotesRequestSchema = t.Object(
  {
    notes: t.Optional(
      t.Record(t.String(), NoteSchema, {
        description:
          'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
      }),
    ),
  },
  { description: 'Request to create notes in batch.' },
)

export const BatchCreateNotesResponseSchema = t.Object(
  { notes: t.Optional(t.Array(NoteSchema, { description: 'The notes that were created.' })) },
  { description: 'Response for creating notes in batch.' },
)

export const DetailsSchema = t.Object(
  { attestation: t.Optional(AttestationSchema) },
  { description: 'Details of an attestation occurrence.' },
)

export const CommandSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.String(), {
        description: 'Command-line arguments used when executing this command.',
      }),
    ),
    dir: t.Optional(
      t.String({
        description:
          'Working directory (relative to project source root) used when running this command.',
      }),
    ),
    env: t.Optional(
      t.Array(t.String(), {
        description: 'Environment variables set before running this command.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Optional unique identifier for this command, used in wait_for to reference this command as a dependency.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the command, as presented on the command line, or if the command is packaged as a Docker container, as presented to `docker pull`.',
      }),
    ),
    waitFor: t.Optional(
      t.Array(t.String(), {
        description: 'The ID(s) of the command(s) that this command depends on.',
      }),
    ),
  },
  { description: 'Command describes a step performed as part of the build pipeline.' },
)

export const ProjectRepoIdSchema = t.Object(
  {
    projectId: t.Optional(t.String({ description: 'The ID of the project.' })),
    repoName: t.Optional(
      t.String({ description: 'The name of the repo. Leave empty for the default repo.' }),
    ),
  },
  {
    description:
      'Selects a repo using a Google Cloud Platform project ID (e.g., winged-cargo-31) and a repo name within that project.',
  },
)

export const RepoIdSchema = t.Object(
  {
    projectRepoId: t.Optional(ProjectRepoIdSchema),
    uid: t.Optional(t.String({ description: 'A server-assigned, globally unique identifier.' })),
  },
  { description: 'A unique identifier for a Cloud Repo.' },
)

export const CloudRepoSourceContextSchema = t.Object(
  {
    aliasContext: t.Optional(AliasContextSchema),
    repoId: t.Optional(RepoIdSchema),
    revisionId: t.Optional(t.String({ description: 'A revision ID.' })),
  },
  {
    description:
      'A CloudRepoSourceContext denotes a particular revision in a Google Cloud Source Repo.',
  },
)

export const GerritSourceContextSchema = t.Object(
  {
    aliasContext: t.Optional(AliasContextSchema),
    gerritProject: t.Optional(
      t.String({
        description:
          'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is the hostURI/project.',
      }),
    ),
    hostUri: t.Optional(t.String({ description: 'The URI of a running Gerrit instance.' })),
    revisionId: t.Optional(t.String({ description: 'A revision (commit) ID.' })),
  },
  { description: 'A SourceContext referring to a Gerrit project.' },
)

export const GitSourceContextSchema = t.Object(
  {
    revisionId: t.Optional(t.String({ description: 'Git commit hash.' })),
    url: t.Optional(t.String({ description: 'Git repository URL.' })),
  },
  {
    description:
      'A GitSourceContext denotes a particular revision in a third party Git repository (e.g., GitHub).',
  },
)

export const SourceContextSchema = t.Object(
  {
    cloudRepo: t.Optional(CloudRepoSourceContextSchema),
    gerrit: t.Optional(GerritSourceContextSchema),
    git: t.Optional(GitSourceContextSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels with user defined metadata.' }),
    ),
  },
  {
    description:
      'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
  },
)

export const HashSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['HASH_TYPE_UNSPECIFIED', 'SHA256', 'GO_MODULE_H1', 'SHA512'], {
        description: 'Required. The type of hash that was performed.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.String({ format: 'byte', description: 'Required. The hash value.' })),
  },
  { description: 'Container message for hash values.' },
)

export const FileHashesSchema = t.Object(
  {
    fileHash: t.Optional(
      t.Array(HashSchema, { description: 'Required. Collection of file hashes.' }),
    ),
  },
  {
    description:
      'Container message for hashes of byte content of files, used in source messages to verify integrity of source input to the build.',
  },
)

export const SourceSchema = t.Object(
  {
    additionalContexts: t.Optional(
      t.Array(SourceContextSchema, {
        description:
          'If provided, some of the source code used for the build may be found in these locations, in the case where the source repository had multiple remotes or submodules. This list will not include the context specified in the context field.',
      }),
    ),
    artifactStorageSourceUri: t.Optional(
      t.String({
        description:
          'If provided, the input binary artifacts for the build came from this location.',
      }),
    ),
    context: t.Optional(SourceContextSchema),
    fileHashes: t.Optional(
      t.Record(t.String(), FileHashesSchema, {
        description:
          'Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (.tar.gz), the FileHash will be for the single path to that file.',
      }),
    ),
  },
  { description: 'Source describes the location of the source used for the build.' },
)

export const BuildProvenanceSchema = t.Object(
  {
    buildOptions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Special options applied to this build. This is a catch-all field where build providers can enter any desired additional details.',
      }),
    ),
    builderVersion: t.Optional(
      t.String({
        description: 'Version string of the builder at the time this build was executed.',
      }),
    ),
    builtArtifacts: t.Optional(t.Array(ArtifactSchema, { description: 'Output of the build.' })),
    commands: t.Optional(
      t.Array(CommandSchema, { description: 'Commands requested by the build.' }),
    ),
    createTime: t.Optional(t.String({ description: 'Time at which the build was created.' })),
    creator: t.Optional(
      t.String({
        description:
          "E-mail address of the user who initiated this build. Note that this was the user's e-mail address at the time the build was initiated; this address may not represent the same end-user for all time.",
      }),
    ),
    endTime: t.Optional(
      t.String({ description: 'Time at which execution of the build was finished.' }),
    ),
    id: t.Optional(t.String({ description: 'Required. Unique identifier of the build.' })),
    logsUri: t.Optional(
      t.String({ description: 'URI where any logs for this provenance were written.' }),
    ),
    projectId: t.Optional(t.String({ description: 'ID of the project.' })),
    sourceProvenance: t.Optional(SourceSchema),
    startTime: t.Optional(
      t.String({ description: 'Time at which execution of the build was started.' }),
    ),
    triggerId: t.Optional(
      t.String({
        description: 'Trigger identifier if the build was triggered automatically; empty if not.',
      }),
    ),
  },
  {
    description:
      'Provenance of a build. Contains all information needed to verify the full details about the build from source to completion.',
  },
)

export const GrafeasV1beta1BuildDetailsSchema = t.Object(
  {
    provenance: t.Optional(BuildProvenanceSchema),
    provenanceBytes: t.Optional(
      t.String({
        description:
          'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
      }),
    ),
  },
  { description: 'Details of a build occurrence.' },
)

export const DeploymentSchema = t.Object(
  {
    address: t.Optional(
      t.String({ description: 'Address of the runtime element hosting this deployment.' }),
    ),
    config: t.Optional(t.String({ description: 'Configuration used to create this deployment.' })),
    deployTime: t.Optional(
      t.String({ description: 'Required. Beginning of the lifetime of this deployment.' }),
    ),
    platform: t.Optional(
      t.UnionEnum(['PLATFORM_UNSPECIFIED', 'GKE', 'FLEX', 'CUSTOM'], {
        description: 'Platform hosting this deployment.',
        default: undefined,
      }),
    ),
    resourceUri: t.Optional(
      t.Array(t.String(), {
        description:
          'Output only. Resource URI for the artifact being deployed taken from the deployable field with the same name.',
      }),
    ),
    undeployTime: t.Optional(t.String({ description: 'End of the lifetime of this deployment.' })),
    userEmail: t.Optional(
      t.String({ description: 'Identity of the user that triggered this deployment.' }),
    ),
  },
  { description: 'The period during which some deployable was active in a runtime.' },
)

export const GrafeasV1beta1DeploymentDetailsSchema = t.Object(
  { deployment: t.Optional(DeploymentSchema) },
  { description: 'Details of a deployment occurrence.' },
)

export const LayerSchema = t.Object(
  {
    arguments: t.Optional(
      t.String({ description: 'The recovered arguments to the Dockerfile directive.' }),
    ),
    directive: t.Optional(
      t.UnionEnum(
        [
          'DIRECTIVE_UNSPECIFIED',
          'MAINTAINER',
          'RUN',
          'CMD',
          'LABEL',
          'EXPOSE',
          'ENV',
          'ADD',
          'COPY',
          'ENTRYPOINT',
          'VOLUME',
          'USER',
          'WORKDIR',
          'ARG',
          'ONBUILD',
          'STOPSIGNAL',
          'HEALTHCHECK',
          'SHELL',
        ],
        {
          description: 'Required. The recovered Dockerfile directive used to construct this layer.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Layer holds metadata specific to a layer of a Docker image.' },
)

export const DerivedSchema = t.Object(
  {
    baseResourceUrl: t.Optional(
      t.String({
        description:
          'Output only. This contains the base image URL for the derived image occurrence.',
      }),
    ),
    distance: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The number of layers by which this image differs from the associated image basis.',
      }),
    ),
    fingerprint: t.Optional(FingerprintSchema),
    layerInfo: t.Optional(
      t.Array(LayerSchema, {
        description:
          'This contains layer-specific metadata, if populated it has length "distance" and is ordered with [distance] being the layer immediately following the base image and [1] being the final layer.',
      }),
    ),
  },
  {
    description:
      'Derived describes the derived image portion (Occurrence) of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
  },
)

export const GrafeasV1beta1ImageDetailsSchema = t.Object(
  { derivedImage: t.Optional(DerivedSchema) },
  { description: 'Details of an image occurrence.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const DiscoveredSchema = t.Object(
  {
    analysisCompleted: t.Optional(AnalysisCompletedSchema),
    analysisError: t.Optional(
      t.Array(StatusSchema, {
        description:
          'Indicates any errors encountered during analysis of a resource. There could be 0 or more of these errors.',
      }),
    ),
    analysisStatus: t.Optional(
      t.UnionEnum(
        [
          'ANALYSIS_STATUS_UNSPECIFIED',
          'PENDING',
          'SCANNING',
          'FINISHED_SUCCESS',
          'COMPLETE',
          'FINISHED_FAILED',
          'FINISHED_UNSUPPORTED',
        ],
        { description: 'The status of discovery for the resource.', default: undefined },
      ),
    ),
    analysisStatusError: t.Optional(StatusSchema),
    continuousAnalysis: t.Optional(
      t.UnionEnum(['CONTINUOUS_ANALYSIS_UNSPECIFIED', 'ACTIVE', 'INACTIVE'], {
        description: 'Whether the resource is continuously analyzed.',
        default: undefined,
      }),
    ),
    lastAnalysisTime: t.Optional(
      t.String({
        description:
          'The last time continuous analysis was done for this resource. Deprecated, do not use.',
      }),
    ),
  },
  { description: 'Provides information about the analysis status of a discovered resource.' },
)

export const GrafeasV1beta1DiscoveryDetailsSchema = t.Object(
  { discovered: t.Optional(DiscoveredSchema) },
  { description: 'Details of a discovery occurrence.' },
)

export const EnvelopeSignatureSchema = t.Object({
  keyid: t.Optional(t.String()),
  sig: t.Optional(t.String({ format: 'byte' })),
})

export const EnvelopeSchema = t.Object(
  {
    payload: t.Optional(t.String({ format: 'byte' })),
    payloadType: t.Optional(t.String()),
    signatures: t.Optional(t.Array(EnvelopeSignatureSchema)),
  },
  {
    description:
      'MUST match https://github.com/secure-systems-lab/dsse/blob/master/envelope.proto. An authenticated message of arbitrary type.',
  },
)

export const LocationSchema = t.Object(
  {
    cpeUri: t.Optional(
      t.String({
        description:
          'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
      }),
    ),
    path: t.Optional(
      t.String({
        description: 'The path from which we gathered that this package/version is installed.',
      }),
    ),
    version: t.Optional(VersionSchema),
  },
  {
    description:
      "An occurrence of a particular package installation found within a system's filesystem. E.g., glibc was found in `/var/lib/dpkg/status`.",
  },
)

export const InstallationSchema = t.Object(
  {
    architecture: t.ReadonlyOptional(
      t.UnionEnum(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64'], {
        description:
          'Output only. The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
        readOnly: true,
        default: undefined,
      }),
    ),
    cpeUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
        readOnly: true,
      }),
    ),
    license: t.Optional(LicenseSchema),
    location: t.Optional(
      t.Array(LocationSchema, {
        description:
          'All of the places within the filesystem versions of this package have been found.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Required. Output only. The name of the installed package.',
        readOnly: true,
      }),
    ),
    packageType: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
        readOnly: true,
      }),
    ),
    version: t.ReadonlyOptional(VersionSchema),
  },
  {
    description: 'This represents how a particular software package may be installed on a system.',
  },
)

export const GrafeasV1beta1PackageDetailsSchema = t.Object(
  { installation: t.Optional(InstallationSchema) },
  { description: 'Details of a package occurrence.' },
)

export const GrafeasV1beta1IntotoSignatureSchema = t.Object(
  { keyid: t.Optional(t.String()), sig: t.Optional(t.String()) },
  { description: 'A signature object consists of the KeyID used and the signature itself.' },
)

export const ByProductsSchema = t.Object(
  { customValues: t.Optional(t.Record(t.String(), t.String())) },
  {
    description:
      'Defines an object for the byproducts field in in-toto links. The suggested fields are "stderr", "stdout", and "return-value".',
  },
)

export const EnvironmentSchema = t.Object(
  { customValues: t.Optional(t.Record(t.String(), t.String())) },
  {
    description:
      'Defines an object for the environment field in in-toto links. The suggested fields are "variables", "filesystem", and "workdir".',
  },
)

export const GrafeasV1beta1IntotoArtifactSchema = t.Object({
  hashes: t.Optional(ArtifactHashesSchema),
  resourceUri: t.Optional(t.String()),
})

export const LinkSchema = t.Object(
  {
    byproducts: t.Optional(ByProductsSchema),
    command: t.Optional(
      t.Array(t.String(), {
        description:
          'This field contains the full command executed for the step. This can also be empty if links are generated for operations that aren\'t directly mapped to a specific command. Each term in the command is an independent string in the list. An example of a command in the in-toto metadata field is: "command": ["git", "clone", "https://github.com/in-toto/demo-project.git"]',
      }),
    ),
    environment: t.Optional(EnvironmentSchema),
    materials: t.Optional(
      t.Array(GrafeasV1beta1IntotoArtifactSchema, {
        description:
          'Materials are the supply chain artifacts that go into the step and are used for the operation performed. The key of the map is the path of the artifact and the structure contains the recorded hash information. An example is: "materials": [ { "resource_uri": "foo/bar", "hashes": { "sha256": "ebebf...", : } } ]',
      }),
    ),
    products: t.Optional(
      t.Array(GrafeasV1beta1IntotoArtifactSchema, {
        description:
          'Products are the supply chain artifacts generated as a result of the step. The structure is identical to that of materials.',
      }),
    ),
  },
  { description: 'This corresponds to an in-toto link.' },
)

export const GrafeasV1beta1IntotoDetailsSchema = t.Object(
  {
    signatures: t.Optional(t.Array(GrafeasV1beta1IntotoSignatureSchema)),
    signed: t.Optional(LinkSchema),
  },
  {
    description:
      'This corresponds to a signed in-toto link - it is made up of one or more signatures and the in-toto link itself. This is used for occurrences of a Grafeas in-toto note.',
  },
)

export const ResourceSchema = t.Object(
  {
    contentHash: t.Optional(HashSchema),
    name: t.Optional(
      t.String({
        description:
          'Deprecated, do not use. Use uri instead. The name of the resource. For example, the name of a Docker image - "Debian".',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The unique URI of the resource. For example, `https://gcr.io/project/image@sha256:foo` for a Docker image.',
      }),
    ),
  },
  { description: 'An entity that can have metadata. For example, a Docker image.' },
)

export const DocumentOccurrenceSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({
        description:
          'Identify when the SPDX file was originally created. The date is to be specified according to combined date and time in UTC format as specified in ISO 8601 standard',
      }),
    ),
    creatorComment: t.Optional(
      t.String({
        description:
          'A field for creators of the SPDX file to provide general comments about the creation of the SPDX file or any other relevant comment not included in the other fields',
      }),
    ),
    creators: t.Optional(
      t.Array(t.String(), {
        description:
          "Identify who (or what, in the case of a tool) created the SPDX file. If the SPDX file was created by an individual, indicate the person's name",
      }),
    ),
    documentComment: t.Optional(
      t.String({
        description:
          'A field for creators of the SPDX file content to provide comments to the consumers of the SPDX document',
      }),
    ),
    externalDocumentRefs: t.Optional(
      t.Array(t.String(), {
        description: 'Identify any external SPDX documents referenced within this SPDX document',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Identify the current SPDX document which may be referenced in relationships by other files, packages internally and documents externally',
      }),
    ),
    licenseListVersion: t.Optional(
      t.String({
        description:
          'A field for creators of the SPDX file to provide the version of the SPDX License List used when the SPDX file was created',
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'Provide an SPDX document specific namespace as a unique absolute Uniform Resource Identifier (URI) as specified in RFC-3986, with the exception of the ‘#’ delimiter',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'Identify name of this document as designated by creator' }),
    ),
  },
  {
    description:
      'DocumentOccurrence represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
  },
)

export const SbomReferenceIntotoPredicateSchema = t.Object(
  {
    digest: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of algorithm to digest of the contents of the SBOM.',
      }),
    ),
    location: t.Optional(t.String({ description: 'The location of the SBOM.' })),
    mimeType: t.Optional(t.String({ description: 'The mime type of the SBOM.' })),
    referrerId: t.Optional(
      t.String({ description: 'The person or system referring this predicate to the consumer.' }),
    ),
  },
  { description: 'A predicate which describes the SBOM being referenced.' },
)

export const SubjectSchema = t.Object(
  {
    digest: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Identifier to distinguish this artifact from others within the subject.',
      }),
    ),
  },
  {
    description:
      'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
  },
)

export const SbomReferenceIntotoPayloadSchema = t.Object(
  {
    _type: t.Optional(t.String({ description: 'Identifier for the schema of the Statement.' })),
    predicate: t.Optional(SbomReferenceIntotoPredicateSchema),
    predicateType: t.Optional(
      t.String({ description: 'URI identifying the type of the Predicate.' }),
    ),
    subject: t.Optional(
      t.Array(SubjectSchema, {
        description:
          'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
      }),
    ),
  },
  {
    description:
      'The actual payload that contains the SBOM Reference data. The payload follows the intoto statement specification. See https://github.com/in-toto/attestation/blob/main/spec/v1.0/statement.md for more details.',
  },
)

export const SBOMReferenceOccurrenceSchema = t.Object(
  {
    payload: t.Optional(SbomReferenceIntotoPayloadSchema),
    payloadType: t.Optional(
      t.String({
        description:
          "The kind of payload that SbomReferenceIntotoPayload takes. Since it's in the intoto format, this value is expected to be 'application/vnd.in-toto+json'.",
      }),
    ),
    signatures: t.Optional(
      t.Array(EnvelopeSignatureSchema, { description: 'The signatures over the payload.' }),
    ),
  },
  {
    description:
      'The occurrence representing an SBOM reference as applied to a specific resource. The occurrence follows the DSSE specification. See https://github.com/secure-systems-lab/dsse/blob/master/envelope.md for more details.',
  },
)

export const FileOccurrenceSchema = t.Object(
  {
    attributions: t.Optional(
      t.Array(t.String(), {
        description:
          'This field provides a place for the SPDX data creator to record, at the file level, acknowledgements that may be needed to be communicated in some contexts',
      }),
    ),
    comment: t.Optional(
      t.String({
        description:
          'This field provides a place for the SPDX file creator to record any general comments about the file',
      }),
    ),
    contributors: t.Optional(
      t.Array(t.String(), {
        description:
          'This field provides a place for the SPDX file creator to record file contributors',
      }),
    ),
    copyright: t.Optional(
      t.String({
        description: 'Identify the copyright holder of the file, as well as any dates present',
      }),
    ),
    filesLicenseInfo: t.Optional(
      t.Array(t.String(), {
        description:
          'This field contains the license information actually found in the file, if any',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Uniquely identify any element in an SPDX document which may be referenced by other elements',
      }),
    ),
    licenseConcluded: t.Optional(LicenseSchema),
    notice: t.Optional(
      t.String({
        description:
          'This field provides a place for the SPDX file creator to record license notices or other such related notices found in the file',
      }),
    ),
  },
  {
    description:
      'FileOccurrence represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
  },
)

export const PackageInfoOccurrenceSchema = t.Object(
  {
    comment: t.Optional(
      t.String({
        description:
          'A place for the SPDX file creator to record any general comments about the package being described',
      }),
    ),
    filename: t.Optional(
      t.String({
        description:
          'Provide the actual file name of the package, or path of the directory being treated as a package',
      }),
    ),
    homePage: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
        readOnly: true,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Uniquely identify any element in an SPDX document which may be referenced by other elements',
      }),
    ),
    licenseConcluded: t.Optional(LicenseSchema),
    packageType: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The type of package: OS, MAVEN, GO, GO_STDLIB, etc.',
        readOnly: true,
      }),
    ),
    sourceInfo: t.Optional(
      t.String({
        description:
          'Provide a place for the SPDX file creator to record any relevant background information or additional comments about the origin of the package',
      }),
    ),
    summaryDescription: t.ReadonlyOptional(
      t.String({ description: 'Output only. A short description of the package', readOnly: true }),
    ),
    title: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Identify the full name of the package as given by the Package Originator',
        readOnly: true,
      }),
    ),
    version: t.ReadonlyOptional(
      t.String({ description: 'Output only. Identify the version of the package', readOnly: true }),
    ),
  },
  {
    description:
      'PackageInfoOccurrence represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
  },
)

export const RelationshipOccurrenceSchema = t.Object(
  {
    comment: t.Optional(
      t.String({
        description:
          'A place for the SPDX file creator to record any general comments about the relationship',
      }),
    ),
    source: t.Optional(
      t.String({
        description: 'Also referred to as SPDXRef-A The source SPDX element (file, package, etc)',
      }),
    ),
    target: t.Optional(
      t.String({
        description:
          'Also referred to as SPDXRef-B The target SPDC element (file, package, etc) In cases where there are "known unknowns", the use of the keyword NOASSERTION can be used The keywords NONE can be used to indicate that an SPDX element (package/file/snippet) has no other elements connected by some relationship to it',
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'RELATIONSHIP_TYPE_UNSPECIFIED',
          'DESCRIBES',
          'DESCRIBED_BY',
          'CONTAINS',
          'CONTAINED_BY',
          'DEPENDS_ON',
          'DEPENDENCY_OF',
          'DEPENDENCY_MANIFEST_OF',
          'BUILD_DEPENDENCY_OF',
          'DEV_DEPENDENCY_OF',
          'OPTIONAL_DEPENDENCY_OF',
          'PROVIDED_DEPENDENCY_OF',
          'TEST_DEPENDENCY_OF',
          'RUNTIME_DEPENDENCY_OF',
          'EXAMPLE_OF',
          'GENERATES',
          'GENERATED_FROM',
          'ANCESTOR_OF',
          'DESCENDANT_OF',
          'VARIANT_OF',
          'DISTRIBUTION_ARTIFACT',
          'PATCH_FOR',
          'PATCH_APPLIED',
          'COPY_OF',
          'FILE_ADDED',
          'FILE_DELETED',
          'FILE_MODIFIED',
          'EXPANDED_FROM_ARCHIVE',
          'DYNAMIC_LINK',
          'STATIC_LINK',
          'DATA_FILE_OF',
          'TEST_CASE_OF',
          'BUILD_TOOL_OF',
          'DEV_TOOL_OF',
          'TEST_OF',
          'TEST_TOOL_OF',
          'DOCUMENTATION_OF',
          'OPTIONAL_COMPONENT_OF',
          'METAFILE_OF',
          'PACKAGE_OF',
          'AMENDS',
          'PREREQUISITE_FOR',
          'HAS_PREREQUISITE',
          'OTHER',
        ],
        {
          description:
            'Output only. The type of relationship between the source and target SPDX elements',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'RelationshipOccurrence represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
  },
)

export const PackageIssueSchema = t.Object(
  {
    affectedLocation: t.Optional(VulnerabilityLocationSchema),
    effectiveSeverity: t.ReadonlyOptional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
        description:
          'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
        readOnly: true,
        default: undefined,
      }),
    ),
    fixedLocation: t.Optional(VulnerabilityLocationSchema),
    packageType: t.Optional(t.String({ description: 'The type of package (e.g. OS, MAVEN, GO).' })),
    severityName: t.Optional(
      t.String({
        description:
          'Deprecated, use Details.effective_severity instead The severity (e.g., distro assigned severity) for this vulnerability.',
      }),
    ),
  },
  {
    description:
      'This message wraps a location affected by a vulnerability and its associated fix (if one is available).',
  },
)

export const VexAssessmentSchema = t.Object(
  {
    cve: t.Optional(
      t.String({
        description:
          'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
      }),
    ),
    impacts: t.Optional(
      t.Array(t.String(), {
        description:
          'Contains information about the impact of this vulnerability, this will change with time.',
      }),
    ),
    justification: t.Optional(JustificationSchema),
    noteName: t.Optional(
      t.String({
        description:
          'The VulnerabilityAssessment note from which this VexAssessment was generated. This will be of the form: `projects/[PROJECT_ID]/notes/[NOTE_ID]`.',
      }),
    ),
    relatedUris: t.Optional(
      t.Array(RelatedUrlSchema, {
        description:
          'Holds a list of references associated with this vulnerability item and assessment.',
      }),
    ),
    remediations: t.Optional(
      t.Array(RemediationSchema, {
        description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'AFFECTED', 'NOT_AFFECTED', 'FIXED', 'UNDER_INVESTIGATION'],
        { description: 'Provides the state of this Vulnerability assessment.', default: undefined },
      ),
    ),
  },
  {
    description:
      'VexAssessment provides all publisher provided Vex information that is related to this vulnerability.',
  },
)

export const GrafeasV1beta1VulnerabilityDetailsSchema = t.Object(
  {
    cvssScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0-10 where 0 indicates low severity and 10 indicates high severity.',
      }),
    ),
    cvssV2: t.Optional(CVSSSchema),
    cvssV3: t.Optional(CVSSSchema),
    cvssVersion: t.Optional(
      t.UnionEnum(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3'], {
        description: 'Output only. CVSS version used to populate cvss_score and severity.',
        default: undefined,
      }),
    ),
    effectiveSeverity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
        description:
          'The distro assigned severity for this vulnerability when it is available, and note provider assigned severity when distro has not yet assigned a severity for this vulnerability. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
        default: undefined,
      }),
    ),
    longDescription: t.Optional(
      t.String({ description: 'Output only. A detailed description of this vulnerability.' }),
    ),
    packageIssue: t.Optional(
      t.Array(PackageIssueSchema, {
        description:
          'Required. The set of affected locations and their fixes (if available) within the associated resource.',
      }),
    ),
    relatedUrls: t.Optional(
      t.Array(RelatedUrlSchema, {
        description: 'Output only. URLs related to this vulnerability.',
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
        description: 'Output only. The note provider assigned Severity of the vulnerability.',
        default: undefined,
      }),
    ),
    shortDescription: t.Optional(
      t.String({ description: 'Output only. A one sentence description of this vulnerability.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of package; whether native or non native(ruby gems, node.js packages etc)',
      }),
    ),
    vexAssessment: t.Optional(VexAssessmentSchema),
  },
  { description: 'Details of a vulnerability Occurrence.' },
)

export const OccurrenceSchema = t.Object(
  {
    attestation: t.Optional(DetailsSchema),
    build: t.Optional(GrafeasV1beta1BuildDetailsSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time this occurrence was created.' }),
    ),
    deployment: t.Optional(GrafeasV1beta1DeploymentDetailsSchema),
    derivedImage: t.Optional(GrafeasV1beta1ImageDetailsSchema),
    discovered: t.Optional(GrafeasV1beta1DiscoveryDetailsSchema),
    envelope: t.Optional(EnvelopeSchema),
    installation: t.Optional(GrafeasV1beta1PackageDetailsSchema),
    intoto: t.Optional(GrafeasV1beta1IntotoDetailsSchema),
    kind: t.Optional(
      t.UnionEnum(
        [
          'NOTE_KIND_UNSPECIFIED',
          'VULNERABILITY',
          'BUILD',
          'IMAGE',
          'PACKAGE',
          'DEPLOYMENT',
          'DISCOVERY',
          'ATTESTATION',
          'INTOTO',
          'SBOM',
          'SPDX_PACKAGE',
          'SPDX_FILE',
          'SPDX_RELATIONSHIP',
          'VULNERABILITY_ASSESSMENT',
          'SBOM_REFERENCE',
        ],
        {
          description:
            'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
      }),
    ),
    noteName: t.Optional(
      t.String({
        description:
          'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
      }),
    ),
    remediation: t.Optional(
      t.String({ description: 'A description of actions that can be taken to remedy the note.' }),
    ),
    resource: t.Optional(ResourceSchema),
    sbom: t.Optional(DocumentOccurrenceSchema),
    sbomReference: t.Optional(SBOMReferenceOccurrenceSchema),
    spdxFile: t.Optional(FileOccurrenceSchema),
    spdxPackage: t.Optional(PackageInfoOccurrenceSchema),
    spdxRelationship: t.Optional(RelationshipOccurrenceSchema),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The time this occurrence was last updated.' }),
    ),
    vulnerability: t.Optional(GrafeasV1beta1VulnerabilityDetailsSchema),
  },
  { description: 'An instance of an analysis type that has been found on a resource.' },
)

export const BatchCreateOccurrencesRequestSchema = t.Object(
  {
    occurrences: t.Optional(
      t.Array(OccurrenceSchema, {
        description: 'Required. The occurrences to create. Max allowed length is 1000.',
      }),
    ),
  },
  { description: 'Request to create occurrences in batch.' },
)

export const BatchCreateOccurrencesResponseSchema = t.Object(
  {
    occurrences: t.Optional(
      t.Array(OccurrenceSchema, { description: 'The occurrences that were created.' }),
    ),
  },
  { description: 'Response for creating occurrences in batch.' },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const TimeSpanSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'End of time span.' })),
    startTime: t.Optional(t.String({ description: 'Start of time span.' })),
  },
  { description: 'Start and end times for a build execution phase. Next ID: 3' },
)

export const VolumeSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      }),
    ),
  },
  {
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution. Next ID: 3',
  },
)

export const BuildStepSchema = t.Object(
  {
    allowExitCodes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      }),
    ),
    allowFailure: t.Optional(
      t.Boolean({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      }),
    ),
    args: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      }),
    ),
    dir: t.Optional(
      t.String({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      }),
    ),
    entrypoint: t.Optional(
      t.String({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      }),
    ),
    env: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    exitCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Return code from running the step.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      }),
    ),
    pullTiming: t.Optional(TimeSpanSchema),
    script: t.Optional(
      t.String({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      }),
    ),
    secretEnv: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNKNOWN',
          'PENDING',
          'QUEUING',
          'QUEUED',
          'WORKING',
          'SUCCESS',
          'FAILURE',
          'INTERNAL_ERROR',
          'TIMEOUT',
          'CANCELLED',
          'EXPIRED',
        ],
        {
          description:
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
          default: undefined,
        },
      ),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      }),
    ),
    timing: t.Optional(TimeSpanSchema),
    volumes: t.Optional(
      t.Array(VolumeSchema, {
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    waitFor: t.Optional(
      t.Array(t.String(), {
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      }),
    ),
  },
  { description: 'A step in the build pipeline. Next ID: 20' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema = t.Object(
  {
    approvalRequired: t.Optional(
      t.Boolean({
        description:
          'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
      }),
    ),
  },
  { description: 'ApprovalConfig describes configuration for manual approval of a build.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema = t.Object(
  {
    approvalTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the approval decision was made.',
        readOnly: true,
      }),
    ),
    approverAccount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
        readOnly: true,
      }),
    ),
    comment: t.Optional(
      t.String({ description: 'Optional. An optional comment for this manual approval result.' }),
    ),
    decision: t.Optional(
      t.UnionEnum(['DECISION_UNSPECIFIED', 'APPROVED', 'REJECTED'], {
        description: 'Required. The decision of this manual approval.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
      }),
    ),
  },
  {
    description:
      'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema = t.Object(
  {
    artifactId: t.Optional(
      t.String({
        description:
          'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    groupId: t.Optional(
      t.String({
        description: 'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
      }),
    ),
    repository: t.Optional(
      t.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
    version: t.Optional(
      t.String({
        description: 'Maven `version` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
  },
  {
    description:
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema = t.Object(
  {
    packagePath: t.Optional(
      t.String({ description: 'Path to the package.json. e.g. workspace/path/to/package' }),
    ),
    repository: t.Optional(
      t.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-npm.pkg.dev/$PROJECT/$REPOSITORY" Npm package in the workspace specified by path will be zipped and uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
  },
  {
    description:
      'Npm package to upload to Artifact Registry upon successful completion of all build steps.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'End of time span.' })),
    startTime: t.Optional(t.String({ description: 'Start of time span.' })),
  },
  { description: 'Start and end times for a build execution phase.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema = t.Object(
  {
    location: t.Optional(
      t.String({
        description:
          'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
      }),
    ),
    paths: t.Optional(
      t.Array(t.String(), {
        description: "Path globs used to match files in the build's workspace.",
      }),
    ),
    timing: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
  },
  {
    description:
      'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema = t.Object(
  {
    paths: t.Optional(
      t.Array(t.String(), {
        description:
          "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
      }),
    ),
    repository: t.Optional(
      t.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
  },
  {
    description:
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema = t.Object(
  {
    images: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    mavenArtifacts: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema, {
        description:
          "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    npmPackages: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema, {
        description:
          "A list of npm packages to be uploaded to Artifact Registry upon successful completion of all build steps. Npm packages in the specified paths will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any packages fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    objects: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema),
    pythonPackages: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema, {
        description:
          'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
      }),
    ),
  },
  {
    description:
      'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema = t.Object(
  {
    config: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema),
    result: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'], {
        description: "Output only. The state of this build's approval.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: "BuildApproval describes a build's approval configuration, state, and result." },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema = t.Object(
  {
    envMap: t.Optional(
      t.Record(t.String(), t.String({ format: 'byte' }), {
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      }),
    ),
    kmsKeyName: t.Optional(
      t.String({
        description:
          'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
      }),
    ),
  },
  {
    description:
      'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema = t.Object(
  {
    env: t.Optional(
      t.String({
        description:
          "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
      }),
    ),
    versionName: t.Optional(
      t.String({
        description:
          'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
      }),
    ),
  },
  { description: 'Pairs a secret environment variable with a SecretVersion in Secret Manager.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema = t.Object(
  {
    inline: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema, {
        description:
          'Secrets encrypted with KMS key and the associated secret environment variable.',
      }),
    ),
    secretManager: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema, {
        description: 'Secrets in Secret Manager and associated secret environment variable.',
      }),
    ),
  },
  { description: 'Secrets and secret environment variables.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema = t.Object(
  {
    detail: t.Optional(
      t.String({ description: 'Explains the failure issue in more detail using hard-coded text.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'FAILURE_TYPE_UNSPECIFIED',
          'PUSH_FAILED',
          'PUSH_IMAGE_NOT_FOUND',
          'PUSH_NOT_AUTHORIZED',
          'LOGGING_FAILURE',
          'USER_BUILD_STEP',
          'FETCH_SOURCE_FAILED',
        ],
        { description: 'The name of the failure.', default: undefined },
      ),
    ),
  },
  { description: 'A fatal problem encountered during the execution of the build.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
      }),
    ),
  },
  {
    description:
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      }),
    ),
  },
  {
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema = t.Object(
  {
    defaultLogsBucketBehavior: t.Optional(
      t.UnionEnum(['DEFAULT_LOGS_BUCKET_BEHAVIOR_UNSPECIFIED', 'REGIONAL_USER_OWNED_BUCKET'], {
        description: 'Optional. Option to specify how default logs buckets are setup.',
        default: undefined,
      }),
    ),
    diskSizeGb: t.Optional(
      t.String({
        description:
          'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
      }),
    ),
    dynamicSubstitutions: t.Optional(
      t.Boolean({
        description:
          'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
      }),
    ),
    env: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    logStreamingOption: t.Optional(
      t.UnionEnum(['STREAM_DEFAULT', 'STREAM_ON', 'STREAM_OFF'], {
        description: 'Option to define build log streaming behavior to Google Cloud Storage.',
        default: undefined,
      }),
    ),
    logging: t.Optional(
      t.UnionEnum(
        [
          'LOGGING_UNSPECIFIED',
          'LEGACY',
          'GCS_ONLY',
          'STACKDRIVER_ONLY',
          'CLOUD_LOGGING_ONLY',
          'NONE',
        ],
        {
          description:
            'Option to specify the logging mode, which determines if and where build logs are stored.',
          default: undefined,
        },
      ),
    ),
    machineType: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'N1_HIGHCPU_8', 'N1_HIGHCPU_32', 'E2_HIGHCPU_8', 'E2_HIGHCPU_32'],
        {
          description: 'Compute Engine machine type on which to run the build.',
          default: undefined,
        },
      ),
    ),
    pool: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema),
    requestedVerifyOption: t.Optional(
      t.UnionEnum(['NOT_VERIFIED', 'VERIFIED'], {
        description: 'Requested verifiability options.',
        default: undefined,
      }),
    ),
    secretEnv: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
      }),
    ),
    sourceProvenanceHash: t.Optional(
      t.Array(t.UnionEnum(['NONE', 'SHA256', 'MD5', 'SHA512'], { default: undefined }), {
        description: 'Requested hash for SourceProvenance.',
      }),
    ),
    substitutionOption: t.Optional(
      t.UnionEnum(['MUST_MATCH', 'ALLOW_LOOSE'], {
        description:
          'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
        default: undefined,
      }),
    ),
    volumes: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema, {
        description:
          'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    workerPool: t.Optional(
      t.String({ description: 'This field deprecated; please use `pool.name` instead.' }),
    ),
  },
  { description: 'Optional arguments to enable specific features of builds.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema = t.Object(
  {
    digest: t.Optional(t.String({ description: 'Docker Registry 2.0 digest.' })),
    name: t.Optional(
      t.String({
        description:
          'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
      }),
    ),
    pushTiming: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
  },
  { description: 'An image built by the pipeline.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['NONE', 'SHA256', 'MD5', 'SHA512'], {
        description: 'The type of hash that was performed.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.String({ format: 'byte', description: 'The hash value.' })),
  },
  { description: 'Container message for hash values.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema = t.Object(
  {
    fileHash: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema, {
        description: 'Collection of file hashes.',
      }),
    ),
  },
  {
    description:
      'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema = t.Object(
  {
    fileHashes: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema),
    pushTiming: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    uri: t.Optional(t.String({ description: 'URI of the uploaded artifact.' })),
  },
  { description: 'A Maven artifact uploaded using the MavenArtifact directive.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema = t.Object(
  {
    fileHashes: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema),
    pushTiming: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    uri: t.Optional(t.String({ description: 'URI of the uploaded npm package.' })),
  },
  { description: 'An npm package uploaded to Artifact Registry using the NpmPackage directive.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema = t.Object(
  {
    fileHashes: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema),
    pushTiming: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    uri: t.Optional(t.String({ description: 'URI of the uploaded artifact.' })),
  },
  { description: 'Artifact uploaded using the PythonPackage directive.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema = t.Object(
  {
    artifactManifest: t.Optional(
      t.String({
        description:
          'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      }),
    ),
    artifactTiming: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    buildStepImages: t.Optional(
      t.Array(t.String(), {
        description:
          'List of build step digests, in the order corresponding to build step indices.',
      }),
    ),
    buildStepOutputs: t.Optional(
      t.Array(t.String({ format: 'byte' }), {
        description:
          'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
      }),
    ),
    images: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema, {
        description: 'Container images that were built as a part of the build.',
      }),
    ),
    mavenArtifacts: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema, {
        description: 'Maven artifacts uploaded to Artifact Registry at the end of the build.',
      }),
    ),
    npmPackages: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema, {
        description: 'Npm packages uploaded to Artifact Registry at the end of the build.',
      }),
    ),
    numArtifacts: t.Optional(
      t.String({
        description:
          'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      }),
    ),
    pythonPackages: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema, {
        description: 'Python artifacts uploaded to Artifact Registry at the end of the build.',
      }),
    ),
  },
  { description: 'Artifacts created by the build pipeline.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema = t.Object(
  {
    kmsKeyName: t.Optional(
      t.String({ description: 'Cloud KMS key name to use to decrypt these envs.' }),
    ),
    secretEnv: t.Optional(
      t.Record(t.String(), t.String({ format: 'byte' }), {
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      }),
    ),
  },
  {
    description:
      'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema = t.Object(
  {
    dir: t.Optional(
      t.String({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      }),
    ),
    revision: t.Optional(
      t.String({
        description:
          'The revision to fetch from the Git repository such as a branch, a tag, a commit SHA, or any Git ref. Cloud Build uses `git fetch` to fetch the revision from the Git repository; therefore make sure that the string you provide for `revision` is parsable by the command. For information on string values accepted by `git fetch`, see https://git-scm.com/docs/gitrevisions#_specifying_revisions. For information on `git fetch`, see https://git-scm.com/docs/git-fetch.',
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Location of the Git repo to build. This will be used as a `git remote`, see https://git-scm.com/docs/git-remote.',
      }),
    ),
  },
  { description: 'Location of the source in any accessible Git repository.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema = t.Object(
  {
    branchName: t.Optional(
      t.String({
        description:
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
    commitSha: t.Optional(t.String({ description: 'Explicit commit SHA to build.' })),
    dir: t.Optional(
      t.String({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      }),
    ),
    invertRegex: t.Optional(
      t.Boolean({
        description:
          'Only trigger a build if the revision regex does NOT match the revision regex.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
      }),
    ),
    repoName: t.Optional(t.String({ description: 'Name of the Cloud Source Repository.' })),
    substitutions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
      }),
    ),
    tagName: t.Optional(
      t.String({
        description:
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
  },
  { description: 'Location of the source in a Google Cloud Source Repository.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema = t.Object(
  {
    bucket: t.Optional(
      t.String({
        description:
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: t.Optional(
      t.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: t.Optional(
      t.String({
        description:
          'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
      }),
    ),
  },
  { description: 'Location of the source in an archive file in Google Cloud Storage.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema = t.Object(
  {
    bucket: t.Optional(
      t.String({
        description:
          'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: t.Optional(
      t.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: t.Optional(
      t.String({
        description:
          'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
      }),
    ),
  },
  {
    description:
      'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema = t.Object(
  {
    gitSource: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema),
    repoSource: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema),
    storageSource: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema),
    storageSourceManifest: t.Optional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema,
    ),
  },
  { description: 'Location of the source in a supported storage service.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema = t.Object(
  {
    fileHashes: t.ReadonlyOptional(
      t.Record(t.String(), ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema, {
        description:
          'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
        readOnly: true,
      }),
    ),
    resolvedRepoSource: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema),
    resolvedStorageSource: t.Optional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema,
    ),
    resolvedStorageSourceManifest: t.Optional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema,
    ),
  },
  {
    description:
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema = t.Object(
  {
    allowExitCodes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      }),
    ),
    allowFailure: t.Optional(
      t.Boolean({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      }),
    ),
    args: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      }),
    ),
    dir: t.Optional(
      t.String({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      }),
    ),
    entrypoint: t.Optional(
      t.String({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      }),
    ),
    env: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    exitCode: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Return code from running the step.',
        readOnly: true,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      }),
    ),
    pullTiming: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    script: t.Optional(
      t.String({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      }),
    ),
    secretEnv: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATUS_UNKNOWN',
          'PENDING',
          'QUEUED',
          'WORKING',
          'SUCCESS',
          'FAILURE',
          'INTERNAL_ERROR',
          'TIMEOUT',
          'CANCELLED',
          'EXPIRED',
        ],
        {
          description:
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      }),
    ),
    timing: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    volumes: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema, {
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    waitFor: t.Optional(
      t.Array(t.String(), {
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      }),
    ),
  },
  { description: 'A step in the build pipeline.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema = t.Object(
  {
    priority: t.Optional(
      t.UnionEnum(['PRIORITY_UNSPECIFIED', 'INFO', 'WARNING', 'ALERT'], {
        description: 'The priority for this warning.',
        default: undefined,
      }),
    ),
    text: t.Optional(t.String({ description: 'Explanation of the warning generated.' })),
  },
  { description: 'A non-fatal problem encountered during the execution of the build.' },
)

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema = t.Object(
  {
    approval: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema),
    artifacts: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema),
    availableSecrets: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema),
    buildTriggerId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the request to create the build was received.',
        readOnly: true,
      }),
    ),
    failureInfo: t.ReadonlyOptional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema,
    ),
    finishTime: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. Unique identifier of the build.', readOnly: true }),
    ),
    images: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
      }),
    ),
    logUrl: t.ReadonlyOptional(
      t.String({
        description: 'Output only. URL to logs for this build in Google Cloud Console.',
        readOnly: true,
      }),
    ),
    logsBucket: t.Optional(
      t.String({
        description:
          'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
        readOnly: true,
      }),
    ),
    options: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema),
    projectId: t.ReadonlyOptional(
      t.String({ description: 'Output only. ID of the project.', readOnly: true }),
    ),
    queueTtl: t.Optional(
      t.String({
        description:
          'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
      }),
    ),
    results: t.ReadonlyOptional(ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema),
    secrets: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema, {
        description:
          'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
      }),
    ),
    source: t.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema),
    sourceProvenance: t.ReadonlyOptional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema,
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which execution of the build was started.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATUS_UNKNOWN',
          'PENDING',
          'QUEUED',
          'WORKING',
          'SUCCESS',
          'FAILURE',
          'INTERNAL_ERROR',
          'TIMEOUT',
          'CANCELLED',
          'EXPIRED',
        ],
        { description: 'Output only. Status of the build.', readOnly: true, default: undefined },
      ),
    ),
    statusDetail: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Customer-readable message about the current status.',
        readOnly: true,
      }),
    ),
    steps: t.Optional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema, {
        description: 'Required. The operations to be performed on the workspace.',
      }),
    ),
    substitutions: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Substitutions data for `Build` resource.' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'Tags for annotation of a `Build`. These are not docker tags.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is 60 minutes.',
      }),
    ),
    timing: t.ReadonlyOptional(
      t.Record(t.String(), ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema, {
        description:
          'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
        readOnly: true,
      }),
    ),
    warnings: t.ReadonlyOptional(
      t.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema, {
        description:
          'Output only. Non-fatal problems encountered during the execution of the build.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FixableTotalByDigestSchema = t.Object(
  {
    fixableCount: t.Optional(
      t.String({
        description: 'The number of fixable vulnerabilities associated with this resource.',
      }),
    ),
    resource: t.Optional(ResourceSchema),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
        description:
          'The severity for this count. SEVERITY_UNSPECIFIED indicates total across all severities.',
        default: undefined,
      }),
    ),
    totalCount: t.Optional(
      t.String({
        description: 'The total number of vulnerabilities associated with this resource.',
      }),
    ),
  },
  { description: 'Per resource and severity counts of fixable and total vulnerabilities.' },
)

export const GetPolicyOptionsSchema = t.Object(
  {
    requestedPolicyVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export const GetIamPolicyRequestSchema = t.Object(
  { options: t.Optional(GetPolicyOptionsSchema) },
  { description: 'Request message for `GetIamPolicy` method.' },
)

export const GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Output only. The time this operation was created.' }),
    ),
    endTime: t.Optional(
      t.String({
        description: 'Output only. The time that this operation was marked completed or failed.',
      }),
    ),
  },
  {
    description:
      'Metadata for all operations used and required for all operations that created by Container Analysis Providers',
  },
)

export const ListNoteOccurrencesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Token to provide to skip to a particular spot in the list.' }),
    ),
    occurrences: t.Optional(
      t.Array(OccurrenceSchema, { description: 'The occurrences attached to the specified note.' }),
    ),
  },
  { description: 'Response for listing occurrences for a note.' },
)

export const ListNotesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
      }),
    ),
    notes: t.Optional(t.Array(NoteSchema, { description: 'The notes requested.' })),
  },
  { description: 'Response for listing notes.' },
)

export const ListOccurrencesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
      }),
    ),
    occurrences: t.Optional(
      t.Array(OccurrenceSchema, { description: 'The occurrences requested.' }),
    ),
  },
  { description: 'Response for listing occurrences.' },
)

export const PolicySchema = t.Object(
  {
    bindings: t.Optional(
      t.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const SetIamPolicyRequestSchema = t.Object(
  { policy: t.Optional(PolicySchema) },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const VulnerabilityOccurrencesSummarySchema = t.Object(
  {
    counts: t.Optional(
      t.Array(FixableTotalByDigestSchema, {
        description: 'A listing by resource of the number of fixable and total vulnerabilities.',
      }),
    ),
  },
  {
    description:
      'A summary of how many vulnerability occurrences there are per resource and severity type.',
  },
)
