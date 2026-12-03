import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AliasContextSchema = type({
  'kind?': type("'KIND_UNSPECIFIED' | 'FIXED' | 'MOVABLE' | 'OTHER'").describe('The alias kind.'),
  'name?': type('string').describe('The alias name.'),
}).describe('An alias to a repo revision.')

export type AliasContext = typeof AliasContextSchema.infer

export const AnalysisCompletedSchema = type({ 'analysisType?': 'string[]' }).describe(
  'Indicates which analysis completed successfully. Multiple types of analysis can be performed on a single resource.',
)

export type AnalysisCompleted = typeof AnalysisCompletedSchema.infer

export const ArtifactSchema = type({
  'checksum?': type('string').describe(
    'Hash or checksum value of a binary, or Docker Registry 2.0 digest of a container.',
  ),
  'id?': type('string').describe(
    'Artifact ID, if any; for container images, this will be a URL by digest like `gcr.io/projectID/imagename@sha256:123456`.',
  ),
  'names?': type('string[]').describe(
    'Related artifact names. This may be the path to a binary or jar file, or in the case of a container build, the name used to push the container image to Google Container Registry, as presented to `docker push`. Note that a single Artifact ID can have multiple names, for example if two tags are applied to one image.',
  ),
}).describe('Artifact describes a build product.')

export type Artifact = typeof ArtifactSchema.infer

export const ArtifactHashesSchema = type({ 'sha256?': 'string' }).describe(
  'Defines a hash object for use in Materials and Products.',
)

export type ArtifactHashes = typeof ArtifactHashesSchema.infer

export const ArtifactRuleSchema = type({ 'artifactRule?': 'string[]' }).describe(
  'Defines an object to declare an in-toto artifact rule',
)

export type ArtifactRule = typeof ArtifactRuleSchema.infer

export const JustificationSchema = type({
  'details?': type('string').describe('Additional details on why this justification was chosen.'),
  'justificationType?': type(
    "'JUSTIFICATION_TYPE_UNSPECIFIED' | 'COMPONENT_NOT_PRESENT' | 'VULNERABLE_CODE_NOT_PRESENT' | 'VULNERABLE_CODE_NOT_IN_EXECUTE_PATH' | 'VULNERABLE_CODE_CANNOT_BE_CONTROLLED_BY_ADVERSARY' | 'INLINE_MITIGATIONS_ALREADY_EXIST'",
  ).describe('The justification type for this vulnerability.'),
}).describe(
  'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
)

export type Justification = typeof JustificationSchema.infer

export const RelatedUrlSchema = type({
  'label?': type('string').describe('Label to describe usage of the URL.'),
  'url?': type('string').describe('Specific URL associated with the resource.'),
}).describe('Metadata for any related URL information.')

export type RelatedUrl = typeof RelatedUrlSchema.infer

export const RemediationSchema = type({
  'details?': type('string').describe(
    'Contains a comprehensive human-readable discussion of the remediation.',
  ),
  'remediationType?': type(
    "'REMEDIATION_TYPE_UNSPECIFIED' | 'MITIGATION' | 'NO_FIX_PLANNED' | 'NONE_AVAILABLE' | 'VENDOR_FIX' | 'WORKAROUND'",
  ).describe('The type of remediation that can be applied.'),
  'remediationUri?': RelatedUrlSchema.describe('Contains the URL where to obtain the remediation.'),
}).describe('Specifies details on how to handle (and presumably, fix) a vulnerability.')

export type Remediation = typeof RemediationSchema.infer

export const AssessmentSchema = type({
  'cve?': type('string').describe(
    'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
  ),
  'impacts?': type('string[]').describe(
    'Contains information about the impact of this vulnerability, this will change with time.',
  ),
  'justification?': JustificationSchema.describe(
    'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
  ),
  'longDescription?': type('string').describe('A detailed description of this Vex.'),
  'relatedUris?': type(RelatedUrlSchema)
    .array()
    .describe(
      'Holds a list of references associated with this vulnerability item and assessment. These uris have additional information about the vulnerability and the assessment itself. E.g. Link to a document which details how this assessment concluded the state of this vulnerability.',
    ),
  'remediations?': type(RemediationSchema)
    .array()
    .describe('Specifies details on how to handle (and presumably, fix) a vulnerability.'),
  'shortDescription?': type('string').describe('A one sentence description of this Vex.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'AFFECTED' | 'NOT_AFFECTED' | 'FIXED' | 'UNDER_INVESTIGATION'",
  ).describe('Provides the state of this Vulnerability assessment.'),
}).describe(
  'Assessment provides all information that is related to a single vulnerability for this product.',
)

export type Assessment = typeof AssessmentSchema.infer

export const SignatureSchema = type({
  'publicKeyId?': type('string').describe(
    'The identifier for the public key that verifies this signature. * The `public_key_id` is required. * The `public_key_id` SHOULD be an RFC3986 conformant URI. * When possible, the `public_key_id` SHOULD be an immutable reference, such as a cryptographic digest. Examples of valid `public_key_id`s: OpenPGP V4 public key fingerprint: * "openpgp4fpr:74FAF3B861BDA0870C7B6DEF607E48D2A663AEEA" See https://www.iana.org/assignments/uri-schemes/prov/openpgp4fpr for more details on this scheme. RFC6920 digest-named SubjectPublicKeyInfo (digest of the DER serialization): * "ni:///sha-256;cD9o9Cq6LG3jD0iKXqEi_vdjJGecm_iXkbqVoScViaU" * "nih:///sha-256;703f68f42aba2c6de30f488a5ea122fef76324679c9bf89791ba95a1271589a5"',
  ),
  'signature?': type('string').describe(
    'The content of the signature, an opaque bytestring. The payload that this signature verifies MUST be unambiguously provided with the Signature during verification. A wrapper message might provide the payload explicitly. Alternatively, a message might have a canonical serialization that can always be unambiguously computed to derive the payload.',
  ),
}).describe(
  'Verifiers (e.g. Kritis implementations) MUST verify signatures with respect to the trust anchors defined in policy (e.g. a Kritis policy). Typically this means that the verifier has been configured with a map from `public_key_id` to public key material (and any required parameters, e.g. signing algorithm). In particular, verification implementations MUST NOT treat the signature `public_key_id` as anything more than a key lookup hint. The `public_key_id` DOES NOT validate or authenticate a public key; it only provides a mechanism for quickly selecting a public key ALREADY CONFIGURED on the verifier through a trusted channel. Verification implementations MUST reject signatures in any of the following circumstances: * The `public_key_id` is not recognized by the verifier. * The public key that `public_key_id` refers to does not verify the signature with respect to the payload. The `signature` contents SHOULD NOT be "attached" (where the payload is included with the serialized `signature` bytes). Verifiers MUST ignore any "attached" payload and only verify signatures with respect to explicitly provided payload (e.g. a `payload` field on the proto message that holds this Signature, or the canonical serialization of the proto message that holds this signature).',
)

export type Signature = typeof SignatureSchema.infer

export const GenericSignedAttestationSchema = type({
  'contentType?': type("'CONTENT_TYPE_UNSPECIFIED' | 'SIMPLE_SIGNING_JSON'").describe(
    'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
  ),
  'serializedPayload?': type('string').describe(
    'The serialized payload that is verified by one or more `signatures`. The encoding and semantic meaning of this payload must match what is set in `content_type`.',
  ),
  'signatures?': type(SignatureSchema)
    .array()
    .describe(
      'One or more signatures over `serialized_payload`. Verifier implementations should consider this attestation message verified if at least one `signature` verifies `serialized_payload`. See `Signature` in common.proto for more details on signature structure and verification.',
    ),
}).describe(
  'An attestation wrapper that uses the Grafeas `Signature` message. This attestation must define the `serialized_payload` that the `signatures` verify and any metadata necessary to interpret that plaintext. The signatures should always be over the `serialized_payload` bytestring.',
)

export type GenericSignedAttestation = typeof GenericSignedAttestationSchema.infer

export const PgpSignedAttestationSchema = type({
  'contentType?': type("'CONTENT_TYPE_UNSPECIFIED' | 'SIMPLE_SIGNING_JSON'").describe(
    'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
  ),
  'pgpKeyId?': type('string').describe(
    'The cryptographic fingerprint of the key used to generate the signature, as output by, e.g. `gpg --list-keys`. This should be the version 4, full 160-bit fingerprint, expressed as a 40 character hexadecimal string. See https://tools.ietf.org/html/rfc4880#section-12.2 for details. Implementations may choose to acknowledge "LONG", "SHORT", or other abbreviated key IDs, but only the full fingerprint is guaranteed to work. In gpg, the full fingerprint can be retrieved from the `fpr` field returned when calling --list-keys with --with-colons. For example: ``` gpg --with-colons --with-fingerprint --force-v4-certs \\ --list-keys attester@example.com tru::1:1513631572:0:3:1:5 pub:...... fpr:::::::::24FF6481B76AC91E66A00AC657A93A81EF3AE6FB: ``` Above, the fingerprint is `24FF6481B76AC91E66A00AC657A93A81EF3AE6FB`.',
  ),
  'signature?': type('string').describe(
    'Required. The raw content of the signature, as output by GNU Privacy Guard (GPG) or equivalent. Since this message only supports attached signatures, the payload that was signed must be attached. While the signature format supported is dependent on the verification implementation, currently only ASCII-armored (`--armor` to gpg), non-clearsigned (`--sign` rather than `--clearsign` to gpg) are supported. Concretely, `gpg --sign --armor --output=signature.gpg payload.json` will create the signature content expected in this field in `signature.gpg` for the `payload.json` attestation payload.',
  ),
}).describe(
  'An attestation wrapper with a PGP-compatible signature. This message only supports `ATTACHED` signatures, where the payload that is signed is included alongside the signature itself in the same file.',
)

export type PgpSignedAttestation = typeof PgpSignedAttestationSchema.infer

export const AttestationSchema = type({
  'genericSignedAttestation?': GenericSignedAttestationSchema,
  'pgpSignedAttestation?': PgpSignedAttestationSchema.describe('A PGP signed attestation.'),
}).describe(
  'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for look-up (how to find this attestation if you already know the authority and artifact to be verified) and intent (which authority was this attestation intended to sign for).',
)

export type Attestation = typeof AttestationSchema.infer

export const HintSchema = type({
  'humanReadableName?': type('string').describe(
    'Required. The human readable name of this attestation authority, for example "qa".',
  ),
}).describe(
  'This submessage provides human-readable hints about the purpose of the authority. Because the name of a note acts as its resource reference, it is important to disambiguate the canonical name of the Note (which might be a UUID for security purposes) from "readable" names more suitable for debug output. Note that these hints should not be used to look up authorities in security sensitive contexts, such as when looking up attestations to verify.',
)

export type Hint = typeof HintSchema.infer

export const AuthoritySchema = type({
  'hint?': HintSchema.describe('Hint hints at the purpose of the attestation authority.'),
}).describe(
  'Note kind that represents a logical attestation "role" or "authority". For example, an organization might have one `Authority` for "QA" and one for "build". This note is intended to act strictly as a grouping mechanism for the attached occurrences (Attestations). This grouping mechanism also provides a security boundary, since IAM ACLs gate the ability for a principle to attach an occurrence to a given note. It also provides a single point of lookup to find all attached attestation occurrences, even if they don\'t all live in the same project.',
)

export type Authority = typeof AuthoritySchema.infer

export const FingerprintSchema = type({
  'v1Name?': type('string').describe(
    "Required. The layer ID of the final layer in the Docker image's v1 representation.",
  ),
  'v2Blob?': type('string[]').describe(
    'Required. The ordered list of v2 blobs that represent a given image.',
  ),
  'v2Name?': type('string').describe(
    'Output only. The name of the image\'s v2 blobs computed via: [bottom] := v2_blobbottom := sha256(v2_blob[N] + " " + v2_name[N+1]) Only the name of the final blob is kept.',
  ),
}).describe('A set of properties that uniquely identify a given Docker image.')

export type Fingerprint = typeof FingerprintSchema.infer

export const BasisSchema = type({
  'fingerprint?': FingerprintSchema.describe(
    'Required. Immutable. The fingerprint of the base image.',
  ),
  'resourceUrl?': type('string').describe(
    'Required. Immutable. The resource_url for the resource representing the basis of associated occurrence images.',
  ),
}).describe(
  'Basis describes the base image portion (Note) of the DockerImage relationship. Linked occurrences are derived from this or an equivalent image via: FROM Or an equivalent reference, e.g. a tag of the resource_url.',
)

export type Basis = typeof BasisSchema.infer

export const BuildSignatureSchema = type({
  'keyId?': type('string').describe(
    'An ID for the key used to sign. This could be either an ID for the key stored in `public_key` (such as the ID or fingerprint for a PGP key, or the CN for a cert), or a reference to an external key (such as a reference to a key in Cloud Key Management Service).',
  ),
  'keyType?': type("'KEY_TYPE_UNSPECIFIED' | 'PGP_ASCII_ARMORED' | 'PKIX_PEM'").describe(
    'The type of the key, either stored in `public_key` or referenced in `key_id`.',
  ),
  'publicKey?': type('string').describe(
    'Public key of the builder which can be used to verify that the related findings are valid and unchanged. If `key_type` is empty, this defaults to PEM encoded public keys. This field may be empty if `key_id` references an external key. For Cloud Build based signatures, this is a PEM encoded public key. To verify the Cloud Build signature, place the contents of this field into a file (public.pem). The signature field is base64-decoded into its binary representation in signature.bin, and the provenance bytes from `BuildDetails` are base64-decoded into a binary representation in signed.bin. OpenSSL can then verify the signature: `openssl sha256 -verify public.pem -signature signature.bin signed.bin`',
  ),
  'signature?': type('string').describe(
    'Required. Signature of the related `BuildProvenance`. In JSON, this is base-64 encoded.',
  ),
}).describe('Message encapsulating the signature of the verified build.')

export type BuildSignature = typeof BuildSignatureSchema.infer

export const BuildSchema = type({
  'builderVersion?': type('string').describe(
    'Required. Immutable. Version of the builder which produced this build.',
  ),
  'signature?': BuildSignatureSchema.describe(
    'Signature of the build in occurrences pointing to this build note containing build details.',
  ),
}).describe(
  "Note holding the version of the provider's builder and the signature of the provenance message in the build details occurrence.",
)

export type Build = typeof BuildSchema.infer

export const DeployableSchema = type({
  'resourceUri?': type('string[]').describe(
    'Required. Resource URI for the artifact being deployed.',
  ),
}).describe('An artifact that can be deployed in some runtime.')

export type Deployable = typeof DeployableSchema.infer

export const DiscoverySchema = type({
  'analysisKind?': type(
    "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
  ).describe('Required. Immutable. The kind of analysis that is handled by this discovery.'),
}).describe(
  "A note that indicates a type of analysis a provider would perform. This note exists in a provider's project. A `Discovery` occurrence is created in a consumer's project at the start of analysis.",
)

export type Discovery = typeof DiscoverySchema.infer

export const SigningKeySchema = type({
  'keyId?': type('string').describe('key_id is an identifier for the signing key.'),
  'keyScheme?': type('string').describe(
    'This field contains the corresponding signature scheme. Eg: "rsassa-pss-sha256".',
  ),
  'keyType?': type('string').describe(
    'This field identifies the specific signing method. Eg: "rsa", "ed25519", and "ecdsa".',
  ),
  'publicKeyValue?': type('string').describe('This field contains the actual public key.'),
}).describe(
  'This defines the format used to record keys used in the software supply chain. An in-toto link is attested using one or more keys defined in the in-toto layout. An example of this is: { "key_id": "776a00e29f3559e0141b3b096f696abc6cfb0c657ab40f441132b345b0...", "key_type": "rsa", "public_key_value": "-----BEGIN PUBLIC KEY-----\\nMIIBojANBgkqhkiG9w0B...", "key_scheme": "rsassa-pss-sha256" } The format for in-toto\'s key definition can be found in section 4.2 of the in-toto specification.',
)

export type SigningKey = typeof SigningKeySchema.infer

export const InTotoSchema = type({
  'expectedCommand?': type('string[]').describe(
    'This field contains the expected command used to perform the step.',
  ),
  'expectedMaterials?': type(ArtifactRuleSchema)
    .array()
    .describe(
      'The following fields contain in-toto artifact rules identifying the artifacts that enter this supply chain step, and exit the supply chain step, i.e. materials and products of the step.',
    ),
  'expectedProducts?': type(ArtifactRuleSchema).array(),
  'signingKeys?': type(SigningKeySchema)
    .array()
    .describe(
      'This field contains the public keys that can be used to verify the signatures on the step metadata.',
    ),
  'stepName?': type('string').describe(
    'This field identifies the name of the step in the supply chain.',
  ),
  'threshold?': type('string').describe(
    "This field contains a value that indicates the minimum number of keys that need to be used to sign the step's in-toto link.",
  ),
}).describe(
  'This contains the fields corresponding to the definition of a software supply chain step in an in-toto layout. This information goes into a Grafeas note.',
)

export type InToto = typeof InTotoSchema.infer

export const DigestSchema = type({
  'algo?': type('string').describe('`SHA1`, `SHA512` etc.'),
  'digestBytes?': type('string').describe('Value of the digest.'),
}).describe('Digest information.')

export type Digest = typeof DigestSchema.infer

export const VersionSchema = type({
  'epoch?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used to correct mistakes in the version numbering scheme.',
  ),
  'inclusive?': type('boolean').describe(
    'Whether this version is specifying part of an inclusive range. Grafeas does not have the capability to specify version ranges; instead we have fields that specify start version and end versions. At times this is insufficient - we also need to specify whether the version is included in the range or is excluded from the range. This boolean is expected to be set to true when the version is included in a range.',
  ),
  'kind?': type("'VERSION_KIND_UNSPECIFIED' | 'NORMAL' | 'MINIMUM' | 'MAXIMUM'").describe(
    'Required. Distinguishes between sentinel MIN/MAX versions and normal versions.',
  ),
  'name?': type('string').describe(
    'Required only when version kind is NORMAL. The main part of the version name.',
  ),
  'revision?': type('string').describe(
    'The iteration of the package build from the above version.',
  ),
}).describe('Version contains structured information about the version of a package.')

export type Version = typeof VersionSchema.infer

export const DistributionSchema = type({
  'architecture?': type("'ARCHITECTURE_UNSPECIFIED' | 'X86' | 'X64'").describe(
    'The CPU architecture for which packages in this distribution channel were built.',
  ),
  'cpeUri?': type('string').describe(
    'Required. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
  ),
  'description?': type('string').describe(
    'The distribution channel-specific description of this package.',
  ),
  'latestVersion?': VersionSchema.describe(
    'The latest available version of this package in this distribution channel.',
  ),
  'maintainer?': type('string').describe(
    'A freeform string denoting the maintainer of this package.',
  ),
  'url?': type('string').describe('The distribution channel-specific homepage for this package.'),
}).describe(
  "This represents a particular channel of distribution for a given package. E.g., Debian's jessie-backports dpkg mirror.",
)

export type Distribution = typeof DistributionSchema.infer

export const LicenseSchema = type({
  'comments?': type('string').describe('Comments'),
  'expression?': type('string').describe(
    'Often a single license can be used to represent the licensing terms. Sometimes it is necessary to include a choice of one or more licenses or some combination of license identifiers. Examples: "LGPL-2.1-only OR MIT", "LGPL-2.1-only AND MIT", "GPL-2.0-or-later WITH Bison-exception-2.2".',
  ),
}).describe('License information.')

export type License = typeof LicenseSchema.infer

export const PackageSchema = type({
  'architecture?': type("'ARCHITECTURE_UNSPECIFIED' | 'X86' | 'X64'").describe(
    'The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
  ),
  'cpeUri?': type('string').describe(
    'The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
  ),
  'description?': type('string').describe('The description of this package.'),
  'digest?': type(DigestSchema)
    .array()
    .describe(
      'Hash value, typically a file digest, that allows unique identification a specific package.',
    ),
  'distribution?': type(DistributionSchema)
    .array()
    .describe('The various channels by which a package is distributed.'),
  'license?': LicenseSchema.describe(
    'Licenses that have been declared by the authors of the package.',
  ),
  'maintainer?': type('string').describe(
    'A freeform text denoting the maintainer of this package.',
  ),
  'name?': type('string').describe('Required. Immutable. The name of the package.'),
  'packageType?': type('string').describe(
    'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
  ),
  'url?': type('string').describe('The homepage for this package.'),
  'version?': VersionSchema.describe('The version of the package.'),
}).describe('Package represents a particular package version.')

export type Package = typeof PackageSchema.infer

export const DocumentNoteSchema = type({
  'dataLicence?': type('string').describe(
    'Compliance with the SPDX specification includes populating the SPDX fields therein with data related to such fields ("SPDX-Metadata")',
  ),
  'spdxVersion?': type('string').describe(
    'Provide a reference number that can be used to understand how to parse and interpret the rest of the file',
  ),
}).describe(
  'DocumentNote represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
)

export type DocumentNote = typeof DocumentNoteSchema.infer

export const SBOMReferenceNoteSchema = type({
  'format?': type('string').describe(
    'The format that SBOM takes. E.g. may be spdx, cyclonedx, etc...',
  ),
  'version?': type('string').describe(
    'The version of the format that the SBOM takes. E.g. if the format is spdx, the version may be 2.3.',
  ),
}).describe('The note representing an SBOM reference.')

export type SBOMReferenceNote = typeof SBOMReferenceNoteSchema.infer

export const FileNoteSchema = type({
  'checksum?': type('string[]').describe(
    'Provide a unique identifier to match analysis information on each specific file in a package',
  ),
  'fileType?': type(
    "'FILE_TYPE_UNSPECIFIED' | 'SOURCE' | 'BINARY' | 'ARCHIVE' | 'APPLICATION' | 'AUDIO' | 'IMAGE' | 'TEXT' | 'VIDEO' | 'DOCUMENTATION' | 'SPDX' | 'OTHER'",
  ).describe('This field provides information about the type of file identified'),
  'title?': type('string').describe(
    'Identify the full path and filename that corresponds to the file information in this section',
  ),
}).describe(
  'FileNote represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
)

export type FileNote = typeof FileNoteSchema.infer

export const ExternalRefSchema = type({
  'category?': type(
    "'CATEGORY_UNSPECIFIED' | 'SECURITY' | 'PACKAGE_MANAGER' | 'PERSISTENT_ID' | 'OTHER'",
  ).describe(
    'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
  ),
  'comment?': type('string').describe(
    'Human-readable information about the purpose and target of the reference',
  ),
  'locator?': type('string').describe(
    'The unique string with no spaces necessary to access the package-specific information, metadata, or content within the target location',
  ),
  'type?': type('string').describe(
    "Type of category (e.g. 'npm' for the PACKAGE_MANAGER category)",
  ),
}).describe(
  'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
)

export type ExternalRef = typeof ExternalRefSchema.infer

export const PackageInfoNoteSchema = type({
  'analyzed?': type('boolean').describe(
    'Indicates whether the file content of this package has been available for or subjected to analysis when creating the SPDX document',
  ),
  'attribution?': type('string').describe(
    'A place for the SPDX data creator to record, at the package level, acknowledgements that may be needed to be communicated in some contexts',
  ),
  'checksum?': type('string').describe(
    'Provide an independently reproducible mechanism that permits unique identification of a specific package that correlates to the data in this SPDX file',
  ),
  'copyright?': type('string').describe(
    'Identify the copyright holders of the package, as well as any dates present',
  ),
  'detailedDescription?': type('string').describe('A more detailed description of the package'),
  'downloadLocation?': type('string').describe(
    'This section identifies the download Universal Resource Locator (URL), or a specific location within a version control system (VCS) for the package at the time that the SPDX file was created',
  ),
  'externalRefs?': type(ExternalRefSchema).array().describe('ExternalRef'),
  'filesLicenseInfo?': type('string[]').describe(
    'Contain the license the SPDX file creator has concluded as governing the This field is to contain a list of all licenses found in the package. The relationship between licenses (i.e., conjunctive, disjunctive) is not specified in this field – it is simply a listing of all licenses found',
  ),
  'homePage?': type('string').describe(
    "Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
  ),
  'licenseDeclared?': LicenseSchema.describe(
    'List the licenses that have been declared by the authors of the package',
  ),
  'originator?': type('string').describe(
    'If the package identified in the SPDX file originated from a different person or organization than identified as Package Supplier, this field identifies from where or whom the package originally came',
  ),
  'packageType?': type('string').describe('The type of package: OS, MAVEN, GO, GO_STDLIB, etc.'),
  'summaryDescription?': type('string').describe('A short description of the package'),
  'supplier?': type('string').describe(
    'Identify the actual distribution source for the package/directory identified in the SPDX file',
  ),
  'title?': type('string').describe(
    'Identify the full name of the package as given by the Package Originator',
  ),
  'verificationCode?': type('string').describe(
    'This field provides an independently reproducible mechanism identifying specific contents of a package based on the actual files (except the SPDX file itself, if it is included in the package) that make up each package and that correlates to the data in this SPDX file',
  ),
  'version?': type('string').describe('Identify the version of the package'),
}).describe(
  'PackageInfoNote represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
)

export type PackageInfoNote = typeof PackageInfoNoteSchema.infer

export const RelationshipNoteSchema = type({
  'type?': type
    .enumerated(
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
    )
    .describe('The type of relationship between the source and target SPDX elements'),
}).describe(
  'RelationshipNote represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
)

export type RelationshipNote = typeof RelationshipNoteSchema.infer

export const CVSSSchema = type({
  'attackComplexity?': type(
    "'ATTACK_COMPLEXITY_UNSPECIFIED' | 'ATTACK_COMPLEXITY_LOW' | 'ATTACK_COMPLEXITY_HIGH' | 'ATTACK_COMPLEXITY_MEDIUM'",
  ).describe('Defined in CVSS v3, CVSS v2'),
  'attackVector?': type(
    "'ATTACK_VECTOR_UNSPECIFIED' | 'ATTACK_VECTOR_NETWORK' | 'ATTACK_VECTOR_ADJACENT' | 'ATTACK_VECTOR_LOCAL' | 'ATTACK_VECTOR_PHYSICAL'",
  ).describe(
    'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. Defined in CVSS v3, CVSS v2',
  ),
  'authentication?': type(
    "'AUTHENTICATION_UNSPECIFIED' | 'AUTHENTICATION_MULTIPLE' | 'AUTHENTICATION_SINGLE' | 'AUTHENTICATION_NONE'",
  ).describe('Defined in CVSS v2'),
  'availabilityImpact?': type(
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE' | 'IMPACT_PARTIAL' | 'IMPACT_COMPLETE'",
  ).describe('Defined in CVSS v3, CVSS v2'),
  'baseScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The base score is a function of the base metric scores.'),
  'confidentialityImpact?': type(
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE' | 'IMPACT_PARTIAL' | 'IMPACT_COMPLETE'",
  ).describe('Defined in CVSS v3, CVSS v2'),
  'exploitabilityScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'impactScore?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'integrityImpact?': type(
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE' | 'IMPACT_PARTIAL' | 'IMPACT_COMPLETE'",
  ).describe('Defined in CVSS v3, CVSS v2'),
  'privilegesRequired?': type(
    "'PRIVILEGES_REQUIRED_UNSPECIFIED' | 'PRIVILEGES_REQUIRED_NONE' | 'PRIVILEGES_REQUIRED_LOW' | 'PRIVILEGES_REQUIRED_HIGH'",
  ).describe('Defined in CVSS v3'),
  'scope?': type("'SCOPE_UNSPECIFIED' | 'SCOPE_UNCHANGED' | 'SCOPE_CHANGED'").describe(
    'Defined in CVSS v3',
  ),
  'userInteraction?': type(
    "'USER_INTERACTION_UNSPECIFIED' | 'USER_INTERACTION_NONE' | 'USER_INTERACTION_REQUIRED'",
  ).describe('Defined in CVSS v3'),
}).describe(
  'Common Vulnerability Scoring System. This message is compatible with CVSS v2 and v3. For CVSS v2 details, see https://www.first.org/cvss/v2/guide CVSS v2 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v2-calculator For CVSS v3 details, see https://www.first.org/cvss/specification-document CVSS v3 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v3-calculator',
)

export type CVSS = typeof CVSSSchema.infer

export const CVSSv3Schema = type({
  'attackComplexity?':
    "'ATTACK_COMPLEXITY_UNSPECIFIED' | 'ATTACK_COMPLEXITY_LOW' | 'ATTACK_COMPLEXITY_HIGH'",
  'attackVector?': type(
    "'ATTACK_VECTOR_UNSPECIFIED' | 'ATTACK_VECTOR_NETWORK' | 'ATTACK_VECTOR_ADJACENT' | 'ATTACK_VECTOR_LOCAL' | 'ATTACK_VECTOR_PHYSICAL'",
  ).describe(
    'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments.',
  ),
  'availabilityImpact?': "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE'",
  'baseScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The base score is a function of the base metric scores.'),
  'confidentialityImpact?': "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE'",
  'exploitabilityScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'impactScore?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'integrityImpact?': "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE'",
  'privilegesRequired?':
    "'PRIVILEGES_REQUIRED_UNSPECIFIED' | 'PRIVILEGES_REQUIRED_NONE' | 'PRIVILEGES_REQUIRED_LOW' | 'PRIVILEGES_REQUIRED_HIGH'",
  'scope?': "'SCOPE_UNSPECIFIED' | 'SCOPE_UNCHANGED' | 'SCOPE_CHANGED'",
  'userInteraction?':
    "'USER_INTERACTION_UNSPECIFIED' | 'USER_INTERACTION_NONE' | 'USER_INTERACTION_REQUIRED'",
}).describe(
  'Deprecated. Common Vulnerability Scoring System version 3. For details, see https://www.first.org/cvss/specification-document',
)

export type CVSSv3 = typeof CVSSv3Schema.infer

export const VulnerabilityLocationSchema = type({
  'cpeUri?': type('string').describe(
    'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) format. Examples include distro or storage location for vulnerable jar.',
  ),
  'package?': type('string').describe('Required. The package being described.'),
  'version?': VersionSchema.describe('Required. The version of the package being described.'),
}).describe('The location of the vulnerability.')

export type VulnerabilityLocation = typeof VulnerabilityLocationSchema.infer

export const DetailSchema = type({
  'cpeUri?': type('string').describe(
    'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
  ),
  'description?': type('string').describe('A vendor-specific description of this note.'),
  'fixedLocation?': VulnerabilityLocationSchema.describe(
    'The fix for this specific package version.',
  ),
  'isObsolete?': type('boolean').describe(
    'Whether this detail is obsolete. Occurrences are expected not to point to obsolete details.',
  ),
  'maxAffectedVersion?': VersionSchema.describe(
    'The max version of the package in which the vulnerability exists.',
  ),
  'minAffectedVersion?': VersionSchema.describe(
    'The min version of the package in which the vulnerability exists.',
  ),
  'package?': type('string').describe(
    'Required. The name of the package where the vulnerability was found.',
  ),
  'packageType?': type('string').describe(
    'The type of package; whether native or non native(ruby gems, node.js packages etc).',
  ),
  'severityName?': type('string').describe(
    'The severity (eg: distro assigned severity) for this vulnerability.',
  ),
  'source?': type('string').describe(
    'The source from which the information in this Detail was obtained.',
  ),
  'sourceUpdateTime?': type('string').describe(
    'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
  ),
  'vendor?': type('string').describe('The name of the vendor of the product.'),
}).describe(
  'Identifies all appearances of this vulnerability in the package for a specific distro/location. For example: glibc in cpe:/o:debian:debian_linux:8 for versions 2.1 - 2.2',
)

export type Detail = typeof DetailSchema.infer

export const KnowledgeBaseSchema = type({
  'name?': type('string').describe('The KB name (generally of the form KB[0-9]+ i.e. KB123456).'),
  'url?': type('string').describe(
    'A link to the KB in the Windows update catalog - https://www.catalog.update.microsoft.com/',
  ),
})

export type KnowledgeBase = typeof KnowledgeBaseSchema.infer

export const WindowsDetailSchema = type({
  'cpeUri?': type('string').describe(
    'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
  ),
  'description?': type('string').describe('The description of the vulnerability.'),
  'fixingKbs?': type(KnowledgeBaseSchema)
    .array()
    .describe(
      "Required. The names of the KBs which have hotfixes to mitigate this vulnerability. Note that there may be multiple hotfixes (and thus multiple KBs) that mitigate a given vulnerability. Currently any listed kb's presence is considered a fix.",
    ),
  'name?': type('string').describe('Required. The name of the vulnerability.'),
})

export type WindowsDetail = typeof WindowsDetailSchema.infer

export const VulnerabilitySchema = type({
  'cvssScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The CVSS score for this vulnerability.'),
  'cvssV2?': CVSSSchema.describe('The full description of the CVSS for version 2.'),
  'cvssV3?': CVSSv3Schema.describe('The full description of the CVSS for version 3.'),
  'cvssVersion?': type("'CVSS_VERSION_UNSPECIFIED' | 'CVSS_VERSION_2' | 'CVSS_VERSION_3'").describe(
    'CVSS version used to populate cvss_score and severity.',
  ),
  'cwe?': type('string[]').describe(
    'A list of CWE for this vulnerability. For details, see: https://cwe.mitre.org/index.html',
  ),
  'details?': type(DetailSchema)
    .array()
    .describe(
      'All information about the package to specifically identify this vulnerability. One entry per (version range and cpe_uri) the package vulnerability has manifested in.',
    ),
  'severity?': type(
    "'SEVERITY_UNSPECIFIED' | 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'",
  ).describe('Note provider assigned impact of the vulnerability.'),
  'sourceUpdateTime?': type('string').describe(
    'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
  ),
  'windowsDetails?': type(WindowsDetailSchema)
    .array()
    .describe(
      "Windows details get their own format because the information format and model don't match a normal detail. Specifically Windows updates are done as patches, thus Windows vulnerabilities really are a missing package, rather than a package being at an incorrect version.",
    ),
}).describe('Vulnerability provides metadata about a security vulnerability in a Note.')

export type Vulnerability = typeof VulnerabilitySchema.infer

export const ProductSchema = type({
  'genericUri?': type('string').describe(
    'Contains a URI which is vendor-specific. Example: The artifact repository URL of an image.',
  ),
  'id?': type('string').describe(
    'Token that identifies a product so that it can be referred to from other parts in the document. There is no predefined format as long as it uniquely identifies a group in the context of the current document.',
  ),
  'name?': type('string').describe('Name of the product.'),
}).describe('Product contains information about a product and how to uniquely identify it.')

export type Product = typeof ProductSchema.infer

export const PublisherSchema = type({
  'issuingAuthority?': type('string').describe(
    "Provides information about the authority of the issuing party to release the document, in particular, the party's constituency and responsibilities or other obligations.",
  ),
  'name?': type('string').describe(
    "Name of the publisher. Examples: 'Google', 'Google Cloud Platform'.",
  ),
  'publisherNamespace?': type('string').describe(
    'The context or namespace. Contains a URL which is under control of the issuing party and can be used as a globally unique identifier for that issuing party. Example: https://csaf.io',
  ),
}).describe('Publisher contains information about the publisher of this Note.')

export type Publisher = typeof PublisherSchema.infer

export const VulnerabilityAssessmentNoteSchema = type({
  'assessment?': AssessmentSchema.describe(
    'Represents a vulnerability assessment for the product.',
  ),
  'languageCode?': type('string').describe(
    'Identifies the language used by this document, corresponding to IETF BCP 47 / RFC 5646.',
  ),
  'longDescription?': type('string').describe('A detailed description of this Vex.'),
  'product?': ProductSchema.describe('The product affected by this vex.'),
  'publisher?': PublisherSchema.describe('Publisher details of this Note.'),
  'shortDescription?': type('string').describe('A one sentence description of this Vex.'),
  'title?': type('string').describe('The title of the note. E.g. `Vex-Debian-11.4`'),
}).describe(
  "A single VulnerabilityAssessmentNote represents one particular product's vulnerability assessment for one CVE.",
)

export type VulnerabilityAssessmentNote = typeof VulnerabilityAssessmentNoteSchema.infer

export const NoteSchema = type({
  'attestationAuthority?': AuthoritySchema.describe('A note describing an attestation role.'),
  'baseImage?': BasisSchema.describe('A note describing a base image.'),
  'build?': BuildSchema.describe('A note describing build provenance for a verifiable build.'),
  'createTime?': type('string').describe(
    'Output only. The time this note was created. This field can be used as a filter in list requests.',
  ),
  'deployable?': DeployableSchema.describe('A note describing something that can be deployed.'),
  'discovery?': DiscoverySchema.describe('A note describing the initial analysis of a resource.'),
  'expirationTime?': type('string').describe(
    'Time of expiration for this note. Empty if note does not expire.',
  ),
  'intoto?': InTotoSchema.describe('A note describing an in-toto link.'),
  'kind?': type(
    "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
  ).describe(
    'Output only. The type of analysis. This field can be used as a filter in list requests.',
  ),
  'longDescription?': type('string').describe('A detailed description of this note.'),
  'name?': type('string').describe(
    'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
  ),
  'package?': PackageSchema.describe(
    'A note describing a package hosted by various package managers.',
  ),
  'relatedNoteNames?': type('string[]').describe('Other notes related to this note.'),
  'relatedUrl?': type(RelatedUrlSchema).array().describe('URLs associated with this note.'),
  'sbom?': DocumentNoteSchema.describe('A note describing a software bill of materials.'),
  'sbomReference?': SBOMReferenceNoteSchema.describe('A note describing an SBOM reference.'),
  'shortDescription?': type('string').describe('A one sentence description of this note.'),
  'spdxFile?': FileNoteSchema.describe('A note describing an SPDX File.'),
  'spdxPackage?': PackageInfoNoteSchema.describe('A note describing an SPDX Package.'),
  'spdxRelationship?': RelationshipNoteSchema.describe('A note describing an SPDX File.'),
  'updateTime?': type('string').describe(
    'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
  ),
  'vulnerability?': VulnerabilitySchema.describe('A note describing a package vulnerability.'),
  'vulnerabilityAssessment?': VulnerabilityAssessmentNoteSchema.describe(
    'A note describing a vulnerability assessment.',
  ),
}).describe('A type of analysis that can be done for a resource.')

export type Note = typeof NoteSchema.infer

export const BatchCreateNotesRequestSchema = type({
  'notes?': type({ '[string]': NoteSchema }).describe(
    'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
  ),
}).describe('Request to create notes in batch.')

export type BatchCreateNotesRequest = typeof BatchCreateNotesRequestSchema.infer

export const BatchCreateNotesResponseSchema = type({
  'notes?': type(NoteSchema).array().describe('The notes that were created.'),
}).describe('Response for creating notes in batch.')

export type BatchCreateNotesResponse = typeof BatchCreateNotesResponseSchema.infer

export const DetailsSchema = type({
  'attestation?': AttestationSchema.describe('Required. Attestation for the resource.'),
}).describe('Details of an attestation occurrence.')

export type Details = typeof DetailsSchema.infer

export const CommandSchema = type({
  'args?': type('string[]').describe('Command-line arguments used when executing this command.'),
  'dir?': type('string').describe(
    'Working directory (relative to project source root) used when running this command.',
  ),
  'env?': type('string[]').describe('Environment variables set before running this command.'),
  'id?': type('string').describe(
    'Optional unique identifier for this command, used in wait_for to reference this command as a dependency.',
  ),
  'name?': type('string').describe(
    'Required. Name of the command, as presented on the command line, or if the command is packaged as a Docker container, as presented to `docker pull`.',
  ),
  'waitFor?': type('string[]').describe(
    'The ID(s) of the command(s) that this command depends on.',
  ),
}).describe('Command describes a step performed as part of the build pipeline.')

export type Command = typeof CommandSchema.infer

export const ProjectRepoIdSchema = type({
  'projectId?': type('string').describe('The ID of the project.'),
  'repoName?': type('string').describe('The name of the repo. Leave empty for the default repo.'),
}).describe(
  'Selects a repo using a Google Cloud Platform project ID (e.g., winged-cargo-31) and a repo name within that project.',
)

export type ProjectRepoId = typeof ProjectRepoIdSchema.infer

export const RepoIdSchema = type({
  'projectRepoId?': ProjectRepoIdSchema.describe('A combination of a project ID and a repo name.'),
  'uid?': type('string').describe('A server-assigned, globally unique identifier.'),
}).describe('A unique identifier for a Cloud Repo.')

export type RepoId = typeof RepoIdSchema.infer

export const CloudRepoSourceContextSchema = type({
  'aliasContext?': AliasContextSchema.describe('An alias, which may be a branch or tag.'),
  'repoId?': RepoIdSchema.describe('The ID of the repo.'),
  'revisionId?': type('string').describe('A revision ID.'),
}).describe('A CloudRepoSourceContext denotes a particular revision in a Google Cloud Source Repo.')

export type CloudRepoSourceContext = typeof CloudRepoSourceContextSchema.infer

export const GerritSourceContextSchema = type({
  'aliasContext?': AliasContextSchema.describe('An alias, which may be a branch or tag.'),
  'gerritProject?': type('string').describe(
    'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is the hostURI/project.',
  ),
  'hostUri?': type('string').describe('The URI of a running Gerrit instance.'),
  'revisionId?': type('string').describe('A revision (commit) ID.'),
}).describe('A SourceContext referring to a Gerrit project.')

export type GerritSourceContext = typeof GerritSourceContextSchema.infer

export const GitSourceContextSchema = type({
  'revisionId?': type('string').describe('Git commit hash.'),
  'url?': type('string').describe('Git repository URL.'),
}).describe(
  'A GitSourceContext denotes a particular revision in a third party Git repository (e.g., GitHub).',
)

export type GitSourceContext = typeof GitSourceContextSchema.infer

export const SourceContextSchema = type({
  'cloudRepo?': CloudRepoSourceContextSchema.describe(
    'A SourceContext referring to a revision in a Google Cloud Source Repo.',
  ),
  'gerrit?': GerritSourceContextSchema.describe('A SourceContext referring to a Gerrit project.'),
  'git?': GitSourceContextSchema.describe(
    'A SourceContext referring to any third party Git repo (e.g., GitHub).',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels with user defined metadata.'),
}).describe(
  'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
)

export type SourceContext = typeof SourceContextSchema.infer

export const HashSchema = type({
  'type?': type("'HASH_TYPE_UNSPECIFIED' | 'SHA256' | 'GO_MODULE_H1' | 'SHA512'").describe(
    'Required. The type of hash that was performed.',
  ),
  'value?': type('string').describe('Required. The hash value.'),
}).describe('Container message for hash values.')

export type Hash = typeof HashSchema.infer

export const FileHashesSchema = type({
  'fileHash?': type(HashSchema).array().describe('Required. Collection of file hashes.'),
}).describe(
  'Container message for hashes of byte content of files, used in source messages to verify integrity of source input to the build.',
)

export type FileHashes = typeof FileHashesSchema.infer

export const SourceSchema = type({
  'additionalContexts?': type(SourceContextSchema)
    .array()
    .describe(
      'If provided, some of the source code used for the build may be found in these locations, in the case where the source repository had multiple remotes or submodules. This list will not include the context specified in the context field.',
    ),
  'artifactStorageSourceUri?': type('string').describe(
    'If provided, the input binary artifacts for the build came from this location.',
  ),
  'context?': SourceContextSchema.describe(
    'If provided, the source code used for the build came from this location.',
  ),
  'fileHashes?': type({ '[string]': FileHashesSchema }).describe(
    'Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (.tar.gz), the FileHash will be for the single path to that file.',
  ),
}).describe('Source describes the location of the source used for the build.')

export type Source = typeof SourceSchema.infer

export const BuildProvenanceSchema = type({
  'buildOptions?': type({ '[string]': 'string' }).describe(
    'Special options applied to this build. This is a catch-all field where build providers can enter any desired additional details.',
  ),
  'builderVersion?': type('string').describe(
    'Version string of the builder at the time this build was executed.',
  ),
  'builtArtifacts?': type(ArtifactSchema).array().describe('Output of the build.'),
  'commands?': type(CommandSchema).array().describe('Commands requested by the build.'),
  'createTime?': type('string').describe('Time at which the build was created.'),
  'creator?': type('string').describe(
    "E-mail address of the user who initiated this build. Note that this was the user's e-mail address at the time the build was initiated; this address may not represent the same end-user for all time.",
  ),
  'endTime?': type('string').describe('Time at which execution of the build was finished.'),
  'id?': type('string').describe('Required. Unique identifier of the build.'),
  'logsUri?': type('string').describe('URI where any logs for this provenance were written.'),
  'projectId?': type('string').describe('ID of the project.'),
  'sourceProvenance?': SourceSchema.describe('Details of the Source input to the build.'),
  'startTime?': type('string').describe('Time at which execution of the build was started.'),
  'triggerId?': type('string').describe(
    'Trigger identifier if the build was triggered automatically; empty if not.',
  ),
}).describe(
  'Provenance of a build. Contains all information needed to verify the full details about the build from source to completion.',
)

export type BuildProvenance = typeof BuildProvenanceSchema.infer

export const GrafeasV1beta1BuildDetailsSchema = type({
  'provenance?': BuildProvenanceSchema.describe('Required. The actual provenance for the build.'),
  'provenanceBytes?': type('string').describe(
    'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
  ),
}).describe('Details of a build occurrence.')

export type GrafeasV1beta1BuildDetails = typeof GrafeasV1beta1BuildDetailsSchema.infer

export const DeploymentSchema = type({
  'address?': type('string').describe('Address of the runtime element hosting this deployment.'),
  'config?': type('string').describe('Configuration used to create this deployment.'),
  'deployTime?': type('string').describe('Required. Beginning of the lifetime of this deployment.'),
  'platform?': type("'PLATFORM_UNSPECIFIED' | 'GKE' | 'FLEX' | 'CUSTOM'").describe(
    'Platform hosting this deployment.',
  ),
  'resourceUri?': type('string[]').describe(
    'Output only. Resource URI for the artifact being deployed taken from the deployable field with the same name.',
  ),
  'undeployTime?': type('string').describe('End of the lifetime of this deployment.'),
  'userEmail?': type('string').describe('Identity of the user that triggered this deployment.'),
}).describe('The period during which some deployable was active in a runtime.')

export type Deployment = typeof DeploymentSchema.infer

export const GrafeasV1beta1DeploymentDetailsSchema = type({
  'deployment?': DeploymentSchema.describe('Required. Deployment history for the resource.'),
}).describe('Details of a deployment occurrence.')

export type GrafeasV1beta1DeploymentDetails = typeof GrafeasV1beta1DeploymentDetailsSchema.infer

export const LayerSchema = type({
  'arguments?': type('string').describe('The recovered arguments to the Dockerfile directive.'),
  'directive?': type
    .enumerated(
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
    )
    .describe('Required. The recovered Dockerfile directive used to construct this layer.'),
}).describe('Layer holds metadata specific to a layer of a Docker image.')

export type Layer = typeof LayerSchema.infer

export const DerivedSchema = type({
  'baseResourceUrl?': type('string').describe(
    'Output only. This contains the base image URL for the derived image occurrence.',
  ),
  'distance?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of layers by which this image differs from the associated image basis.',
  ),
  'fingerprint?': FingerprintSchema.describe('Required. The fingerprint of the derived image.'),
  'layerInfo?': type(LayerSchema)
    .array()
    .describe(
      'This contains layer-specific metadata, if populated it has length "distance" and is ordered with [distance] being the layer immediately following the base image and [1] being the final layer.',
    ),
}).describe(
  'Derived describes the derived image portion (Occurrence) of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
)

export type Derived = typeof DerivedSchema.infer

export const GrafeasV1beta1ImageDetailsSchema = type({
  'derivedImage?': DerivedSchema.describe(
    'Required. Immutable. The child image derived from the base image.',
  ),
}).describe('Details of an image occurrence.')

export type GrafeasV1beta1ImageDetails = typeof GrafeasV1beta1ImageDetailsSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const DiscoveredSchema = type({
  'analysisCompleted?': AnalysisCompletedSchema,
  'analysisError?': type(StatusSchema)
    .array()
    .describe(
      'Indicates any errors encountered during analysis of a resource. There could be 0 or more of these errors.',
    ),
  'analysisStatus?': type(
    "'ANALYSIS_STATUS_UNSPECIFIED' | 'PENDING' | 'SCANNING' | 'FINISHED_SUCCESS' | 'COMPLETE' | 'FINISHED_FAILED' | 'FINISHED_UNSUPPORTED'",
  ).describe('The status of discovery for the resource.'),
  'analysisStatusError?': StatusSchema.describe(
    'When an error is encountered this will contain a LocalizedMessage under details to show to the user. The LocalizedMessage is output only and populated by the API.',
  ),
  'continuousAnalysis?': type("'CONTINUOUS_ANALYSIS_UNSPECIFIED' | 'ACTIVE' | 'INACTIVE'").describe(
    'Whether the resource is continuously analyzed.',
  ),
  'lastAnalysisTime?': type('string').describe(
    'The last time continuous analysis was done for this resource. Deprecated, do not use.',
  ),
}).describe('Provides information about the analysis status of a discovered resource.')

export type Discovered = typeof DiscoveredSchema.infer

export const GrafeasV1beta1DiscoveryDetailsSchema = type({
  'discovered?': DiscoveredSchema.describe(
    'Required. Analysis status for the discovered resource.',
  ),
}).describe('Details of a discovery occurrence.')

export type GrafeasV1beta1DiscoveryDetails = typeof GrafeasV1beta1DiscoveryDetailsSchema.infer

export const EnvelopeSignatureSchema = type({ 'keyid?': 'string', 'sig?': 'string' })

export type EnvelopeSignature = typeof EnvelopeSignatureSchema.infer

export const EnvelopeSchema = type({
  'payload?': 'string',
  'payloadType?': 'string',
  'signatures?': type(EnvelopeSignatureSchema).array(),
}).describe(
  'MUST match https://github.com/secure-systems-lab/dsse/blob/master/envelope.proto. An authenticated message of arbitrary type.',
)

export type Envelope = typeof EnvelopeSchema.infer

export const LocationSchema = type({
  'cpeUri?': type('string').describe(
    'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
  ),
  'path?': type('string').describe(
    'The path from which we gathered that this package/version is installed.',
  ),
  'version?': VersionSchema.describe('Deprecated. The version installed at this location.'),
}).describe(
  "An occurrence of a particular package installation found within a system's filesystem. E.g., glibc was found in `/var/lib/dpkg/status`.",
)

export type Location = typeof LocationSchema.infer

export const InstallationSchema = type({
  'architecture?': type("'ARCHITECTURE_UNSPECIFIED' | 'X86' | 'X64'").describe(
    'Output only. The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
  ),
  'cpeUri?': type('string').describe(
    'Output only. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
  ),
  'license?': LicenseSchema.describe(
    'Licenses that have been declared by the authors of the package.',
  ),
  'location?': type(LocationSchema)
    .array()
    .describe('All of the places within the filesystem versions of this package have been found.'),
  'name?': type('string').describe('Required. Output only. The name of the installed package.'),
  'packageType?': type('string').describe(
    'Output only. The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
  ),
  'version?': VersionSchema.describe('Output only. The version of the package.'),
}).describe('This represents how a particular software package may be installed on a system.')

export type Installation = typeof InstallationSchema.infer

export const GrafeasV1beta1PackageDetailsSchema = type({
  'installation?': InstallationSchema.describe('Required. Where the package was installed.'),
}).describe('Details of a package occurrence.')

export type GrafeasV1beta1PackageDetails = typeof GrafeasV1beta1PackageDetailsSchema.infer

export const GrafeasV1beta1IntotoSignatureSchema = type({
  'keyid?': 'string',
  'sig?': 'string',
}).describe('A signature object consists of the KeyID used and the signature itself.')

export type GrafeasV1beta1IntotoSignature = typeof GrafeasV1beta1IntotoSignatureSchema.infer

export const ByProductsSchema = type({ 'customValues?': type({ '[string]': 'string' }) }).describe(
  'Defines an object for the byproducts field in in-toto links. The suggested fields are "stderr", "stdout", and "return-value".',
)

export type ByProducts = typeof ByProductsSchema.infer

export const EnvironmentSchema = type({ 'customValues?': type({ '[string]': 'string' }) }).describe(
  'Defines an object for the environment field in in-toto links. The suggested fields are "variables", "filesystem", and "workdir".',
)

export type Environment = typeof EnvironmentSchema.infer

export const GrafeasV1beta1IntotoArtifactSchema = type({
  'hashes?': ArtifactHashesSchema,
  'resourceUri?': 'string',
})

export type GrafeasV1beta1IntotoArtifact = typeof GrafeasV1beta1IntotoArtifactSchema.infer

export const LinkSchema = type({
  'byproducts?': ByProductsSchema.describe(
    'ByProducts are data generated as part of a software supply chain step, but are not the actual result of the step.',
  ),
  'command?': type('string[]').describe(
    'This field contains the full command executed for the step. This can also be empty if links are generated for operations that aren\'t directly mapped to a specific command. Each term in the command is an independent string in the list. An example of a command in the in-toto metadata field is: "command": ["git", "clone", "https://github.com/in-toto/demo-project.git"]',
  ),
  'environment?': EnvironmentSchema.describe(
    'This is a field that can be used to capture information about the environment. It is suggested for this field to contain information that details environment variables, filesystem information, and the present working directory. The recommended structure of this field is: "environment": { "custom_values": { "variables": "", "filesystem": "", "workdir": "", "": "..." } }',
  ),
  'materials?': type(GrafeasV1beta1IntotoArtifactSchema)
    .array()
    .describe(
      'Materials are the supply chain artifacts that go into the step and are used for the operation performed. The key of the map is the path of the artifact and the structure contains the recorded hash information. An example is: "materials": [ { "resource_uri": "foo/bar", "hashes": { "sha256": "ebebf...", : } } ]',
    ),
  'products?': type(GrafeasV1beta1IntotoArtifactSchema)
    .array()
    .describe(
      'Products are the supply chain artifacts generated as a result of the step. The structure is identical to that of materials.',
    ),
}).describe('This corresponds to an in-toto link.')

export type Link = typeof LinkSchema.infer

export const GrafeasV1beta1IntotoDetailsSchema = type({
  'signatures?': type(GrafeasV1beta1IntotoSignatureSchema).array(),
  'signed?': LinkSchema,
}).describe(
  'This corresponds to a signed in-toto link - it is made up of one or more signatures and the in-toto link itself. This is used for occurrences of a Grafeas in-toto note.',
)

export type GrafeasV1beta1IntotoDetails = typeof GrafeasV1beta1IntotoDetailsSchema.infer

export const ResourceSchema = type({
  'contentHash?': HashSchema.describe(
    'Deprecated, do not use. Use uri instead. The hash of the resource content. For example, the Docker digest.',
  ),
  'name?': type('string').describe(
    'Deprecated, do not use. Use uri instead. The name of the resource. For example, the name of a Docker image - "Debian".',
  ),
  'uri?': type('string').describe(
    'Required. The unique URI of the resource. For example, `https://gcr.io/project/image@sha256:foo` for a Docker image.',
  ),
}).describe('An entity that can have metadata. For example, a Docker image.')

export type Resource = typeof ResourceSchema.infer

export const DocumentOccurrenceSchema = type({
  'createTime?': type('string').describe(
    'Identify when the SPDX file was originally created. The date is to be specified according to combined date and time in UTC format as specified in ISO 8601 standard',
  ),
  'creatorComment?': type('string').describe(
    'A field for creators of the SPDX file to provide general comments about the creation of the SPDX file or any other relevant comment not included in the other fields',
  ),
  'creators?': type('string[]').describe(
    "Identify who (or what, in the case of a tool) created the SPDX file. If the SPDX file was created by an individual, indicate the person's name",
  ),
  'documentComment?': type('string').describe(
    'A field for creators of the SPDX file content to provide comments to the consumers of the SPDX document',
  ),
  'externalDocumentRefs?': type('string[]').describe(
    'Identify any external SPDX documents referenced within this SPDX document',
  ),
  'id?': type('string').describe(
    'Identify the current SPDX document which may be referenced in relationships by other files, packages internally and documents externally',
  ),
  'licenseListVersion?': type('string').describe(
    'A field for creators of the SPDX file to provide the version of the SPDX License List used when the SPDX file was created',
  ),
  'namespace?': type('string').describe(
    'Provide an SPDX document specific namespace as a unique absolute Uniform Resource Identifier (URI) as specified in RFC-3986, with the exception of the ‘#’ delimiter',
  ),
  'title?': type('string').describe('Identify name of this document as designated by creator'),
}).describe(
  'DocumentOccurrence represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
)

export type DocumentOccurrence = typeof DocumentOccurrenceSchema.infer

export const SbomReferenceIntotoPredicateSchema = type({
  'digest?': type({ '[string]': 'string' }).describe(
    'A map of algorithm to digest of the contents of the SBOM.',
  ),
  'location?': type('string').describe('The location of the SBOM.'),
  'mimeType?': type('string').describe('The mime type of the SBOM.'),
  'referrerId?': type('string').describe(
    'The person or system referring this predicate to the consumer.',
  ),
}).describe('A predicate which describes the SBOM being referenced.')

export type SbomReferenceIntotoPredicate = typeof SbomReferenceIntotoPredicateSchema.infer

export const SubjectSchema = type({
  'digest?': type({ '[string]': 'string' }).describe(
    '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
  ),
  'name?': type('string').describe(
    'Identifier to distinguish this artifact from others within the subject.',
  ),
}).describe(
  'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
)

export type Subject = typeof SubjectSchema.infer

export const SbomReferenceIntotoPayloadSchema = type({
  '_type?': type('string').describe('Identifier for the schema of the Statement.'),
  'predicate?': SbomReferenceIntotoPredicateSchema.describe(
    'Additional parameters of the Predicate. Includes the actual data about the SBOM.',
  ),
  'predicateType?': type('string').describe('URI identifying the type of the Predicate.'),
  'subject?': type(SubjectSchema)
    .array()
    .describe(
      'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
    ),
}).describe(
  'The actual payload that contains the SBOM Reference data. The payload follows the intoto statement specification. See https://github.com/in-toto/attestation/blob/main/spec/v1.0/statement.md for more details.',
)

export type SbomReferenceIntotoPayload = typeof SbomReferenceIntotoPayloadSchema.infer

export const SBOMReferenceOccurrenceSchema = type({
  'payload?': SbomReferenceIntotoPayloadSchema.describe(
    'The actual payload that contains the SBOM reference data.',
  ),
  'payloadType?': type('string').describe(
    "The kind of payload that SbomReferenceIntotoPayload takes. Since it's in the intoto format, this value is expected to be 'application/vnd.in-toto+json'.",
  ),
  'signatures?': type(EnvelopeSignatureSchema).array().describe('The signatures over the payload.'),
}).describe(
  'The occurrence representing an SBOM reference as applied to a specific resource. The occurrence follows the DSSE specification. See https://github.com/secure-systems-lab/dsse/blob/master/envelope.md for more details.',
)

export type SBOMReferenceOccurrence = typeof SBOMReferenceOccurrenceSchema.infer

export const FileOccurrenceSchema = type({
  'attributions?': type('string[]').describe(
    'This field provides a place for the SPDX data creator to record, at the file level, acknowledgements that may be needed to be communicated in some contexts',
  ),
  'comment?': type('string').describe(
    'This field provides a place for the SPDX file creator to record any general comments about the file',
  ),
  'contributors?': type('string[]').describe(
    'This field provides a place for the SPDX file creator to record file contributors',
  ),
  'copyright?': type('string').describe(
    'Identify the copyright holder of the file, as well as any dates present',
  ),
  'filesLicenseInfo?': type('string[]').describe(
    'This field contains the license information actually found in the file, if any',
  ),
  'id?': type('string').describe(
    'Uniquely identify any element in an SPDX document which may be referenced by other elements',
  ),
  'licenseConcluded?': LicenseSchema.describe(
    'This field contains the license the SPDX file creator has concluded as governing the file or alternative values if the governing license cannot be determined',
  ),
  'notice?': type('string').describe(
    'This field provides a place for the SPDX file creator to record license notices or other such related notices found in the file',
  ),
}).describe(
  'FileOccurrence represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
)

export type FileOccurrence = typeof FileOccurrenceSchema.infer

export const PackageInfoOccurrenceSchema = type({
  'comment?': type('string').describe(
    'A place for the SPDX file creator to record any general comments about the package being described',
  ),
  'filename?': type('string').describe(
    'Provide the actual file name of the package, or path of the directory being treated as a package',
  ),
  'homePage?': type('string').describe(
    "Output only. Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
  ),
  'id?': type('string').describe(
    'Uniquely identify any element in an SPDX document which may be referenced by other elements',
  ),
  'licenseConcluded?': LicenseSchema.describe(
    'package or alternative values, if the governing license cannot be determined',
  ),
  'packageType?': type('string').describe(
    'Output only. The type of package: OS, MAVEN, GO, GO_STDLIB, etc.',
  ),
  'sourceInfo?': type('string').describe(
    'Provide a place for the SPDX file creator to record any relevant background information or additional comments about the origin of the package',
  ),
  'summaryDescription?': type('string').describe('Output only. A short description of the package'),
  'title?': type('string').describe(
    'Output only. Identify the full name of the package as given by the Package Originator',
  ),
  'version?': type('string').describe('Output only. Identify the version of the package'),
}).describe(
  'PackageInfoOccurrence represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
)

export type PackageInfoOccurrence = typeof PackageInfoOccurrenceSchema.infer

export const RelationshipOccurrenceSchema = type({
  'comment?': type('string').describe(
    'A place for the SPDX file creator to record any general comments about the relationship',
  ),
  'source?': type('string').describe(
    'Also referred to as SPDXRef-A The source SPDX element (file, package, etc)',
  ),
  'target?': type('string').describe(
    'Also referred to as SPDXRef-B The target SPDC element (file, package, etc) In cases where there are "known unknowns", the use of the keyword NOASSERTION can be used The keywords NONE can be used to indicate that an SPDX element (package/file/snippet) has no other elements connected by some relationship to it',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Output only. The type of relationship between the source and target SPDX elements'),
}).describe(
  'RelationshipOccurrence represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
)

export type RelationshipOccurrence = typeof RelationshipOccurrenceSchema.infer

export const PackageIssueSchema = type({
  'affectedLocation?': VulnerabilityLocationSchema.describe(
    'Required. The location of the vulnerability.',
  ),
  'effectiveSeverity?': type(
    "'SEVERITY_UNSPECIFIED' | 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'",
  ).describe(
    'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
  ),
  'fixedLocation?': VulnerabilityLocationSchema.describe(
    'The location of the available fix for vulnerability.',
  ),
  'packageType?': type('string').describe('The type of package (e.g. OS, MAVEN, GO).'),
  'severityName?': type('string').describe(
    'Deprecated, use Details.effective_severity instead The severity (e.g., distro assigned severity) for this vulnerability.',
  ),
}).describe(
  'This message wraps a location affected by a vulnerability and its associated fix (if one is available).',
)

export type PackageIssue = typeof PackageIssueSchema.infer

export const VexAssessmentSchema = type({
  'cve?': type('string').describe(
    'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
  ),
  'impacts?': type('string[]').describe(
    'Contains information about the impact of this vulnerability, this will change with time.',
  ),
  'justification?': JustificationSchema.describe(
    'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
  ),
  'noteName?': type('string').describe(
    'The VulnerabilityAssessment note from which this VexAssessment was generated. This will be of the form: `projects/[PROJECT_ID]/notes/[NOTE_ID]`.',
  ),
  'relatedUris?': type(RelatedUrlSchema)
    .array()
    .describe('Holds a list of references associated with this vulnerability item and assessment.'),
  'remediations?': type(RemediationSchema)
    .array()
    .describe('Specifies details on how to handle (and presumably, fix) a vulnerability.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'AFFECTED' | 'NOT_AFFECTED' | 'FIXED' | 'UNDER_INVESTIGATION'",
  ).describe('Provides the state of this Vulnerability assessment.'),
}).describe(
  'VexAssessment provides all publisher provided Vex information that is related to this vulnerability.',
)

export type VexAssessment = typeof VexAssessmentSchema.infer

export const GrafeasV1beta1VulnerabilityDetailsSchema = type({
  'cvssScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0-10 where 0 indicates low severity and 10 indicates high severity.',
    ),
  'cvssV2?': CVSSSchema.describe('The cvss v2 score for the vulnerability.'),
  'cvssV3?': CVSSSchema.describe('The cvss v3 score for the vulnerability.'),
  'cvssVersion?': type("'CVSS_VERSION_UNSPECIFIED' | 'CVSS_VERSION_2' | 'CVSS_VERSION_3'").describe(
    'Output only. CVSS version used to populate cvss_score and severity.',
  ),
  'effectiveSeverity?': type(
    "'SEVERITY_UNSPECIFIED' | 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'",
  ).describe(
    'The distro assigned severity for this vulnerability when it is available, and note provider assigned severity when distro has not yet assigned a severity for this vulnerability. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
  ),
  'longDescription?': type('string').describe(
    'Output only. A detailed description of this vulnerability.',
  ),
  'packageIssue?': type(PackageIssueSchema)
    .array()
    .describe(
      'Required. The set of affected locations and their fixes (if available) within the associated resource.',
    ),
  'relatedUrls?': type(RelatedUrlSchema)
    .array()
    .describe('Output only. URLs related to this vulnerability.'),
  'severity?': type(
    "'SEVERITY_UNSPECIFIED' | 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'",
  ).describe('Output only. The note provider assigned Severity of the vulnerability.'),
  'shortDescription?': type('string').describe(
    'Output only. A one sentence description of this vulnerability.',
  ),
  'type?': type('string').describe(
    'The type of package; whether native or non native(ruby gems, node.js packages etc)',
  ),
  'vexAssessment?': VexAssessmentSchema,
}).describe('Details of a vulnerability Occurrence.')

export type GrafeasV1beta1VulnerabilityDetails =
  typeof GrafeasV1beta1VulnerabilityDetailsSchema.infer

export const OccurrenceSchema = type({
  'attestation?': DetailsSchema.describe('Describes an attestation of an artifact.'),
  'build?': GrafeasV1beta1BuildDetailsSchema.describe('Describes a verifiable build.'),
  'createTime?': type('string').describe('Output only. The time this occurrence was created.'),
  'deployment?': GrafeasV1beta1DeploymentDetailsSchema.describe(
    'Describes the deployment of an artifact on a runtime.',
  ),
  'derivedImage?': GrafeasV1beta1ImageDetailsSchema.describe(
    'Describes how this resource derives from the basis in the associated note.',
  ),
  'discovered?': GrafeasV1beta1DiscoveryDetailsSchema.describe(
    'Describes when a resource was discovered.',
  ),
  'envelope?': EnvelopeSchema.describe('https://github.com/secure-systems-lab/dsse'),
  'installation?': GrafeasV1beta1PackageDetailsSchema.describe(
    'Describes the installation of a package on the linked resource.',
  ),
  'intoto?': GrafeasV1beta1IntotoDetailsSchema.describe('Describes a specific in-toto link.'),
  'kind?': type(
    "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
  ).describe(
    'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
  ),
  'name?': type('string').describe(
    'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
  ),
  'noteName?': type('string').describe(
    'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
  ),
  'remediation?': type('string').describe(
    'A description of actions that can be taken to remedy the note.',
  ),
  'resource?': ResourceSchema.describe(
    'Required. Immutable. The resource for which the occurrence applies.',
  ),
  'sbom?': DocumentOccurrenceSchema.describe(
    'Describes a specific software bill of materials document.',
  ),
  'sbomReference?': SBOMReferenceOccurrenceSchema.describe(
    'Describes a specific SBOM reference occurrences.',
  ),
  'spdxFile?': FileOccurrenceSchema.describe('Describes a specific SPDX File.'),
  'spdxPackage?': PackageInfoOccurrenceSchema.describe('Describes a specific SPDX Package.'),
  'spdxRelationship?': RelationshipOccurrenceSchema.describe(
    'Describes a specific SPDX Relationship.',
  ),
  'updateTime?': type('string').describe('Output only. The time this occurrence was last updated.'),
  'vulnerability?': GrafeasV1beta1VulnerabilityDetailsSchema.describe(
    'Describes a security vulnerability.',
  ),
}).describe('An instance of an analysis type that has been found on a resource.')

export type Occurrence = typeof OccurrenceSchema.infer

export const BatchCreateOccurrencesRequestSchema = type({
  'occurrences?': type(OccurrenceSchema)
    .array()
    .describe('Required. The occurrences to create. Max allowed length is 1000.'),
}).describe('Request to create occurrences in batch.')

export type BatchCreateOccurrencesRequest = typeof BatchCreateOccurrencesRequestSchema.infer

export const BatchCreateOccurrencesResponseSchema = type({
  'occurrences?': type(OccurrenceSchema).array().describe('The occurrences that were created.'),
}).describe('Response for creating occurrences in batch.')

export type BatchCreateOccurrencesResponse = typeof BatchCreateOccurrencesResponseSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const TimeSpanSchema = type({
  'endTime?': type('string').describe('End of time span.'),
  'startTime?': type('string').describe('Start of time span.'),
}).describe('Start and end times for a build execution phase. Next ID: 3')

export type TimeSpan = typeof TimeSpanSchema.infer

export const VolumeSchema = type({
  'name?': type('string').describe(
    'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
  ),
  'path?': type('string').describe(
    'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
  ),
}).describe(
  'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution. Next ID: 3',
)

export type Volume = typeof VolumeSchema.infer

export const BuildStepSchema = type({
  'allowExitCodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
    ),
  'allowFailure?': type('boolean').describe(
    'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
  ),
  'args?': type('string[]').describe(
    "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
  ),
  'dir?': type('string').describe(
    "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
  ),
  'entrypoint?': type('string').describe(
    "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
  ),
  'env?': type('string[]').describe(
    'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
  ),
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Return code from running the step.',
  ),
  'id?': type('string').describe(
    'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
  ),
  'name?': type('string').describe(
    "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
  ),
  'pullTiming?': TimeSpanSchema.describe(
    "Output only. Stores timing information for pulling this build step's builder image only.",
  ),
  'script?': type('string').describe(
    'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
  ),
  'secretEnv?': type('string[]').describe(
    "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
  ),
  'status?': type(
    "'STATUS_UNKNOWN' | 'PENDING' | 'QUEUING' | 'QUEUED' | 'WORKING' | 'SUCCESS' | 'FAILURE' | 'INTERNAL_ERROR' | 'TIMEOUT' | 'CANCELLED' | 'EXPIRED'",
  ).describe(
    'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
  ),
  'timeout?': type('string').describe(
    'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
  ),
  'timing?': TimeSpanSchema.describe(
    'Output only. Stores timing information for executing this build step.',
  ),
  'volumes?': type(VolumeSchema)
    .array()
    .describe(
      'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    ),
  'waitFor?': type('string[]').describe(
    'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
  ),
}).describe('A step in the build pipeline. Next ID: 20')

export type BuildStep = typeof BuildStepSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema = type({
  'approvalRequired?': type('boolean').describe(
    'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
  ),
}).describe('ApprovalConfig describes configuration for manual approval of a build.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfig =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema = type({
  'approvalTime?': type('string').describe(
    'Output only. The time when the approval decision was made.',
  ),
  'approverAccount?': type('string').describe(
    'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
  ),
  'comment?': type('string').describe(
    'Optional. An optional comment for this manual approval result.',
  ),
  'decision?': type("'DECISION_UNSPECIFIED' | 'APPROVED' | 'REJECTED'").describe(
    'Required. The decision of this manual approval.',
  ),
  'url?': type('string').describe(
    'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
  ),
}).describe(
  'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResult =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema = type({
  'artifactId?': type('string').describe(
    'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
  ),
  'groupId?': type('string').describe(
    'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
  ),
  'path?': type('string').describe(
    "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
  ),
  'repository?': type('string').describe(
    'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
  ),
  'version?': type('string').describe(
    'Maven `version` value used when uploading the artifact to Artifact Registry.',
  ),
}).describe(
  'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifact =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema = type({
  'packagePath?': type('string').describe(
    'Path to the package.json. e.g. workspace/path/to/package',
  ),
  'repository?': type('string').describe(
    'Artifact Registry repository, in the form "https://$REGION-npm.pkg.dev/$PROJECT/$REPOSITORY" Npm package in the workspace specified by path will be zipped and uploaded to Artifact Registry with this location as a prefix.',
  ),
}).describe(
  'Npm package to upload to Artifact Registry upon successful completion of all build steps.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackage =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema = type({
  'endTime?': type('string').describe('End of time span.'),
  'startTime?': type('string').describe('Start of time span.'),
}).describe('Start and end times for a build execution phase.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpan =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema = type({
  'location?': type('string').describe(
    'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
  ),
  'paths?': type('string[]').describe("Path globs used to match files in the build's workspace."),
  'timing?': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing all artifact objects.',
  ),
}).describe(
  'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjects =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema = type({
  'paths?': type('string[]').describe(
    "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
  ),
  'repository?': type('string').describe(
    'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
  ),
}).describe(
  'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackage =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema = type({
  'images?': type('string[]').describe(
    "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
  ),
  'mavenArtifacts?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema)
    .array()
    .describe(
      "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
    ),
  'npmPackages?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema)
    .array()
    .describe(
      "A list of npm packages to be uploaded to Artifact Registry upon successful completion of all build steps. Npm packages in the specified paths will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any packages fail to be pushed, the build is marked FAILURE.",
    ),
  'objects?': ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema.describe(
    "A list of objects to be uploaded to Cloud Storage upon successful completion of all build steps. Files in the workspace matching specified paths globs will be uploaded to the specified Cloud Storage location using the builder service account's credentials. The location and generation of the uploaded objects will be stored in the Build resource's results field. If any objects fail to be pushed, the build is marked FAILURE.",
  ),
  'pythonPackages?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema)
    .array()
    .describe(
      'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
    ),
}).describe(
  'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Artifacts =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema = type({
  'config?': ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema.describe(
    'Output only. Configuration for manual approval of this build.',
  ),
  'result?': ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema.describe(
    'Output only. Result of manual approval for this Build.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED'",
  ).describe("Output only. The state of this build's approval."),
}).describe("BuildApproval describes a build's approval configuration, state, and result.")

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApproval =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema = type({
  'envMap?': type({ '[string]': 'string' }).describe(
    "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
  ),
  'kmsKeyName?': type('string').describe(
    'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
  ),
}).describe(
  'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecret =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema = type({
  'env?': type('string').describe(
    "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
  ),
  'versionName?': type('string').describe(
    'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
  ),
}).describe('Pairs a secret environment variable with a SecretVersion in Secret Manager.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecret =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema = type({
  'inline?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema)
    .array()
    .describe('Secrets encrypted with KMS key and the associated secret environment variable.'),
  'secretManager?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema)
    .array()
    .describe('Secrets in Secret Manager and associated secret environment variable.'),
}).describe('Secrets and secret environment variables.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secrets =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema = type({
  'detail?': type('string').describe(
    'Explains the failure issue in more detail using hard-coded text.',
  ),
  'type?': type(
    "'FAILURE_TYPE_UNSPECIFIED' | 'PUSH_FAILED' | 'PUSH_IMAGE_NOT_FOUND' | 'PUSH_NOT_AUTHORIZED' | 'LOGGING_FAILURE' | 'USER_BUILD_STEP' | 'FETCH_SOURCE_FAILED'",
  ).describe('The name of the failure.'),
}).describe('A fatal problem encountered during the execution of the build.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfo =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema = type({
  'name?': type('string').describe(
    'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
  ),
}).describe(
  'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOption =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema = type({
  'name?': type('string').describe(
    'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
  ),
  'path?': type('string').describe(
    'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
  ),
}).describe(
  'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Volume =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema = type({
  'defaultLogsBucketBehavior?': type(
    "'DEFAULT_LOGS_BUCKET_BEHAVIOR_UNSPECIFIED' | 'REGIONAL_USER_OWNED_BUCKET'",
  ).describe('Optional. Option to specify how default logs buckets are setup.'),
  'diskSizeGb?': type('string').describe(
    'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
  ),
  'dynamicSubstitutions?': type('boolean').describe(
    'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
  ),
  'env?': type('string[]').describe(
    'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
  ),
  'logStreamingOption?': type("'STREAM_DEFAULT' | 'STREAM_ON' | 'STREAM_OFF'").describe(
    'Option to define build log streaming behavior to Google Cloud Storage.',
  ),
  'logging?': type(
    "'LOGGING_UNSPECIFIED' | 'LEGACY' | 'GCS_ONLY' | 'STACKDRIVER_ONLY' | 'CLOUD_LOGGING_ONLY' | 'NONE'",
  ).describe(
    'Option to specify the logging mode, which determines if and where build logs are stored.',
  ),
  'machineType?': type(
    "'UNSPECIFIED' | 'N1_HIGHCPU_8' | 'N1_HIGHCPU_32' | 'E2_HIGHCPU_8' | 'E2_HIGHCPU_32'",
  ).describe('Compute Engine machine type on which to run the build.'),
  'pool?': ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema.describe(
    'Optional. Specification for execution on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  ),
  'requestedVerifyOption?': type("'NOT_VERIFIED' | 'VERIFIED'").describe(
    'Requested verifiability options.',
  ),
  'secretEnv?': type('string[]').describe(
    "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
  ),
  'sourceProvenanceHash?': type("'NONE' | 'SHA256' | 'MD5' | 'SHA512'")
    .array()
    .describe('Requested hash for SourceProvenance.'),
  'substitutionOption?': type("'MUST_MATCH' | 'ALLOW_LOOSE'").describe(
    'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
  ),
  'volumes?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema)
    .array()
    .describe(
      'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    ),
  'workerPool?': type('string').describe('This field deprecated; please use `pool.name` instead.'),
}).describe('Optional arguments to enable specific features of builds.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptions =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema = type({
  'digest?': type('string').describe('Docker Registry 2.0 digest.'),
  'name?': type('string').describe(
    'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
  ),
  'pushTiming?': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing the specified image.',
  ),
}).describe('An image built by the pipeline.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImage =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema = type({
  'type?': type("'NONE' | 'SHA256' | 'MD5' | 'SHA512'").describe(
    'The type of hash that was performed.',
  ),
  'value?': type('string').describe('The hash value.'),
}).describe('Container message for hash values.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Hash =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema = type({
  'fileHash?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema)
    .array()
    .describe('Collection of file hashes.'),
}).describe(
  'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashes =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema = type({
  'fileHashes?': ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.describe(
    'Hash types and values of the Maven Artifact.',
  ),
  'pushTiming?': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing the specified artifact.',
  ),
  'uri?': type('string').describe('URI of the uploaded artifact.'),
}).describe('A Maven artifact uploaded using the MavenArtifact directive.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifact =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema = type({
  'fileHashes?': ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.describe(
    'Hash types and values of the npm package.',
  ),
  'pushTiming?': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing the specified artifact.',
  ),
  'uri?': type('string').describe('URI of the uploaded npm package.'),
}).describe('An npm package uploaded to Artifact Registry using the NpmPackage directive.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackage =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema = type({
  'fileHashes?': ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.describe(
    'Hash types and values of the Python Artifact.',
  ),
  'pushTiming?': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing the specified artifact.',
  ),
  'uri?': type('string').describe('URI of the uploaded artifact.'),
}).describe('Artifact uploaded using the PythonPackage directive.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackage =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema = type({
  'artifactManifest?': type('string').describe(
    'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
  ),
  'artifactTiming?': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.describe(
    'Time to push all non-container artifacts to Cloud Storage.',
  ),
  'buildStepImages?': type('string[]').describe(
    'List of build step digests, in the order corresponding to build step indices.',
  ),
  'buildStepOutputs?': type('string[]').describe(
    'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
  ),
  'images?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema)
    .array()
    .describe('Container images that were built as a part of the build.'),
  'mavenArtifacts?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema)
    .array()
    .describe('Maven artifacts uploaded to Artifact Registry at the end of the build.'),
  'npmPackages?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema)
    .array()
    .describe('Npm packages uploaded to Artifact Registry at the end of the build.'),
  'numArtifacts?': type('string').describe(
    'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
  ),
  'pythonPackages?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema)
    .array()
    .describe('Python artifacts uploaded to Artifact Registry at the end of the build.'),
}).describe('Artifacts created by the build pipeline.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Results =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema = type({
  'kmsKeyName?': type('string').describe('Cloud KMS key name to use to decrypt these envs.'),
  'secretEnv?': type({ '[string]': 'string' }).describe(
    "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
  ),
}).describe(
  'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secret =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema = type({
  'dir?': type('string').describe(
    "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
  ),
  'revision?': type('string').describe(
    'The revision to fetch from the Git repository such as a branch, a tag, a commit SHA, or any Git ref. Cloud Build uses `git fetch` to fetch the revision from the Git repository; therefore make sure that the string you provide for `revision` is parsable by the command. For information on string values accepted by `git fetch`, see https://git-scm.com/docs/gitrevisions#_specifying_revisions. For information on `git fetch`, see https://git-scm.com/docs/git-fetch.',
  ),
  'url?': type('string').describe(
    'Location of the Git repo to build. This will be used as a `git remote`, see https://git-scm.com/docs/git-remote.',
  ),
}).describe('Location of the source in any accessible Git repository.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1GitSource =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema = type({
  'branchName?': type('string').describe(
    'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
  ),
  'commitSha?': type('string').describe('Explicit commit SHA to build.'),
  'dir?': type('string').describe(
    "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
  ),
  'invertRegex?': type('boolean').describe(
    'Only trigger a build if the revision regex does NOT match the revision regex.',
  ),
  'projectId?': type('string').describe(
    'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
  ),
  'repoName?': type('string').describe('Name of the Cloud Source Repository.'),
  'substitutions?': type({ '[string]': 'string' }).describe(
    'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
  ),
  'tagName?': type('string').describe(
    'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
  ),
}).describe('Location of the source in a Google Cloud Source Repository.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSource =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema = type({
  'bucket?': type('string').describe(
    'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
  ),
  'generation?': type('string').describe(
    'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
  ),
  'object?': type('string').describe(
    'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
  ),
}).describe('Location of the source in an archive file in Google Cloud Storage.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSource =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema = type({
  'bucket?': type('string').describe(
    'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
  ),
  'generation?': type('string').describe(
    'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
  ),
  'object?': type('string').describe(
    'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
  ),
}).describe(
  'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifest =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema = type({
  'gitSource?': ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema.describe(
    'If provided, get the source from this Git repository.',
  ),
  'repoSource?': ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema.describe(
    'If provided, get the source from this location in a Cloud Source Repository.',
  ),
  'storageSource?': ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema.describe(
    'If provided, get the source from this location in Google Cloud Storage.',
  ),
  'storageSourceManifest?':
    ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema.describe(
      'If provided, get the source from this manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
    ),
}).describe('Location of the source in a supported storage service.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Source =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema = type({
  'fileHashes?': type({
    '[string]': ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema,
  }).describe(
    'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
  ),
  'resolvedRepoSource?': ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema.describe(
    "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
  ),
  'resolvedStorageSource?': ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema.describe(
    "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
  ),
  'resolvedStorageSourceManifest?':
    ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema.describe(
      "A copy of the build's `source.storage_source_manifest`, if exists, with any revisions resolved. This feature is in Preview.",
    ),
}).describe(
  'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenance =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema = type({
  'allowExitCodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
    ),
  'allowFailure?': type('boolean').describe(
    'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
  ),
  'args?': type('string[]').describe(
    "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
  ),
  'dir?': type('string').describe(
    "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
  ),
  'entrypoint?': type('string').describe(
    "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
  ),
  'env?': type('string[]').describe(
    'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
  ),
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Return code from running the step.',
  ),
  'id?': type('string').describe(
    'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
  ),
  'name?': type('string').describe(
    "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
  ),
  'pullTiming?': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.describe(
    "Output only. Stores timing information for pulling this build step's builder image only.",
  ),
  'script?': type('string').describe(
    'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
  ),
  'secretEnv?': type('string[]').describe(
    "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
  ),
  'status?': type(
    "'STATUS_UNKNOWN' | 'PENDING' | 'QUEUED' | 'WORKING' | 'SUCCESS' | 'FAILURE' | 'INTERNAL_ERROR' | 'TIMEOUT' | 'CANCELLED' | 'EXPIRED'",
  ).describe(
    'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
  ),
  'timeout?': type('string').describe(
    'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
  ),
  'timing?': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.describe(
    'Output only. Stores timing information for executing this build step.',
  ),
  'volumes?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema)
    .array()
    .describe(
      'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    ),
  'waitFor?': type('string[]').describe(
    'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
  ),
}).describe('A step in the build pipeline.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStep =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema = type({
  'priority?': type("'PRIORITY_UNSPECIFIED' | 'INFO' | 'WARNING' | 'ALERT'").describe(
    'The priority for this warning.',
  ),
  'text?': type('string').describe('Explanation of the warning generated.'),
}).describe('A non-fatal problem encountered during the execution of the build.')

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarning =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema.infer

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema = type({
  'approval?': ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema.describe(
    "Output only. Describes this build's approval configuration, status, and result.",
  ),
  'artifacts?': ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema.describe(
    'Artifacts produced by the build that should be uploaded upon successful completion of all build steps.',
  ),
  'availableSecrets?': ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema.describe(
    'Secrets and secret environment variables.',
  ),
  'buildTriggerId?': type('string').describe(
    'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
  ),
  'createTime?': type('string').describe(
    'Output only. Time at which the request to create the build was received.',
  ),
  'failureInfo?': ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema.describe(
    'Output only. Contains information about the build when status=FAILURE.',
  ),
  'finishTime?': type('string').describe(
    "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
  ),
  'id?': type('string').describe('Output only. Unique identifier of the build.'),
  'images?': type('string[]').describe(
    "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
  ),
  'logUrl?': type('string').describe(
    'Output only. URL to logs for this build in Google Cloud Console.',
  ),
  'logsBucket?': type('string').describe(
    'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
  ),
  'name?': type('string').describe(
    "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
  ),
  'options?': ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema.describe(
    'Special options for this build.',
  ),
  'projectId?': type('string').describe('Output only. ID of the project.'),
  'queueTtl?': type('string').describe(
    'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
  ),
  'results?': ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema.describe(
    'Output only. Results of the build.',
  ),
  'secrets?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema)
    .array()
    .describe(
      'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
    ),
  'serviceAccount?': type('string').describe(
    'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
  ),
  'source?': ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema.describe(
    'The location of the source files to build.',
  ),
  'sourceProvenance?': ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema.describe(
    'Output only. A permanent fixed identifier for source.',
  ),
  'startTime?': type('string').describe(
    'Output only. Time at which execution of the build was started.',
  ),
  'status?': type(
    "'STATUS_UNKNOWN' | 'PENDING' | 'QUEUED' | 'WORKING' | 'SUCCESS' | 'FAILURE' | 'INTERNAL_ERROR' | 'TIMEOUT' | 'CANCELLED' | 'EXPIRED'",
  ).describe('Output only. Status of the build.'),
  'statusDetail?': type('string').describe(
    'Output only. Customer-readable message about the current status.',
  ),
  'steps?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema)
    .array()
    .describe('Required. The operations to be performed on the workspace.'),
  'substitutions?': type({ '[string]': 'string' }).describe(
    'Substitutions data for `Build` resource.',
  ),
  'tags?': type('string[]').describe(
    'Tags for annotation of a `Build`. These are not docker tags.',
  ),
  'timeout?': type('string').describe(
    'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is 60 minutes.',
  ),
  'timing?': type({
    '[string]': ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
  }).describe(
    'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
  ),
  'warnings?': type(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema)
    .array()
    .describe('Output only. Non-fatal problems encountered during the execution of the build.'),
}).describe(
  'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Build =
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FixableTotalByDigestSchema = type({
  'fixableCount?': type('string').describe(
    'The number of fixable vulnerabilities associated with this resource.',
  ),
  'resource?': ResourceSchema.describe('The affected resource.'),
  'severity?': type(
    "'SEVERITY_UNSPECIFIED' | 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'",
  ).describe(
    'The severity for this count. SEVERITY_UNSPECIFIED indicates total across all severities.',
  ),
  'totalCount?': type('string').describe(
    'The total number of vulnerabilities associated with this resource.',
  ),
}).describe('Per resource and severity counts of fixable and total vulnerabilities.')

export type FixableTotalByDigest = typeof FixableTotalByDigestSchema.infer

export const GetPolicyOptionsSchema = type({
  'requestedPolicyVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe('Encapsulates settings provided to GetIamPolicy.')

export type GetPolicyOptions = typeof GetPolicyOptionsSchema.infer

export const GetIamPolicyRequestSchema = type({
  'options?': GetPolicyOptionsSchema.describe(
    'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
  ),
}).describe('Request message for `GetIamPolicy` method.')

export type GetIamPolicyRequest = typeof GetIamPolicyRequestSchema.infer

export const GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time this operation was created.'),
  'endTime?': type('string').describe(
    'Output only. The time that this operation was marked completed or failed.',
  ),
}).describe(
  'Metadata for all operations used and required for all operations that created by Container Analysis Providers',
)

export type GoogleDevtoolsContaineranalysisV1alpha1OperationMetadata =
  typeof GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema.infer

export const ListNoteOccurrencesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to provide to skip to a particular spot in the list.',
  ),
  'occurrences?': type(OccurrenceSchema)
    .array()
    .describe('The occurrences attached to the specified note.'),
}).describe('Response for listing occurrences for a note.')

export type ListNoteOccurrencesResponse = typeof ListNoteOccurrencesResponseSchema.infer

export const ListNotesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
  ),
  'notes?': type(NoteSchema).array().describe('The notes requested.'),
}).describe('Response for listing notes.')

export type ListNotesResponse = typeof ListNotesResponseSchema.infer

export const ListOccurrencesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
  ),
  'occurrences?': type(OccurrenceSchema).array().describe('The occurrences requested.'),
}).describe('Response for listing occurrences.')

export type ListOccurrencesResponse = typeof ListOccurrencesResponseSchema.infer

export const PolicySchema = type({
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const VulnerabilityOccurrencesSummarySchema = type({
  'counts?': type(FixableTotalByDigestSchema)
    .array()
    .describe('A listing by resource of the number of fixable and total vulnerabilities.'),
}).describe(
  'A summary of how many vulnerability occurrences there are per resource and severity type.',
)

export type VulnerabilityOccurrencesSummary = typeof VulnerabilityOccurrencesSummarySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OccurrenceSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': OccurrenceSchema['~standard'] },
  response: { '~standard': OccurrenceSchema['~standard'] },
})

export const getV1beta1NameNotesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': NoteSchema['~standard'] },
})

export const getV1beta1NameOccurrencesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNoteOccurrencesResponseSchema['~standard'] },
})

export const getV1beta1ParentNotesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNotesResponseSchema['~standard'] },
})

export const postV1beta1ParentNotesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'noteId?': 'string',
    })['~standard'],
  },
  json: { '~standard': NoteSchema['~standard'] },
  response: { '~standard': NoteSchema['~standard'] },
})

export const postV1beta1ParentNotesBatchCreateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchCreateNotesRequestSchema['~standard'] },
  response: { '~standard': BatchCreateNotesResponseSchema['~standard'] },
})

export const getV1beta1ParentOccurrencesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOccurrencesResponseSchema['~standard'] },
})

export const postV1beta1ParentOccurrencesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OccurrenceSchema['~standard'] },
  response: { '~standard': OccurrenceSchema['~standard'] },
})

export const postV1beta1ParentOccurrencesBatchCreateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchCreateOccurrencesRequestSchema['~standard'] },
  response: { '~standard': BatchCreateOccurrencesResponseSchema['~standard'] },
})

export const getV1beta1ParentOccurrencesVulnerabilitySummaryHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': VulnerabilityOccurrencesSummarySchema['~standard'] },
})

export const postV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
